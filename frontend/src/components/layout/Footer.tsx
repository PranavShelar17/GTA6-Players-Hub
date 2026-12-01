import React from "react";
import Link from "next/link";
import { ShieldCheck, Monitor, Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/15 bg-[#04050d]/65 backdrop-blur-xl text-slate-300 pt-14 pb-8" style={{ boxShadow: "0 -1px 0 rgba(255,107,53,0.12)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Neon top accent bar */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#ff6b35]/50 to-transparent mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">

          {/* Brand & About */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <span className="px-2 py-0.5 rounded bg-gradient-to-r from-[#ff6b35] to-[#ff2d8d] text-white font-extrabold text-sm tracking-wider" style={{ boxShadow: "0 0 12px rgba(255,107,53,0.4)" }}>
                GTA VI
              </span>
              <span className="font-black text-white text-lg tracking-tight">
                PLAYER HUB
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md mb-4">
              The premier independent gaming intelligence and player assistance platform for Grand Theft Auto VI. Tracking verified news, global pricing, hardware compatibility, and troubleshooting.
            </p>

            {/* PC Countdown reminder */}
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#00e5ff]/5 border border-[#00e5ff]/20 text-[#00e5ff] text-xs font-medium mb-4">
              <Monitor className="w-3.5 h-3.5" />
              <span>PC Launch Countdown — Active on Home Page</span>
              <Zap className="w-3 h-3 animate-pulse" />
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Independent platform adhering to fair-use and community standards.</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#ff6b35] inline-block" />
              Platform Modules
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/community", label: "Gaming Community" },
                { href: "/news", label: "News & Updates" },
                { href: "/pc-compatibility", label: "PC Compatibility" },
                { href: "/problem-solver", label: "Problem Solver" },
                { href: "/price-deals", label: "Price & Deals" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#ff6b35] transition-colors duration-150">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Player Account & Support */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#00e5ff] inline-block" />
              Player Account
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/dashboard", label: "Player Dashboard" },
                { href: "/wishlist", label: "Saved Wishlist" },
                { href: "/events", label: "Events Calendar" },
                { href: "/notifications", label: "Notification Center" },
                { href: "/settings", label: "Account Preferences" },
                { href: "/login", label: "Sign In / Register" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#00e5ff] transition-colors duration-150">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1a2040] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} GTA 6 Player Hub. Grand Theft Auto, GTA VI, and Rockstar Games are registered trademarks of Take-Two Interactive Software, Inc.
          </p>
          <p className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b35] animate-pulse" />
            Engineered for the Vice City community
          </p>
        </div>
      </div>
    </footer>
  );
}
