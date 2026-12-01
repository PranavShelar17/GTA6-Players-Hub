"use client";

import React from "react";
import Link from "next/link";
import { MessageSquare, ThumbsUp, Users, ArrowRight, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HomeCommunityHighlight } from "@/lib/homeApi";
import { HomePageEmptyState } from "./HomePageEmptyState";

interface CommunityHighlightsSectionProps {
  community: HomeCommunityHighlight[];
}

export function CommunityHighlightsSection({ community }: CommunityHighlightsSectionProps) {
  if (!community || community.length === 0) {
    return (
      <div>
        <SectionHeader
          tag="COMMUNITY MATRIX"
          title="Player Discussions"
          subtitle="Trending topics from the Vice City player network."
          viewAllHref="/community"
          viewAllLabel="Visit Community"
        />
        <HomePageEmptyState
          title="No Discussions Yet"
          description="Be the first player to start a conversation in our Leonida player forum."
        />
      </div>
    );
  }

  return (
    <div className="perspective-1000">
      <SectionHeader
        tag="COMMUNITY MATRIX"
        title="Player Discussions"
        subtitle="Trending dispatches from verified Vice City players."
        viewAllHref="/community"
        viewAllLabel="All Threads"
      />

      <div className="space-y-3">
        {community.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-xl border border-[#18223d] bg-gradient-to-r from-[#0e1429]/90 to-[#070a16]/95 backdrop-blur-md flex items-start justify-between gap-4 hover:border-[#ff2d8d]/40 hover:shadow-[0_8px_25px_-5px_rgba(255,45,141,0.2)] transition-all duration-200 group"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-mono font-bold text-[#ff2d8d] uppercase tracking-wider">
                  {item.category}
                </span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/30">
                  {item.author_platform}
                </span>
              </div>

              <h4 className="text-sm font-black text-white mb-2 group-hover:text-[#00f0ff] transition-colors">
                <Link href="/community" className="flex items-center justify-between">
                  <span>{item.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ml-2 shrink-0 text-[#00f0ff]" />
                </Link>
              </h4>

              <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-slate-500" />
                  {item.author_username}
                </span>
                <span className="flex items-center gap-1 text-slate-400">
                  <ThumbsUp className="w-3.5 h-3.5 text-[#ffd700]" />
                  {item.likes_count} LIKES
                </span>
                <span className="flex items-center gap-1 text-slate-400">
                  <MessageSquare className="w-3.5 h-3.5 text-[#00f0ff]" />
                  {item.replies_count} REPLIES
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
