import express from 'express';
import { Item } from '../models/Item.js';
import { ExchangeRequest } from '../models/ExchangeRequest.js';
import { Notification } from '../models/Notification.js';
import { protect } from '../middleware/auth.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();

router.post(
  '/',
  protect,
  asyncHandler(async (req, res) => {
    const item = await Item.findById(req.body.item);
    if (!item) throw new AppError('Item not found', 404);
    if (item.owner.equals(req.user._id))
      throw new AppError('You cannot request your own item', 403);
    if (item.status !== 'Available') throw new AppError('This item is not available', 409);
    const duplicate = await ExchangeRequest.findOne({
      item: item._id,
      requester: req.user._id,
      status: { $in: ['Pending', 'Accepted'] },
    });
    if (duplicate) throw new AppError('You already have an active request for this item', 409);
    const request = await ExchangeRequest.create({
      item: item._id,
      requester: req.user._id,
      owner: item.owner,
      message: req.body.message || '',
    });
    await Notification.create({
      recipient: item.owner,
      type: 'NEW_REQUEST',
      title: 'New reuse request',
      message: `${req.user.name} requested "${item.name}"`,
      relatedRequest: request._id,
    });
    res.status(201).json({ success: true, message: 'Request submitted', data: request });
  }),
);

router.get(
  '/mine',
  protect,
  asyncHandler(async (req, res) => {
    const requests = await ExchangeRequest.find({ requester: req.user._id })
      .populate('item')
      .populate('owner', 'name rollNumber department course year')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: requests });
  }),
);

router.get(
  '/incoming',
  protect,
  asyncHandler(async (req, res) => {
    const requests = await ExchangeRequest.find({ owner: req.user._id })
      .populate('item')
      .populate('requester', 'name email rollNumber department course year')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: requests });
  }),
);

router.patch(
  '/:id/status',
  protect,
  asyncHandler(async (req, res) => {
    const request = await ExchangeRequest.findById(req.params.id).populate('item');
    if (!request) throw new AppError('Request not found', 404);
    const isOwner = request.owner.equals(req.user._id);
    const isRequester = request.requester.equals(req.user._id);
    const nextStatus = req.body.status;

    if (['Accepted', 'Rejected'].includes(nextStatus)) {
      if (!isOwner) throw new AppError('Only the item owner can respond', 403);
      if (request.status !== 'Pending')
        throw new AppError('This request has already been processed', 409);
      if (nextStatus === 'Accepted') {
        const item = await Item.findOne({ _id: request.item._id, status: 'Available' });
        if (!item) throw new AppError('The item is no longer available', 409);
        const accepted = await ExchangeRequest.findOne({
          item: item._id,
          status: 'Accepted',
          _id: { $ne: request._id },
        });
        if (accepted) throw new AppError('This item already has an accepted request', 409);
        item.status = 'Reserved';
        await item.save();
      }
      request.status = nextStatus;
      await request.save();
      await Notification.create({
        recipient: request.requester,
        type: nextStatus === 'Accepted' ? 'REQUEST_ACCEPTED' : 'REQUEST_REJECTED',
        title: `Request ${nextStatus.toLowerCase()}`,
        message: `Your request for "${request.item.name}" was ${nextStatus.toLowerCase()}`,
        relatedRequest: request._id,
      });
    } else if (nextStatus === 'Cancelled') {
      if (!isRequester) throw new AppError('Only the requester can cancel', 403);
      if (!['Pending', 'Accepted'].includes(request.status))
        throw new AppError('This request cannot be cancelled', 409);
      request.status = 'Cancelled';
      await request.save();
    } else if (nextStatus === 'Completed') {
      if (!isOwner) throw new AppError('Only the item owner can complete the exchange', 403);
      if (request.status !== 'Accepted')
        throw new AppError('Only accepted requests can be completed', 409);
      request.status = 'Completed';
      await request.save();
      await Item.updateOne({ _id: request.item._id }, { status: 'Completed' });
      await Notification.create({
        recipient: request.requester,
        type: 'EXCHANGE_COMPLETED',
        title: 'Exchange completed',
        message: `Your reuse exchange for "${request.item.name}" is complete`,
        relatedRequest: request._id,
      });
    } else {
      throw new AppError('Invalid request status', 400);
    }
    res.json({ success: true, message: 'Request status updated', data: request });
  }),
);

export default router;
