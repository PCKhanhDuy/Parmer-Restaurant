import { getSupabase, isSupabaseConfigured } from "./supabase";
import { menuCategories, tastingMenu } from "../data/menu";

/**
 * The one and only data layer.
 *
 * Every function here has two branches: a Supabase query and a local fallback.
 * Components never import Supabase directly and never branch on it themselves,
 * so connecting the real database is purely a matter of filling in .env and
 * running supabase/schema.sql.
 */

export const LOCAL_RESERVATIONS_KEY = "parmer.reservations";
export const LOCAL_ENQUIRIES_KEY = "parmer.enquiries";
export const LOCAL_SUBSCRIBERS_KEY = "parmer.subscribers";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function readLocal(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeLocal(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode — the booking still resolves, it just is not remembered */
  }
}

/* ── Menu ──────────────────────────────────────────────────────────────── */

export async function getMenu() {
  if (!isSupabaseConfigured) {
    await delay(120);
    return menuCategories;
  }

  const db = await getSupabase();
  const { data, error } = await db
    .from("menu_categories")
    .select(
      "slug, name, kicker, description, sort_order, menu_items ( name, description, price, tags, image, sort_order, is_available )"
    )
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("sort_order", { referencedTable: "menu_items", ascending: true });

  if (error) throw error;

  return (data ?? []).map((category) => ({
    ...category,
    items: (category.menu_items ?? []).filter((item) => item.is_available !== false),
  }));
}

export async function getTastingMenu() {
  if (!isSupabaseConfigured) {
    await delay(80);
    return tastingMenu;
  }

  const db = await getSupabase();
  const { data, error } = await db
    .from("tasting_menus")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return data ?? tastingMenu;
}

/* ── Availability ──────────────────────────────────────────────────────── */

export const SERVICES = {
  lunch: {
    label: { en: "Lunch", vi: "Bữa trưa" },
    slots: ["11:30", "12:00", "12:30", "13:00", "13:30"],
  },
  dinner: {
    label: { en: "Dinner", vi: "Bữa tối" },
    slots: ["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"],
  },
};

// 0 = Sunday. Monday is dark; lunch runs Friday, Saturday and Sunday only.
export function servicesForDate(dateString) {
  const day = new Date(`${dateString}T12:00:00`).getDay();
  if (day === 1) return [];
  if (day === 0) return ["lunch"];
  if (day === 5 || day === 6) return ["lunch", "dinner"];
  return ["dinner"];
}

export function isClosed(dateString) {
  return servicesForDate(dateString).length === 0;
}

/**
 * Returns every slot for a date with a remaining-seat count.
 * Without a database we deterministically pseudo-fill the book so the UI has
 * something honest-looking to render; with one, we count confirmed covers.
 */
export async function getAvailability(dateString, service) {
  const slots = SERVICES[service]?.slots ?? [];
  const capacity = 48;

  if (!isSupabaseConfigured) {
    await delay(260);
    const seed = [...dateString].reduce((total, char) => total + char.charCodeAt(0), 0);
    return slots.map((time, index) => {
      const taken = (seed * (index + 3) * 7) % 46;
      return { time, seatsLeft: Math.max(0, capacity - taken) };
    });
  }

  // reservation_load is an aggregate view — the public site can count covers
  // per slot without ever being able to read another guest's booking.
  const db = await getSupabase();
  const { data, error } = await db
    .from("reservation_load")
    .select("time, covers")
    .eq("date", dateString);

  if (error) throw error;

  return slots.map((time) => {
    const taken = (data ?? [])
      .filter((row) => String(row.time).slice(0, 5) === time)
      .reduce((total, row) => total + (row.covers ?? 0), 0);
    return { time, seatsLeft: Math.max(0, capacity - taken) };
  });
}

/* ── Reservations ──────────────────────────────────────────────────────── */

function makeReference() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-4);
  const noise = Math.random().toString(36).toUpperCase().slice(2, 4);
  return `PR-${stamp}${noise}`;
}

