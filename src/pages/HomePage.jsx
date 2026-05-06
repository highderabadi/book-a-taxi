import React from "react";
import COLORS from "../colors";
import { PrimaryBtn, SecondaryBtn, Card, SectionTitle } from "../components/UIComponents";

export default function HomePage({ setPage }) {
  return (
    <>
      {/* Hero */}
      <section style={{
        position: "relative", overflow: "hidden",
        background: `linear-gradient(135deg,${COLORS.night} 0%,${COLORS.carbon} 50%,${COLORS.slate} 100%)`,
        padding: "100px 32px 80px", textAlign: "center",
      }}>
        <div style={{ position: "absolute", top: -120, right: -120, width: 400, height: 400, borderRadius: "50%", background: `${COLORS.amber}12` }} />
        <div style={{ position: "absolute", bottom: -80, left: -80, width: 300, height: 300, borderRadius: "50%", background: `${COLORS.teal}08` }} />

        <div style={{ position: "relative", maxWidth: 800, margin: "0 auto" }}>
          <p style={{ color: COLORS.amber, fontWeight: 700, fontSize: 14, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}>
            Fast • Reliable • Affordable
          </p>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(36px,6vw,64px)", fontWeight: 800, color: COLORS.snow, lineHeight: 1.1, marginBottom: 24 }}>
            Your Ride, <span style={{ color: COLORS.amber }}>Just a Tap Away</span>
          </h1>
          <p style={{ fontSize: 18, color: COLORS.steel, maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.7 }}>
            Book_A_Taxi connects you with trusted drivers across the city. Whether it's a quick commute or a long trip — we've got you covered, 24/7.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <PrimaryBtn onClick={() => setPage("booking")}>Book a Ride Now</PrimaryBtn>
            <SecondaryBtn onClick={() => setPage("services")}>Explore Services</SecondaryBtn>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: COLORS.amber, padding: "28px 32px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 20 }}>
          {[
            { num: "10K+", label: "Happy Riders" },
            { num: "500+", label: "Verified Drivers" },
            { num: "50+", label: "Cities Covered" },
            { num: "4.9★", label: "Average Rating" },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 800, color: COLORS.night }}>{s.num}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.carbon, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ padding: "80px 32px", maxWidth: 1100, margin: "0 auto" }}>
        <SectionTitle>Why Choose Book_A_Taxi?</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 24, marginTop: 48 }}>
          {[
            { icon: "⚡", title: "Lightning Fast", desc: "Get matched with a nearby driver in under 60 seconds. No long waits, no hassle." },
            { icon: "🛡️", title: "Safe & Secure", desc: "All drivers are background-checked. Ride tracking is shared with your emergency contacts." },
            { icon: "💰", title: "Transparent Pricing", desc: "See your fare upfront — no hidden charges or surge surprises. What you see is what you pay." },
            { icon: "🌍", title: "City-Wide Coverage", desc: "From downtown to the suburbs, our network covers 50+ cities and growing." },
            { icon: "📱", title: "Easy Booking", desc: "Book in seconds from our website — pick your ride type, enter your destination, and go." },
            { icon: "🕐", title: "24/7 Availability", desc: "Need a ride at 3 AM? We're always on. Round-the-clock service, every single day." },
          ].map((c, i) => (
            <Card key={i}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{c.icon}</div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, color: COLORS.snow, marginBottom: 8 }}>{c.title}</h3>
              <p style={{ color: COLORS.steel, fontSize: 14, lineHeight: 1.7 }}>{c.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "60px 32px", textAlign: "center", background: `linear-gradient(180deg,${COLORS.night},${COLORS.carbon})` }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, color: COLORS.snow, marginBottom: 16 }}>Ready to Roll?</h2>
        <p style={{ color: COLORS.steel, marginBottom: 32, maxWidth: 480, margin: "0 auto 32px" }}>Join thousands of riders who trust Book_A_Taxi for their everyday commutes and special trips.</p>
        <PrimaryBtn onClick={() => setPage("booking")}>Book Your First Ride</PrimaryBtn>
      </section>
    </>
  );
}
