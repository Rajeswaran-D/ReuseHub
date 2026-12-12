import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
    reason: { type: String, required: true, trim: true, maxlength: 500 },
    status: { type: String, enum: ['Open', 'Reviewed', 'Dismissed'], default: 'Open' },
  },
  { timestamps: true },
);

export const Report = mongoose.model('Report', reportSchema);
