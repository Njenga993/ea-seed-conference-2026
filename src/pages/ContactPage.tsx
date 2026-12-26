// pages/ContactPage.tsx
import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import ContactForm from "../components/ContactForm";
import { Drift, Pill, Rise, Title } from "../components/ui/Motion";
import { ADDRESS, EMAIL, PHONE, PHONE_HREF, WHATSAPP } from "../data/contact";
import photo from "../assets/event/hero-singing.webp";
import hats from "../assets/event/delegates-hats-wide.webp";
import "../styles/contactUs.css";

const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.6953909604836!2d36.26753727409346!3d-0.44976953528212466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1829a149b3e5b3e5%3A0xcde1f0a37810fe6e!2sSeed%20Savers%20Network%20Training%20and%20Stay!5e0!3m2!1sen!2ske!4v1776746605095!5m2!1sen!2ske";
const DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=Seed+Savers+Network+Training+and+Stay";

const contactData = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact the Eastern Africa Indigenous Seed Conference",
  url: "https://eaindigenousseedconference.org/contact",
  mainEntity: {
    "@type": "Organization",
    name: "Seed Savers Network",
    url: "https://seedsaverskenya.org",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+254-712-451-777",
      email: EMAIL,
      contactType: "customer service",
      availableLanguage: ["English", "Swahili"],
    },
  },
};

const ContactPage = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked: the address is on screen and can be selected by hand.
    }
  };

  return (
    <>
      <SEO
        title="Contact"
        description="Email, call or visit the team behind the Eastern Africa Indigenous Seed Conference, convened by Seed Savers Network in Kenya."
        keywords="contact, Eastern Africa Indigenous Seed Conference, Seed Savers Network, EA-ISC"
        image="/home-og-image.jpg"
        url="/contact"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(contactData)}</script>
      </Helmet>

      <main className="ea contact">
        <MotionConfig reducedMotion="user">
          <section className="chero">
            <motion.img
              src={photo}
              alt="Four women sing and clap together in the conference auditorium"
              initial={{ scale: 1.25 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.4, ease: [0.2, 0.75, 0.2, 1] }}
            />
            <div className="chero__tint" />
            <div className="chero__in">
              <div className="chero__text">
                <Title as="h1" now text="Karibu," soft="talk to us" />
                <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}>
                  <p>
                    Questions, ideas or seed to share: the team behind the
                    conference is glad to hear from you.
                  </p>
                  <Pill tone="clear" href={PHONE_HREF}>Call {PHONE}</Pill>
                </motion.div>
              </div>
              <motion.div className="chero__form" initial={{ opacity: 0, y: 120 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1, ease: [0.2, 0.75, 0.2, 1] }}>
                <h2>Send a message</h2>
                <ContactForm />
              </motion.div>
            </div>
          </section>

          <section className="ways wrap">
            <Title text="Or reach us" soft="another way" />
            <div className="ways__grid">
              <Rise className="way way--gold">
                <h3>Email</h3>
                <a className="way__big" href={`mailto:${EMAIL}`}>info@eaindigenousseed<wbr />conference.org</a>
                <button type="button" onClick={copyEmail} aria-live="polite">{copied ? "Address copied" : "Copy address"}</button>
              </Rise>
              <Rise className="way way--photo" delay={0.08}>
                <Drift src={hats} alt="Two delegates in woven hats, one smiling at the camera" />
              </Rise>
              <Rise className="way way--green">
                <h3>Phone and WhatsApp</h3>
                <a className="way__big" href={PHONE_HREF}>{PHONE}</a>
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </Rise>
              <Rise className="way way--mist" delay={0.08}>
                <h3>Quick answers</h3>
                <p>
                  Every recording is on the <Link to="/livestream">programme page</Link>.
                  Common questions are answered in the <Link to="/faqs">FAQs</Link>.
                </p>
              </Rise>
            </div>
          </section>

          <section className="place wrap">
            <Rise className="place__map">
              <iframe src={MAP_EMBED} title="Map showing the Seed Savers Network training centre" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
              <div>
                <h2>Come and see the seeds</h2>
                <p>
                  The conference secretariat is at Seed Savers Network: {ADDRESS}.
                  Call before you travel so someone is there to meet you.
                </p>
                <Pill href={DIRECTIONS} blank>Get directions</Pill>
              </div>
            </Rise>
          </section>
        </MotionConfig>
      </main>
    </>
  );
};

export default ContactPage;
