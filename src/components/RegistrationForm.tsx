// components/RegistrationForm.tsx
import { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import PageSeo from "./page/PageSeo";
import { Facts, HeldNote, Page, PageHero, Seed } from "./page/PageParts";
import { Pill } from "./ui/Motion";
import { EVENT_HELD } from "../data/edition";
import photo from "../assets/pages/kunde.webp";
import "../styles/contactUs.css";

// EmailJS Configuration - TWO SEPARATE ACCOUNTS

// Account 1: Gmail (for admin notifications)
const GMAIL_PUBLIC_KEY = "tILAy3Y5MQ-2eEa0_"; // From Gmail EmailJS account
const GMAIL_SERVICE_ID = "service_p8vs3dj"; // Gmail service ID
const ADMIN_TEMPLATE_ID = "template_a4hphj7"; // Admin template

// Account 2: cPanel SMTP (for user acknowledgments)
const CPANEL_PUBLIC_KEY = "naajLvb7zBaRmLrbS"; // From cPanel EmailJS account
const CPANEL_SERVICE_ID = "service_y14b2vq"; // cPanel service ID
const ACK_TEMPLATE_ID = "template_grrn4po"; // Acknowledgment template

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  organization: string;
  position: string;
  category: string;
  registrationType: "delegate" | "farmer" | "virtual" | "student" | "";
  excursion: boolean;
  galaDinner: boolean;
  hearAbout: string;
  consent: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  country?: string;
  registrationType?: string;
  consent?: string;
  [key: string]: string | undefined;
}

interface Pricing {
  delegate: number;
  farmer: number;
  virtual: number;
  student: number;
  excursion: number;
  galaDinner: number;
}

const ways: { id: "delegate" | "farmer" | "virtual"; name: string; items: string[] }[] = [
  { id: "delegate", name: "Delegate", items: ["Access to all conference sessions", "Conference materials & resources", "Lunch & refreshments"] },
  { id: "farmer", name: "Farmer", items: ["Access to all conference sessions", "Farm-focused workshops", "Conference materials", "Lunch & refreshments"] },
  { id: "virtual", name: "Virtual participant", items: ["Live streaming of all sessions", "Virtual networking rooms", "Digital conference materials"] },
];

const RegistrationForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const top = useRef<HTMLDivElement>(null);

  // DON'T use emailjs.init() - we'll pass keys with each send

  const PRICING: Pricing = {
    delegate: 200,
    farmer: 150,
    virtual: 100,
    student: 80,
    excursion: 50,
    galaDinner: 100,
  };

  const getInitialType = (): "" | "delegate" | "farmer" | "virtual" | "student" => {
    const state = location.state as { type: string } | null;
    if (!state?.type) return "";
    const type = state.type.toLowerCase();
    if (type.includes("delegate")) return "delegate";
    if (type.includes("farmer")) return "farmer";
    if (type.includes("virtual")) return "virtual";
    if (type.includes("student")) return "student";
    return "";
  };

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    country: "",
    organization: "",
    position: "",
    category: "",
    registrationType: getInitialType(),
    excursion: false,
    galaDinner: false,
    hearAbout: "",
    consent: false,
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const calculateTotal = (): number => {
    let total = 0;
    if (formData.registrationType) {
      total += PRICING[formData.registrationType as keyof Pricing] || 0;
    }
    if (formData.excursion) total += PRICING.excursion;
    if (formData.galaDinner) total += PRICING.galaDinner;
    return total;
  };

  const formatCurrency = (amount: number): string => {
    return `$${amount}`;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: FormErrors = {};
    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Please enter a valid email address";
      }
      if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
      if (!formData.country.trim()) newErrors.country = "Country is required";
    }
    if (step === 2) {
      if (!formData.registrationType) newErrors.registrationType = "Please select a registration type";
    }
    if (step === 3) {
      if (!formData.consent) newErrors.consent = "You must agree to the terms and conditions to continue";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
      top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => prev - 1);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setSubmitMessage("");

    try {
      const totalAmount = calculateTotal();
      const registrationDate = new Date().toLocaleString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });

      // Params for ADMIN notification (sent via GMAIL account)
      const adminParams = {
        to_email: "registration@eaindigenousseedconference.org",
        to_name: "Conference Team",
        from_name: formData.fullName,
        reply_to: formData.email,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        country: formData.country,
        organization: formData.organization || "Not provided",
        position: formData.position || "Not provided",
        category: formData.category || "Not specified",
        registrationType: formData.registrationType || "Not selected",
        registrationFee: formatCurrency(PRICING[formData.registrationType as keyof Pricing] || 0),
        excursion: formData.excursion ? "Yes (+$50)" : "No",
        galaDinner: formData.galaDinner ? "Yes (+$100)" : "No",
        hearAbout: formData.hearAbout || "Not specified",
        totalAmount: formatCurrency(totalAmount),
        registrationDate: registrationDate,
        message: `New registration from ${formData.fullName}`,
      };

      // Params for USER acknowledgment (sent via CPANEL account)
      const userParams = {
        to_email: formData.email,
        to_name: formData.fullName,
        from_name: "Eastern Africa Indigenous Seed Conference",
        reply_to: "registration@eaindigenousseedconference.org",
        fullName: formData.fullName,
        email: formData.email,
        registrationType: formData.registrationType || "Not selected",
        registrationFee: formatCurrency(PRICING[formData.registrationType as keyof Pricing] || 0),
        excursion: formData.excursion ? "Yes (+$50)" : "No",
        galaDinner: formData.galaDinner ? "Yes (+$100)" : "No",
        totalAmount: formatCurrency(totalAmount),
        registrationDate: registrationDate,
      };

      // STEP 1: Send admin notification using GMAIL account
      await emailjs.send(
        GMAIL_SERVICE_ID,
        ADMIN_TEMPLATE_ID,
        adminParams,
        GMAIL_PUBLIC_KEY // Pass Gmail account public key
      );

      // STEP 2: Send user acknowledgment using CPANEL account
      await emailjs.send(
        CPANEL_SERVICE_ID,
        ACK_TEMPLATE_ID,
        userParams,
        CPANEL_PUBLIC_KEY // Pass cPanel account public key
      );

      setSubmitStatus("success");
      setSubmitMessage(
        "Registration successful! A confirmation email has been sent to your email address."
      );

      setTimeout(() => {
        navigate("/registration-success", {
          state: {
            name: formData.fullName,
            email: formData.email,
            total: formatCurrency(totalAmount),
            registrationType: formData.registrationType,
          },
        });
      }, 3000);

    } catch (error) {
      console.error("Error:", error);
      setSubmitStatus("error");
      setSubmitMessage("The registration was not sent. Check your connection and try again, or email registration@eaindigenousseedconference.org.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const field = (name: keyof FormData, label: string, type = "text", auto?: string) => (
    <div>
      <label className={`field ${errors[name] ? "field--bad" : ""}`}>
        <input type={type} name={name} value={String(formData[name])} onChange={handleChange} placeholder=" " autoComplete={auto} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} />
        <span>{label}</span>
      </label>
      {errors[name] && <p className="field__error" id={`${name}-error`}>{errors[name]}</p>}
    </div>
  );

  const choice = (name: "category" | "hearAbout", label: string, options: [string, string][]) => (
    <label className="pickone">
      <span>{label}</span>
      <select name={name} value={formData[name]} onChange={handleChange}>
        <option value="">Please select</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );

  const fee = formData.registrationType ? PRICING[formData.registrationType] : 0;
  const lines = [
    { label: ways.find((w) => w.id === formData.registrationType)?.name ?? "No type chosen yet", value: formatCurrency(fee) },
    ...(formData.excursion ? [{ label: "Field excursion", value: formatCurrency(PRICING.excursion) }] : []),
    ...(formData.galaDinner ? [{ label: "Gala dinner", value: formatCurrency(PRICING.galaDinner) }] : []),
    { label: "Total to pay", value: formatCurrency(calculateTotal()) },
  ];

  return (
    <>
      <PageSeo title="Register" description="Register for the Eastern Africa Indigenous Seed Conference 2026 as a delegate, farmer or virtual participant." path="/register" />
      <Page>
        <PageHero
          name="Register"
          photo={photo}
          alt="White kunde seeds in a clay bowl, labelled by hand"
          focus="50% 60%"
          title="Save"
          soft="your seat"
          lead={EVENT_HELD ? "Registration for the 2026 conference is closed." : "Three short steps to join the Eastern Africa Indigenous Seed Conference 2026."}
        >
          {EVENT_HELD && <Pill to="/contact">Ask about the next one</Pill>}
        </PageHero>
        <HeldNote>You can still watch every session, or ask the team to tell you when the next edition opens.</HeldNote>

        {EVENT_HELD ? (
          <section className="wrap sec sec--last">
            <div className="actions">
              <Pill tone="green" to="/livestream">Watch the sessions</Pill>
              <Pill to="/registration-abstract">See the 2026 options</Pill>
            </div>
          </section>
        ) : (
          <section className="wrap sec sec--last">
            <div className="reg" ref={top}>
              <ol className="reg__steps">
                {["Your details", "Your place", "Check and send"].map((s, i) => (
                  <li key={s} aria-current={currentStep === i + 1 ? "step" : undefined} className={currentStep > i ? "is-on" : ""}>
                    <Seed />
                    <span>{s}</span>
                  </li>
                ))}
                <motion.i aria-hidden="true" initial={false} animate={{ scaleX: (currentStep - 1) / 2 }} transition={{ duration: 0.6, ease: [0.2, 0.75, 0.2, 1] }} />
              </ol>

              <form onSubmit={handleSubmit} noValidate>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={currentStep} className="form" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
                    {currentStep === 1 && (
                      <>
                        <h2>Your details</h2>
                        {field("fullName", "Full name (required)", "text", "name")}
                        <div className="form__pair">
                          {field("email", "Email address (required)", "email", "email")}
                          {field("phone", "Phone number (required)", "tel", "tel")}
                        </div>
                        {field("country", "Country (required)", "text", "country-name")}
                        <div className="form__pair">
                          {field("organization", "Organization or institution", "text", "organization")}
                          {field("position", "Position or title", "text", "organization-title")}
                        </div>
                        {choice("category", "Category", [["researcher", "Researcher/Academic"], ["farmer", "Farmer"], ["student", "Student"], ["ngo", "NGO Representative"], ["government", "Government Official"], ["private", "Private Sector"], ["media", "Media"], ["other", "Other"]])}
                      </>
                    )}

                    {currentStep === 2 && (
                      <>
                        <h2>Your place</h2>
                        <fieldset className="cards">
                          <legend>How will you take part?</legend>
                          {ways.map((w) => (
                            <label key={w.id}>
                              <input type="radio" name="registrationType" value={w.id} checked={formData.registrationType === w.id} onChange={handleChange} />
                              <span>
                                <b>{w.name}</b>
                                <strong>{formatCurrency(PRICING[w.id])}</strong>
                                {w.items.map((t) => <small key={t}>{t}</small>)}
                              </span>
                            </label>
                          ))}
                        </fieldset>
                        {errors.registrationType && <p className="field__error">{errors.registrationType}</p>}
                        <fieldset className="cards cards--two">
                          <legend>Optional add-ons</legend>
                          <label>
                            <input type="checkbox" name="excursion" checked={formData.excursion} onChange={handleChange} />
                            <span><b>Field excursion</b><strong>{formatCurrency(PRICING.excursion)}</strong><small>Visit local agricultural projects and indigenous seed banks. Includes transportation and lunch.</small></span>
                          </label>
                          <label>
                            <input type="checkbox" name="galaDinner" checked={formData.galaDinner} onChange={handleChange} />
                            <span><b>Gala dinner</b><strong>{formatCurrency(PRICING.galaDinner)}</strong><small>Formal networking dinner with speakers and delegates. Includes dinner and drinks.</small></span>
                          </label>
                        </fieldset>
                      </>
                    )}

                    {currentStep === 3 && (
                      <>
                        <h2>Check and send</h2>
                        {choice("hearAbout", "How did you hear about this conference?", [["website", "Conference Website"], ["social", "Social Media"], ["email", "Email Newsletter"], ["colleague", "Colleague/Peer"], ["organization", "My Organization"], ["previous", "Previous Attendee"], ["other", "Other"]])}
                        <Facts items={[{ label: "Name", value: formData.fullName }, { label: "Email", value: formData.email }, { label: "Phone", value: formData.phone }, { label: "Country", value: formData.country }]} />
                        <label className="agree">
                          <input type="checkbox" name="consent" checked={formData.consent} onChange={handleChange} />
                          <span>I confirm that the information provided is accurate and I agree to the Terms &amp; Conditions and Privacy Policy.</span>
                        </label>
                        {errors.consent && <p className="field__error">{errors.consent}</p>}
                      </>
                    )}

                    <p className={`reg__say reg__say--${submitStatus}`} role="status">{submitMessage}</p>
                    <div className="reg__go">
                      {currentStep > 1 && <button type="button" className="textlink" onClick={handlePrev} disabled={isSubmitting}>Back</button>}
                      {currentStep < 3 ? (
                        <Pill key="next" tone="green" onClick={handleNext}>Continue</Pill>
                      ) : isSubmitting || submitStatus === "success" ? (
                        <span className="shut">{isSubmitting ? "Sending…" : "Sent"}</span>
                      ) : (
                        <Pill key="send" tone="green" type="submit">Complete registration</Pill>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </form>

              <aside className="reg__sum" aria-live="polite">
                <h3>Your registration</h3>
                <Facts items={lines} />
              </aside>
            </div>
          </section>
        )}
      </Page>
    </>
  );
};

export default RegistrationForm;
