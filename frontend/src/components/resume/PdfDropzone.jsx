import * as React from "react";
import { FileText, LoaderCircle, Sparkles, UploadCloud, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useUploadResume } from "@/hooks/useResumes";
import { getErrorMessage } from "@/api/client";
import { cn } from "@/lib/utils";

const MAX_BYTES = 5 * 1024 * 1024;

export default function PdfDropzone({ onUploaded, compact = false, className }) {
  const inputRef = React.useRef(null);
  const [file, setFile] = React.useState(null);
  const [title, setTitle] = React.useState("");
  const [dragging, setDragging] = React.useState(false);
  const [error, setError] = React.useState("");
  const [progress, setProgress] = React.useState(0);
  const upload = useUploadResume();

  const choose = (candidate) => {
    setError("");
    if (!candidate) return;
    const isPdf =
      candidate.type === "application/pdf" || /\.pdf$/i.test(candidate.name || "");
    if (!isPdf) {
      setError("Only PDF files are supported. Please choose a .pdf.");
      return;
    }
    if (candidate.size > MAX_BYTES) {
      setError("That PDF is larger than 5 MB. Compress it or export a smaller version.");
      return;
    }
    setFile(candidate);
    setProgress(0);
  };

  const onDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    choose(event.dataTransfer.files?.[0]);
  };

  const submit = async () => {
    if (!file) {
      inputRef.current?.click();
      return;
    }
    setError("");
    setProgress(1);
    try {
      const data = await upload.mutateAsync({
        file,
        title: title.trim() || undefined,
        onProgress: setProgress,
      });
      toast.success("Resume parsed. Version 1 is ready.");
      setFile(null);
      setTitle("");
      setProgress(0);
      onUploaded?.(data);
    } catch (err) {
      setError(getErrorMessage(err, "Upload failed. Please try again."));
      setProgress(0);
    }
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          "relative overflow-hidden rounded-2xl border border-dashed p-5 text-center transition-all",
          dragging
            ? "border-primary bg-primary/8"
            : "border-border bg-muted/20 hover:border-primary/40 hover:bg-primary/4",
          file && "border-primary/30 bg-primary/4",
          compact ? "p-4" : "p-8",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(event) => choose(event.target.files?.[0])}
        />

        {file ? (
          <div className="flex items-center gap-3 text-left">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
              <FileText className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{file.name}</p>
              <p className="text-[11px] text-muted-foreground">
                {(file.size / 1024 / 1024).toFixed(2)} MB · ready to parse
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => {
                setFile(null);
                setProgress(0);
                if (inputRef.current) inputRef.current.value = "";
              }}
              disabled={upload.isPending}
              aria-label="Remove file"
            >
              <X className="size-4" />
            </Button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex w-full flex-col items-center gap-2"
          >
            <span
              className={cn(
                "grid place-items-center rounded-2xl bg-primary/10 text-primary transition-transform",
                compact ? "size-10" : "size-12",
                dragging && "scale-110",
              )}
            >
              <UploadCloud className={compact ? "size-5" : "size-6"} />
            </span>
            <span className="text-sm font-semibold">
              {dragging ? "Drop your PDF here" : "Drop your resume here"}
            </span>
            <span className="text-[11px] text-muted-foreground">
              or click to browse · text-based PDF · max 5 MB
            </span>
          </button>
        )}
      </div>

      {file && (
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card/50 p-3 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="resume-title" className="text-[11px]">
              Resume title <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id="resume-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Auto-detected from your name"
              maxLength={160}
              className="h-9"
              disabled={upload.isPending}
            />
          </div>
          <Button onClick={submit} disabled={upload.isPending} className="sm:w-36">
            {upload.isPending ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              <Sparkles className="size-4" />
            )}
            {upload.isPending ? "Parsing…" : "Parse resume"}
          </Button>
        </div>
      )}

      {upload.isPending && progress > 0 && (
        <div>
          <div className="mb-1 flex items-center justify-between text-[10px] text-muted-foreground">
            <span>{progress < 100 ? "Uploading and parsing with Gemini…" : "Finalizing version 1…"}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-300"
              style={{ width: `${Math.max(progress, 6)}%` }}
            />
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-destructive/25 bg-destructive/8 px-3.5 py-2.5 text-xs text-destructive">
          {error}
        </div>
      )}
    </div>
  );
}
