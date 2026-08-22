// The site is designed to run perfectly well with no backend at all.
// Drop a URL + anon key into .env and every data call in src/lib/api.js
// silently switches from the bundled JSON to live Postgres — no component
// anywhere needs to change.

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

let clientPromise = null;

/**
 * Resolves to a Supabase client, or null when no project is configured.
 * The SDK is imported dynamically so a site running on bundled data never
 * ships it — the module only enters the network on the first real query.
 */
export function getSupabase() {
  if (!isSupabaseConfigured) return Promise.resolve(null);

  if (!clientPromise) {
    clientPromise = import("@supabase/supabase-js").then(({ createClient }) =>
      // Staff sign-in lives in /admin, so the session has to survive a reload.
      createClient(url, anonKey, {
        auth: { persistSession: true, autoRefreshToken: true },
      })
    );
  }

  return clientPromise;
}
