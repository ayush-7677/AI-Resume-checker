import * as React from "react";
import {
  BarChart3,
  Clock3,
  FileText,
  Flame,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import CommandPalette from "./CommandPalette";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "@/hooks/useAuth";
import { useCommandPalette } from "@/hooks/useCommandPalette";
import { cn, initials } from "@/lib/utils";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/insights", label: "Insights", icon: BarChart3 },
  { to: "/versions", label: "Versions", icon: FileText },
  { to: "/history", label: "History", icon: History },
];

const titles = {
  "/dashboard": { title: "Dashboard", subtitle: "Your resume performance at a glance" },
  "/insights": { title: "Insights", subtitle: "Patterns across every analysis" },
  "/versions": { title: "Versions", subtitle: "Your immutable rewrite archive" },
  "/history": { title: "History", subtitle: "A complete audit trail" },
  "/profile": { title: "Profile", subtitle: "Account and targeting preferences" },
};

export default function AppShell() {
  const { user, logout } = useAuth();
  const { open, setOpen } = useCommandPalette();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  React.useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isWorkspace = location.pathname.startsWith("/resumes/");
  const heading = isWorkspace
    ? { title: "Resume workspace", subtitle: "Analyze, rewrite, diff and export" }
    : titles[location.pathname] || { title: "Workspace", subtitle: "" };

  const handleLogout = async () => {
    await logout();
    toast.success("Signed out. See you soon.");
    navigate("/login");
  };

  const sidebar = (
    <div className="flex h-full flex-col gap-6 p-4">
      <div className="flex items-center justify-between px-1">
        <Link to="/dashboard" className="group flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_10px_30px_-12px_var(--primary)] transition-transform group-hover:-rotate-3">
            <Flame className="size-5" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold leading-tight">Resume Roaster</p>
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              ATS intelligence
            </p>
          </div>
        </Link>
        <Button
          variant="ghost"
          size="icon-sm"
          className="lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        >
          <X className="size-4" />
        </Button>
      </div>

      <Link
        to="/dashboard?upload=1"
        className={buttonVariants({
          className:
            "w-full justify-between bg-primary/95 shadow-[0_16px_40px_-18px_var(--primary)] hover:bg-primary",
        })}
      >
        <span className="flex items-center gap-2">
          <Plus className="size-4" />
          New resume
        </span>
        <Sparkles className="size-3.5 opacity-70" />
      </Link>

      <nav className="flex flex-col gap-1">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Workspace
        </p>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                "group flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium text-muted-foreground transition-all hover:bg-secondary/70 hover:text-foreground",
                isActive &&
                  "bg-secondary text-foreground shadow-[inset_0_0_0_1px_var(--border)]",
              )
            }
          >
            <item.icon className="size-4 shrink-0" />
            <span className="flex-1">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-3">
        <div className="rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-transparent to-chart-3/10 p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Sparkles className="size-3.5 text-primary" />
            Gemini 2.5 Flash
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
            Structured outputs, scored against the role you are targeting.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-border bg-card/60 p-2.5">
          <Link
            to="/profile"
            className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/12 text-xs font-bold text-primary"
          >
            {initials(user?.name)}
          </Link>
          <Link to="/profile" className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold">{user?.name}</p>
            <p className="truncate text-[10px] text-muted-foreground">{user?.email}</p>
          </Link>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleLogout}
            aria-label="Sign out"
            title="Sign out"
            className="text-muted-foreground hover:text-destructive"
          >
            <LogOut className="size-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[264px] border-r border-border bg-sidebar lg:block">
        {sidebar}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="animate-fade-up relative h-full w-[280px] border-r border-border bg-sidebar shadow-2xl">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-xl sm:px-6">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
          >
            <Menu className="size-5" />
          </Button>

          <div className="min-w-0 flex-1">
            <h1 className="truncate font-display text-[15px] font-semibold leading-tight">
              {heading.title}
            </h1>
            <p className="hidden truncate text-[11px] text-muted-foreground sm:block">
              {heading.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="hidden h-9 w-56 items-center gap-2 rounded-xl border border-border bg-card/60 px-3 text-xs text-muted-foreground transition-colors hover:border-ring/40 hover:bg-card sm:flex lg:w-64"
          >
            <Search className="size-3.5" />
            <span className="flex-1 text-left">Search or jump to…</span>
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px]">⌘K</kbd>
          </button>

          <Button
            variant="outline"
            size="icon"
            className="sm:hidden"
            onClick={() => setOpen(true)}
            aria-label="Search"
          >
            <Search className="size-4" />
          </Button>

          <ThemeToggle />
          <Link
            to="/dashboard?upload=1"
            className={buttonVariants({ size: "sm", className: "hidden sm:inline-flex" })}
          >
            <Plus className="size-3.5" />
            New resume
          </Link>
          <Link
            to="/profile"
            className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-card text-xs font-bold text-primary transition-colors hover:border-primary/40"
            title="Profile"
          >
            {initials(user?.name)}
          </Link>
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>

        <footer className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-4 pb-8 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span className="flex items-center gap-1.5">
            <Flame className="size-3.5 text-primary" />
            AI Resume Roaster · Built for ATS reality
          </span>
          <span className="flex items-center gap-1.5">
            <Clock3 className="size-3" />
            AI usage is rate limited to keep quality high.
          </span>
        </footer>
      </div>

      <CommandPalette open={open} onOpenChange={setOpen} />
    </div>
  );
}
