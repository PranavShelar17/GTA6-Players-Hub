/**
 * GTA 6 Player Hub - Community API Client (Phase 7)
 * Interfaces with FastAPI Backend at /api/v1/community/*
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

export interface CommunityAuthor {
  id: string;
  username: string;
  display_name: string;
  avatar_url?: string | null;
  preferred_platform?: string | null;
  is_verified: boolean;
  reputation_score: number;
}

export interface CommunityCategory {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  display_order: number;
  is_active: boolean;
}

export interface CommunityPostMedia {
  id: string;
  media_url: string;
  media_type: string;
  file_size?: number | null;
  display_order: number;
}

export interface CommunityPollOption {
  id: string;
  option_text: string;
  display_order: number;
  vote_count: number;
  percentage: number;
}

export interface CommunityPoll {
  id: string;
  question: string;
  expires_at?: string | null;
  allow_vote_change: boolean;
  total_votes: number;
  is_expired: boolean;
  user_voted_option_id?: string | null;
  options: CommunityPollOption[];
}

export interface CommunityPostItem {
  id: string;
  title: string;
  content: string;
  post_status: string;
  is_pinned: boolean;
  likes_count: number;
  comments_count: number;
  views_count: number;
  created_at: string;
  updated_at: string;
  category: CommunityCategory;
  author: CommunityAuthor;
  media: CommunityPostMedia[];
  poll?: CommunityPoll | null;
  is_liked: boolean;
  is_bookmarked: boolean;
  is_author: boolean;
}

export type CommunityPostDetail = CommunityPostItem;

export interface CommunityCommentReply {
  id: string;
  post_id: string;
  parent_comment_id: string;
  content: string;
  comment_status: string;
  likes_count: number;
  created_at: string;
  updated_at: string;
  author: CommunityAuthor;
  is_author: boolean;
}

export interface CommunityComment {
  id: string;
  post_id: string;
  parent_comment_id?: string | null;
  content: string;
  comment_status: string;
  likes_count: number;
  created_at: string;
  updated_at: string;
  author: CommunityAuthor;
  is_author: boolean;
  replies: CommunityCommentReply[];
}

export interface CommunityPlayerProfile {
  id: string;
  username: string;
  display_name: string;
  avatar_url?: string | null;
  bio?: string | null;
  preferred_platform?: string | null;
  is_verified: boolean;
  reputation_score: number;
  created_at?: string | null;
  posts_count: number;
  followers_count: number;
  following_count: number;
  is_following: boolean;
  is_blocked: boolean;
  is_muted: boolean;
}

export interface CreatePostPayload {
  title: string;
  content: string;
  category_id: string;
  media_urls?: string[];
  poll?: {
    question: string;
    expires_at?: string | null;
    allow_vote_change?: boolean;
    options: string[];
  } | null;
}

export interface CreateCommentPayload {
  content: string;
  parent_comment_id?: string | null;
}

export interface ReportPayload {
  target_type: "POST" | "COMMENT" | "PLAYER";
  target_id: string;
  reason: string;
  description?: string;
}

// -----------------------------------------------------------------------------
// Offline / Resilience Fallback Data
// -----------------------------------------------------------------------------
export const FALLBACK_COMMUNITY_CATEGORIES: CommunityCategory[] = [
  {
    id: "cat-vc",
    name: "Vice City Discussions",
    slug: "vice-city",
    description: "Explore locations, districts, and Leonida lore.",
    icon: "MapPin",
    display_order: 1,
    is_active: true,
  },
  {
    id: "cat-gameplay",
    name: "Gameplay & Mechanics",
    slug: "gameplay",
    description: "Vehicles, weapons, heists, and RAGE 9 physics.",
    icon: "Gamepad2",
    display_order: 2,
    is_active: true,
  },
  {
    id: "cat-story",
    name: "Characters & Story",
    slug: "story-characters",
    description: "Lucia, Jason, and narrative theories.",
    icon: "Users",
    display_order: 3,
    is_active: true,
  },
  {
    id: "cat-pc",
    name: "PC & Hardware",
    slug: "pc-hardware",
    description: "Projected specs, GPUs, monitors, and launch prep.",
    icon: "Cpu",
    display_order: 4,
    is_active: true,
  },
];

export const FALLBACK_COMMUNITY_POSTS: CommunityPostItem[] = [
  {
    id: "post-fb-1",
    title: "Leonida Map Breakdown: Key Districts Spotted in Trailer 1",
    content:
      "Comparing Ocean Beach, Port Vice City, the Everglades airboat wetlands, and Leonida Keys bridges frame by frame. The scale looks easily 2x larger than Los Santos with far denser coastal interiors.",
    post_status: "PUBLISHED",
    is_pinned: true,
    likes_count: 142,
    comments_count: 2,
    views_count: 1840,
    created_at: "2026-11-18T14:20:00Z",
    updated_at: "2026-11-18T14:20:00Z",
    category: FALLBACK_COMMUNITY_CATEGORIES[0],
    author: {
      id: "author-1",
      username: "ViceCityNavigator",
      display_name: "Vice City Navigator",
      avatar_url: null,
      preferred_platform: "PS5",
      is_verified: true,
      reputation_score: 480,
    },
    media: [],
    poll: {
      id: "poll-fb-1",
      question: "Which Leonida region are you exploring first on launch day?",
      expires_at: null,
      allow_vote_change: true,
      total_votes: 318,
      is_expired: false,
      user_voted_option_id: null,
      options: [
        { id: "opt-1", option_text: "Ocean Beach & Vice City Strip", display_order: 1, vote_count: 162, percentage: 51 },
        { id: "opt-2", option_text: "Grassrivers / Everglades Wetlands", display_order: 2, vote_count: 74, percentage: 23 },
        { id: "opt-3", option_text: "Leonida Keys Coastal Highway", display_order: 3, vote_count: 82, percentage: 26 },
      ],
    },
    is_liked: false,
    is_bookmarked: false,
    is_author: false,
  },
  {
    id: "post-fb-2",
    title: "Dual-Protagonist Switching & Dynamic Inventory System Expectations",
    content:
      "Notice how RDR 2 restricted weapon carry to your horse/satchel while GTA V had a full wheel. Judging from Trailer 1 and Rockstar's patent filings, Lucia and Jason look poised for realistic trunk-based loadouts with instant mid-heist perspective swaps.",
    post_status: "PUBLISHED",
    is_pinned: false,
    likes_count: 96,
    comments_count: 1,
    views_count: 920,
    created_at: "2026-11-16T09:45:00Z",
    updated_at: "2026-11-16T09:45:00Z",
    category: FALLBACK_COMMUNITY_CATEGORIES[2],
    author: {
      id: "author-2",
      username: "LuciaJasonAnalyst",
      display_name: "LuciaJasonAnalyst",
      avatar_url: null,
      preferred_platform: "Xbox",
      is_verified: true,
      reputation_score: 315,
    },
    media: [],
    poll: null,
    is_liked: false,
    is_bookmarked: false,
    is_author: false,
  },
  {
    id: "post-fb-3",
    title: "Preparing Your PC Rig Early: Why 16GB VRAM & NVMe DirectStorage Matter",
    content:
      "Even though GTA VI launches on PS5 & Xbox Series X|S first, anyone planning a PC upgrade for the eventual PC launch should target 12-16GB VRAM and PCIe 4.0 NVMe SSDs for RAGE 9 asset streaming.",
    post_status: "PUBLISHED",
    is_pinned: false,
    likes_count: 78,
    comments_count: 1,
    views_count: 745,
    created_at: "2026-11-14T18:10:00Z",
    updated_at: "2026-11-14T18:10:00Z",
    category: FALLBACK_COMMUNITY_CATEGORIES[3],
    author: {
      id: "author-3",
      username: "LeonidaTechOps",
      display_name: "Leonida TechOps",
      avatar_url: null,
      preferred_platform: "PC",
      is_verified: true,
      reputation_score: 260,
    },
    media: [],
    poll: null,
    is_liked: false,
    is_bookmarked: false,
    is_author: false,
  },
];

// -----------------------------------------------------------------------------
// Categories
// -----------------------------------------------------------------------------
export async function fetchCommunityCategories(): Promise<CommunityCategory[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/community/categories`, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });
    if (!res.ok) return FALLBACK_COMMUNITY_CATEGORIES;
    const json = await res.json();
    return json.data?.length ? json.data : FALLBACK_COMMUNITY_CATEGORIES;
  } catch {
    return FALLBACK_COMMUNITY_CATEGORIES;
  }
}

// -----------------------------------------------------------------------------
// Posts
// -----------------------------------------------------------------------------
export async function fetchCommunityPosts(
  params: {
    feed_type?: "latest" | "popular" | "following";
    category?: string;
    search?: string;
    player_id?: string;
    limit?: number;
    offset?: number;
  } = {},
  token?: string
): Promise<{ posts: CommunityPostItem[]; total: number }> {
  try {
    const url = new URL(`${API_BASE_URL}/community/posts`);
    if (params.feed_type) url.searchParams.set("feed_type", params.feed_type);
    if (params.category) url.searchParams.set("category", params.category);
    if (params.search) url.searchParams.set("search", params.search);
    if (params.player_id) url.searchParams.set("player_id", params.player_id);
    if (params.limit) url.searchParams.set("limit", params.limit.toString());
    if (params.offset !== undefined) url.searchParams.set("offset", params.offset.toString());

    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const res = await fetch(url.toString(), { headers, cache: "no-store" });
    if (!res.ok) throw new Error("Failed to load community posts");
    const json = await res.json();
    return {
      posts: json.data || [],
      total: json.meta?.total ?? (json.data?.length || 0),
    };
  } catch {
    let filtered = [...FALLBACK_COMMUNITY_POSTS];
    if (params.category) {
      filtered = filtered.filter((p) => p.category.slug === params.category);
    }
    if (params.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q)
      );
    }
    if (params.player_id) {
      filtered = filtered.filter((p) => p.author.id === params.player_id);
    }
    if (params.feed_type === "popular") {
      filtered.sort((a, b) => b.likes_count - a.likes_count);
    }
    return { posts: filtered, total: filtered.length };
  }
}

export async function fetchPostDetail(postId: string, token?: string): Promise<CommunityPostDetail> {
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const res = await fetch(`${API_BASE_URL}/community/posts/${postId}`, {
      headers,
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Community post '${postId}' not found`);
    const json = await res.json();
    return json.data;
  } catch {
    const fallback = FALLBACK_COMMUNITY_POSTS.find((p) => p.id === postId);
    if (fallback) return fallback;
    throw new Error(`Community post '${postId}' not found`);
  }
}

export async function createCommunityPost(
  payload: CreatePostPayload,
  token: string
): Promise<CommunityPostDetail> {
  const res = await fetch(`${API_BASE_URL}/community/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData?.error?.message || "Failed to create community post");
  }
  const json = await res.json();
  return json.data;
}

export async function updateCommunityPost(
  postId: string,
  payload: { title?: string; content?: string; category_id?: string },
  token: string
): Promise<CommunityPostDetail> {
  const res = await fetch(`${API_BASE_URL}/community/posts/${postId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to update post");
  const json = await res.json();
  return json.data;
}

export async function deleteCommunityPost(postId: string, token: string): Promise<boolean> {
  const res = await fetch(`${API_BASE_URL}/community/posts/${postId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Failed to delete post");
  return true;
}

// -----------------------------------------------------------------------------
// Media Upload
// -----------------------------------------------------------------------------
export async function uploadCommunityMedia(
  file: File,
  token: string
): Promise<{ media_url: string; file_size: number; media_type: string }> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_BASE_URL}/community/media/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData?.detail || "Failed to upload image. Must be JPEG, PNG, or WebP under 10MB.");
  }
  const json = await res.json();
  return json.data;
}

// -----------------------------------------------------------------------------
// Likes & Bookmarks
// -----------------------------------------------------------------------------
export async function toggleLikePost(
  postId: string,
  token: string
): Promise<{ is_liked: boolean; likes_count: number }> {
  const res = await fetch(`${API_BASE_URL}/community/posts/${postId}/like`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Failed to toggle like");
  const json = await res.json();
  return json.data;
}

export async function toggleBookmarkPost(
  postId: string,
  token: string
): Promise<{ is_bookmarked: boolean }> {
  const res = await fetch(`${API_BASE_URL}/community/posts/${postId}/bookmark`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Failed to toggle bookmark");
  const json = await res.json();
  return json.data;
}

export async function fetchUserBookmarks(
  token: string,
  limit = 20,
  offset = 0
): Promise<{ posts: CommunityPostItem[]; total: number }> {
  const res = await fetch(
    `${API_BASE_URL}/community/bookmarks?limit=${limit}&offset=${offset}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );
  if (!res.ok) throw new Error("Failed to fetch bookmarks");
  const json = await res.json();
  return {
    posts: json.data || [],
    total: json.meta?.total ?? (json.data?.length || 0),
  };
}

// -----------------------------------------------------------------------------
// Comments
// -----------------------------------------------------------------------------
export async function fetchPostComments(
  postId: string,
  token?: string
): Promise<CommunityComment[]> {
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const res = await fetch(`${API_BASE_URL}/community/posts/${postId}/comments`, {
      headers,
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch comments");
    const json = await res.json();
    return json.data || [];
  } catch {
    const isFallbackPost = FALLBACK_COMMUNITY_POSTS.some((p) => p.id === postId);
    if (!isFallbackPost) return [];
    return [
      {
        id: `comment-fb-${postId}-1`,
        post_id: postId,
        parent_comment_id: null,
        content: "Great analysis — Ocean Beach and Vice City Strip at dusk are going to look incredible on RAGE 9.",
        comment_status: "PUBLISHED",
        likes_count: 19,
        created_at: "2026-11-18T15:10:00Z",
        updated_at: "2026-11-18T15:10:00Z",
        author: {
          id: "author-3",
          username: "LeonidaTechOps",
          display_name: "Leonida TechOps",
          avatar_url: null,
          preferred_platform: "PC",
          is_verified: true,
          reputation_score: 260,
        },
        is_author: false,
        replies: [],
      },
    ];
  }
}

export async function addPostComment(
  postId: string,
  payload: CreateCommentPayload,
  token: string
): Promise<CommunityComment> {
  const res = await fetch(`${API_BASE_URL}/community/posts/${postId}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to add comment");
  const json = await res.json();
  return json.data;
}

export async function updateComment(
  commentId: string,
  content: string,
  token: string
): Promise<CommunityComment> {
  const res = await fetch(`${API_BASE_URL}/community/comments/${commentId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ content }),
  });
  if (!res.ok) throw new Error("Failed to update comment");
  const json = await res.json();
  return json.data;
}

export async function deleteComment(commentId: string, token: string): Promise<boolean> {
  const res = await fetch(`${API_BASE_URL}/community/comments/${commentId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Failed to delete comment");
  return true;
}

// -----------------------------------------------------------------------------
// Polls
// -----------------------------------------------------------------------------
export async function voteInPoll(
  pollId: string,
  optionId: string,
  token: string
): Promise<CommunityPoll> {
  const res = await fetch(`${API_BASE_URL}/community/polls/${pollId}/vote`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ option_id: optionId }),
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData?.detail || "Failed to submit poll vote");
  }
  const json = await res.json();
  return json.data;
}

// -----------------------------------------------------------------------------
// Profiles, Follows, Moderation
// -----------------------------------------------------------------------------
export async function fetchPlayerCommunityProfile(
  username: string,
  token?: string
): Promise<CommunityPlayerProfile> {
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const res = await fetch(`${API_BASE_URL}/community/player/${username}`, {
      headers,
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Player '@${username}' not found`);
    const json = await res.json();
    return json.data;
  } catch {
    const postByAuthor = FALLBACK_COMMUNITY_POSTS.find(
      (p) => p.author.username.toLowerCase() === username.toLowerCase()
    );
    if (postByAuthor) {
      return {
        id: postByAuthor.author.id,
        username: postByAuthor.author.username,
        display_name: postByAuthor.author.display_name,
        avatar_url: postByAuthor.author.avatar_url,
        bio: "Leonida Hub verified contributor sharing verified Grand Theft Auto VI intel and analysis.",
        preferred_platform: postByAuthor.author.preferred_platform,
        is_verified: postByAuthor.author.is_verified,
        reputation_score: postByAuthor.author.reputation_score,
        created_at: "2026-01-15T00:00:00Z",
        posts_count: 1,
        followers_count: 42,
        following_count: 12,
        is_following: false,
        is_blocked: false,
        is_muted: false,
      };
    }
    throw new Error(`Player '@${username}' not found`);
  }
}

export async function toggleFollowPlayer(
  playerId: string,
  token: string
): Promise<{ is_following: boolean; followers_count: number }> {
  const res = await fetch(`${API_BASE_URL}/community/player/${playerId}/follow`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Failed to update follow status");
  const json = await res.json();
  return json.data;
}

export async function toggleBlockPlayer(
  playerId: string,
  token: string
): Promise<{ is_blocked: boolean }> {
  const res = await fetch(`${API_BASE_URL}/community/player/${playerId}/block`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Failed to update block status");
  const json = await res.json();
  return json.data;
}

export async function toggleMutePlayer(
  playerId: string,
  token: string
): Promise<{ is_muted: boolean }> {
  const res = await fetch(`${API_BASE_URL}/community/player/${playerId}/mute`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Failed to update mute status");
  const json = await res.json();
  return json.data;
}

export async function reportCommunityContent(
  payload: ReportPayload,
  token: string
): Promise<boolean> {
  const res = await fetch(`${API_BASE_URL}/community/reports`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to submit moderation report");
  return true;
}
