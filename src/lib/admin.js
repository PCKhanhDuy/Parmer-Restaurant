import { getSupabase, isSupabaseConfigured } from "./supabase";
import {
  LOCAL_ENQUIRIES_KEY,
  LOCAL_RESERVATIONS_KEY,
  LOCAL_SUBSCRIBERS_KEY,
  readLocal,
  writeLocal,
} from "./api";
import { addDays, toISODate } from "./utils";

/**
 * Staff-side data layer.
 *
 * Same two-branch shape as src/lib/api.js: a Supabase query, or the browser's
 * own localStorage when no project is configured. Nothing here decides who is
 * allowed to see what — supabase/admin.sql does, through row-level policies.
 */

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const STATUSES = ["pending", "confirmed", "seated", "cancelled", "no-show"];

/* ── Demo book ─────────────────────────────────────────────────────────────
   Without a database the admin would open on an empty screen, which tells you
   nothing about whether it works. This seeds a plausible week, once, and
   marks every row so it can be told apart from a real local booking.        */

const DEMO_GUESTS = [
  ["Trần", "Minh Anh", "minhanh.tran@example.com", "+84 90 123 4567"],
  ["Nguyễn", "Bảo Châu", "bchau@example.com", "+84 91 884 2201"],
  ["Phạm", "Quốc Duy", "duy.pham@example.com", "+84 98 771 5510"],
  ["Okonkwo", "James", "j.okonkwo@example.com", "+44 7700 900112"],
  ["Lefèvre", "Camille", "camille.l@example.com", "+33 6 12 34 56 78"],
  ["Lê", "Thu Hà", "thuha.le@example.com", "+84 93 220 8891"],
  ["Vũ", "Gia Hân", "gia.han@example.com", "+84 96 445 1120"],
  ["Đặng", "Hoàng Nam", "namdang@example.com", "+84 90 002 7788"],
  ["Suzuki", "Kenji", "k.suzuki@example.com", "+81 90 1234 5678"],
  ["Hoàng", "Tuệ Lâm", "tuelam@example.com", "+84 97 118 3344"],
];

const DEMO_NOTES = [
  null,
  "One guest is coeliac — no wheat at all, please.",
  "Anniversary. A candle on the sweet plate if you can.",
  "Two vegetarians in the party.",
  null,
  "Arriving from the airport, may be ten minutes late.",
  "Wheelchair access needed — the side entrance is fine.",
  null,
];

const DEMO_SEEDED_KEY = "parmer.demo-seeded";

