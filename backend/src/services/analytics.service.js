import mongoose from "mongoose";
import { Analysis } from "../models/Analysis.js";
import { Resume } from "../models/Resume.js";
import { ResumeVersion } from "../models/ResumeVersion.js";

const round = (value, digits = 1) => {
  if (value === null || value === undefined) return null;
  return Number(Number(value).toFixed(digits));
};

function scoreEvolutionPipeline(userId, limit = 50) {
  return [
    { $match: { userId: new mongoose.Types.ObjectId(userId) } },
    { $sort: { createdAt: -1 } },
    { $limit: limit },
    {
      $lookup: {
        from: "resumes",
        localField: "resumeId",
        foreignField: "_id",
        as: "resume",
      },
    },
    { $unwind: "$resume" },
    {
      $lookup: {
        from: "resumeversions",
        localField: "versionId",
        foreignField: "_id",
        as: "version",
      },
    },
    { $unwind: { path: "$version", preserveNullAndEmptyArrays: true } },
    {
      $project: {
        _id: 0,
        analysisId: "$_id",
        date: "$createdAt",
        score: "$overallScore",
        targetRole: 1,
        resumeId: "$resume._id",
        resumeTitle: "$resume.title",
        versionNumber: "$version.versionNumber",
        versionId: "$versionId",
      },
    },
    { $sort: { date: 1 } },
  ];
}

async function getScoreEvolution(userId, limit = 50) {
  return Analysis.aggregate(scoreEvolutionPipeline(userId, limit));
}

export async function getDashboard(userId) {
  const [totalResumes, totalVersions, scoreStats, evolution, latestAnalysis, resumes, versionCounts, bestScores] =
    await Promise.all([
      Resume.countDocuments({ userId }),
      ResumeVersion.countDocuments({ userId }),
      Analysis.aggregate([
        { $match: { userId: new mongoose.Types.ObjectId(userId) } },
        {
          $group: {
            _id: null,
            avgScore: { $avg: "$overallScore" },
            bestScore: { $max: "$overallScore" },
            totalAnalyses: { $sum: 1 },
          },
        },
      ]),
      getScoreEvolution(userId, 24),
      Analysis.findOne({ userId }).sort({ createdAt: -1 }),
      Resume.find({ userId }).sort({ updatedAt: -1 }).limit(12),
      ResumeVersion.aggregate([
        { $match: { userId: new mongoose.Types.ObjectId(userId) } },
        { $group: { _id: "$resumeId", count: { $sum: 1 } } },
      ]),
      Analysis.aggregate([
        { $match: { userId: new mongoose.Types.ObjectId(userId) } },
        { $group: { _id: "$resumeId", bestScore: { $max: "$overallScore" } } },
      ]),
    ]);

  const versionCountMap = new Map(versionCounts.map((item) => [String(item._id), item.count]));
  const bestScoreMap = new Map(bestScores.map((item) => [String(item._id), item.bestScore]));
  const stats = scoreStats[0] || { avgScore: null, bestScore: null, totalAnalyses: 0 };

  const versionStack = resumes.map((resume) => ({
    _id: resume._id,
    title: resume.title,
    latestVersionNumber: resume.latestVersionNumber,
    latestScore: resume.latestScore,
    bestScore: bestScoreMap.get(String(resume._id)) ?? null,
    versionsCount: versionCountMap.get(String(resume._id)) || 0,
    updatedAt: resume.updatedAt,
  }));

  const recent = await getHistory({ userId, type: "all", limit: 8 });

  return {
    kpis: {
      totalResumes,
      totalVersions,
      totalAnalyses: stats.totalAnalyses || 0,
      avgScore: round(stats.avgScore),
      bestScore: stats.bestScore ?? null,
      scoreSparkline: evolution.map((point) => point.score),
      scoreDelta:
        evolution.length > 1
          ? Math.round(evolution[evolution.length - 1].score - evolution[evolution.length - 2].score)
          : null,
    },
    scoreEvolution: evolution.map((point) => ({
      date: point.date,
      score: point.score,
      resumeTitle: point.resumeTitle,
      versionNumber: point.versionNumber,
      resumeId: point.resumeId,
      versionId: point.versionId,
    })),
    readinessGauge: latestAnalysis
      ? {
          score: latestAnalysis.overallScore,
          dimensions: latestAnalysis.dimensions,
          targetRole: latestAnalysis.targetRole,
          verdict: latestAnalysis.verdict,
          resumeId: latestAnalysis.resumeId,
          versionId: latestAnalysis.versionId,
          date: latestAnalysis.createdAt,
        }
      : null,
    versionStack,
    recentActivity: recent.events,
  };
}

