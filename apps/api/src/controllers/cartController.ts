import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/authMiddleware';
import { cartItemSchema, DEFAULT_DELIVERY_FEE } from '@soulocal/shared';

const prisma = new PrismaClient();

export const getCart = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;

    const cartItemsRaw = await prisma.cartItem.findMany({
      where: { userId },
      include: {
        product: {
          include: {
            vendor: { select: { id: true, storeName: true } },
          },
        },
      },
    });

    const items = cartItemsRaw.map((ci) => ({
      id: ci.id,
      userId: ci.userId,
      productId: ci.productId,
      quantity: ci.quantity,
      product: {
        ...ci.product,
        images: typeof ci.product.images === 'string' ? JSON.parse(ci.product.images) : ci.product.images,
      },
    }));

    const subtotal = items.reduce((acc, item) => acc + item.product.finalPrice * item.quantity, 0);
    const deliveryFee = items.length > 0 ? DEFAULT_DELIVERY_FEE : 0;
    const total = subtotal + deliveryFee;

    res.json({
      success: true,
      data: {
        items,
        summary: {
          itemCount: items.length,
          subtotal,
          deliveryFee,
          total,
        },
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const addCartItem = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const { productId, quantity } = cartItemSchema.parse(req.body);

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product || !product.isAvailable) {
      return res.status(400).json({ success: false, error: 'Product is currently unavailable' });
    }

    if (quantity > product.stock) {
      return res.status(400).json({ success: false, error: `Only ${product.stock} units available in stock.` });
    }

    const existingCartItem = await prisma.cartItem.findUnique({
      where: {
        userId_productId: { userId, productId },
      },
    });

    let cartItem;
    if (existingCartItem) {
      const newQty = existingCartItem.quantity + quantity;
      if (newQty > product.stock) {
        return res.status(400).json({ success: false, error: `Cannot add more than available stock (${product.stock}).` });
      }

      cartItem = await prisma.cartItem.update({
        where: { id: existingCartItem.id },
        data: { quantity: newQty },
      });
    } else {
      cartItem = await prisma.cartItem.create({
        data: { userId, productId, quantity },
      });
    }

    res.json({ success: true, message: 'Item added to cart', data: cartItem });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export const updateCartItem = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;
    const userId = req.user!.id;

    if (!quantity || quantity <= 0) {
      await prisma.cartItem.deleteMany({ where: { id, userId } });
      return res.json({ success: true, message: 'Item removed from cart' });
    }

    const cartItem = await prisma.cartItem.findFirst({
      where: { id, userId },
      include: { product: true },
    });

    if (!cartItem) {
      return res.status(404).json({ success: false, error: 'Cart item not found' });
    }

    if (quantity > cartItem.product.stock) {
      return res.status(400).json({ success: false, error: `Stock limit reached (${cartItem.product.stock} max)` });
    }

    const updated = await prisma.cartItem.update({
      where: { id },
      data: { quantity },
    });

    res.json({ success: true, data: updated });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export const removeCartItem = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    await prisma.cartItem.deleteMany({ where: { id, userId } });
    res.json({ success: true, message: 'Cart item removed' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const clearCart = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    await prisma.cartItem.deleteMany({ where: { userId } });
    res.json({ success: true, message: 'Cart cleared successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
