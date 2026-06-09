import { Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";

import Home from "../pages/Home";
import About from "../pages/About";
import WhyUs from "../pages/Pricing";
import Strengths from "../pages/Strengths";
import Services from "../pages/Services";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import Pricing from "../pages/Pricing";
import Contact from "../pages/Contact";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/strengths" element={<Strengths />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Route>
    </Routes>
  );
}
