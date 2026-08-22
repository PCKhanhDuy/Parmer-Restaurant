import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { Monogram } from "../../components/Logo";
import LanguageToggle from "../../components/LanguageToggle";
import { AdminButton, Field } from "../../components/admin/AdminUI";
import { admin as copy } from "../../data/copyAdmin";
import { useT } from "../../lib/i18n";
import { useAuth } from "../../lib/auth";
import { cx } from "../../lib/utils";

const ERRORS = {
  credentials: copy.errCredentials,
  "not-staff": copy.errNotStaff,
};

// The public site's inputClass is built for ink-on-bone. This screen is the one
// dark surface in the admin, so it gets its own field styling rather than a
// string of overrides that fight the base classes.
const darkInput =
  "w-full border border-bone/30 bg-ink/40 px-3 py-2.5 text-sm text-bone " +
  "placeholder:text-bone/30 transition-colors focus:border-brass-2 focus:outline-none";

export default function AdminLogin() {
  const t = useT();
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, isSignedIn, isDemo, loading } = useAuth();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [reveal, setReveal] = useState(false);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    document.title = "Parmer — Sign in";
  }, []);

  if (!loading && isSignedIn) {
    return <Navigate to={location.state?.from ?? "/admin"} replace />;
  }

  async function onSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const result = await signIn(name, password);
    setBusy(false);
    if (result.error) {
      setError(ERRORS[result.error] ?? copy.errCredentials);
      return;
    }
    navigate(location.state?.from ?? "/admin", { replace: true });
  }

  return (
    <div className="grain flex min-h-screen flex-col bg-ink text-bone">
      <div className="flex items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3 text-bone">
          <Monogram className="h-8" />
          <span className="font-display text-lg">{t(copy.title)}</span>
        </Link>
        <LanguageToggle tone="light" />
      </div>

      <div className="flex flex-1 items-center justify-center px-5 pb-20">
        <div className="w-full max-w-sm">
          <p className="eyebrow text-brass-2">{t(copy.loginTitle)}</p>
          <h1 className="display-md mt-5">{t(copy.signIn)}</h1>
          <p className="mt-4 text-sm leading-relaxed text-bone/60">{t(copy.loginLead)}</p>

          {isDemo && (
            <div className="mt-7 flex gap-3 border border-brass/40 bg-brass/10 p-4">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brass-2" strokeWidth={1.6} />
              <div className="text-xs leading-relaxed text-bone/70">
                <p className="font-medium uppercase tracking-[0.16em] text-brass-2">
                  {t(copy.demoBadge)}
                </p>
                <p className="mt-2">{t(copy.demoWarning)}</p>
              </div>
            </div>
          )}

          <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
            <Field label={t(isDemo ? copy.username : copy.email)} tone="light">
              <input
                // Demo mode signs in with a plain username; a real project uses
                // the email the Supabase account was created with.
                type={isDemo ? "text" : "email"}
                value={name}
                autoComplete="username"
                autoCapitalize="none"
                spellCheck="false"
                onChange={(event) => setName(event.target.value)}
                className={darkInput}
              />
            </Field>

            <Field label={t(copy.password)} tone="light">
              <span className="relative block">
                <input
                  type={reveal ? "text" : "password"}
                  value={password}
                  autoComplete="current-password"
                  onChange={(event) => setPassword(event.target.value)}
                  className={cx(darkInput, "pr-11")}
                />
                <button
                  type="button"
                  onClick={() => setReveal((value) => !value)}
                  aria-label={t(reveal ? copy.hidePassword : copy.showPassword)}
                  className="absolute right-0 top-0 grid h-full w-11 place-items-center text-bone/45 transition-colors hover:text-bone"
                >
                  {reveal ? (
                    <EyeOff className="h-4 w-4" strokeWidth={1.6} />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={1.6} />
                  )}
                </button>
              </span>
            </Field>

            {error && (
              <p className="border-l-2 border-claret-2 pl-3 text-xs leading-relaxed text-claret-2">
                {t(error)}
              </p>
            )}

            <AdminButton type="submit" variant="solid" disabled={busy} className="w-full py-3">
              {busy ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.8} />
                  {t(copy.signingIn)}
                </>
              ) : (
                <>
                  {t(copy.signIn)}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </>
              )}
            </AdminButton>
          </form>

          <Link
            to="/"
            className="link-rule mt-8 inline-block text-[0.66rem] uppercase tracking-[0.18em] text-bone/50"
          >
            {t(copy.backToSite)}
          </Link>
        </div>
      </div>
    </div>
  );
}
