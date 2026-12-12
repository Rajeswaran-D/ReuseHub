import mongoose from 'mongoose';

const exchangeRequestSchema = new mongoose.Schema(
  {
    item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true, index: true },
    requester: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    message: { type: String, trim: true, maxlength: 1000, default: '' },
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Rejected', 'Cancelled', 'Completed'],
      default: 'Pending',
      index: true,
    },
  },
  { timestamps: true },
);

exchangeRequestSchema.index({ item: 1, requester: 1, status: 1 });

export const ExchangeRequest = mongoose.model('ExchangeRequest', exchangeRequestSchema);
