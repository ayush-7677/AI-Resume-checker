import mongoose from "mongoose";

const subdocOptions = { _id: false };

const basicsSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    location: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    github: { type: String, default: "" },
    website: { type: String, default: "" },
  },
  subdocOptions,
);

const experienceSchema = new mongoose.Schema(
  {
    company: { type: String, default: "" },
    role: { type: String, default: "" },
    location: { type: String, default: "" },
    startDate: { type: String, default: "" },
    endDate: { type: String, default: "" },
    current: { type: Boolean, default: false },
    bullets: { type: [String], default: [] },
  },
  subdocOptions,
);

const educationSchema = new mongoose.Schema(
  {
    institution: { type: String, default: "" },
    degree: { type: String, default: "" },
    field: { type: String, default: "" },
    startDate: { type: String, default: "" },
    endDate: { type: String, default: "" },
    gpa: { type: String, default: "" },
  },
  subdocOptions,
);

const skillGroupSchema = new mongoose.Schema(
  {
    category: { type: String, default: "" },
    items: { type: [String], default: [] },
  },
  subdocOptions,
);

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    description: { type: String, default: "" },
    technologies: { type: [String], default: [] },
    link: { type: String, default: "" },
    bullets: { type: [String], default: [] },
  },
  subdocOptions,
);

const certificationSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    issuer: { type: String, default: "" },
    date: { type: String, default: "" },
  },
  subdocOptions,
);

const languageSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    proficiency: { type: String, default: "" },
  },
  subdocOptions,
);

const structuredDataSchema = new mongoose.Schema(
  {
    basics: { type: basicsSchema, default: () => ({}) },
    summary: { type: String, default: "" },
    experience: { type: [experienceSchema], default: [] },
    education: { type: [educationSchema], default: [] },
    skills: { type: [skillGroupSchema], default: [] },
    projects: { type: [projectSchema], default: [] },
    certifications: { type: [certificationSchema], default: [] },
    languages: { type: [languageSchema], default: [] },
    interests: { type: [String], default: [] },
  },
  subdocOptions,
);

const resumeVersionSchema = new mongoose.Schema(
  {
    resumeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    versionNumber: {
      type: Number,
      required: true,
      min: 1,
    },
    parentVersionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ResumeVersion",
      default: null,
    },
    source: {
      type: String,
      enum: ["upload", "ai_rewrite"],
      required: true,
    },
    appliedRewriteIds: {
      type: [String],
      default: [],
    },
    rawText: {
      type: String,
      required: true,
    },
    structuredData: {
      type: structuredDataSchema,
      required: true,
    },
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

resumeVersionSchema.index({ resumeId: 1, versionNumber: 1 }, { unique: true });
resumeVersionSchema.index({ userId: 1, createdAt: -1 });

export const ResumeVersion = mongoose.model("ResumeVersion", resumeVersionSchema);
