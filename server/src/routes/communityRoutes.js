import express from 'express';
import { CommunityRequest } from '../models/CommunityRequest.js';
import { protect } from '../middleware/auth.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const requests = await CommunityRequest.find(
      req.query.category ? { category: req.query.category } : {},
    )
      .populate('user', 'name rollNumber department course year')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: requests });
  }),
);

router.post(
  '/',
  protect,
  asyncHandler(async (req, res) => {
    const request = await CommunityRequest.create({ ...req.body, user: req.user._id });
    res.status(201).json({ success: true, message: 'Community request posted', data: request });
  }),
);

router.patch(
  '/:id/status',
  protect,
  asyncHandler(async (req, res) => {
    const request = await CommunityRequest.findById(req.params.id);
    if (!request) throw new AppError('Community request not found', 404);
    if (!request.user.equals(req.user._id) && req.user.role !== 'Admin')
      throw new AppError('You can only update your own request', 403);
    if (!['Open', 'Fulfilled', 'Cancelled'].includes(req.body.status))
      throw new AppError('Invalid status', 400);
    request.status = req.body.status;
    await request.save();
    res.json({ success: true, message: 'Request updated', data: request });
  }),
);

export default router;
