import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ['User', 'Admin'], default: 'User' },
    rollNumber: { type: String, trim: true, uppercase: true, maxlength: 30, default: '' },
    department: { type: String, trim: true, maxlength: 80, default: '' },
    course: { type: String, trim: true, maxlength: 80, default: '' },
    year: { type: String, trim: true, maxlength: 30, default: '' },
    phone: { type: String, trim: true, maxlength: 20, default: '' },
    avatar: { type: String, default: '' },
  },
  { timestamps: true },
);

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

export const User = mongoose.model('User', userSchema);
