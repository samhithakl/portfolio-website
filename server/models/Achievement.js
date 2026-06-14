import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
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
    category: {
      type: String,
      enum: ['academic', 'professional', 'competition', 'award', 'certification', 'other'],
      required: true,
    },
    date: Date,
    issuer: String,
    image: String,
    credentialLink: String,
  },
  { timestamps: true }
);

export default mongoose.model('Achievement', achievementSchema);
