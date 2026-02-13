import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop"; // ✅ Import ScrollToTop

import Home from "./pages/Home";
import About from "./pages/About";
import Fleet from "./pages/Fleet";
import Services from "./pages/Services";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PartnerPage from "./pages/PartnerPage";
import PartnerForm from "./pages/PartnerForm";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";

import ProtectedRoute from "./components/ProtectedRoute";
import PageTransition from "./components/PageTransition";

const App = () => {
  const location = useLocation();
  const [userLoggedIn, setUserLoggedIn] = useState(false);

  return (
    <>
      <Navbar />
      <ScrollToTop /> {/* <-- Scrolls to top on every page change */}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Home */}
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />

          {/* Partner */}
          <Route path="/partner" element={<PartnerPage />} />
          <Route path="/partner-form" element={<PartnerForm />} />

          {/* About */}
          <Route path="/about" element={<PageTransition><About /></PageTransition>} />

          {/* Fleet */}
          <Route path="/fleet" element={<PageTransition><Fleet /></PageTransition>} />

          {/* Services */}
          <Route path="/services" element={<PageTransition><Services /></PageTransition>} />

          {/* Auth Pages */}
          <Route path="/login" element={<PageTransition><Login setUserLoggedIn={setUserLoggedIn} /></PageTransition>} />
          <Route path="/signup" element={<PageTransition><Signup /></PageTransition>} />

          {/* Footer Pages */}
          <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
          <Route path="/terms" element={<PageTransition><Terms /></PageTransition>} />
          <Route path="/privacy" element={<PageTransition><Privacy /></PageTransition>} />

          {/* Example Protected Route */}
          {/*
          <Route path="/dashboard" element={
            <ProtectedRoute userLoggedIn={userLoggedIn}>
              <PageTransition>
                <Dashboard />
              </PageTransition>
            </ProtectedRoute>
          }/>
          */}
        </Routes>
      </AnimatePresence>

      <Footer />
    </>
  );
};

export default App;
