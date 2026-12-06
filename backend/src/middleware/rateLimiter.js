import rateLimit from "express-rate-limit";
import { ipKeyGenerator } from "express-rate-limit";

const baseOptions = {
  standardHeaders: "draft-8",
  legacyHeaders: false,
};

export const authLimiter = rateLimit({
  ...baseOptions,
  windowMs: 15 * 60 * 1000,
  limit: 15,
  handler: (_req, res) => {
    res.status(429).json({
      message: "Too many authentication attempts. Please try again in 15 minutes.",
    });
  },
});

export const aiLimiter = rateLimit({
  ...baseOptions,
  windowMs: 15 * 60 * 1000,
  limit: 10,
  keyGenerator: (req) => req.user?._id?.toString() || ipKeyGenerator(req.ip),
  handler: (_req, res) => {
    res.status(429).json({
      message: "AI request limit reached. Please wait a few minutes and try again.",
    });
  },
});
