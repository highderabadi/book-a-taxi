import React from "react";
import COLORS from "../colors";
import { TaxiIcon } from "./UIComponents";

export default function Footer({ setPage }) {
  const linkNames = {
    home: "Home", about: "About Us", services: "Services",
    booking: "Book a Ride", contact: "Contact"
  };

  return (
    <footer style={{ background: COLORS.carbon, borderTop: `1px solid ${COLORS.slate}`, padding: "48px 32px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 32 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <TaxiIcon size={22} />
            <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 800, color: COLORS.amber }}>
              Book<span style={{ color: COLORS.snow }}>_A_</span>Taxi
            </span>
          </div>
          <p style={{ color: COLORS.steel, fontSize: 13, lineHeight: 1.7 }}>Your trusted ride-hailing partner. Safe, fast, and affordable rides — anytime, anywhere.</p>
        </div>
        <div>
          <p style={{ color: COLORS.snow, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Quick Links</p>
          {Object.entries(linkNames).map(([id, label]) => (
            <p key={id}><button onClick={() => setPage(id)} style={{
              background: "none", border: "none", color: COLORS.steel, cursor: "pointer",
              fontFamily: "'DM Sans',sans-serif", fontSize: 13, padding: "3px 0", display: "block"
            }}
              onMouseEnter={e => e.target.style.color = COLORS.amber}
              onMouseLeave={e => e.target.style.color = COLORS.steel}
            >{label}</button></p>
          ))}
        </div>
        <div>
          <p style={{ color: COLORS.snow, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Contact</p>
          <p style={{ color: COLORS.steel, fontSize: 13, lineHeight: 2 }}>+1 (800) 555-TAXI</p>
          <p style={{ color: COLORS.steel, fontSize: 13, lineHeight: 2 }}>support@bookataxi.com</p>
          <p style={{ color: COLORS.steel, fontSize: 13, lineHeight: 2 }}>100 Taxi Lane, Metro City</p>
        </div>
      </div>
      <div style={{ maxWidth: 1100, margin: "32px auto 0", borderTop: `1px solid ${COLORS.slate}`, paddingTop: 20, textAlign: "center" }}>
        <p style={{ color: COLORS.steel, fontSize: 12 }}>© 2026 Book_A_Taxi. All rights reserved.</p>
      </div>
    </footer>
  );
}
