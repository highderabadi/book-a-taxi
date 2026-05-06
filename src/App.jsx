import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import BookingPage from "./pages/BookingPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const [page, setPage] = useState("home");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar page={page} setPage={setPage} />
      <main style={{ flex: 1 }}>
        {page === "home"     && <HomePage setPage={setPage} />}
        {page === "about"    && <AboutPage />}
        {page === "services" && <ServicesPage setPage={setPage} />}
        {page === "booking"  && <BookingPage />}
        {page === "contact"  && <ContactPage />}
      </main>
      <Footer setPage={setPage} />
    </div>
  );
}
