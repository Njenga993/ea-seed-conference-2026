// components/ContactForm.tsx
// The finished message opens in the visitor's own email app or WhatsApp.
// Nothing is sent or stored by the website.
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pill } from "./ui/Motion";
import { EMAIL, WHATSAPP } from "../data/contact";

const topics = [
  { label: "The conference", inText: "the conference" },
  { label: "A recording", inText: "a session recording" },
  { label: "Photos and media", inText: "photos and media" },
  { label: "Working together", inText: "working together" },
  { label: "Seed in my community", inText: "seed in my community" },
  { label: "Something else", inText: "something else" },
];
const ways = ["Email", "WhatsApp"] as const;

const ContactForm = () => {
  const [topic, setTopic] = useState(0);
  const [way, setWay] = useState<(typeof ways)[number]>("Email");
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const { label, inText } = topics[topic];
    const letter = [
      "Dear conference team,",
      `My name is ${get("name")}, from ${get("place")}. I am writing about ${inText}.`,
      get("message"),
      `Kind regards,\n${get("name")}`,
    ].join("\n\n");
    if (way === "WhatsApp") {
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(letter)}`, "_blank", "noopener");
    } else {
      window.location.href =
        `mailto:${EMAIL}?subject=${encodeURIComponent(`EA-ISC: ${label}`)}` +
        `&body=${encodeURIComponent(letter.replace(/\r?\n/g, "\r\n"))}`;
    }
    setOpened(true);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <fieldset>
        <legend>I am writing about</legend>
        <div className="form__topics">
          {topics.map((t, i) => (
            <label key={t.label}>
              <input type="radio" name="topic" checked={i === topic} onChange={() => setTopic(i)} />
              <span>
                {i === topic && <motion.i layoutId="topic" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <b>{t.label}</b>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="form__pair">
        <label className="field">
          <input name="name" type="text" autoComplete="name" placeholder=" " required pattern=".*\S.*" />
          <span>Your name</span>
        </label>
        <label className="field">
          <input name="place" type="text" autoComplete="organization" placeholder=" " required pattern=".*\S.*" />
          <span>Your organisation or place</span>
        </label>
      </div>
      <label className="field field--tall">
        <textarea name="message" rows={4} placeholder=" " required />
        <span>Your message</span>
      </label>
      <div className="form__send">
        <div className="tabs" role="group" aria-label="Send with">
          {ways.map((w) => (
            <button key={w} type="button" aria-pressed={w === way} onClick={() => setWay(w)}>
              {w === way && <motion.i layoutId="way" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span>{w}</span>
            </button>
          ))}
        </div>
        <Pill type="submit">Open in {way}</Pill>
      </div>
      <div className="form__note" role="status">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={String(opened) + way} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {opened ? `Your message should be open in ${way}. Press send there to finish.` : `It opens in ${way} with your message ready. You press send.`}
          </motion.p>
        </AnimatePresence>
      </div>
    </form>
  );
};

export default ContactForm;
