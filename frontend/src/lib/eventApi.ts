/**
 * Events Calendar API Client (Phase 6)
 * Interfaces with FastAPI Backend at /api/v1/events/*
 */

import { getApiBaseUrl } from "./apiConfig";

const API_BASE_URL = getApiBaseUrl() || "";

export interface EventCategory {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  color?: string | null;
  is_active: boolean;
  events_count: number;
}

export interface EventSource {
  id: string;
  name: string;
  website_url: string;
  source_type: string;
  reliability_score: number;
}

export type EventVerificationStatus = "OFFICIAL" | "VERIFIED" | "COMMUNITY" | "UNCONFIRMED";

export interface EventItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  short_summary?: string | null;
  category_id: string;
  category_name: string;
  category_slug: string;
  category_color?: string | null;
  source_id?: string | null;
  source_name?: string | null;
  source_url?: string | null;
  start_time: string;
  end_time?: string | null;
  timezone: string;
  location_type: string; // ONLINE, IN_PERSON, HYBRID
  location_name?: string | null;
  event_url?: string | null;
  stream_url?: string | null;
  verification_status: EventVerificationStatus;
  is_featured: boolean;
  is_cancelled: boolean;
  banner_image_url?: string | null;
  organizer_name: string;
  tags?: string | null;
  is_saved: boolean;
  has_reminder: boolean;
  reminders_count: number;
}

export interface EventReminderItem {
  id: string;
  user_id: string;
  event_id: string;
  lead_time_minutes: number;
  channel: string;
  is_sent: boolean;
  sent_at?: string | null;
  created_at: string;
  event_title?: string | null;
  event_slug?: string | null;
  event_start_time?: string | null;
}

export interface SavedEventItem {
  id: string;
  user_id: string;
  event_id: string;
  notes?: string | null;
  created_at: string;
  event?: EventItem | null;
}

export interface EventDetailItem extends EventItem {
  reminders: EventReminderItem[];
  related_events: EventItem[];
}

export interface FetchEventsParams {
  category?: string;
  status?: string;
  timeframe?: "upcoming" | "past" | "all";
  search?: string;
  page?: number;
  limit?: number;
  token?: string;
}

export const FALLBACK_EVENT_CATEGORIES: EventCategory[] = [
  {
    id: "ev-cat-official",
    name: "Official Milestones",
    slug: "official-milestones",
    description: "Confirmed Rockstar Games and Take-Two release milestones.",
    icon: "Flame",
    color: "#ff6b35",
    is_active: true,
    events_count: 2,
  },
  {
    id: "ev-cat-earnings",
    name: "Earnings & Briefings",
    slug: "earnings-briefings",
    description: "Quarterly Take-Two Interactive investor calls.",
    icon: "Briefcase",
    color: "#00f0ff",
    is_active: true,
    events_count: 1,
  },
  {
    id: "ev-cat-pc",
    name: "PC Launch Watch",
    slug: "pc-launch-watch",
    description: "Estimated PC announcement and release checkpoints.",
    icon: "Cpu",
    color: "#ff2d8d",
    is_active: true,
    events_count: 1,
  },
];

