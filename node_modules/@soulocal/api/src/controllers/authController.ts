import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { registerSchema, loginSchema } from '@soulocal/shared';
import { AuthRequest } from '../middleware/authMiddleware';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'soulocal_jwt_super_secret_key_2026_hyperlocal_marketplace';
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET || 'soulocal_refresh_super_secret_key_2026';

export const register = async (req: AuthRequest, res: Response) => {
  try {
    const validatedData = registerSchema.parse(req.body);

    if (validatedData.role === 'ADMIN') {
      return res.status(403).json({ success: false, error: 'Admin registration is forbidden.' });
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email: validatedData.email }, { phone: validatedData.phone }],
      },
    });

    if (existingUser) {
      return res.status(400).json({ success: false, error: 'Email or phone already registered' });
    }

    const passwordHash = await bcrypt.hash(validatedData.password, 10);

    const user = await prisma.user.create({
      data: {
        email: validatedData.email,
        phone: validatedData.phone,
        passwordHash,
        name: validatedData.name,
        role: validatedData.role as any,
      },
    });

    if (validatedData.role === 'CUSTOMER') {
      await prisma.customerProfile.create({
        data: {
          userId: user.id,
          defaultAddress: validatedData.address || 'Chennai, Tamil Nadu',
        },
      });
    } else if (validatedData.role === 'VENDOR') {
      const defaultZone = await prisma.deliveryZone.findFirst();
      await prisma.vendor.create({
        data: {
          userId: user.id,
          storeName: validatedData.storeName || `${user.name}'s Store`,
          slug: (validatedData.storeName || user.name).toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Date.now().toString().slice(-4),
          address: validatedData.address || 'Anna Nagar, Chennai',
          zoneId: defaultZone?.id,
        },
      });
    } else if (validatedData.role === 'DRIVER') {
      const defaultZone = await prisma.deliveryZone.findFirst();
      await prisma.driverProfile.create({
        data: {
          userId: user.id,
          vehicleType: validatedData.vehicleType || 'Scooter',
          vehicleNumber: validatedData.vehicleNumber || 'TN-01-AB-1234',
          licenseNumber: validatedData.licenseNumber || 'DL-' + Date.now().toString().slice(-8),
          zoneId: defaultZone?.id,
        },
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const refreshToken = jwt.sign({ id: user.id }, REFRESH_SECRET, { expiresIn: '30d' });

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        token,
        refreshToken,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          phone: user.phone,
        },
      },
    });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message || 'Registration failed' });
  }
};

export const login = async (req: AuthRequest, res: Response) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        customerProfile: true,
        vendor: true,
        driverProfile: true,
      },
    });

    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    }

    if (!user.isActive) {
      return res.status(403).json({ success: false, error: 'Account is suspended or inactive.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const refreshToken = jwt.sign({ id: user.id }, REFRESH_SECRET, { expiresIn: '30d' });

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        refreshToken,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          phone: user.phone,
          avatarUrl: user.avatarUrl,
          customerProfile: user.customerProfile,
          vendor: user.vendor,
          driverProfile: user.driverProfile,
        },
      },
    });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message || 'Login failed' });
  }
};

export const refresh = async (req: AuthRequest, res: Response) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ success: false, error: 'Refresh token required' });
    }

    const decoded = jwt.verify(refreshToken, REFRESH_SECRET) as any;
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });

    if (!user || !user.isActive) {
      return res.status(403).json({ success: false, error: 'Invalid refresh token' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ success: true, data: { token } });
  } catch (err) {
    res.status(403).json({ success: false, error: 'Invalid or expired refresh token' });
  }
};

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Not authenticated' });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        customerProfile: true,
        vendor: true,
        driverProfile: true,
      },
    });

    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        phone: user.phone,
        avatarUrl: user.avatarUrl,
        customerProfile: user.customerProfile,
        vendor: user.vendor,
        driverProfile: user.driverProfile,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
