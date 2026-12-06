import * as React from "react";
import { Download, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { safeFileName } from "@/lib/utils";

export default function ExportPdfButton({
  resume,
  version,
  variant = "outline",
  size = "default",
  className,
  label = "Export PDF",
}) {
  const [loading, setLoading] = React.useState(false);

  const handleExport = async () => {
    if (!version) return;
    setLoading(true);
    try {
      const [{ pdf }, { default: AtsResumeDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/components/pdf/AtsResumeDocument"),
      ]);

      const blob = await pdf(
        <AtsResumeDocument resume={resume} version={version} />,
      ).toBlob();

      const name = safeFileName(
        `${resume?.title || version?.structuredData?.basics?.name || "resume"}_V${
          version.versionNumber
        }`,
      );
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${name}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast.success("ATS-safe PDF exported.");
    } catch (error) {
      console.error(error);
      toast.error("Could not generate the PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={handleExport}
      disabled={loading || !version}
    >
      {loading ? <LoaderCircle className="size-4 animate-spin" /> : <Download className="size-4" />}
      {loading ? "Exporting…" : label}
    </Button>
  );
}