export const FALLBACK_EVENTS: EventItem[] = [
  {
    id: "ev-fb-1",
    title: "Take-Two Interactive Quarterly Investor Briefing",
    slug: "take-two-quarterly-investor-briefing",
    description:
      "Take-Two Interactive quarterly financial call covering Grand Theft Auto VI launch readiness, console pre-order windows, and development schedule confirmations.",
    short_summary: "Quarterly investor conference with official GTA VI release schedule commentary.",
    category_id: "ev-cat-earnings",
    category_name: "Earnings & Briefings",
    category_slug: "earnings-briefings",
    category_color: "#00f0ff",
    source_name: "Take-Two Interactive IR",
    source_url: "https://www.take2games.com/ir",
    start_time: "2027-02-06T21:30:00Z",
    end_time: "2027-02-06T22:30:00Z",
    timezone: "UTC",
    location_type: "ONLINE",
    location_name: "Global Webcast",
    event_url: "https://www.take2games.com/ir",
    stream_url: "https://www.take2games.com/ir",
    verification_status: "OFFICIAL",
    is_featured: true,
    is_cancelled: false,
    organizer_name: "Take-Two Interactive",
    tags: "take-two,earnings,schedule",
    is_saved: false,
    has_reminder: false,
    reminders_count: 284,
  },
  {
    id: "ev-fb-2",
    title: "GTA VI Marketing Showcase & Gameplay Deep-Dive Window",
    slug: "gta-6-gameplay-deep-dive-window",
    description:
      "Expected showcase period for extended Rockstar Newswire gameplay mechanics, Lucia & Jason protagonist features, and Leonida map preview.",
    short_summary: "Anticipated Rockstar gameplay trailer & deep-dive presentation.",
    category_id: "ev-cat-official",
    category_name: "Official Milestones",
    category_slug: "official-milestones",
    category_color: "#ff6b35",
    source_name: "Rockstar Games Newswire",
    source_url: "https://www.rockstargames.com/newswire",
    start_time: "2027-03-18T14:00:00Z",
    end_time: "2027-03-18T15:00:00Z",
    timezone: "UTC",
    location_type: "ONLINE",
    location_name: "Rockstar YouTube & Newswire",
    event_url: "https://www.rockstargames.com/newswire",
    verification_status: "VERIFIED",
    is_featured: true,
    is_cancelled: false,
    organizer_name: "Rockstar Games",
    tags: "rockstar,trailer,gameplay",
    is_saved: false,
    has_reminder: false,
    reminders_count: 612,
  },
  {
    id: "ev-fb-3",
    title: "Estimated Grand Theft Auto VI PC Edition Launch Window",
    slug: "estimated-gta6-pc-launch-window",
    description:
      "Projected PC edition launch window synchronized with our live Home Page countdown timer. Official Rockstar Games PC announcement and system specs are still pending.",
    short_summary: "Community-tracked target window for GTA VI PC launch and official specs.",
    category_id: "ev-cat-pc",
    category_name: "PC Launch Watch",
    category_slug: "pc-launch-watch",
    category_color: "#ff2d8d",
    source_name: "GTA 6 Player Hub Telemetry",
    source_url: "https://www.rockstargames.com/newswire",
    start_time: "2027-05-15T14:00:00Z",
    end_time: "2027-05-15T23:59:00Z",
    timezone: "UTC",
    location_type: "ONLINE",
    location_name: "Steam / Rockstar Games Launcher",
    verification_status: "UNCONFIRMED",
    is_featured: false,
    is_cancelled: false,
    organizer_name: "Community Telemetry",
    tags: "pc,specs,countdown",
    is_saved: false,
    has_reminder: false,
    reminders_count: 459,
  },
];

/**
 * Retrieves all active event categories.
 */