export function seedDemoBook() {
  if (isSupabaseConfigured) return;
  try {
    if (window.localStorage.getItem(DEMO_SEEDED_KEY)) return;
  } catch {
    return; // private mode — leave the book as whatever this session made
  }

  const today = new Date();
  const rows = [];

  for (let offset = -2; offset <= 12; offset += 1) {
    const date = toISODate(addDays(today, offset));
    const weekday = new Date(`${date}T12:00:00`).getDay();
    if (weekday === 1) continue; // closed

    // Busier at the weekend, quieter early in the week.
    const count = weekday === 5 || weekday === 6 ? 5 : weekday === 0 ? 3 : 2;

    for (let i = 0; i < count; i += 1) {
      const seed = Math.abs(offset * 7 + i * 13);
      const guest = DEMO_GUESTS[seed % DEMO_GUESTS.length];
      const dinner = weekday === 0 ? false : i % 4 !== 0;
      const slots = dinner
        ? ["18:00", "18:30", "19:00", "19:30", "20:00", "20:30"]
        : ["11:30", "12:00", "12:30", "13:00"];

      rows.push({
        id: `DEMO-${date}-${i}`,
        reference: `PR-D${String(seed).padStart(2, "0")}${i}${Math.abs(offset)}`,
        date,
        time: slots[seed % slots.length],
        service: dinner ? "dinner" : "lunch",
        party_size: [2, 2, 3, 4, 2, 6, 8][seed % 7],
        seating: ["dining-room", "dining-room", "counter", "cellar"][seed % 4],
        occasion: ["No occasion", "Birthday", "Anniversary", "Business"][seed % 4],
        first_name: guest[1],
        last_name: guest[0],
        email: guest[2],
        phone: guest[3],
        notes: DEMO_NOTES[seed % DEMO_NOTES.length],
        marketing_opt_in: seed % 3 === 0,
        status:
          offset < 0
            ? seed % 6 === 0
              ? "no-show"
              : "seated"
            : seed % 7 === 0
              ? "cancelled"
              : seed % 3 === 0
                ? "pending"
                : "confirmed",
        created_at: new Date().toISOString(),
        demo: true,
      });
    }
  }

  const existing = readLocal(LOCAL_RESERVATIONS_KEY, []);
  writeLocal(LOCAL_RESERVATIONS_KEY, [...existing, ...rows]);

  if (!readLocal(LOCAL_ENQUIRIES_KEY, []).length) {
    writeLocal(LOCAL_ENQUIRIES_KEY, [
      {
        id: "DEMO-E1",
        name: "Đỗ Khánh Vy",
        email: "khanhvy@example.com",
        subject: "Private dining",
        message:
          "Space: Salon Parmer\nFormat: Seated dinner\nPreferred date: next month\nParty size: 9 — 22\n\nCompany year-end dinner for eighteen. Two vegetarians.",
        handled: false,
        created_at: new Date().toISOString(),
        demo: true,
      },
      {
        id: "DEMO-E2",
        name: "Marco Bianchi",
        email: "m.bianchi@example.com",
        subject: "Press",
        message: "Writing a piece on Saigon dining for an Italian monthly. Could we visit?",
        handled: true,
        created_at: new Date(Date.now() - 86_400_000).toISOString(),
        demo: true,
      },
      {
        id: "DEMO-E3",
        name: "Lý Thanh Trúc",
        email: "truc.ly@example.com",
        subject: "Careers",
        message: "Four years on the pass in Đà Nẵng. Is the kitchen taking commis?",
        handled: false,
        created_at: new Date(Date.now() - 3 * 86_400_000).toISOString(),
        demo: true,
      },
    ]);
  }

  if (!readLocal(LOCAL_SUBSCRIBERS_KEY, []).length) {
    writeLocal(
      LOCAL_SUBSCRIBERS_KEY,
      DEMO_GUESTS.slice(0, 6).map((guest, index) => ({
        id: `DEMO-S${index}`,
        email: guest[2],
        source: "footer",
        created_at: new Date(Date.now() - index * 86_400_000).toISOString(),
        demo: true,
      }))
    );
  }

  try {
    window.localStorage.setItem(DEMO_SEEDED_KEY, "1");
  } catch {
    /* nothing to remember */
  }
}

export function clearDemoBook() {
  [LOCAL_RESERVATIONS_KEY, LOCAL_ENQUIRIES_KEY, LOCAL_SUBSCRIBERS_KEY, DEMO_SEEDED_KEY].forEach(
    (key) => {
      try {
        window.localStorage.removeItem(key);
      } catch {
        /* ignore */
      }
    }
  );
}

/* ── Reservations ──────────────────────────────────────────────────────── */

const byDateThenTime = (a, b) =>
  a.date === b.date ? String(a.time).localeCompare(String(b.time)) : a.date.localeCompare(b.date);

