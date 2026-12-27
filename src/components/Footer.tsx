// components/Footer.tsx
import { useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { MotionConfig, motion, useScroll, useTransform } from "framer-motion";
import { GrowingMark, Pill, Title } from "./ui/Motion";
import { EMAIL, PHONE, PHONE_HREF } from "../data/contact";
import { delegateLinks, mainLinks } from "../data/siteLinks";
import stage from "../assets/event/hero-stage.webp";
import ssnLogo from "../assets/ssklogo.webp";
import "../styles/siteFooter.css";
import { PATHS } from "../data/paths";

const Ask = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  return (
    <div className="ask" ref={ref}>
      <motion.img src={stage} alt="Performers on stage in front of the conference banner" style={{ scale }} loading="lazy" />
      <div className="ask__card">
        <Title text="Keep the seed" soft="moving" />
        <p>Have a question about the conference, or want to work with us on farmers' seed? Write or call.</p>
        <Pill to={PATHS.contact}>Talk to us</Pill>
      </div>
    </div>
  );
};

const line = "Every seed has a story";

const Footer = () => {
  const { pathname } = useLocation();
  return (
    <MotionConfig reducedMotion="user">
      <footer className="ea foot">
        {/* Inner pages end with their own closing panel. */}
        {pathname === PATHS.home && <Ask />}
        <div className="foot__box">
          <p className="foot__line" aria-label={line}>
            <span aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <span key={i}>
                  {line}
                  <svg viewBox="-20 -30 40 56"><path d="M0 -26.7C12.5 -19.1 17.1 -7.7 17.1 2.8C17.1 15.1 9.5 22.7 0 22.7C-9.5 22.7 -17.1 15.1 -17.1 2.8C-17.1 -7.7 -12.5 -19.1 0 -26.7Z" /></svg>
                </span>
              ))}
            </span>
          </p>
          <div className="foot__grid">
            <div className="foot__brand">
              <GrowingMark />
              <p>Eastern Africa<br />Indigenous Seed<br />Conference</p>
            </div>
            <nav aria-label="Conference">
              <h3>The conference</h3>
              <ul>{mainLinks.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
            </nav>
            <nav aria-label="2026 delegate information">
              <h3>2026 delegates</h3>
              <ul>{delegateLinks.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
            </nav>
            <div>
              <h3>Contact</h3>
              <ul>
                <li><a href={`mailto:${EMAIL}`}>info@eaindigenousseed<wbr />conference.org</a></li>
                <li><a href={PHONE_HREF} target="_blank" rel="noopener noreferrer">
                  {PHONE}
                </a></li>
              </ul>
              <a className="foot__host" href="https://seedsaverskenya.org" target="_blank" rel="noopener noreferrer">
                <img src={ssnLogo} alt="" width="52" height="52" loading="lazy" />
                <span>Convened by Seed Savers Network</span>
              </a>
            </div>
          </div>
          <div className="foot__base">
            <p>© {new Date().getFullYear()} Eastern Africa Indigenous Seed Conference</p>
            <p>First held 17–20 November 2026, Catholic University of Eastern Africa, Nairobi</p>
            <p>Powered by <a href="https://njenga993.github.io/kspace/" target="_blank" rel="noopener noreferrer">KSPACE</a></p>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
};

export default Footer;
