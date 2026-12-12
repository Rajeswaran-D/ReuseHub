import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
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
    condition: { type: String, required: true, enum: ['Like New', 'Good', 'Fair'] },
    listingType: { type: String, required: true, enum: ['Donation', 'Exchange', 'Selling'] },
    price: { type: Number, min: 0, default: 0 },
    imageUrl: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Available', 'Reserved', 'Completed', 'Unavailable'],
      default: 'Available',
      index: true,
    },
  },
  { timestamps: true },
);

itemSchema.index({ name: 'text', description: 'text' });
itemSchema.index({ category: 1, condition: 1, listingType: 1 });

export const Item = mongoose.model('Item', itemSchema);
