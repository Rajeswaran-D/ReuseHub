import express from 'express';
import { Item } from '../models/Item.js';
import { ExchangeRequest } from '../models/ExchangeRequest.js';
import { User } from '../models/User.js';
import { protect } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();

router.get(
  '/',
  protect,
  asyncHandler(async (req, res) => {
    const [totalListings, availableItems, incoming, outgoing, successful] = await Promise.all([
      Item.countDocuments({ owner: req.user._id }),
      Item.countDocuments({ owner: req.user._id, status: 'Available' }),
      ExchangeRequest.countDocuments({ owner: req.user._id, status: 'Pending' }),
      ExchangeRequest.countDocuments({ requester: req.user._id }),
      ExchangeRequest.countDocuments({
        $or: [{ owner: req.user._id }, { requester: req.user._id }],
        status: 'Completed',
      }),
    ]);
    const recent = await ExchangeRequest.find({
      $or: [{ owner: req.user._id }, { requester: req.user._id }],
    })
      .populate('item', 'name')
      .sort({ updatedAt: -1 })
      .limit(5);
    res.json({
      success: true,
      data: {
        totalListings,
        availableItems,
        incomingRequests: incoming,
        outgoingRequests: outgoing,
        successfulExchanges: successful,
        recentActivity: recent,
      },
    });
  }),
);

router.get(
  '/impact',
  asyncHandler(async (req, res) => {
    const [completed, donated, exchanges, contributingUsers] = await Promise.all([
      ExchangeRequest.countDocuments({ status: 'Completed' }),
      Item.countDocuments({ status: 'Completed', listingType: 'Donation' }),
      ExchangeRequest.countDocuments({ status: 'Completed' }),
      User.countDocuments({}),
    ]);
    res.json({
      success: true,
      data: {
        completedTransactions: completed,
        donatedItems: donated,
        successfulExchanges: exchanges,
        contributingUsers,
        estimatedWasteAvoidedKg: completed * 2.5,
        assumption: 'Estimate assumes 2.5 kg per completed reuse transaction.',
      },
    });
  }),
);

export default router;
