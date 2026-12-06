import * as React from "react";
import { Flame, LoaderCircle } from "lucide-react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import AppShell from "@/components/layout/AppShell";
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";

const DashboardPage = React.lazy(() => import("@/pages/DashboardPage"));
const ResumeWorkspacePage = React.lazy(() => import("@/pages/ResumeWorkspacePage"));
const InsightsPage = React.lazy(() => import("@/pages/InsightsPage"));
const VersionsPage = React.lazy(() => import("@/pages/VersionsPage"));
const HistoryPage = React.lazy(() => import("@/pages/HistoryPage"));
const ProfilePage = React.lazy(() => import("@/pages/ProfilePage"));

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function FullPageLoader() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4 text-muted-foreground">
        <div className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-glow">
          <Flame className="size-6" />
        </div>
        <div className="flex items-center gap-2 text-sm">
          <LoaderCircle className="size-4 animate-spin" />
          Loading your workspace…
        </div>
      </div>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <FullPageLoader />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return children;
}

function PublicOnlyRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <FullPageLoader />;
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
}

function NotFoundPage() {
  return (
    <div className="grid min-h-[70dvh] place-items-center p-6">
      <div className="max-w-md text-center">
        <p className="font-display text-6xl font-bold text-gradient">404</p>
        <h1 className="mt-3 font-display text-2xl font-semibold">This page is off the resume.</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you are looking for does not exist or was moved.
        </p>
        <a
          href="/dashboard"
          className="mt-6 inline-flex h-10 items-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground"
        >
          Back to dashboard
        </a>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <React.Suspense fallback={<FullPageLoader />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/login"
            element={
              <PublicOnlyRoute>
                <LoginPage />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicOnlyRoute>
                <RegisterPage />
              </PublicOnlyRoute>
            }
          />
          <Route
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/resumes/:resumeId" element={<ResumeWorkspacePage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/versions" element={<VersionsPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </React.Suspense>
    </>
  );
}
