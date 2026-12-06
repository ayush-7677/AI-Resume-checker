import { diffLines, diffWords } from "diff";

function units(part, mode) {
  if (typeof part.count === "number") return part.count;
  if (mode === "lines") return part.value.split("\n").filter(Boolean).length;
  return part.value.split(/\s+/).filter(Boolean).length;
}

export function buildDiff(fromText, toText, mode = "words") {
  const parts =
    mode === "lines" ? diffLines(fromText || "", toText || "") : diffWords(fromText || "", toText || "");

  let additions = 0;
  let deletions = 0;
  let unchanged = 0;

  const hunks = parts.map((part) => {
    const count = units(part, mode);
    if (part.added) additions += count;
    else if (part.removed) deletions += count;
    else unchanged += count;

    return {
      value: part.value,
      added: Boolean(part.added),
      removed: Boolean(part.removed),
      count,
    };
  });

  return {
    mode,
    stats: {
      additions,
      deletions,
      unchanged,
      changed: additions + deletions,
    },
    hunks,
  };
}
