import express from "express";
import mongoose from "mongoose";
import SimulationResult from "../models/SimulationResult.js";
import Feedback from "../models/Feedback.js";

const router = express.Router();

router.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    dbConnected: mongoose.connection.readyState === 1,
    timestamp: new Date().toISOString(),
  });
});

router.get("/simulations/summary", async (_req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ totalSimulations: 0, averageScore: 0, latest: [] });
    }

    const totalSimulations = await SimulationResult.countDocuments();
    const avgAgg = await SimulationResult.aggregate([
      { $group: { _id: null, avgScore: { $avg: "$score" } } },
    ]);
    const latest = await SimulationResult.find()
      .sort({ createdAt: -1 })
      .limit(8)
      .lean();

    res.json({
      totalSimulations,
      averageScore: avgAgg[0]?.avgScore ? Math.round(avgAgg[0].avgScore) : 0,
      latest,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch simulation summary", details: err.message });
  }
});

router.post("/simulations", async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: "MongoDB is not connected" });
    }

    const {
      companyName,
      productCategory,
      dealValue,
      incoterm,
      landedCost,
      expectedLoss,
      score,
      readinessLabel,
      choices,
    } = req.body;

    const record = await SimulationResult.create({
      companyName,
      productCategory,
      dealValue,
      incoterm,
      landedCost,
      expectedLoss,
      score,
      readinessLabel,
      choices,
    });

    const totalCount = await SimulationResult.countDocuments();
    const lowerCount = await SimulationResult.countDocuments({ score: { $lt: score } });
    const percentileBetterThan =
      totalCount > 1 ? Math.round((lowerCount / (totalCount - 1)) * 100) : 100;

    res.status(201).json({
      ...record.toObject(),
      percentileBetterThan,
    });
  } catch (err) {
    res.status(400).json({ error: "Invalid simulation payload", details: err.message });
  }
});

router.get("/feedback", async (_req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json([]);
    }
    const entries = await Feedback.find().sort({ createdAt: -1 }).limit(15).lean();
    res.json(entries);
  } catch (err) {
    res.status(500).json({ error: "Failed to load feedback", details: err.message });
  }
});

router.post("/feedback", async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: "MongoDB is not connected" });
    }

    const { reviewerName, role, rating, comment } = req.body;
    const entry = await Feedback.create({ reviewerName, role, rating, comment });
    res.status(201).json(entry);
  } catch (err) {
    res.status(400).json({ error: "Invalid feedback payload", details: err.message });
  }
});

export default router;
