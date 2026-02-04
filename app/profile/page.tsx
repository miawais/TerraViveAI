import { getCurrentUser, clearSessionCookie } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import {
  Mail,
  User,
  LogOut,
  Calendar,
  Shield,
  Leaf,
  Settings,
  Bell,
  Key,
} from "lucide-react";

async function handleLogout() {
  "use server";
  clearSessionCookie();
  redirect("/login");
}

export default function ProfilePage() {
  const user = getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user.email.slice(0, 2).toUpperCase();

  const memberSince = new Date(user.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen p-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Account Settings</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage your profile and preferences
        </p>
      </header>

      <div className="grid max-w-4xl gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm">
            {/* Profile Header */}
            <div className="flex items-start gap-5 border-b border-slate-800 pb-6">
              <div className="relative">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--terravive-green)] to-emerald-600 text-2xl font-bold text-white shadow-lg shadow-emerald-500/20">
                  {initials}
                </div>
                <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-slate-900 bg-emerald-500">
                  <Shield className="h-3 w-3 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-white">
                  {user.name || user.email.split("@")[0]}
                </h2>
                <p className="mt-1 text-sm text-slate-400">{user.email}</p>
                <div className="mt-3 flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                    <Leaf className="h-3 w-3" />
                    Ecological Designer
                  </span>
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="mt-6 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Account Information
              </h3>
              
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-slate-800/30 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-700/50">
                      <Mail className="h-5 w-5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Email address</p>
                      <p className="text-sm font-medium text-slate-200">{user.email}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-800/30 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-700/50">
                      <Calendar className="h-5 w-5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Member since</p>
                      <p className="text-sm font-medium text-slate-200">{memberSince}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-800/30 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-700/50">
                      <User className="h-5 w-5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Display name</p>
                      <p className="text-sm font-medium text-slate-200">
                        {user.name || "Not set"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-800/30 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-700/50">
                      <Key className="h-5 w-5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">User ID</p>
                      <p className="font-mono text-xs text-slate-400">{user.id.slice(0, 8)}...</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Sidebar */}
        <div className="space-y-4">
          {/* Quick Actions */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 backdrop-blur-sm">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Quick Actions
            </h3>
            <div className="space-y-2">
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-300 transition hover:bg-slate-800">
                <Settings className="h-4 w-4 text-slate-500" />
                Edit profile
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-300 transition hover:bg-slate-800">
                <Bell className="h-4 w-4 text-slate-500" />
                Notifications
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-300 transition hover:bg-slate-800">
                <Key className="h-4 w-4 text-slate-500" />
                Change password
              </button>
            </div>
          </div>

          {/* Sign Out Card */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 backdrop-blur-sm">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Session
            </h3>
            <form action={handleLogout}>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-400 transition hover:border-red-500/40 hover:bg-red-500/20"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </form>
            <p className="mt-3 text-center text-xs text-slate-600">
              You&apos;ll need to sign in again to access your workspace
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

