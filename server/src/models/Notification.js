import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: {
      type: String,
      enum: ['NEW_REQUEST', 'REQUEST_ACCEPTED', 'REQUEST_REJECTED', 'EXCHANGE_COMPLETED'],
      required: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    relatedRequest: { type: mongoose.Schema.Types.ObjectId, ref: 'ExchangeRequest' },
  },
  { timestamps: true },
);

export const Notification = mongoose.model('Notification', notificationSchema);
