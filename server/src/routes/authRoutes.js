import express from 'express';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { User } from '../models/User.js';
import { protect } from '../middleware/auth.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();
const tokenFor = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    throw new AppError(
      'Validation failed',
      400,
      errors.array().map((e) => e.msg),
    );
  next();
};

router.post(
  '/register',
  [
    body('name').trim().notEmpty().isLength({ max: 80 }),
    body('email').trim().isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }),
  ],
  validate,
  asyncHandler(async (req, res) => {
    const existing = await User.findOne({ email: req.body.email });
    if (existing) throw new AppError('Email already registered', 409);
    const user = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
      rollNumber: req.body.rollNumber || '',
      department: req.body.department || '',
      course: req.body.course || '',
      year: req.body.year || '',
      phone: req.body.phone || '',
    });
    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        token: tokenFor(user),
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          rollNumber: user.rollNumber,
          department: user.department,
          course: user.course,
          year: user.year,
          phone: user.phone,
        },
      },
    });
  }),
);

router.post(
  '/login',
  [body('email').trim().isEmail().normalizeEmail(), body('password').notEmpty()],
  validate,
  asyncHandler(async (req, res) => {
    const email = String(req.body.email).trim().toLowerCase();
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(req.body.password)))
      throw new AppError('Invalid email or password', 401);
    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token: tokenFor(user),
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          rollNumber: user.rollNumber,
          department: user.department,
          course: user.course,
          year: user.year,
          phone: user.phone,
        },
      },
    });
  }),
);

router.get(
  '/me',
  protect,
  asyncHandler(async (req, res) => {
    res.json({ success: true, data: req.user });
  }),
);

router.patch(
  '/profile',
  protect,
  asyncHandler(async (req, res) => {
    const allowed = ['name', 'rollNumber', 'department', 'course', 'year', 'phone', 'avatar'];
    for (const key of Object.keys(req.body)) if (!allowed.includes(key)) delete req.body[key];
    Object.assign(req.user, req.body);
    await req.user.save();
    res.json({ success: true, message: 'Profile updated', data: req.user });
  }),
);

export default router;
