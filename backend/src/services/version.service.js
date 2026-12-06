import { Analysis } from "../models/Analysis.js";
import { Resume } from "../models/Resume.js";
import { ResumeVersion } from "../models/ResumeVersion.js";
import { AppError } from "../utils/AppError.js";

export function renderStructuredResume(structured) {
  const lines = [];
  const basics = structured?.basics || {};

  if (basics.name) lines.push(basics.name);
  const contact = [basics.email, basics.phone, basics.location, basics.linkedin, basics.github, basics.website]
    .filter(Boolean)
    .join(" | ");
  if (contact) lines.push(contact);
  if (lines.length) lines.push("");

  if (structured?.summary) {
    lines.push("SUMMARY", structured.summary, "");
  }

  if (structured?.experience?.length) {
    lines.push("EXPERIENCE");
    for (const entry of structured.experience) {
      const heading = [entry.role, entry.company].filter(Boolean).join(" — ");
      const dates = [entry.startDate, entry.current ? "Present" : entry.endDate]
        .filter(Boolean)
        .join(" – ");
      const location = entry.location ? ` | ${entry.location}` : "";
      const dateText = dates ? ` (${dates})` : "";
      lines.push(`${heading}${dateText}${location}`);
      for (const bullet of entry.bullets || []) lines.push(`• ${bullet}`);
      lines.push("");
    }
  }

  if (structured?.education?.length) {
    lines.push("EDUCATION");
    for (const entry of structured.education) {
      const degree = [entry.degree, entry.field].filter(Boolean).join(", ");
      const dates = [entry.startDate, entry.endDate].filter(Boolean).join(" – ");
      const gpa = entry.gpa ? ` | GPA: ${entry.gpa}` : "";
      lines.push(`${entry.institution}${degree ? ` — ${degree}` : ""}${dates ? ` (${dates})` : ""}${gpa}`);
    }
    lines.push("");
  }

  if (structured?.skills?.length) {
    lines.push("SKILLS");
    for (const group of structured.skills) {
      lines.push(`${group.category || "Skills"}: ${(group.items || []).join(", ")}`);
    }
    lines.push("");
  }

  if (structured?.projects?.length) {
    lines.push("PROJECTS");
    for (const project of structured.projects) {
      const tech = project.technologies?.length
        ? ` | ${project.technologies.join(", ")}`
        : "";
      lines.push(`${project.name}${tech}${project.link ? ` | ${project.link}` : ""}`);
      if (project.description) lines.push(project.description);
      for (const bullet of project.bullets || []) lines.push(`• ${bullet}`);
      lines.push("");
    }
  }

  if (structured?.certifications?.length) {
    lines.push("CERTIFICATIONS");
    for (const cert of structured.certifications) {
      const meta = [cert.issuer, cert.date].filter(Boolean).join(", ");
      lines.push(`${cert.name}${meta ? ` — ${meta}` : ""}`);
    }
    lines.push("");
  }

  if (structured?.languages?.length) {
    lines.push("LANGUAGES");
    lines.push(
      structured.languages
        .map((language) => [language.name, language.proficiency].filter(Boolean).join(" — "))
        .join(", "),
    );
    lines.push("");
  }

  if (structured?.interests?.length) {
    lines.push("INTERESTS");
    lines.push(structured.interests.join(", "));
    lines.push("");
  }

  return lines.join("\n").trim();
}

export async function createRewriteVersion({
  resumeId,
  userId,
  baseVersionId,
  analysisId,
  selectedRewriteIds,
  applyAll,
}) {
  const [resume, baseVersion] = await Promise.all([
    Resume.findOne({ _id: resumeId, userId }),
    ResumeVersion.findOne({ _id: baseVersionId, resumeId, userId }),
  ]);

  if (!resume) throw new AppError("Resume not found.", 404);
  if (!baseVersion) throw new AppError("Base version not found for this resume.", 404);

  const analysis = await Analysis.findOne({
    _id: analysisId,
    resumeId,
    versionId: baseVersion._id,
    userId,
  });

  if (!analysis) {
    throw new AppError("Analysis not found for this resume version.", 404);
  }

  const selected = new Set(selectedRewriteIds || []);
  const rewrites = applyAll
    ? analysis.bulletRewrites
    : analysis.bulletRewrites.filter((rewrite) => selected.has(rewrite.id));

  if (!rewrites.length) {
    throw new AppError(
      "None of the selected rewrites could be found. Refresh the analysis and try again.",
      400,
    );
  }

  const structuredData = JSON.parse(JSON.stringify(baseVersion.structuredData || {}));
  const applied = [];

  for (const rewrite of rewrites) {
    const collection =
      rewrite.section === "experience" ? structuredData.experience : structuredData.projects;
    const entry = collection?.[rewrite.entryIndex];
    if (!entry?.bullets?.[rewrite.bulletIndex] || !rewrite.rewritten?.trim()) continue;
    entry.bullets[rewrite.bulletIndex] = rewrite.rewritten.trim();
    applied.push(rewrite.id);
  }

  if (!applied.length) {
    throw new AppError("The selected rewrites did not match any resume bullets.", 400);
  }

  const rawText = renderStructuredResume(structuredData);
  let version;

  for (let attempt = 0; attempt < 4; attempt += 1) {
    const current = await Resume.findById(resumeId).select("latestVersionNumber");
    const versionNumber = Math.max(current?.latestVersionNumber || 1, baseVersion.versionNumber) + 1;

    try {
      version = await ResumeVersion.create({
        resumeId,
        userId,
        versionNumber,
        parentVersionId: baseVersion._id,
        source: "ai_rewrite",
        appliedRewriteIds: applied,
        rawText,
        structuredData,
      });
      break;
    } catch (error) {
      if (error.code !== 11000 || attempt === 3) throw error;
    }
  }

  resume.latestVersionNumber = version.versionNumber;
  resume.latestVersionId = version._id;
  resume.latestScore = null;
  await resume.save();

  return { version, resume };
}
