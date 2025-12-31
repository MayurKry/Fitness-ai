import AuthPage from "@/pages/Auth/AuthPage";
import LoginPage from "@/pages/Auth/LoginPage";
import SignUpPage from "@/pages/Auth/SignUpPage";
import LandingPage from "@/pages/Marketing/LandingPage";
import FeaturesPage from "@/pages/Marketing/FeaturesPage";
import AboutPage from "@/pages/Marketing/AboutPage";
import ContactPage from "@/pages/Marketing/ContactPage";
import { Route } from "react-router-dom";

function PublicRoutes() {
  return (
    <>
      {/* Marketing Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/features" element={<FeaturesPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />

      {/* Auth Pages */}
      <Route element={<AuthPage />} key="auth">
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<SignUpPage />} />
        <Route path="/signup" element={<SignUpPage />} />
      </Route>
    </>
  );
}

export default PublicRoutes;
