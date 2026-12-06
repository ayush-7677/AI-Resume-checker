import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { AppError } from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const protect = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    throw new AppError("Not authenticated. Please log in to continue.", 401);
  }

  let payload;
  try {
    payload = jwt.verify(token, env.JWT_SECRET);
  } catch {
    throw new AppError("Your session has expired. Please log in again.", 401);
  }

  const user = await User.findById(payload.sub).select("-passwordHash");
  if (!user) {
    throw new AppError("The account linked to this session no longer exists.", 401);
  }

  req.user = user;
  next();
});
