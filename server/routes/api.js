import { Router } from "express";
import SimulationResult from "../models/SimulationResult.js";
import Feedback from "../models/Feedback.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "b2b-alibaba-research-api" });
});

router.post("/simulations", async (req, res) => {
  try {
    const { companyName, productCategory, score, readinessLabel, choices } = req.body;

    if (typeof score !== "number" || !productCategory || !readinessLabel) {
      return res.status(400).json({ message: "بيانات المحاكاة غير مكتملة." });
    }

    const created = await SimulationResult.create({
      companyName,
      productCategory,
      score,
      readinessLabel,
      choices: Array.isArray(choices) ? choices : [],
    });

    const totalSimulations = await SimulationResult.countDocuments();
    const lowerCount = await SimulationResult.countDocuments({ score: { $lt: score } });
    const percentileBetterThan =
      totalSimulations > 1 ? Math.round((lowerCount / totalSimulations) * 100) : 75;

    return res.status(201).json({
      id: created._id,
      score: created.score,
      totalSimulations,
      percentileBetterThan,
    });
  } catch (err) {
    console.error("Error saving simulation:", err);
    return res.status(500).json({ message: "خطأ في حفظ نتيجة المحاكاة." });
  }
});

router.get("/simulations/summary", async (_req, res) => {
  try {
    const totalSimulations = await SimulationResult.countDocuments();
    const latest = await SimulationResult.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select("companyName productCategory score readinessLabel createdAt");

    return res.json({ totalSimulations, latest });
  } catch (err) {
    console.error("Error fetching summary:", err);
    return res.status(500).json({ message: "خطأ في جلب ملخص المحاكيات." });
  }
});

router.post("/feedback", async (req, res) => {
  try {
    const { reviewerName, role, comment } = req.body;
    if (!comment || !comment.trim()) {
      return res.status(400).json({ message: "نص الملاحظة مطلوب." });
    }

    const saved = await Feedback.create({
      reviewerName: reviewerName || "زائر أكاديمي",
      role: role || "لجنة المناقشة / دكتور المادة",
      comment: comment.trim(),
    });

    return res.status(201).json({ id: saved._id, message: "تم حفظ الملاحظة." });
  } catch (err) {
    console.error("Error saving feedback:", err);
    return res.status(500).json({ message: "خطأ في حفظ الملاحظة." });
  }
});

export default router;
