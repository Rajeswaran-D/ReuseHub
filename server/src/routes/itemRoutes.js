import express from 'express';
import { Item } from '../models/Item.js';
import { Report } from '../models/Report.js';
import { protect } from '../middleware/auth.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 12, 1), 50);
    const filter = { status: { $ne: 'Unavailable' } };
    if (req.query.search) filter.$text = { $search: req.query.search };
    for (const key of ['category', 'condition', 'listingType'])
      if (req.query[key]) filter[key] = req.query[key];
    const sort =
      req.query.sort === 'priceLow'
        ? { price: 1 }
        : req.query.sort === 'priceHigh'
          ? { price: -1 }
          : req.query.sort === 'name'
            ? { name: 1 }
            : { createdAt: -1 };
    const [items, total] = await Promise.all([
      Item.find(filter)
        .populate('owner', 'name rollNumber department course year')
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit),
      Item.countDocuments(filter),
    ]);
    res.json({
      success: true,
      data: { items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } },
    });
  }),
);

router.get(
  '/mine',
  protect,
  asyncHandler(async (req, res) => {
    const items = await Item.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: items });
  }),
);

router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const item = await Item.findById(req.params.id).populate(
      'owner',
      'name rollNumber department course year phone avatar',
    );
    if (!item) throw new AppError('Item not found', 404);
    res.json({ success: true, data: item });
  }),
);

router.post(
  '/',
  protect,
  asyncHandler(async (req, res) => {
    const item = await Item.create({ ...req.body, owner: req.user._id });
    res.status(201).json({ success: true, message: 'Item created successfully', data: item });
  }),
);

router.patch(
  '/:id',
  protect,
  asyncHandler(async (req, res) => {
    const item = await Item.findById(req.params.id);
    if (!item) throw new AppError('Item not found', 404);
    if (!item.owner.equals(req.user._id) && req.user.role !== 'Admin')
      throw new AppError('You can only edit your own listings', 403);
    const allowed = [
      'name',
      'description',
      'category',
      'condition',
      'listingType',
      'price',
      'imageUrl',
      'status',
    ];
    for (const key of allowed) if (req.body[key] !== undefined) item[key] = req.body[key];
    await item.save();
    res.json({ success: true, message: 'Item updated', data: item });
  }),
);

router.delete(
  '/:id',
  protect,
  asyncHandler(async (req, res) => {
    const item = await Item.findById(req.params.id);
    if (!item) throw new AppError('Item not found', 404);
    if (!item.owner.equals(req.user._id) && req.user.role !== 'Admin')
      throw new AppError('You can only delete your own listings', 403);
    await item.deleteOne();
    res.json({ success: true, message: 'Item deleted', data: {} });
  }),
);

router.post(
  '/:id/reports',
  protect,
  asyncHandler(async (req, res) => {
    if (!req.body.reason) throw new AppError('A reason is required', 400);
    await Report.create({ reporter: req.user._id, item: req.params.id, reason: req.body.reason });
    res.status(201).json({ success: true, message: 'Report submitted', data: {} });
  }),
);

export default router;
