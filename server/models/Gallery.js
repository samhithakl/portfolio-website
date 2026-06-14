import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    image: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['project', 'event', 'achievement', 'activity', 'other'],
      required: true,
    },
    featured: Boolean,
  },
  { timestamps: true }
);

export default mongoose.model('Gallery', gallerySchema);
