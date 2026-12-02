import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    reviewerName: { type: String, default: "زائر أكاديمي", trim: true },
    role: { type: String, required: true, trim: true },
    comment: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Feedback", feedbackSchema);
