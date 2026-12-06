import { BadgeCheck, Eye, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function Section({ title, children }) {
  return (
    <section className="border-t border-border pt-5 first:border-t-0 first:pt-0">
      <h3 className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
        {title}
      </h3>
      {children}
    </section>
  );
}

function BulletList({ bullets = [] }) {
  if (!bullets.length) return null;
  return (
    <ul className="mt-2 space-y-1.5">
      {bullets.map((bullet, index) => (
        <li key={index} className="flex gap-2 text-[12.5px] leading-relaxed text-foreground/85">
          <span className="mt-[7px] size-1 shrink-0 rounded-full bg-muted-foreground/60" />
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  );
}

export default function StructuredResumeView({ data, title }) {
  if (!data) {
    return (
      <Card className="grid min-h-[400px] place-items-center p-8 text-center">
        <div>
          <FileText className="mx-auto size-8 text-muted-foreground/50" />
          <p className="mt-3 text-sm font-medium">No structured data</p>
          <p className="mt-1 text-xs text-muted-foreground">This version has no parsed resume.</p>
        </div>
      </Card>
    );
  }

  const basics = data.basics || {};
  const contact = [
    basics.email,
    basics.phone,
    basics.location,
    basics.linkedin,
    basics.github,
    basics.website,
  ].filter(Boolean);

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/25 px-5 py-3">
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <Eye className="size-3.5" />
          Structured preview · what the ATS can read
        </div>
        <Badge variant="success">
          <BadgeCheck className="size-3" />
          Plain text
        </Badge>
      </div>

      <div className="mx-auto max-w-3xl p-6 sm:p-10">
        <header className="border-b-2 border-foreground/80 pb-5">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            {basics.name || title || "Candidate"}
          </h2>
          {contact.length > 0 && (
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
              {contact.map((item, index) => (
                <span key={`${item}-${index}`} className="flex items-center gap-2">
                  {index > 0 && <span className="text-border">|</span>}
                  {item}
                </span>
              ))}
            </p>
          )}
        </header>

        <div className="mt-6 space-y-6">
          {data.summary && (
            <Section title="Summary">
              <p className="text-[12.5px] leading-relaxed text-foreground/85">{data.summary}</p>
            </Section>
          )}

          {data.experience?.length > 0 && (
            <Section title="Experience">
              <div className="space-y-5">
                {data.experience.map((entry, index) => (
                  <div key={index}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[13px] font-semibold">{entry.role}</p>
                        <p className="text-[11.5px] text-muted-foreground">
                          {[entry.company, entry.location].filter(Boolean).join(" · ")}
                        </p>
                      </div>
                      <p className="shrink-0 text-[10px] tabular-nums text-muted-foreground">
                        {[entry.startDate, entry.current ? "Present" : entry.endDate]
                          .filter(Boolean)
                          .join(" – ")}
                      </p>
                    </div>
                    <BulletList bullets={entry.bullets} />
                  </div>
                ))}
              </div>
            </Section>
          )}

          {data.education?.length > 0 && (
            <Section title="Education">
              <div className="space-y-3">
                {data.education.map((entry, index) => (
                  <div key={index} className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[13px] font-semibold">{entry.institution}</p>
                      <p className="text-[11.5px] text-muted-foreground">
                        {[entry.degree, entry.field, entry.gpa ? `GPA ${entry.gpa}` : ""]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                    <p className="shrink-0 text-[10px] tabular-nums text-muted-foreground">
                      {[entry.startDate, entry.endDate].filter(Boolean).join(" – ")}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {data.skills?.length > 0 && (
            <Section title="Skills">
              <div className="space-y-2">
                {data.skills.map((group, index) => (
                  <div key={index} className="flex flex-col gap-1 text-[12px] sm:flex-row sm:gap-2">
                    <span className="min-w-28 text-[10.5px] font-semibold uppercase tracking-wide text-muted-foreground">
                      {group.category || "Skills"}
                    </span>
                    <span className="text-foreground/85">{(group.items || []).join(", ")}</span>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {data.projects?.length > 0 && (
            <Section title="Projects">
              <div className="space-y-4">
                {data.projects.map((project, index) => (
                  <div key={index}>
                    <div className="flex flex-wrap items-baseline gap-2">
                      <p className="text-[13px] font-semibold">{project.name}</p>
                      {project.technologies?.length > 0 && (
                        <p className="text-[10px] text-muted-foreground">
                          {project.technologies.join(" · ")}
                        </p>
                      )}
                    </div>
                    {project.description && (
                      <p className="mt-1 text-[12px] leading-relaxed text-foreground/80">
                        {project.description}
                      </p>
                    )}
                    <BulletList bullets={project.bullets} />
                  </div>
                ))}
              </div>
            </Section>
          )}

          {data.certifications?.length > 0 && (
            <Section title="Certifications">
              <div className="space-y-2">
                {data.certifications.map((cert, index) => (
                  <div key={index} className="flex items-start justify-between gap-4 text-[12px]">
                    <div>
                      <span className="font-medium">{cert.name}</span>
                      {cert.issuer && (
                        <span className="text-muted-foreground"> · {cert.issuer}</span>
                      )}
                    </div>
                    <span className="shrink-0 text-[10px] text-muted-foreground">{cert.date}</span>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {data.languages?.length > 0 && (
            <Section title="Languages">
              <p className="text-[12px] text-foreground/85">
                {data.languages
                  .map((language) =>
                    [language.name, language.proficiency].filter(Boolean).join(" — "),
                  )
                  .join(" · ")}
              </p>
            </Section>
          )}

          {data.interests?.length > 0 && (
            <Section title="Interests">
              <p className="text-[12px] text-foreground/85">{data.interests.join(" · ")}</p>
            </Section>
          )}
        </div>
      </div>
    </Card>
  );
}
