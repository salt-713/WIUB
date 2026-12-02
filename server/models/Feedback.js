import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    reviewerName: {
      type: String,
      default: "مشارك في المناقشة",
      trim: true,
    },
    role: {
      type: String,
      default: "طالب / باحث",
      trim: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1200,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Feedback", feedbackSchema);
