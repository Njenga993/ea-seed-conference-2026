import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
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
//import PaymentSuccess from "./pages/PaymentSuccess";
//import CheckIn from "./pages/CheckIn";
//import AdminDashboard from "./pages/AdminDashboard";

// Needs to sit inside BrowserRouter to read the current route
function AppContent() {
  const location = useLocation();
  // Start each new page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          {/*<Route path="/program" element={<ProgramPage />} />
          <Route path="/speakers" element={<SpeakersPage />} />*/}
          <Route
            path="/registration-abstract"
            element={<RegistrationAbstractPage />}
          />
          <Route
            path="/call-for-exhibitors"
            element={<CallForExhibitorsPage />}
          />
          
          <Route
            path="/call-for-sideevents"
            element={<CallForSideEventsPage/>}
            />

           <Route
            path="/faqs"
            element={<FAQPage/>}
            />

            <Route
            path="/ebola-update"
            element={<EbolaUpdate/>}
            />

          <Route
            path="/how-to-submit-abstract"
            element={<HowToSubmitAbstractPage />}
          />
          <Route
            path="/how-to-apply-for-side-events"
            element={<HowToApplyForSideEvents />}
          />
          <Route
            path="/accommodation"
            element={<Accomodation />}
          />
          <Route path="/livestream" element={<LiveStreamPage />} />
          <Route path="/logistics" element={<LogisticsPage />} />
          <Route path="/sponsorship" element={<Sponsorship />} />
          <Route path="/register" element={<RegistrationForm />} />
          <Route
            path="/registration-success"
            element={<RegistrationSuccess />}
          />
          <Route path="/excursion" element={<ExcursionPage />} />
          {/*<Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/checkin" element={<CheckIn />} />
          <Route path="/admin" element={<AdminDashboard />} />*/}
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
        <LanguageTranslator />
        {/* Back to Top Button */}
        <BackToTop />
      </div>
    </>
  );
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;