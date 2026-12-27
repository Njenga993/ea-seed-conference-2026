import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import LanguageTranslator from "./components/LanguageTranslator";
/*import ProgramPage from "./pages/ProgramPage";
import SpeakersPage from "./pages/SpeakersPage";*/
import CallForSideEventsPage from "./pages/CallForSideEventsPage";
import CallForExhibitorsPage from "./pages/CallForExhibitorsPage";
import RegistrationAbstractPage from "./pages/RegistrationAbstractPage";
import HowToSubmitAbstractPage from "./pages/HowToSubmitAbstractPage";
import HowToApplyForSideEvents from "./pages/HowToApplyForSideEvents";
import Sponsorship from "./pages/Sponsorship";
import RegistrationForm from "./components/RegistrationForm";
import RegistrationSuccess from "./pages/RegistrationSuccess";
import ContactPage from "./pages/ContactPage";
import Accomodation from "./pages/Accomodation"
import FAQPage from "./pages/FAQPage";
import EbolaUpdate from "./pages/EbolaUpdate";
import ExcursionPage from "./pages/ExcursionPage";
import LogisticsPage from "./pages/LogisticsPage";
import LiveStreamPage from "./pages/LiveStreamPage";
import NotFoundPage from "./pages/NotFoundPage";
import { OLD_PATHS, PATHS } from "./data/paths";
//import PaymentSuccess from "./pages/PaymentSuccess";
//import CheckIn from "./pages/CheckIn";
//import AdminDashboard from "./pages/AdminDashboard";

/** Sends an old address to its new one, keeping anything after ? or #. */
const Moved = ({ to }: { to: string }) => {
  const { search, hash } = useLocation();
  return <Navigate to={to + search + hash} replace />;
};

// Everything inside the router. Also used by entry-server.tsx to write the pages at build time.
export function AppContent() {
  const { pathname, hash } = useLocation();
  // Start each new page at the top, or at the section named after #.
  useEffect(() => {
    const spot = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (spot) spot.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="app-container">
      <Navbar />
      <Routes>
        <Route path={PATHS.home} element={<Home />} />
        <Route path={PATHS.about} element={<AboutPage />} />
        <Route path={PATHS.programme} element={<LiveStreamPage />} />
        <Route path={PATHS.sideEvents} element={<CallForSideEventsPage />} />
        <Route path={PATHS.sideEventsApply} element={<HowToApplyForSideEvents />} />
        <Route path={PATHS.fieldVisits} element={<ExcursionPage />} />
        <Route path={PATHS.faqs} element={<FAQPage />} />
        <Route path={PATHS.contact} element={<ContactPage />} />

        <Route path={PATHS.registration} element={<RegistrationAbstractPage />} />
        <Route path={PATHS.registrationForm} element={<RegistrationForm />} />
        <Route path={PATHS.registrationDone} element={<RegistrationSuccess />} />
        <Route path={PATHS.abstracts} element={<HowToSubmitAbstractPage />} />
        <Route path={PATHS.exhibitors} element={<CallForExhibitorsPage />} />
        <Route path={PATHS.sponsorship} element={<Sponsorship />} />
        <Route path={PATHS.accommodation} element={<Accomodation />} />
        <Route path={PATHS.logistics} element={<LogisticsPage />} />
        <Route path={PATHS.healthUpdate} element={<EbolaUpdate />} />

        {Object.entries(OLD_PATHS).map(([old, to]) => (
          <Route key={old} path={old} element={<Moved to={to} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <LanguageTranslator />
      <BackToTop />
    </div>
  );
}

const App = () => (
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
);

export default App;