export async function getInsights(userId) {
  const userObjectId = new mongoose.Types.ObjectId(userId);
  const [analyses, evolution, recurringIssues, missedKeywords, keywordAnchors, resumes] =
    await Promise.all([
      Analysis.find({ userId }).sort({ createdAt: 1 }).select("overallScore createdAt resumeId"),
      getScoreEvolution(userId, 100),
      Analysis.aggregate([
        { $match: { userId: userObjectId } },
        { $unwind: "$issues" },
        {
          $group: {
            _id: "$issues.title",
            count: { $sum: 1 },
            severity: { $first: "$issues.severity" },
            fix: { $first: "$issues.fix" },
          },
        },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),
      Analysis.aggregate([
        { $match: { userId: userObjectId } },
        { $unwind: "$keywords.missing" },
        { $group: { _id: "$keywords.missing", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 14 },
      ]),
      Analysis.aggregate([
        { $match: { userId: userObjectId } },
        { $unwind: "$keywords.present" },
        { $group: { _id: "$keywords.present", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 14 },
      ]),
      Resume.find({ userId }).select("title latestVersionNumber latestScore updatedAt").sort({ updatedAt: -1 }),
    ]);

  const scores = analyses.map((item) => item.overallScore);
  const avgScore = scores.length ? scores.reduce((sum, score) => sum + score, 0) / scores.length : null;

  const perResumeStats = await Promise.all(
    resumes.map(async (resume) => {
      const [versionsCount, resumeAnalyses] = await Promise.all([
        ResumeVersion.countDocuments({ resumeId: resume._id, userId }),
        Analysis.find({ resumeId: resume._id, userId })
          .sort({ createdAt: 1 })
          .select("overallScore createdAt"),
      ]);
      const resumeScores = resumeAnalyses.map((item) => item.overallScore);
      return {
        resumeId: resume._id,
        title: resume.title,
        versionsCount,
        latestScore: resumeScores.length ? resumeScores[resumeScores.length - 1] : resume.latestScore,
        bestScore: resumeScores.length ? Math.max(...resumeScores) : null,
        delta:
          resumeScores.length > 1
            ? resumeScores[resumeScores.length - 1] - resumeScores[0]
            : null,
        updatedAt: resume.updatedAt,
      };
    }),
  );

  return {
    summary: {
      avgScore: round(avgScore),
      bestScore: scores.length ? Math.max(...scores) : null,
      totalAnalyses: analyses.length,
      totalResumes: resumes.length,
      totalVersions: perResumeStats.reduce((sum, resume) => sum + resume.versionsCount, 0),
    },
    chronologicalTrend: evolution.map((point) => ({
      date: point.date,
      score: point.score,
      resumeTitle: point.resumeTitle,
      versionNumber: point.versionNumber,
      resumeId: point.resumeId,
      versionId: point.versionId,
    })),
    recurringIssues: recurringIssues.map((item) => ({
      title: item._id,
      count: item.count,
      severity: item.severity,
      fix: item.fix,
    })),
    missedKeywords: missedKeywords.map((item) => ({
      keyword: item._id,
      count: item.count,
    })),
    keywordAnchors: keywordAnchors.map((item) => ({
      keyword: item._id,
      count: item.count,
    })),
    perResumeStats,
  };
}

export async function getVersions(userId, query = {}) {
  const { search, resumeId, source, sort = "newest" } = query;
  const resumeQuery = { userId };
  if (resumeId) resumeQuery._id = resumeId;
  if (search) {
    resumeQuery.$or = [
      { title: { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
      { originalFileName: { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
    ];
  }

  const resumes = await Resume.find(resumeQuery).select("title originalFileName");
  const resumeMap = new Map(resumes.map((resume) => [String(resume._id), resume]));

  const versionQuery = {
    userId,
    resumeId: { $in: resumes.map((resume) => resume._id) },
  };
  if (source) versionQuery.source = source;

  const versions = await ResumeVersion.find(versionQuery)
    .sort({ createdAt: sort === "oldest" ? 1 : -1 })
    .limit(500);

  const versionIds = versions.map((version) => version._id);
  const parentIds = versions
    .map((version) => version.parentVersionId)
    .filter(Boolean)
    .map((id) => id);

  const [analyses, parents] = await Promise.all([
    Analysis.find({ versionId: { $in: versionIds }, userId })
      .sort({ createdAt: 1 })
      .select("versionId overallScore targetRole"),
    ResumeVersion.find({ _id: { $in: parentIds } }).select("versionNumber"),
  ]);

  const latestScoreMap = new Map();
  for (const analysis of analyses) {
    latestScoreMap.set(String(analysis.versionId), analysis.overallScore);
  }
  const parentMap = new Map(parents.map((version) => [String(version._id), version.versionNumber]));

  return {
    versions: versions
      .filter((version) => resumeMap.has(String(version.resumeId)))
      .map((version) => {
        const resume = resumeMap.get(String(version.resumeId));
        return {
          _id: version._id,
          resumeId: version.resumeId,
          resumeTitle: resume.title,
          versionNumber: version.versionNumber,
          source: version.source,
          latestScore: latestScoreMap.get(String(version._id)) ?? null,
          parentVersionNumber: version.parentVersionId
            ? parentMap.get(String(version.parentVersionId)) ?? null
            : null,
          appliedRewriteCount: version.appliedRewriteIds?.length || 0,
          createdAt: version.createdAt,
        };
      }),
  };
}

export async function getHistory({ userId, type = "all", limit = 50 }) {
  const includeVersions = type === "all" || type === "upload" || type === "version";
  const includeAnalyses = type === "all" || type === "analysis";

  const [versions, analyses, resumes] = await Promise.all([
    includeVersions
      ? ResumeVersion.find({ userId })
          .sort({ createdAt: -1 })
          .limit(limit * 2)
          .select("resumeId versionNumber source createdAt appliedRewriteIds")
      : [],
    includeAnalyses
      ? Analysis.find({ userId })
          .sort({ createdAt: -1 })
          .limit(limit * 2)
          .select("resumeId versionId overallScore targetRole createdAt")
      : [],
    Resume.find({ userId }).select("title"),
  ]);

  const resumeMap = new Map(resumes.map((resume) => [String(resume._id), resume]));
  const events = [];

  for (const version of versions) {
    const resume = resumeMap.get(String(version.resumeId));
    const isUpload = version.source === "upload";
    if (type === "upload" && !isUpload) continue;
    if (type === "version" && isUpload) continue;

    events.push({
      id: `version-${version._id}`,
      type: isUpload ? "upload" : "version",
      title: isUpload ? "Resume uploaded" : `Version ${version.versionNumber} created`,
      subtitle: isUpload
        ? `${resume?.title || "Resume"} · initial parse`
        : `${resume?.title || "Resume"} · ${version.appliedRewriteIds?.length || 0} rewrites applied`,
      resumeId: version.resumeId,
      versionId: version._id,
      score: null,
      timestamp: version.createdAt,
    });
  }

  for (const analysis of analyses) {
    const resume = resumeMap.get(String(analysis.resumeId));
    events.push({
      id: `analysis-${analysis._id}`,
      type: "analysis",
      title: `ATS score ${analysis.overallScore}/100`,
      subtitle: `${resume?.title || "Resume"} · ${analysis.targetRole}`,
      resumeId: analysis.resumeId,
      versionId: analysis.versionId,
      score: analysis.overallScore,
      timestamp: analysis.createdAt,
    });
  }

  events.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  return { events: events.slice(0, limit) };
}