export async function fetchEventCategories(): Promise<EventCategory[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/events/categories`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return FALLBACK_EVENT_CATEGORIES;
    const json = await res.json();
    return json.data?.length ? json.data : FALLBACK_EVENT_CATEGORIES;
  } catch {
    return FALLBACK_EVENT_CATEGORIES;
  }
}

/**
 * Retrieves events filtered by category, status, timeframe, and search term.
 */
export async function fetchEvents(params: FetchEventsParams = {}): Promise<EventItem[]> {
  try {
    const query = new URLSearchParams();
    if (params.category) query.set("category", params.category);
    if (params.status) query.set("status", params.status);
    if (params.timeframe) query.set("timeframe", params.timeframe);
    if (params.search) query.set("search", params.search);
    if (params.page) query.set("page", params.page.toString());
    if (params.limit) query.set("limit", params.limit.toString());

    const headers: Record<string, string> = { Accept: "application/json" };
    if (params.token) {
      headers["Authorization"] = `Bearer ${params.token}`;
    }

    const res = await fetch(`${API_BASE_URL}/events?${query.toString()}`, {
      cache: "no-store",
      headers,
    });
    if (!res.ok) throw new Error("Failed to load events");
    const json = await res.json();
    return json.data || [];
  } catch {
    let list = [...FALLBACK_EVENTS];
    if (params.category) {
      list = list.filter((e) => e.category_slug === params.category);
    }
    if (params.status) {
      list = list.filter((e) => e.verification_status === params.status);
    }
    if (params.search) {
      const s = params.search.toLowerCase();
      list = list.filter(
        (e) =>
          e.title.toLowerCase().includes(s) ||
          e.description.toLowerCase().includes(s)
      );
    }
    if (params.timeframe === "past") {
      list = list.filter((e) => new Date(e.start_time).getTime() < Date.now());
    }
    return list;
  }
}

/**
 * Retrieves a single event by slug.
 */
export async function fetchEventBySlug(slug: string, token?: string): Promise<EventDetailItem> {
  try {
    const headers: Record<string, string> = { Accept: "application/json" };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE_URL}/events/${slug}`, {
      cache: "no-store",
      headers,
    });
    if (!res.ok) throw new Error(`Event '${slug}' not found`);
    const json = await res.json();
    return json.data;
  } catch {
    const fallback = FALLBACK_EVENTS.find((e) => e.slug === slug);
    if (fallback) {
      return {
        ...fallback,
        reminders: [],
        related_events: FALLBACK_EVENTS.filter((e) => e.id !== fallback.id),
      };
    }
    throw new Error(`Event '${slug}' not found`);
  }
}

/**
 * Toggles or saves an event to player's calendar.
 */
export async function toggleSaveEvent(
  eventId: string,
  token: string,
  notes?: string
): Promise<{ is_saved: boolean; message: string }> {
  const res = await fetch(`${API_BASE_URL}/events/${eventId}/save`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ notes }),
  });
  if (!res.ok) throw new Error("Failed to save event");
  const json = await res.json();
  return json.data;
}

/**
 * Unsaves an event.
 */
export async function unsaveEvent(
  eventId: string,
  token: string
): Promise<{ is_saved: boolean; message: string }> {
  const res = await fetch(`${API_BASE_URL}/events/${eventId}/save`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Failed to unsave event");
  const json = await res.json();
  return json.data;
}

/**
 * Retrieves player's saved events.
 */
export async function fetchPlayerSavedEvents(token: string): Promise<SavedEventItem[]> {
  const res = await fetch(`${API_BASE_URL}/events/saved`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });
  if (!res.ok) throw new Error("Failed to load saved events");
  const json = await res.json();
  return json.data || [];
}

/**
 * Sets an event reminder for the player.
 */
export async function setEventReminder(
  eventId: string,
  token: string,
  leadTimeMinutes: number = 60,
  channel: string = "IN_APP"
): Promise<EventReminderItem> {
  const res = await fetch(`${API_BASE_URL}/events/${eventId}/reminders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ lead_time_minutes: leadTimeMinutes, channel }),
  });
  if (!res.ok) throw new Error("Failed to create reminder");
  const json = await res.json();
  return json.data;
}

/**
 * Deletes an event reminder.
 */
export async function deleteEventReminder(
  reminderId: string,
  token: string
): Promise<{ deleted: boolean }> {
  const res = await fetch(`${API_BASE_URL}/events/reminders/${reminderId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Failed to remove reminder");
  const json = await res.json();
  return json.data;
}

/**
 * Retrieves player's active event reminders.
 */
export async function fetchPlayerReminders(token: string): Promise<EventReminderItem[]> {
  const res = await fetch(`${API_BASE_URL}/events/reminders`, {
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });
  if (!res.ok) throw new Error("Failed to load reminders");
  const json = await res.json();
  return json.data || [];
}
