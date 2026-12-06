import { GitBranch } from "lucide-react";
import { Select } from "@/components/ui/input";
import { formatDate } from "@/lib/utils";

export default function VersionSelector({ versions = [], value, onChange, className }) {
  return (
    <div className={className}>
      <div className="relative">
        <GitBranch className="pointer-events-none absolute left-3 top-1/2 z-10 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <Select
          value={value || ""}
          onChange={(event) => onChange(event.target.value)}
          className="h-9 min-w-[210px] pl-8 text-xs"
          aria-label="Select resume version"
        >
          {versions.map((version) => (
            <option key={version.id} value={version.id}>
              V{version.versionNumber} · {version.source === "upload" ? "Upload" : "AI rewrite"} ·{" "}
              {formatDate(version.createdAt, { month: "short", day: "numeric" })}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}