export async function createReservation(input) {
  const record = {
    reference: makeReference(),
    date: input.date,
    time: input.time,
    service: input.service,
    party_size: Number(input.partySize),
    occasion: input.occasion || null,
    seating: input.seating || "dining-room",
    first_name: input.firstName.trim(),
    last_name: input.lastName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    notes: input.notes?.trim() || null,
    marketing_opt_in: Boolean(input.marketingOptIn),
    status: "pending",
  };

  if (!isSupabaseConfigured) {
    await delay(900);
    const all = readLocal(LOCAL_RESERVATIONS_KEY, []);
    const saved = { ...record, id: record.reference, created_at: new Date().toISOString() };
    writeLocal(LOCAL_RESERVATIONS_KEY, [saved, ...all].slice(0, 50));
    return saved;
  }

  // No select policy on `reservations` by design — a guest must never be able
  // to read the book — so we do not ask Postgres to return the row.
  const db = await getSupabase();
  const { error } = await db.from("reservations").insert(record);
  if (error) throw error;
  return record;
}

export function getLocalReservations() {
  return readLocal(LOCAL_RESERVATIONS_KEY, []);
}

/* ── Enquiries & newsletter ────────────────────────────────────────────── */

export async function sendEnquiry(input) {
  const record = {
    name: input.name.trim(),
    email: input.email.trim(),
    subject: input.subject,
    message: input.message.trim(),
  };

  if (!isSupabaseConfigured) {
    await delay(800);
    const saved = {
      ...record,
      id: makeReference(),
      handled: false,
      created_at: new Date().toISOString(),
    };
    writeLocal(LOCAL_ENQUIRIES_KEY, [saved, ...readLocal(LOCAL_ENQUIRIES_KEY, [])].slice(0, 200));
    return saved;
  }

  const db = await getSupabase();
  const { error } = await db.from("enquiries").insert(record);
  if (error) throw error;
  return record;
}

export async function subscribe(email) {
  const record = { email: email.trim().toLowerCase(), source: "footer" };

  if (!isSupabaseConfigured) {
    await delay(700);
    const all = readLocal(LOCAL_SUBSCRIBERS_KEY, []);
    if (!all.some((row) => row.email === record.email)) {
      writeLocal(LOCAL_SUBSCRIBERS_KEY, [
        { ...record, id: makeReference(), created_at: new Date().toISOString() },
        ...all,
      ]);
    }
    return record;
  }

  const db = await getSupabase();
  const { error } = await db
    .from("subscribers")
    .upsert(record, { onConflict: "email", ignoreDuplicates: true });

  if (error) throw error;
  return record;
}

/* ── Managing an existing booking ──────────────────────────────────────── */

/**
 * Looks a booking up by reference *and* email — both are required, because a
 * reference alone must never expose a guest's details. With Supabase this runs
 * through a security-definer RPC rather than a select policy, so the table
 * itself stays unreadable.
 */
export async function lookupReservation(reference, email) {
  const ref = reference.trim().toUpperCase();
  const mail = email.trim().toLowerCase();

  if (!isSupabaseConfigured) {
    await delay(650);
    const match = readLocal(LOCAL_RESERVATIONS_KEY, []).find(
      (row) => row.reference === ref && row.email.toLowerCase() === mail
    );
    return match ?? null;
  }

  const db = await getSupabase();
  const { data, error } = await db.rpc("lookup_reservation", {
    p_reference: ref,
    p_email: mail,
  });
  if (error) throw error;
  return data?.[0] ?? null;
}

export async function cancelReservation(reference, email) {
  const ref = reference.trim().toUpperCase();
  const mail = email.trim().toLowerCase();

  if (!isSupabaseConfigured) {
    await delay(700);
    const all = readLocal(LOCAL_RESERVATIONS_KEY, []);
    let cancelled = false;
    const next = all.map((row) => {
      if (row.reference === ref && row.email.toLowerCase() === mail) {
        cancelled = true;
        return { ...row, status: "cancelled" };
      }
      return row;
    });
    writeLocal(LOCAL_RESERVATIONS_KEY, next);
    return cancelled;
  }

  const db = await getSupabase();
  const { data, error } = await db.rpc("cancel_reservation", {
    p_reference: ref,
    p_email: mail,
  });
  if (error) throw error;
  return Boolean(data);
}
