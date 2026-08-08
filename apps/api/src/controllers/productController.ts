import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/authMiddleware';
import { productCreateSchema, productUpdateSchema } from '@soulocal/shared';

const prisma = new PrismaClient();

// Public: Get all categories
export const getCategories = async (req: AuthRequest, res: Response) => {
  try {
    const categories = await prisma.productCategory.findMany({
      orderBy: { name: 'asc' },
    });
    res.json({ success: true, data: categories });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Public: Search and filter products with server-side pagination
export const getProducts = async (req: AuthRequest, res: Response) => {
  try {
    const {
      search,
      categoryId,
      vendorId,
      minPrice,
      maxPrice,
      isAvailable,
      page = '1',
      limit = '12',
    } = req.query;

    const pageNum = parseInt(String(page), 10) || 1;
    const limitNum = parseInt(String(limit), 10) || 12;
    const skip = (pageNum - 1) * limitNum;

    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: String(search) } },
        { description: { contains: String(search) } },
      ];
    }

    if (categoryId) where.categoryId = String(categoryId);
    if (vendorId) where.vendorId = String(vendorId);
    if (isAvailable !== undefined) where.isAvailable = isAvailable === 'true';

    if (minPrice || maxPrice) {
      where.finalPrice = {};
      if (minPrice) where.finalPrice.gte = parseFloat(String(minPrice));
      if (maxPrice) where.finalPrice.lte = parseFloat(String(maxPrice));
    }

    const total = await prisma.product.count({ where });
    const productsRaw = await prisma.product.findMany({
      where,
      include: {
        vendor: { select: { id: true, storeName: true, slug: true, logo: true, rating: true } },
        category: { select: { id: true, name: true, slug: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limitNum,
    });

    const products = productsRaw.map((p) => ({
      ...p,
      images: typeof p.images === 'string' ? JSON.parse(p.images) : p.images,
    }));

    res.json({
      success: true,
      data: {
        products,
        pagination: {
          total,
          page: pageNum,
          limit: limitNum,
          pages: Math.ceil(total / limitNum),
        },
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Public: Get single product by ID
export const getProductById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        vendor: { select: { id: true, storeName: true, slug: true, logo: true, rating: true, address: true } },
        category: true,
        inventory: true,
      },
    });

    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    res.json({
      success: true,
      data: {
        ...product,
        images: typeof product.images === 'string' ? JSON.parse(product.images) : product.images,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Vendor/Admin: Create product
export const createProduct = async (req: AuthRequest, res: Response) => {
  try {
    const validated = productCreateSchema.parse(req.body);

    let vendorId = req.body.vendorId;
    if (req.user?.role === 'VENDOR') {
      const vendor = await prisma.vendor.findUnique({ where: { userId: req.user.id } });
      if (!vendor) return res.status(404).json({ success: false, error: 'Vendor profile not found' });
      vendorId = vendor.id;
    }

    const finalPrice = Math.round(validated.price * (1 - (validated.discount || 0) / 100));

    const product = await prisma.product.create({
      data: {
        vendorId,
        categoryId: validated.categoryId,
        name: validated.name,
        description: validated.description,
        price: validated.price,
        discount: validated.discount || 0,
        finalPrice,
        stock: validated.stock,
        unit: validated.unit,
        images: JSON.stringify(validated.images),
        isAvailable: validated.isAvailable ?? true,
      },
    });

    await prisma.inventory.create({
      data: {
        productId: product.id,
        quantity: validated.stock,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: {
        ...product,
        images: typeof product.images === 'string' ? JSON.parse(product.images) : product.images,
      },
    });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Vendor/Admin: Update product
export const updateProduct = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const validated = productUpdateSchema.parse(req.body);

    const existingProduct = await prisma.product.findUnique({ where: { id } });
    if (!existingProduct) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    if (req.user?.role === 'VENDOR') {
      const vendor = await prisma.vendor.findUnique({ where: { userId: req.user.id } });
      if (!vendor || existingProduct.vendorId !== vendor.id) {
        return res.status(403).json({ success: false, error: 'Forbidden: You can only edit your own products.' });
      }
    }

    const price = validated.price ?? existingProduct.price;
    const discount = validated.discount ?? existingProduct.discount;
    const finalPrice = Math.round(price * (1 - discount / 100));

    const updateData: any = { ...validated, finalPrice };
    if (validated.images) {
      updateData.images = JSON.stringify(validated.images);
    }

    const updated = await prisma.product.update({
      where: { id },
      data: updateData,
    });

    if (validated.stock !== undefined) {
      await prisma.inventory.upsert({
        where: { productId: id },
        create: { productId: id, quantity: validated.stock },
        update: { quantity: validated.stock },
      });
    }

    res.json({
      success: true,
      message: 'Product updated',
      data: {
        ...updated,
        images: typeof updated.images === 'string' ? JSON.parse(updated.images) : updated.images,
      },
    });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Vendor/Admin: Delete product
export const deleteProduct = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const existingProduct = await prisma.product.findUnique({ where: { id } });
    if (!existingProduct) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    if (req.user?.role === 'VENDOR') {
      const vendor = await prisma.vendor.findUnique({ where: { userId: req.user.id } });
      if (!vendor || existingProduct.vendorId !== vendor.id) {
        return res.status(403).json({ success: false, error: 'Forbidden' });
      }
    }

    await prisma.product.delete({ where: { id } });

    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
