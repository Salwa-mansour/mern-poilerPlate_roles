import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: {
      type: String,
      unique: true,
      sparse: true, // Allows null/missing values while keeping the unique constraint intact
      trim: true,
    },
    password: {
      type: String, // Hashed password (optional for OAuth users)
      default: null,
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  }
);

const User = mongoose.model('User', userSchema);

export default User;