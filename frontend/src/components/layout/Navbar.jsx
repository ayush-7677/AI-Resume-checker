import { ArrowRight, Flame } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_10px_30px_-12px_var(--primary)] transition-transform group-hover:-rotate-3">
            <Flame className="size-5" />
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight">
            Resume Roaster
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a href="#features" className="transition-colors hover:text-foreground">
            Features
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-foreground">
            How it works
          </a>
          <a href="#testimonials" className="transition-colors hover:text-foreground">
            Results
          </a>
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          {user ? (
            <Link to="/dashboard" className={buttonVariants({ size: "sm", className: "ml-1" })}>
              Dashboard
              <ArrowRight className="size-3.5" />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className={`${buttonVariants({ variant: "ghost", size: "sm" })} hidden sm:inline-flex`}
              >
                Sign in
              </Link>
              <Link to="/register" className={buttonVariants({ size: "sm", className: "ml-1" })}>
                Get roasted
                <ArrowRight className="size-3.5" />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
