import mongoose from 'mongoose';

const communityRequestSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    category: {
      type: String,
      required: true,
      enum: [
        'Books and Education',
        'Electronics',
        'Furniture',
        'Clothing',
        'Household Items',
        'Accessories',
        'Sports Equipment',
        'Other',
      ],
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    status: { type: String, enum: ['Open', 'Fulfilled', 'Cancelled'], default: 'Open' },
  },
  { timestamps: true },
);

export const CommunityRequest = mongoose.model('CommunityRequest', communityRequestSchema);
