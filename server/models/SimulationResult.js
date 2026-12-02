import mongoose from "mongoose";

const simulationResultSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      default: "مؤسسة استيراد تجريبية",
      trim: true,
    },
    productCategory: {
      type: String,
      required: true,
      trim: true,
    },
    dealValue: {
      type: Number,
      default: 50000,
    },
    incoterm: {
      type: String,
      default: "FOB",
      trim: true,
    },
    landedCost: {
      type: Number,
      default: 0,
    },
    expectedLoss: {
      type: Number,
      default: 0,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    readinessLabel: {
      type: String,
      required: true,
    },
    choices: [
      {
        step: String,
        choice: String,
        points: Number,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("SimulationResult", simulationResultSchema);
