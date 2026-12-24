"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  Menu, 
  X, 
  Search, 
  User, 
  Flame, 
  Cpu, 
  Wrench, 
  Tag, 
  Newspaper,
  CheckCircle2,
  LayoutDashboard,
  Settings,
  LogOut,
  ChevronDown,
  Calendar,
  Bell,
  Bookmark
} from "lucide-react";
import { useBackendHealth } from "@/hooks/useBackendHealth";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { NotificationBadge } from "@/components/notifications/NotificationBadge";
import { SearchOverlay } from "@/components/search/SearchOverlay";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Home", href: "/", icon: Flame, tooltip: "Back to the home page" },
  // Gaming Community skipped for now
  { name: "News", href: "/news", icon: Newspaper, tooltip: "Official GTA 6 news & announcements" },
  { name: "PC Checker", href: "/pc-compatibility", icon: Cpu, tooltip: "Find out if your PC can run GTA 6" },
  { name: "Fix Problems", href: "/problem-solver", icon: Wrench, tooltip: "AI helper for crashes, bugs & errors" },
  { name: "Best Price", href: "/price-deals", icon: Tag, tooltip: "Compare prices & find the cheapest deal" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const { status: apiStatus, healthData } = useBackendHealth();
  const { user, profile, isAuthenticated, signOut } = useAuth();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  // Close user dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    await signOut();
    router.push("/");
  };

  const displayName = profile?.display_name || user?.email?.split("@")[0] || "Player";
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl" style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.5), 0 1px 0 rgba(0,240,255,0.15)" }}>
      {/* 3D Neon Horizon Underline */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ff2d8d]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
          
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-2 group min-w-0">
            <span className="font-black text-base sm:text-xl tracking-tight text-white flex items-center gap-1.5 sm:gap-2 min-w-0">
              <span className="gta-chamfer px-2 py-0.5 sm:px-2.5 sm:py-1 bg-gradient-to-r from-[#ff5500] via-[#ff2d8d] to-[#ff007f] text-white font-black text-[10px] sm:text-xs tracking-widest shadow-[0_0_20px_rgba(255,45,141,0.6)] group-hover:scale-105 transition-transform duration-200 shrink-0">
                GTA VI
              </span>
              <span className="font-extrabold tracking-wide sm:tracking-wider text-sm sm:text-xl truncate group-hover:text-[#00f0ff] transition-colors duration-200">
                PLAYER HUB
              </span>
            </span>
          </Link>

          {/* Desktop Navigation (Exactly 6 Core Items) */}
          <nav className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.tooltip}
                  className={cn(
                    "px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all duration-200 flex items-center gap-2 border",
                    active
                      ? "text-[#00f0ff] bg-[#00f0ff]/10 border-[#00f0ff]/40 shadow-[0_0_15px_rgba(0,240,255,0.25)]"
                      : "text-slate-300 border-transparent hover:text-white hover:bg-white/5 hover:border-white/10"
                  )}
                >
                  <item.icon className={cn("w-3.5 h-3.5", active ? "text-[#00f0ff]" : "text-slate-400")} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Utilities: API Status, Search, Auth */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Backend Connection Status Pill */}
            <div 
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border",
                apiStatus === "connected"
                  ? "bg-emerald-950/30 text-emerald-400 border-emerald-800/40"
                  : apiStatus === "loading"
                  ? "bg-amber-950/30 text-amber-400 border-amber-800/40"
                  : "bg-rose-950/30 text-rose-400 border-rose-800/40"
              )}
              title={apiStatus === "connected" ? `API v${healthData?.version} online` : "Connecting to FastAPI backend"}
            >
              {apiStatus === "connected" ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>API v{healthData?.version || "1.0"}</span>
                </>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>API Sync</span>
                </>
              )}
            </div>

            {/* Quick Search Trigger */}
            <button
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("gta6:open-search"));
                }
              }}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-[#171b26] transition-colors"
              title="Search articles & discussions (Ctrl+K)"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Notification Indicator Pill */}
            <NotificationBadge />

            {/* Account Actions / User Dropdown */}
            <div className="flex items-center gap-2 border-l border-[#1e2330] pl-3">
              {isAuthenticated ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#141724] border border-[#23293a] hover:border-orange-500/40 transition-all text-left"
                  >
                    {profile?.avatar_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={profile.avatar_url}
                        alt={displayName}
                        className="w-7 h-7 rounded-full object-cover border border-orange-500/40"
                      />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-orange-500 to-rose-600 text-white font-black text-xs flex items-center justify-center">
                        {initials}
                      </div>
                    )}
                    <span className="text-xs font-bold text-slate-200 max-w-[100px] truncate">
                      {displayName}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {/* Dropdown Menu */}
                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[#23293a] bg-[#0e111a] shadow-xl p-1.5 z-50 space-y-1">
                      <div className="px-3 py-2 border-b border-[#1c212e]">
                        <p className="text-xs font-bold text-white truncate">{displayName}</p>
                        <p className="text-[11px] text-slate-400 truncate">@{profile?.username || "player"}</p>
                      </div>

                      <Link
                        href="/profile"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-[#181d2c] rounded-lg transition-colors"
                      >
                        <User className="w-4 h-4 text-orange-400" />
                        Player Profile
                      </Link>

                      <Link
                        href="/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-[#181d2c] rounded-lg transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-cyan-400" />
                        Account Dashboard
                      </Link>

                      <Link
                        href="/events"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-[#181d2c] rounded-lg transition-colors"
                      >
                        <Calendar className="w-4 h-4 text-emerald-400" />
                        Events Calendar
                      </Link>

                      <Link
                        href="/notifications"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-[#181d2c] rounded-lg transition-colors"
                      >
                        <Bell className="w-4 h-4 text-orange-400" />
                        Notification Centre
                      </Link>

                      <Link
                        href="/saved"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-[#181d2c] rounded-lg transition-colors"
                      >
                        <Bookmark className="w-4 h-4 text-amber-400" />
                        Saved Content
                      </Link>

                      <Link
                        href="/settings"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-[#181d2c] rounded-lg transition-colors"
                      >
                        <Settings className="w-4 h-4 text-slate-400" />
                        Preferences & Settings
                      </Link>

                      <div className="border-t border-[#1c212e] pt-1">
                        <button
                          onClick={handleSignOut}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-rose-400 hover:bg-rose-950/30 rounded-lg transition-colors text-left"
                        >
                          <LogOut className="w-4 h-4 text-rose-400" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link href="/login">
                    <Button variant="ghost" size="sm">
                      Log In
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button variant="primary" size="sm" className="gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      Register
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden items-center gap-1 sm:gap-2 shrink-0">
            <button
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("gta6:open-search"));
                }
              }}
              className="p-1.5 sm:p-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#171b26] transition-colors lg:hidden"
              title="Search & Compare Lowest Prices"
              aria-label="Search"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <NotificationBadge />
            {!isAuthenticated ? (
              <Link
                href="/login"
                className="text-[11px] font-semibold px-2 py-1 rounded bg-orange-500/15 text-orange-400 border border-orange-500/30 whitespace-nowrap sm:hidden"
              >
                Log In
              </Link>
            ) : (
              <Link
                href="/dashboard"
                className="text-[11px] font-semibold px-2 py-1 rounded bg-orange-500/15 text-orange-400 border border-orange-500/30 whitespace-nowrap sm:hidden"
              >
                Hub
              </Link>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#171b26] transition-colors focus:outline-none shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-[#1e2330] bg-[#0c0e14] px-4 pt-3 pb-6 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-[#1c212d] text-xs text-slate-400">
            <span>Platform Navigation</span>
            <div className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Backend Connected</span>
            </div>
          </div>

          {/* If logged in on mobile, show user summary */}
          {isAuthenticated && (
            <div className="p-3 rounded-xl bg-[#141724] border border-[#23293a] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 to-rose-600 text-white font-bold text-xs flex items-center justify-center">
                  {initials}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{displayName}</p>
                  <p className="text-[11px] text-slate-400">@{profile?.username || "player"}</p>
                </div>
              </div>
              <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="secondary" size="sm">Dashboard</Button>
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "px-3.5 py-3 rounded-lg text-sm font-medium flex items-start gap-2.5 transition-colors",
                    active
                      ? "bg-[#ff6b35]/15 text-[#ff6b35] font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-[#161a25]"
                  )}
                >
                  <item.icon className={cn("w-4 h-4 mt-0.5 shrink-0", active ? "text-[#ff6b35]" : "text-slate-400")} />
                  <span>
                    <span className="block">{item.name}</span>
                    <span className="block text-[11px] font-normal text-slate-500 mt-0.5">{item.tooltip}</span>
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#1c212d]">
            {isAuthenticated ? (
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="secondary" size="md" className="w-full">
                      Profile
                    </Button>
                  </Link>
                  <Link href="/settings" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" size="md" className="w-full">
                      Settings
                    </Button>
                  </Link>
                </div>
                <button
                  onClick={handleSignOut}
                  className="w-full py-2.5 rounded-lg text-xs font-semibold text-rose-400 hover:bg-rose-950/20 border border-rose-900/30 flex items-center justify-center gap-2 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="secondary" size="md" className="w-full">
                    Log In
                  </Button>
                </Link>
                <Link href="/register" className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" size="md" className="w-full">
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Global Search Command Palette Overlay */}
      <SearchOverlay />
    </header>
  );
}
