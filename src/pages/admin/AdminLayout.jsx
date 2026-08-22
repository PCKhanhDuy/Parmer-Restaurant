import { useEffect } from "react";
import { NavLink, Navigate, Outlet, useLocation } from "react-router-dom";
import { AlertTriangle, ArrowLeft, LogOut } from "lucide-react";
import { Monogram } from "../../components/Logo";
import LanguageToggle from "../../components/LanguageToggle";
import { AdminButton, Loading } from "../../components/admin/AdminUI";
import { admin as copy } from "../../data/copyAdmin";
import { useT } from "../../lib/i18n";
import { useAuth } from "../../lib/auth";
import { clearDemoBook, seedDemoBook } from "../../lib/admin";
import { cx } from "../../lib/utils";

const NAV = [
  { to: "/admin", end: true, label: copy.navDashboard },
  { to: "/admin/book", label: copy.navReservations },
  { to: "/admin/inbox", label: copy.navEnquiries },
  { to: "/admin/list", label: copy.navSubscribers },
];

export default function AdminLayout() {
  const t = useT();
  const location = useLocation();
  const { isSignedIn, loading, signOut, staff, isDemo } = useAuth();

  // The staff side must never be indexed, whatever a crawler is told elsewhere.
  useEffect(() => {
    const tag = document.createElement("meta");
    tag.name = "robots";
    tag.content = "noindex, nofollow";
    document.head.appendChild(tag);
    document.title = "Parmer — Service";
    return () => tag.remove();
  }, []);

  useEffect(() => {
    if (isSignedIn && isDemo) seedDemoBook();
  }, [isSignedIn, isDemo]);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-parchment/40">
        <Loading />
      </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return (
    <div className="min-h-screen bg-parchment/40 text-ink">
      <header className="sticky top-0 z-40 border-b border-ink/12 bg-bone/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Monogram className="h-7 text-ink" />
            <span className="font-display text-lg leading-none">{t(copy.title)}</span>
            {isDemo && (
              <span className="border border-brass/50 bg-brass/10 px-2 py-0.5 text-[0.55rem] uppercase tracking-[0.18em] text-brass">
                {t(copy.demoBadge)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            <LanguageToggle />
            <span className="hidden text-xs text-ink/50 sm:inline">
              {staff?.name || staff?.user?.email || staff?.email}
            </span>
            <AdminButton as="a" href="/" className="hidden sm:inline-flex">
              <ArrowLeft className="h-3 w-3" strokeWidth={1.8} />
              {t(copy.backToSite)}
            </AdminButton>
            <AdminButton onClick={signOut}>
              <LogOut className="h-3 w-3" strokeWidth={1.8} />
              {t(copy.signOut)}
            </AdminButton>
          </div>
        </div>

        <nav className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <ul className="-mb-px flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end}>
                  {({ isActive }) => (
                    <span
                      className={cx(
                        "block whitespace-nowrap border-b-2 px-4 py-3 text-[0.66rem] uppercase tracking-[0.18em] transition-colors",
                        isActive
                          ? "border-claret text-claret"
                          : "border-transparent text-ink/50 hover:text-ink"
                      )}
                    >
                      {t(item.label)}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {isDemo && <DemoNotice />}

      <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 sm:py-10">
        <Outlet />
      </main>
    </div>
  );
}

function DemoNotice() {
  const t = useT();

  function reset() {
    // eslint-disable-next-line no-alert
    if (!window.confirm(t(copy.demoResetConfirm))) return;
    clearDemoBook();
    window.location.reload();
  }

  return (
    <div className="border-b border-brass/30 bg-brass/8">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-start gap-x-6 gap-y-3 px-4 py-3.5 sm:px-6">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brass" strokeWidth={1.6} />
        <p className="max-w-4xl flex-1 text-xs leading-relaxed text-ink/70">
          {t(copy.demoWarning)}
        </p>
        <AdminButton onClick={reset} variant="danger">
          {t(copy.demoReset)}
        </AdminButton>
      </div>
    </div>
  );
}
