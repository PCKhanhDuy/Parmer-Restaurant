import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import LanguageToggle from "./LanguageToggle";
import { Button } from "./UI";
import { nav, site } from "../data/site";
import { ui } from "../data/copy";
import { useT } from "../lib/i18n";
import { cx, useScrollLock, useScrolledPast } from "../lib/utils";
import { EASE } from "../lib/motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolledPast(48);
  const { pathname } = useLocation();
  const t = useT();

  useScrollLock(open);
  useEffect(() => setOpen(false), [pathname]);

  // Every page opens on a dark hero, so the bar starts light-on-dark and
  // resolves to ink-on-bone once the reader has left that image behind.
  const solid = scrolled || open;

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
        className={cx(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500",
          solid
            ? "border-b border-ink/10 bg-bone/95 py-3 backdrop-blur-md"
            : "border-b border-transparent py-6"
        )}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            aria-label={`${site.fullName} — home`}
            className={cx("transition-colors duration-500", solid ? "text-ink" : "text-bone")}
          >
            <Logo markClassName={solid ? "h-8" : "h-9"} />
          </Link>

          <nav
            className={cx(
              "hidden items-center gap-8 xl:flex",
              solid ? "text-ink" : "text-bone"
            )}
          >
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"}>
                {({ isActive }) => (
                  <span
                    data-active={isActive}
                    className={cx(
                      "link-rule whitespace-nowrap text-[0.72rem] uppercase tracking-[0.2em] transition-opacity",
                      isActive ? "opacity-100" : "opacity-70 hover:opacity-100"
                    )}
                  >
                    {t(item.label)}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <LanguageToggle
              tone={solid ? "dark" : "light"}
              className="hidden sm:flex"
            />

            <a
              href={`tel:${site.contact.phoneHref}`}
              className={cx(
                "hidden items-center gap-2 text-[0.72rem] tracking-[0.14em] transition-opacity hover:opacity-100 2xl:flex",
                solid ? "text-ink/70" : "text-bone/70"
              )}
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.4} />
              {site.contact.phone}
            </a>

            <Button
              to="/reservations"
              variant={solid ? "ink" : "outlineLight"}
              className="hidden px-6 py-3.5 sm:inline-flex"
            >
              {t(ui.reserve)}
            </Button>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? t(ui.closeMenu) : t(ui.openMenu)}
              aria-expanded={open}
              className={cx(
                "grid h-11 w-11 place-items-center border transition-colors duration-500 xl:hidden",
                solid ? "border-ink/20 text-ink" : "border-bone/25 text-bone"
              )}
            >
              {open ? (
                <X className="h-5 w-5" strokeWidth={1.4} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.4} />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function MobileMenu({ open, onClose }) {
  const t = useT();
  const items = nav.concat({ label: ui.reservations, to: "/reservations" });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="grain fixed inset-0 z-40 flex flex-col bg-ink text-bone xl:hidden"
        >
          <div className="flex-1 overflow-y-auto px-6 pb-10 pt-28 sm:px-10">
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.18 } } }}
              className="flex flex-col"
            >
              {items.map((item, index) => (
                <motion.li
                  key={item.to}
                  variants={{
                    hidden: { opacity: 0, y: 28 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
                  }}
                  className="border-b border-bone/12"
                >
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className="group flex items-baseline gap-5 py-5"
                  >
                    <span className="font-sans text-[0.6rem] tracking-[0.3em] text-brass-2">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-4xl transition-transform duration-500 group-hover:translate-x-2 sm:text-5xl">
                      {t(item.label)}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.8 }}
              className="mt-12 space-y-6 text-sm text-bone/60"
            >
              <LanguageToggle tone="light" />

              <div>
                <p className="eyebrow mb-3 text-brass-2">{t(ui.findUs)}</p>
                <p>{site.address.line1}</p>
                <p>{t(site.address.line2)}</p>
              </div>
              <div>
                <p className="eyebrow mb-3 text-brass-2">{t(ui.speakToUs)}</p>
                <a className="link-rule block" href={`tel:${site.contact.phoneHref}`}>
                  {site.contact.phone}
                </a>
                <a className="link-rule mt-1 block" href={`mailto:${site.contact.reservations}`}>
                  {site.contact.reservations}
                </a>
              </div>
              <div className="flex gap-5 pt-2">
                {site.social.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-rule text-[0.68rem] uppercase tracking-[0.2em]"
                  >
                    {channel.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
