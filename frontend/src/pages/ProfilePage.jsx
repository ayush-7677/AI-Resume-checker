import * as React from "react";
import {
  BarChart3,
  CalendarDays,
  Check,
  FileStack,
  KeyRound,
  LoaderCircle,
  LogOut,
  Mail,
  Moon,
  Save,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  UserRound,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { authApi } from "@/api/auth.api";
import { getErrorMessage } from "@/api/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { useTheme } from "@/contexts/ThemeContext";
import { useDashboard } from "@/hooks/useAnalytics";
import { useAuth } from "@/hooks/useAuth";
import { cn, formatDate, initials } from "@/lib/utils";

const roleSuggestions = [
  "Senior Frontend Engineer",
  "Full-Stack Engineer",
  "Product Manager",
  "Data Engineer",
  "DevOps Engineer",
];

export default function ProfilePage() {
  const { user, logout, updateProfile } = useAuth();
  const { theme, setTheme } = useTheme();
  const { data: dashboard } = useDashboard();
  const navigate = useNavigate();

  const [profile, setProfile] = React.useState({
    name: user?.name || "",
    targetRoleDefault: user?.targetRoleDefault || "",
  });
  const [savingProfile, setSavingProfile] = React.useState(false);

  const [passwords, setPasswords] = React.useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [savingPassword, setSavingPassword] = React.useState(false);

  React.useEffect(() => {
    setProfile({
      name: user?.name || "",
      targetRoleDefault: user?.targetRoleDefault || "",
    });
  }, [user?.name, user?.targetRoleDefault]);

  const saveProfile = async (event) => {
    event.preventDefault();
    setSavingProfile(true);
    try {
      await updateProfile({
        name: profile.name.trim(),
        targetRoleDefault: profile.targetRoleDefault.trim(),
      });
      toast.success("Profile updated.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not update your profile."));
    } finally {
      setSavingProfile(false);
    }
  };

  const savePassword = async (event) => {
    event.preventDefault();
    if (passwords.newPassword.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }

    setSavingPassword(true);
    try {
      await authApi.updatePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
      toast.success("Password updated.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not update your password."));
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success("Signed out.");
    navigate("/login");
  };

  const stats = dashboard?.kpis;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Account
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Profile & preferences.
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
          Set your default target role so every analysis starts with the right benchmark.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Account details</CardTitle>
              <CardDescription>Used across your workspace and analyses</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={saveProfile} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="profile-name">Full name</Label>
                    <div className="relative">
                      <UserRound className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="profile-name"
                        value={profile.name}
                        onChange={(event) =>
                          setProfile((current) => ({ ...current, name: event.target.value }))
                        }
                        className="pl-10"
                        minLength={2}
                        maxLength={80}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="profile-email">Email</Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="profile-email"
                        value={user?.email || ""}
                        readOnly
                        disabled
                        className="cursor-not-allowed pl-10 opacity-70"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="profile-role">Default target role</Label>
                  <div className="relative">
                    <Target className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="profile-role"
                      value={profile.targetRoleDefault}
                      onChange={(event) =>
                        setProfile((current) => ({
                          ...current,
                          targetRoleDefault: event.target.value,
                        }))
                      }
                      placeholder="e.g. Senior Full-Stack Engineer"
                      maxLength={120}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {roleSuggestions.map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setProfile((current) => ({ ...current, targetRoleDefault: role }))}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] transition-colors",
                          profile.targetRoleDefault === role
                            ? "border-primary/30 bg-primary/8 text-primary"
                            : "border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground",
                        )}
                      >
                        {profile.targetRoleDefault === role && <Check className="size-2.5" />}
                        {role}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-muted-foreground">
                    You can override this per analysis. Leaving it blank uses a general tech role.
                  </p>
                </div>

                <div className="flex justify-end">
                  <Button type="submit" disabled={savingProfile}>
                    {savingProfile ? (
                      <LoaderCircle className="size-4 animate-spin" />
                    ) : (
                      <Save className="size-4" />
                    )}
                    {savingProfile ? "Saving…" : "Save profile"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Change password</CardTitle>
              <CardDescription>Your password is stored as a bcrypt hash</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={savePassword} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current password</Label>
                  <div className="relative">
                    <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="current-password"
                      type="password"
                      autoComplete="current-password"
                      value={passwords.currentPassword}
                      onChange={(event) =>
                        setPasswords((current) => ({
                          ...current,
                          currentPassword: event.target.value,
                        }))
                      }
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="new-password">New password</Label>
                    <Input
                      id="new-password"
                      type="password"
                      autoComplete="new-password"
                      value={passwords.newPassword}
                      onChange={(event) =>
                        setPasswords((current) => ({
                          ...current,
                          newPassword: event.target.value,
                        }))
                      }
                      placeholder="At least 8 characters"
                      className="sm:pl-3.5"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm new password</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      autoComplete="new-password"
                      value={passwords.confirmPassword}
                      onChange={(event) =>
                        setPasswords((current) => ({
                          ...current,
                          confirmPassword: event.target.value,
                        }))
                      }
                      className="sm:pl-3.5"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] text-muted-foreground">
                    Changing your password does not sign out other devices.
                  </p>
                  <Button type="submit" variant="outline" disabled={savingPassword}>
                    {savingPassword && <LoaderCircle className="size-4 animate-spin" />}
                    {savingPassword ? "Updating…" : "Update password"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card className="overflow-hidden">
            <div className="h-20 bg-gradient-to-br from-primary/20 via-chart-2/12 to-chart-3/20" />
            <CardContent className="-mt-8 space-y-4">
              <span className="grid size-16 place-items-center rounded-2xl border-4 border-card bg-primary text-lg font-bold text-primary-foreground shadow-glow">
                {initials(user?.name)}
              </span>
              <div>
                <p className="font-display text-lg font-semibold">{user?.name}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Badge variant="neutral">
                    <CalendarDays className="size-3" />
                    Joined {formatDate(user?.createdAt)}
                  </Badge>
                  {user?.targetRoleDefault && (
                    <Badge variant="default">
                      <Target className="size-3" />
                      {user.targetRoleDefault}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
                <div>
                  <p className="font-display text-lg font-semibold tabular-nums">
                    {stats?.totalResumes ?? "—"}
                  </p>
                  <p className="text-[9px] uppercase tracking-wide text-muted-foreground">Resumes</p>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold tabular-nums">
                    {stats?.totalVersions ?? "—"}
                  </p>
                  <p className="text-[9px] uppercase tracking-wide text-muted-foreground">Versions</p>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold tabular-nums">
                    {stats?.avgScore ?? "—"}
                  </p>
                  <p className="text-[9px] uppercase tracking-wide text-muted-foreground">Avg score</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Applies to this browser</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTheme("light")}
                  className={cn(
                    "flex flex-col items-start gap-2 rounded-xl border p-3 text-left transition-colors",
                    theme === "light"
                      ? "border-primary/30 bg-primary/5"
                      : "border-border hover:bg-secondary/40",
                  )}
                >
                  <span className="flex w-full items-center justify-between">
                    <Sun className="size-4 text-warning" />
                    {theme === "light" && <Check className="size-3.5 text-primary" />}
                  </span>
                  <span className="text-xs font-medium">Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme("dark")}
                  className={cn(
                    "flex flex-col items-start gap-2 rounded-xl border p-3 text-left transition-colors",
                    theme === "dark"
                      ? "border-primary/30 bg-primary/5"
                      : "border-border hover:bg-secondary/40",
                  )}
                >
                  <span className="flex w-full items-center justify-between">
                    <Moon className="size-4 text-chart-2" />
                    {theme === "dark" && <Check className="size-3.5 text-primary" />}
                  </span>
                  <span className="text-xs font-medium">Dark</span>
                </button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Workspace facts</CardTitle>
              <CardDescription>How your data is handled</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-[11px]">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-success" />
                <p className="text-muted-foreground">
                  Resumes are scoped to your account with JWT-protected API routes.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <FileStack className="mt-0.5 size-3.5 shrink-0 text-chart-2" />
                <p className="text-muted-foreground">
                  Versions are immutable. V1 never changes after upload.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <BarChart3 className="mt-0.5 size-3.5 shrink-0 text-chart-1" />
                <p className="text-muted-foreground">
                  AI analysis is rate limited to keep the Gemini quota healthy.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 size-3.5 shrink-0 text-primary" />
                <p className="text-muted-foreground">
                  Rewrites only use facts already present in the selected version.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-destructive/20">
            <CardHeader>
              <CardTitle>Session</CardTitle>
              <CardDescription>Sign out of this browser</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" onClick={handleLogout}>
                <LogOut className="size-4" />
                Sign out
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
