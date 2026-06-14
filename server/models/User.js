import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    phone: String,
    location: String,
    bio: String,
    profileImage: String,
    about: String,
    socialLinks: {
      github: String,
      linkedin: String,
      twitter: String,
      instagram: String,
      portfolio: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
