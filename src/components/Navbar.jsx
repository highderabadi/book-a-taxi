import React, { useState } from "react";
import COLORS from "../colors";
import { TaxiIcon } from "./UIComponents";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "services", label: "Services" },
  { id: "booking", label: "Book a Ride" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ page, setPage }) {
  const [open, setOpen] = useState(false);

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: `${COLORS.carbon}EE`, backdropFilter: "blur(12px)",
      borderBottom: `1px solid ${COLORS.slate}`, padding: "0 32px",
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", display: "flex",
        alignItems: "center", justifyContent: "space-between", height: 64,
      }}>
        {/* Logo */}
        <div onClick={() => { setPage("home"); setOpen(false); }} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <TaxiIcon size={28} />
          <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 800, color: COLORS.amber, letterSpacing: -0.5 }}>
            Book<span style={{ color: COLORS.snow }}>_A_</span>Taxi
          </span>
        </div>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }} className="bat-desktop-nav">
          {links.map(l => (
            <button key={l.id} onClick={() => setPage(l.id)}
              style={{
                background: page === l.id ? COLORS.amber : "transparent",
                color: page === l.id ? COLORS.night : COLORS.silver,
                border: "none", borderRadius: 8, padding: "8px 16px",
                fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600,
                cursor: "pointer", transition: "all .2s",
              }}
              onMouseEnter={e => { if (page !== l.id) { e.target.style.background = COLORS.slate; e.target.style.color = COLORS.snow; } }}
              onMouseLeave={e => { if (page !== l.id) { e.target.style.background = "transparent"; e.target.style.color = COLORS.silver; } }}
            >{l.label}</button>
          ))}
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} style={{ display: "none", background: "none", border: "none", color: COLORS.snow, fontSize: 24, cursor: "pointer" }} className="bat-hamburger">
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: COLORS.carbon, padding: "8px 32px 16px", display: "flex", flexDirection: "column", gap: 4 }}>
          {links.map(l => (
            <button key={l.id} onClick={() => { setPage(l.id); setOpen(false); }}
              style={{
                background: page === l.id ? COLORS.amber : "transparent",
                color: page === l.id ? COLORS.night : COLORS.silver,
                border: "none", borderRadius: 8, padding: "10px 16px", textAlign: "left",
                fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 600, cursor: "pointer",
              }}
            >{l.label}</button>
          ))}
        </div>
      )}

      <style>{`
        @media(max-width:768px){
          .bat-desktop-nav{display:none!important}
          .bat-hamburger{display:block!important}
        }
      `}</style>
    </nav>
  );
}
