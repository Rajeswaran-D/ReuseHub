import express from 'express';
import { User } from '../models/User.js';
import { Item } from '../models/Item.js';
import { Report } from '../models/Report.js';
import { ExchangeRequest } from '../models/ExchangeRequest.js';
import { protect, requireAdmin } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();
router.use(protect, requireAdmin);

router.get(
  '/stats',
  asyncHandler(async (req, res) => {
    const [users, listings, completed, reports] = await Promise.all([
      User.countDocuments({}),
      Item.countDocuments({}),
      ExchangeRequest.countDocuments({ status: 'Completed' }),
      Report.countDocuments({ status: 'Open' }),
    ]);
    res.json({ success: true, data: { users, listings, completed, openReports: reports } });
  }),
);
router.get(
  '/users',
  asyncHandler(async (req, res) => {
    res.json({
      success: true,
      data: await User.find().select('-password').sort({ createdAt: -1 }),
    });
  }),
);
router.get(
  '/items',
  asyncHandler(async (req, res) => {
    res.json({
      success: true,
      data: await Item.find().populate('owner', 'name email').sort({ createdAt: -1 }),
    });
  }),
);
router.get(
  '/reports',
  asyncHandler(async (req, res) => {
    res.json({
      success: true,
      data: await Report.find()
        .populate('reporter', 'name email')
        .populate('item')
        .sort({ createdAt: -1 }),
    });
  }),
);
router.patch(
  '/reports/:id',
  asyncHandler(async (req, res) => {
    await Report.updateOne({ _id: req.params.id }, { status: req.body.status });
    res.json({ success: true, message: 'Report updated', data: {} });
  }),
);

export default router;
