import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema(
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
      enum: ['club', 'event', 'certification', 'volunteering', 'hobby', 'other'],
      required: true,
    },
    startDate: Date,
    endDate: Date,
    image: String,
    link: String,
    organization: String,
  },
  { timestamps: true }
);

export default mongoose.model('Activity', activitySchema);
