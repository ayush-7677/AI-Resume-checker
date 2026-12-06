import express from "express";
import mongoose from "mongoose";
import { Analysis } from "../models/Analysis.js";
import { Resume } from "../models/Resume.js";
import { ResumeVersion } from "../models/ResumeVersion.js";
import { protect } from "../middleware/auth.js";
import { aiLimiter } from "../middleware/rateLimiter.js";
import { validate } from "../middleware/validate.js";
import { analyzeResumeWithGemini } from "../services/gemini.service.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createAnalysisSchema } from "../utils/schemas.js";

const router = express.Router();

router.use(protect);

router.post(
  "/",
  aiLimiter,
  validate(createAnalysisSchema),
  asyncHandler(async (req, res) => {
    const { resumeId, versionId, targetRole: requestedRole } = req.body;

    const [resume, version] = await Promise.all([
      Resume.findOne({ _id: resumeId, userId: req.user._id }),
      ResumeVersion.findOne({ _id: versionId, userId: req.user._id }),
    ]);

    if (!resume) throw new AppError("Resume not found.", 404);
    if (!version || String(version.resumeId) !== String(resume._id)) {
      throw new AppError("Version not found for this resume.", 404);
    }

    const targetRole =
      requestedRole?.trim() ||
      req.user.targetRoleDefault?.trim() ||
      "General Software / Tech";

    const result = await analyzeResumeWithGemini({
      structuredData: version.structuredData,
      rawText: version.rawText,
      targetRole,
    });

    const analysis = await Analysis.create({
      resumeId: resume._id,
      versionId: version._id,
      userId: req.user._id,
      targetRole,
      ...result,
    });

    if (String(resume.latestVersionId) === String(version._id)) {
      resume.latestScore = analysis.overallScore;
      await resume.save();
    }

    res.status(201).json({ analysis });
  }),
);

router.get(
  "/version/:versionId",
  asyncHandler(async (req, res) => {
    const { versionId } = req.params;
    if (!mongoose.isValidObjectId(versionId)) {
      throw new AppError("Invalid version id.", 400);
    }

    const version = await ResumeVersion.findOne({
      _id: versionId,
      userId: req.user._id,
    });
    if (!version) throw new AppError("Version not found.", 404);

    const analyses = await Analysis.find({ versionId, userId: req.user._id }).sort({
      createdAt: -1,
    });

    res.json({ analyses });
  }),
);

export default router;
