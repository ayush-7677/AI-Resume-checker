import * as React from "react";
import {
  ArrowUpRight,
  BarChart3,
  Clock3,
  FileSearch,
  FileText,
  Flame,
  History,
  LayoutDashboard,
  LogOut,
  Moon,
  Search,
  Settings2,
  Sparkles,
  Sun,
  UploadCloud,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useAuth } from "@/hooks/useAuth";
import { useResumes } from "@/hooks/useResumes";
import { useTheme } from "@/contexts/ThemeContext";
import { cn, initials } from "@/lib/utils";

const pages = [
  { label: "Dashboard", description: "Scores, trends and activity", to: "/dashboard", icon: LayoutDashboard },
  { label: "Insights", description: "Recurring issues and missed keywords", to: "/insights", icon: BarChart3 },
  { label: "Versions", description: "Browse the immutable version archive", to: "/versions", icon: FileText },
  { label: "History", description: "Full audit timeline", to: "/history", icon: History },
  { label: "Profile", description: "Account and target role", to: "/profile", icon: Settings2 },
];

export default function CommandPalette({ open, onOpenChange }) {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { data } = useResumes();
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const inputRef = React.useRef(null);

  React.useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  const groups = React.useMemo(() => {
    const term = query.trim().toLowerCase();
    const matches = (text) => !term || text.toLowerCase().includes(term);

    const resumeItems = (data?.resumes || [])
      .filter((resume) => matches(resume.title) || matches(resume.originalFileName || ""))
      .slice(0, term ? 6 : 4)
      .map((resume) => ({
        key: `resume-${resume.id}`,
        label: resume.title,
        description: `V${resume.latestVersionNumber} · ${resume.versionCount} version${
          resume.versionCount === 1 ? "" : "s"
        }`,
        icon: FileSearch,
        badge: resume.latestScore ? `${resume.latestScore}` : null,
        action: () => navigate(`/resumes/${resume.id}`),
      }));

    const pageItems = pages
      .filter((page) => matches(page.label) || matches(page.description))
      .map((page) => ({
        key: page.to,
        label: page.label,
        description: page.description,
        icon: page.icon,
        action: () => navigate(page.to),
      }));

    const actionItems = [
      {
        key: "upload",
        label: "Upload a new resume",
        description: "Parse a PDF and create version 1",
        icon: UploadCloud,
        action: () => navigate("/dashboard?upload=1"),
      },
      {
        key: "theme",
        label: isDark ? "Switch to light mode" : "Switch to dark mode",
        description: "Change the workspace appearance",
        icon: isDark ? Sun : Moon,
        action: toggleTheme,
      },
      {
        key: "logout",
        label: "Sign out",
        description: user?.email || "",
        icon: LogOut,
        danger: true,
        action: async () => {
          await logout();
          navigate("/login");
        },
      },
    ].filter((item) => matches(item.label) || matches(item.description));

    return [
      ...(pageItems.length ? [{ label: "Navigate", items: pageItems }] : []),
      ...(resumeItems.length ? [{ label: "Your resumes", items: resumeItems }] : []),
      ...(actionItems.length ? [{ label: "Actions", items: actionItems }] : []),
    ];
  }, [data?.resumes, isDark, logout, navigate, query, toggleTheme, user?.email]);

  const flatItems = React.useMemo(() => groups.flatMap((group) => group.items), [groups]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const run = (item) => {
    if (!item) return;
    onOpenChange(false);
    item.action();
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (flatItems.length ? (index + 1) % flatItems.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        flatItems.length ? (index - 1 + flatItems.length) % flatItems.length : 0,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(flatItems[activeIndex]);
    }
  };

  let renderedIndex = -1;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showClose={false}
        className="max-w-xl overflow-hidden p-0"
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pages, resumes, actions…"
            className="h-14 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
          />
          <kbd className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-sans text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-[min(62vh,520px)] overflow-y-auto p-2 scrollbar-thin">
          {groups.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
              <div className="grid size-10 place-items-center rounded-xl bg-muted text-muted-foreground">
                <Sparkles className="size-5" />
              </div>
              <p className="text-sm font-medium">Nothing matched “{query}”</p>
              <p className="text-xs text-muted-foreground">Try a page name, resume title, or action.</p>
            </div>
          ) : (
            groups.map((group) => (
              <div key={group.label} className="mb-1">
                <p className="px-2 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {group.label}
                </p>
                {group.items.map((item) => {
                  renderedIndex += 1;
                  const index = renderedIndex;
                  const active = index === activeIndex;
                  return (
                    <button
                      type="button"
                      key={item.key}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => run(item)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                        active ? "bg-secondary" : "hover:bg-secondary/60",
                        item.danger && "text-destructive",
                      )}
                    >
                      <span
                        className={cn(
                          "grid size-8 shrink-0 place-items-center rounded-lg border border-border bg-card",
                          item.danger && "border-destructive/20 bg-destructive/5 text-destructive",
                        )}
                      >
                        <item.icon className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{item.label}</span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                      {item.badge && (
                        <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                          {item.badge}
                        </span>
                      )}
                      {active && <ArrowUpRight className="size-3.5 text-muted-foreground" />}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-[10px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-border px-1">↑</kbd>
              <kbd className="rounded border border-border px-1">↓</kbd>
              to navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-border px-1">↵</kbd>
              to open
            </span>
          </div>
          <span className="flex items-center gap-1.5">
            <Flame className="size-3" />
            {initials(user?.name)} · Roaster
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
