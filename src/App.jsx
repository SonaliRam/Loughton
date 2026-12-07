import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import OurTeam from "./pages/OurTeam";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import Pricing from "./pages/Pricing";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ComplaintsProcedure from "./pages/ComplaintsProcedure";
import ImportantInformation from "./pages/ImportantInformation";
import CancellationPolicy from "./pages/CancellationPolicy";
import TermsConditions from "./pages/TermsConditions";
import NotFound from "./pages/NotFound";
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="our-team" element={<OurTeam />} />
        <Route path="services" element={<Services />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="booking" element={<Booking />} />
        <Route path="faqs" element={<Faq />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="complaints-procedure" element={<ComplaintsProcedure />} />
        <Route
          path="important-information"
          element={<ImportantInformation />}
        />
        <Route path="cancellation-policy" element={<CancellationPolicy />} />
        <Route path="terms-and-conditions" element={<TermsConditions />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
export default App;
