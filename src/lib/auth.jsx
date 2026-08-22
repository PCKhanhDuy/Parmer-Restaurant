import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getSupabase, isSupabaseConfigured } from "./supabase";

/**
 * Staff authentication.
 *
 * With Supabase configured this is real: email + password against Supabase
 * Auth, and the row-level policies in supabase/admin.sql decide what the
 * session can actually see. Nothing here grants access — the database does.
 *
 * With no Supabase project, the admin runs in DEMO MODE against the bookings
 * in this browser's localStorage. That mode has no security whatsoever and
 * says so on every screen; it exists so the admin can be looked at before a
 * database exists, not so it can be deployed.
 */

export const DEMO_USER = "admin";
export const DEMO_PASSWORD = "11223344";
const DEMO_SESSION_KEY = "parmer.demo-staff";

const AuthContext = createContext(null);

function readDemoSession() {
  try {
    const raw = window.sessionStorage.getItem(DEMO_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [staff, setStaff] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    if (!isSupabaseConfigured) {
      const demo = readDemoSession();
      if (alive) {
        setSession(demo);
        setStaff(demo);
        setLoading(false);
      }
      return () => {
        alive = false;
      };
    }

    let unsubscribe = () => {};

    getSupabase().then(async (db) => {
      const { data } = await db.auth.getSession();
      if (!alive) return;
      setSession(data.session ?? null);
      if (data.session) await loadStaff(db, data.session, alive, setStaff);
      setLoading(false);

      const { data: listener } = db.auth.onAuthStateChange(async (_event, next) => {
        if (!alive) return;
        setSession(next ?? null);
        if (next) {
          await loadStaff(db, next, alive, setStaff);
        } else {
          setStaff(null);
        }
      });
      unsubscribe = () => listener.subscription.unsubscribe();
    });

    return () => {
      alive = false;
      unsubscribe();
    };
  }, []);

  async function signIn(email, password) {
    if (!isSupabaseConfigured) {
      // Demo mode takes a plain username, not an address — there is no mailbox
      // behind it and nothing is sent anywhere.
      const user = String(email).trim().toLowerCase();
      if (user !== DEMO_USER || password !== DEMO_PASSWORD) {
        return { error: "credentials" };
      }
      const demo = {
        demo: true,
        user: { email: DEMO_USER },
        name: "Admin",
        role: "manager",
      };
      try {
        window.sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(demo));
      } catch {
        /* the session simply will not survive a reload */
      }
      setSession(demo);
      setStaff(demo);
      return { error: null };
    }

    const db = await getSupabase();
    const { data, error } = await db.auth.signInWithPassword({ email, password });
    if (error) return { error: "credentials" };

    // Signing in is not the same as being staff. If there is no row in
    // `staff`, every policy will refuse — so refuse here too, clearly.
    const { data: row } = await db
      .from("staff")
      .select("email, name, role")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (!row) {
      await db.auth.signOut();
      return { error: "not-staff" };
    }

    setStaff(row);
    return { error: null };
  }

  async function signOut() {
    if (!isSupabaseConfigured) {
      try {
        window.sessionStorage.removeItem(DEMO_SESSION_KEY);
      } catch {
        /* nothing to clear */
      }
      setSession(null);
      setStaff(null);
      return;
    }
    const db = await getSupabase();
    await db.auth.signOut();
    setSession(null);
    setStaff(null);
  }

  const value = useMemo(
    () => ({
      session,
      staff,
      loading,
      signIn,
      signOut,
      isDemo: !isSupabaseConfigured,
      isSignedIn: Boolean(session),
    }),
    [session, staff, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

async function loadStaff(db, session, alive, setStaff) {
  const { data } = await db
    .from("staff")
    .select("email, name, role")
    .eq("user_id", session.user.id)
    .maybeSingle();
  if (alive) setStaff(data ?? null);
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}
