import express from "express";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  getDashboard,
  getHistory,
  getInsights,
  getVersions,
} from "../services/analytics.service.js";
import { historyQuerySchema, versionsQuerySchema } from "../utils/schemas.js";

const router = express.Router();

router.use(protect);

router.get(
  "/dashboard",
  asyncHandler(async (req, res) => {
    res.json(await getDashboard(req.user._id));
  }),
);

router.get(
  "/insights",
  asyncHandler(async (req, res) => {
    res.json(await getInsights(req.user._id));
  }),
);

router.get(
  "/versions",
  validate(versionsQuerySchema, "query"),
  asyncHandler(async (req, res) => {
    res.json(await getVersions(req.user._id, req.validatedQuery));
  }),
);

router.get(
  "/history",
  validate(historyQuerySchema, "query"),
  asyncHandler(async (req, res) => {
    res.json(await getHistory({ userId: req.user._id, ...req.validatedQuery }));
  }),
);

export default router;
