import mongoose from "mongoose";

const choiceSchema = new mongoose.Schema(
  {
    step: { type: String, required: true },
    choice: { type: String, required: true },
    points: { type: Number, required: true },
  },
  { _id: false }
);

const simulationResultSchema = new mongoose.Schema(
  {
    companyName: { type: String, default: "شركة تجريبية", trim: true },
    productCategory: { type: String, required: true, trim: true },
    score: { type: Number, required: true, min: 0, max: 100 },
    readinessLabel: { type: String, required: true, trim: true },
    choices: { type: [choiceSchema], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model("SimulationResult", simulationResultSchema);
