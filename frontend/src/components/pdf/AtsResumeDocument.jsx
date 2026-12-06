import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    paddingTop: 34,
    paddingBottom: 34,
    paddingHorizontal: 40,
    fontFamily: "Helvetica",
    fontSize: 9.2,
    lineHeight: 1.38,
    color: "#111118",
  },
  name: {
    fontSize: 21,
    fontFamily: "Helvetica-Bold",
    letterSpacing: -0.4,
    lineHeight: 1.1,
  },
  contact: {
    marginTop: 5,
    fontSize: 8,
    color: "#4f5160",
    lineHeight: 1.35,
  },
  header: {
    borderBottomWidth: 1.4,
    borderBottomColor: "#111118",
    paddingBottom: 8,
    marginBottom: 10,
  },
  section: {
    marginTop: 11,
  },
  sectionTitle: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.15,
    textTransform: "uppercase",
    color: "#3730a3",
    borderBottomWidth: 0.7,
    borderBottomColor: "#d7d8e4",
    paddingBottom: 2.5,
    marginBottom: 5,
  },
  summary: {
    fontSize: 9,
    color: "#282a35",
  },
  entry: {
    marginBottom: 7,
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  role: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9.5,
  },
  company: {
    fontSize: 8.8,
    color: "#4f5160",
  },
  dates: {
    fontSize: 7.8,
    color: "#686b7a",
    textAlign: "right",
  },
  bulletRow: {
    flexDirection: "row",
    marginTop: 2,
    paddingLeft: 2,
  },
  bulletMark: {
    width: 8,
    fontSize: 9,
    color: "#6366f1",
  },
  bulletText: {
    flex: 1,
    fontSize: 8.8,
    color: "#282a35",
  },
  skillRow: {
    flexDirection: "row",
    marginBottom: 2,
  },
  skillLabel: {
    width: 82,
    fontFamily: "Helvetica-Bold",
    fontSize: 7.8,
    color: "#4f5160",
    textTransform: "uppercase",
  },
  skillItems: {
    flex: 1,
    fontSize: 8.7,
  },
  text: {
    fontSize: 8.8,
    color: "#282a35",
  },
  projectTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9.2,
  },
  projectMeta: {
    fontSize: 8,
    color: "#686b7a",
  },
  footer: {
    position: "absolute",
    bottom: 16,
    left: 40,
    right: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 6.8,
    color: "#9a9cab",
    borderTopWidth: 0.5,
    borderTopColor: "#e2e3ea",
    paddingTop: 4,
  },
});

function Bullets({ bullets = [] }) {
  if (!bullets.length) return null;
  return bullets.map((bullet, index) => (
    <View key={index} style={styles.bulletRow} wrap={false}>
      <Text style={styles.bulletMark}>•</Text>
      <Text style={styles.bulletText}>{bullet}</Text>
    </View>
  ));
}

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

export default function AtsResumeDocument({ resume, version }) {
  const data = version?.structuredData || {};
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
    <Document
      title={`${basics.name || resume?.title || "Resume"} — V${version?.versionNumber || 1}`}
      author={basics.name || resume?.title || "Resume Roaster"}
      subject="ATS-ready resume"
      creator="AI Resume Roaster"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{basics.name || resume?.title || "Candidate"}</Text>
          {contact.length > 0 && <Text style={styles.contact}>{contact.join("  |  ")}</Text>}
        </View>

        {data.summary && (
          <View style={{ marginTop: 2 }}>
            <Text style={styles.summary}>{data.summary}</Text>
          </View>
        )}

        {data.experience?.length > 0 && (
          <Section title="Experience">
            {data.experience.map((entry, index) => (
              <View key={index} style={styles.entry}>
                <View style={styles.entryHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.role}>{entry.role}</Text>
                    <Text style={styles.company}>
                      {[entry.company, entry.location].filter(Boolean).join(" · ")}
                    </Text>
                  </View>
                  <Text style={styles.dates}>
                    {[entry.startDate, entry.current ? "Present" : entry.endDate]
                      .filter(Boolean)
                      .join(" – ")}
                  </Text>
                </View>
                <Bullets bullets={entry.bullets} />
              </View>
            ))}
          </Section>
        )}

        {data.education?.length > 0 && (
          <Section title="Education">
            {data.education.map((entry, index) => (
              <View key={index} style={styles.entry} wrap={false}>
                <View style={styles.entryHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.role}>{entry.institution}</Text>
                    <Text style={styles.company}>
                      {[entry.degree, entry.field, entry.gpa ? `GPA ${entry.gpa}` : ""]
                        .filter(Boolean)
                        .join(" · ")}
                    </Text>
                  </View>
                  <Text style={styles.dates}>
                    {[entry.startDate, entry.endDate].filter(Boolean).join(" – ")}
                  </Text>
                </View>
              </View>
            ))}
          </Section>
        )}

        {data.skills?.length > 0 && (
          <Section title="Skills">
            {data.skills.map((group, index) => (
              <View key={index} style={styles.skillRow} wrap={false}>
                <Text style={styles.skillLabel}>{group.category || "Skills"}</Text>
                <Text style={styles.skillItems}>{(group.items || []).join(", ")}</Text>
              </View>
            ))}
          </Section>
        )}

        {data.projects?.length > 0 && (
          <Section title="Projects">
            {data.projects.map((project, index) => (
              <View key={index} style={styles.entry}>
                <View style={styles.entryHeader}>
                  <Text style={styles.projectTitle}>{project.name}</Text>
                  {project.link && <Text style={styles.projectMeta}>{project.link}</Text>}
                </View>
                {project.technologies?.length > 0 && (
                  <Text style={styles.projectMeta}>{project.technologies.join(" · ")}</Text>
                )}
                {project.description && (
                  <Text style={[styles.text, { marginTop: 2 }]}>{project.description}</Text>
                )}
                <Bullets bullets={project.bullets} />
              </View>
            ))}
          </Section>
        )}

        {data.certifications?.length > 0 && (
          <Section title="Certifications">
            {data.certifications.map((cert, index) => (
              <View key={index} style={styles.entryHeader} wrap={false}>
                <Text style={styles.text}>
                  {cert.name}
                  {cert.issuer ? ` — ${cert.issuer}` : ""}
                </Text>
                <Text style={styles.dates}>{cert.date}</Text>
              </View>
            ))}
          </Section>
        )}

        {data.languages?.length > 0 && (
          <Section title="Languages">
            <Text style={styles.text}>
              {data.languages
                .map((language) =>
                  [language.name, language.proficiency].filter(Boolean).join(" — "),
                )
                .join("  ·  ")}
            </Text>
          </Section>
        )}

        {data.interests?.length > 0 && (
          <Section title="Interests">
            <Text style={styles.text}>{data.interests.join("  ·  ")}</Text>
          </Section>
        )}

        <View style={styles.footer} fixed>
          <Text>{basics.name || resume?.title || "Resume"}</Text>
          <View style={{ flexDirection: "row" }}>
            <Text>V{version?.versionNumber || 1} · ATS-ready · Page </Text>
            <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
          </View>
        </View>
      </Page>
    </Document>
  );
}
