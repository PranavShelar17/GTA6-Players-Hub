"use client";

import React, { useState, useEffect } from "react";
import { Calendar, Clock, Radio, Activity } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { HomeEventItem } from "@/lib/homeApi";
import { HomePageEmptyState } from "./HomePageEmptyState";

interface UpcomingEventsSectionProps {
  events: HomeEventItem[];
}

export function UpcomingEventsSection({ events }: UpcomingEventsSectionProps) {
  // Live dynamic countdown to nearest event
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);
  const primaryEvent = events && events.length > 0 ? events[0] : null;

  useEffect(() => {
    if (!primaryEvent?.start_time_iso) return;

    function calculateTime() {
      const targetDate = new Date(primaryEvent!.start_time_iso).getTime();
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft(null);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [primaryEvent]);

  if (!events || events.length === 0) {
    return (
      <div>
        <SectionHeader
          tag="BROADCAST SCHEDULE"
          title="Events & Milestones"
          subtitle="Confirmed GTA VI broadcasts and shareholder conferences."
        />
        <HomePageEmptyState
          title="No Upcoming Events"
          description="There are currently no scheduled public broadcast events. Check back after upcoming earnings conferences."
        />
      </div>
    );
  }

  return (
    <div className="perspective-1000">
      <SectionHeader
        tag="BROADCAST SCHEDULE"
        title="Events & Milestones"
        subtitle="Rockstar Games milestones, earnings calls, and anticipated reveals."
      />

      {/* Primary Event Countdown Banner */}
      {primaryEvent && timeLeft && (
        <div className="p-5 rounded-2xl border border-[#ff2d8d]/30 bg-gradient-to-r from-[#29081a]/70 via-[#101429]/90 to-[#04060d] mb-4 backdrop-blur-xl shadow-[0_10px_30px_-10px_rgba(255,45,141,0.3)]">
          <div className="flex items-center justify-between text-xs font-mono font-bold text-[#ff2d8d] mb-2">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 animate-pulse text-[#ff2d8d]" />
              NEXT ANTICIPATED TRANSMISSION
            </span>
            <span className="text-slate-400">{primaryEvent.date_string}</span>
          </div>
          <h4 className="text-base font-black text-white mb-3">{primaryEvent.event_name}</h4>
          
          <div className="grid grid-cols-4 gap-2 text-center font-mono">
            <div className="p-2.5 rounded-xl bg-black/60 border border-white/10">
              <div className="text-xl font-black text-white">{timeLeft.days}</div>
              <div className="text-[9px] text-slate-400 uppercase">Days</div>
            </div>
            <div className="p-2.5 rounded-xl bg-black/60 border border-white/10">
              <div className="text-xl font-black text-white">{timeLeft.hours}</div>
              <div className="text-[9px] text-slate-400 uppercase">Hours</div>
            </div>
            <div className="p-2.5 rounded-xl bg-black/60 border border-white/10">
              <div className="text-xl font-black text-white">{timeLeft.minutes}</div>
              <div className="text-[9px] text-slate-400 uppercase">Mins</div>
            </div>
            <div className="p-2.5 rounded-xl bg-black/60 border border-[#00f0ff]/30 text-[#00f0ff]">
              <div className="text-xl font-black text-[#00f0ff]">{timeLeft.seconds}</div>
              <div className="text-[9px] uppercase tracking-wider">Secs</div>
            </div>
          </div>
        </div>
      )}

      {/* Events List */}
      <div className="space-y-3">
        {events.map((event, idx) => (
          <div
            key={event.id}
            className="p-4 rounded-xl border border-[#18223d] bg-gradient-to-r from-[#0e1429]/90 to-[#070a16]/95 backdrop-blur-md flex items-start gap-4 hover:border-[#00f0ff]/40 hover:shadow-[0_8px_25px_-5px_rgba(0,240,255,0.2)] transition-all duration-200"
          >
            <div
              className={`p-3 rounded-xl shrink-0 text-center font-mono ${
                event.is_official
                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                  : "bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/30"
              }`}
            >
              <Calendar className="w-5 h-5 mx-auto mb-1" />
              <span className="text-[10px] font-bold block">{event.date_string.split(" ")[0] || "M" + (idx + 1)}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h4 className="text-sm font-black text-white">{event.event_name}</h4>
                <Badge variant={event.is_official ? "official" : "rumour"}>
                  {event.is_official ? "Official RSG" : "Anticipated"}
                </Badge>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-2">
                {event.description}
              </p>
              <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500">
                <span>CATEGORY: {event.category}</span>
                <span>TIMEZONE: {event.timezone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
