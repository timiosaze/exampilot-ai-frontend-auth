import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    fullName: String,
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: String,
    phone: {
      type: String,
      default: "",
    },
    lastLogin: {
      type: Date,
      default: null,
    },
    isVerified: { type: Boolean, default: false },
    verificationToken: String,
    verificationTokenExpiresAt: Date,
    resetPasswordToken: String,
    resetPasswordTokenExpiresAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