export async function listReservations({ from, to, status = "all", search = "" } = {}) {
  if (!isSupabaseConfigured) {
    await delay(180);
    const term = search.trim().toLowerCase();
    return readLocal(LOCAL_RESERVATIONS_KEY, [])
      .filter((row) => (from ? row.date >= from : true))
      .filter((row) => (to ? row.date <= to : true))
      .filter((row) => (status === "all" ? true : row.status === status))
      .filter((row) =>
        term
          ? `${row.first_name} ${row.last_name} ${row.email} ${row.reference}`
              .toLowerCase()
              .includes(term)
          : true
      )
      .sort(byDateThenTime);
  }

  const db = await getSupabase();
  let query = db.from("reservations").select("*").order("date").order("time");
  if (from) query = query.gte("date", from);
  if (to) query = query.lte("date", to);
  if (status !== "all") query = query.eq("status", status);
  if (search.trim()) {
    const term = `%${search.trim()}%`;
    query = query.or(
      `first_name.ilike.${term},last_name.ilike.${term},email.ilike.${term},reference.ilike.${term}`
    );
  }

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function updateReservationStatus(id, status) {
  if (!STATUSES.includes(status)) throw new Error(`Unknown status: ${status}`);

  if (!isSupabaseConfigured) {
    await delay(220);
    const all = readLocal(LOCAL_RESERVATIONS_KEY, []);
    writeLocal(
      LOCAL_RESERVATIONS_KEY,
      all.map((row) => (row.id === id || row.reference === id ? { ...row, status } : row))
    );
    return true;
  }

  const db = await getSupabase();
  const { error } = await db.from("reservations").update({ status }).eq("id", id);
  if (error) throw error;
  return true;
}

/** Covers and counts per day, for the dashboard. */
export async function getServiceSummary(from, to) {
  if (!isSupabaseConfigured) {
    await delay(160);
    const rows = readLocal(LOCAL_RESERVATIONS_KEY, []).filter(
      (row) => row.date >= from && row.date <= to
    );
    const days = new Map();
    rows.forEach((row) => {
      const day = days.get(row.date) ?? {
        date: row.date,
        covers: 0,
        bookings: 0,
        pending: 0,
        confirmed: 0,
        cancelled: 0,
      };
      if (["pending", "confirmed", "seated"].includes(row.status)) day.covers += row.party_size;
      if (row.status !== "cancelled") day.bookings += 1;
      if (row.status === "pending") day.pending += 1;
      if (row.status === "confirmed") day.confirmed += 1;
      if (row.status === "cancelled") day.cancelled += 1;
      days.set(row.date, day);
    });
    return [...days.values()].sort((a, b) => a.date.localeCompare(b.date));
  }

  const db = await getSupabase();
  const { data, error } = await db.rpc("service_summary", { p_from: from, p_to: to });
  if (error) throw error;
  return data ?? [];
}

/* ── Enquiries ─────────────────────────────────────────────────────────── */

export async function listEnquiries({ handled = "all" } = {}) {
  if (!isSupabaseConfigured) {
    await delay(160);
    return readLocal(LOCAL_ENQUIRIES_KEY, [])
      .filter((row) => (handled === "all" ? true : row.handled === (handled === "handled")))
      .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
  }

  const db = await getSupabase();
  let query = db.from("enquiries").select("*").order("created_at", { ascending: false });
  if (handled !== "all") query = query.eq("handled", handled === "handled");
  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function setEnquiryHandled(id, handled) {
  if (!isSupabaseConfigured) {
    await delay(180);
    const all = readLocal(LOCAL_ENQUIRIES_KEY, []);
    writeLocal(
      LOCAL_ENQUIRIES_KEY,
      all.map((row) => (row.id === id ? { ...row, handled } : row))
    );
    return true;
  }

  const db = await getSupabase();
  const { error } = await db.from("enquiries").update({ handled }).eq("id", id);
  if (error) throw error;
  return true;
}

/* ── Subscribers ───────────────────────────────────────────────────────── */

export async function listSubscribers() {
  if (!isSupabaseConfigured) {
    await delay(150);
    return readLocal(LOCAL_SUBSCRIBERS_KEY, []).sort((a, b) =>
      String(b.created_at).localeCompare(String(a.created_at))
    );
  }

  const db = await getSupabase();
  const { data, error } = await db
    .from("subscribers")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function removeSubscriber(id) {
  if (!isSupabaseConfigured) {
    await delay(180);
    writeLocal(
      LOCAL_SUBSCRIBERS_KEY,
      readLocal(LOCAL_SUBSCRIBERS_KEY, []).filter((row) => row.id !== id)
    );
    return true;
  }

  const db = await getSupabase();
  const { error } = await db.from("subscribers").delete().eq("id", id);
  if (error) throw error;
  return true;
}

/* ── Export ────────────────────────────────────────────────────────────── */

/** RFC 4180 quoting — a note containing a comma must not split the row. */
export function toCsv(rows, columns) {
  const escape = (value) => {
    const text = value === null || value === undefined ? "" : String(value);
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const head = columns.map((column) => escape(column.label)).join(",");
  const body = rows.map((row) => columns.map((column) => escape(row[column.key])).join(","));
  return [head, ...body].join("\r\n");
}

export function downloadCsv(filename, csv) {
  // The BOM is what makes Excel open UTF-8 Vietnamese correctly.
  const blob = new Blob([`﻿${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
