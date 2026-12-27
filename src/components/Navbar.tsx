// components/Navbar.tsx
// A floating bar. It slides away as you read down and returns when you scroll up.
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Pill } from "./ui/Motion";
import { EMAIL, PHONE, PHONE_HREF } from "../data/contact";
import { delegateLinks, mainLinks } from "../data/siteLinks";
import logo from "../assets/brand/logo-wide-green.svg";
import "../styles/siteNav.css";
import { PATHS } from "../data/paths";

const Navbar = () => {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false); // phone menu
  const [more, setMore] = useState(false); // delegate links
  const [point, setPoint] = useState<string | null>(null);
  const drop = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const by = y - (scrollY.getPrevious() ?? 0);
    if (Math.abs(by) < 4) return;
    setHidden(by > 0 && y > 260);
    if (by > 0) setMore(false);
  });

  const close = () => {
    setOpen(false);
    setMore(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onClick = (e: MouseEvent) => !drop.current?.contains(e.target as Node) && setMore(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const lit = point ?? pathname; // where the highlight sits

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        className="ea nav"
        initial={{ y: -120 }}
        animate={{ y: hidden && !open ? -120 : 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.75, 0.2, 1] }}
        onFocus={() => setHidden(false)}
      >
        <div className="nav__bar">
          <Link to={PATHS.home} className="nav__brand" onClick={close}>
            <img src={logo} alt="Eastern Africa Indigenous Seed Conference, home" width="306" height="68" />
          </Link>

          <nav aria-label="Main" onPointerLeave={() => setPoint(null)}>
            <ul>
              {mainLinks.map((l) => (
                <li key={l.to} onPointerEnter={() => setPoint(l.to)}>
                  {lit === l.to && <motion.i layoutId="nav" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <NavLink to={l.to} onClick={close}>{l.label}</NavLink>
                </li>
              ))}
            </ul>
            <div className="nav__more" ref={drop} onPointerEnter={() => setPoint("more")}>
              {lit === "more" && <motion.i layoutId="nav" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <button type="button" aria-expanded={more} aria-controls="nav-more" onClick={() => setMore((v) => !v)}>
                Delegates
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9L12 15L18 9" /></svg>
              </button>
              <AnimatePresence>
                {more && (
                  <motion.ul id="nav-more" initial={{ opacity: 0, y: -10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.97 }} transition={{ duration: 0.2 }}>
                    {delegateLinks.map((l) => (
                      <li key={l.to}>
                        <Link to={l.to} onClick={close}>{l.label}</Link>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="nav__cta">
            <Pill to={PATHS.programme} tone="green" onClick={close}>Watch</Pill>
          </div>
          <button type="button" className={`nav__toggle ${open ? "is-open" : ""}`} aria-expanded={open} aria-controls="nav-phone" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
            <i /><i />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div id="nav-phone" className="ea nav-phone" initial={{ clipPath: "circle(0% at calc(100% - 52px) 48px)" }} animate={{ clipPath: "circle(150% at calc(100% - 52px) 48px)" }} exit={{ clipPath: "circle(0% at calc(100% - 52px) 48px)" }} transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}>
            <motion.ul initial="out" animate="in" transition={{ staggerChildren: 0.06, delayChildren: 0.2 }}>
              {mainLinks.map((l) => (
                <motion.li key={l.to} variants={{ out: { opacity: 0, x: 40 }, in: { opacity: 1, x: 0 } }}>
                  <NavLink to={l.to} onClick={close}>{l.label}</NavLink>
                </motion.li>
              ))}
            </motion.ul>
            <p>2026 delegate information</p>
            <ul className="nav-phone__small">
              {delegateLinks.map((l) => (
                <li key={l.to}><Link to={l.to} onClick={close}>{l.label}</Link></li>
              ))}
            </ul>
            <p className="nav-phone__reach">
              <a href={PHONE_HREF}>{PHONE}</a>
              <a href={`mailto:${EMAIL}`}>Email us</a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
};

export default Navbar;
