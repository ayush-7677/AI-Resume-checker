import mongoose from "mongoose";

const issueSchema = new mongoose.Schema(
  {
    severity: {
      type: String,
      enum: ["high", "medium", "low"],
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String, required: true },
    fix: { type: String, required: true },
  },
  { _id: false },
);

const strengthSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    evidence: { type: String, required: true },
  },
  { _id: false },
);

const keywordSchema = new mongoose.Schema(
  {
    present: { type: [String], default: [] },
    missing: { type: [String], default: [] },
  },
  { _id: false },
);

const bulletRewriteSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    section: {
      type: String,
      enum: ["experience", "projects"],
      required: true,
    },
    entryIndex: { type: Number, required: true, min: 0 },
    bulletIndex: { type: Number, required: true, min: 0 },
    original: { type: String, default: "" },
    rewritten: { type: String, required: true },
    rationale: { type: String, default: "" },
  },
  { _id: false },
);

const analysisSchema = new mongoose.Schema(
  {
    resumeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
      index: true,
    },
    versionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ResumeVersion",
      required: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    targetRole: {
      type: String,
      default: "General Software / Tech",
      trim: true,
    },
    overallScore: {
      type: Number,
      min: 0,
      max: 100,
      required: true,
    },
    dimensions: {
      keywords: { type: Number, min: 0, max: 25, required: true },
      formatting: { type: Number, min: 0, max: 25, required: true },
      impact: { type: Number, min: 0, max: 25, required: true },
      clarity: { type: Number, min: 0, max: 25, required: true },
    },
    verdict: { type: String, required: true },
    issues: { type: [issueSchema], default: [] },
    strengths: { type: [strengthSchema], default: [] },
    keywords: { type: keywordSchema, default: () => ({}) },
    bulletRewrites: { type: [bulletRewriteSchema], default: [] },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  },
);

analysisSchema.index({ userId: 1, createdAt: -1 });
analysisSchema.index({ versionId: 1, createdAt: -1 });

export const Analysis = mongoose.model("Analysis", analysisSchema);
