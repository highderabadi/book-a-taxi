import React from "react";
import COLORS from "../colors";
import { PageHero, Card, PrimaryBtn } from "../components/UIComponents";

const services = [
  { icon: "🚗", name: "Standard Ride", price: "From $8", desc: "Comfortable sedans for everyday commutes. Affordable, reliable, and always on time.", features: ["4 passengers", "AC included", "Cashless payment"] },
  { icon: "🚙", name: "Premium Ride", price: "From $15", desc: "Upgrade to premium vehicles for extra comfort, leather seats, and a quieter ride.", features: ["4 passengers", "Leather interior", "Complimentary water"] },
  { icon: "🚐", name: "XL / Group Ride", price: "From $20", desc: "Perfect for families or groups. Spacious SUVs and minivans with plenty of luggage space.", features: ["6 passengers", "Extra luggage", "Child seats available"] },
  { icon: "✈️", name: "Airport Transfer", price: "From $25", desc: "Stress-free airport pickups and drop-offs. Flight tracking and meet-and-greet included.", features: ["Flight tracking", "60 min free wait", "Door-to-door"] },
  { icon: "📦", name: "Parcel Delivery", price: "From $6", desc: "Need something delivered across town? Our drivers handle your packages with care.", features: ["Same-day delivery", "Real-time tracking", "Insured parcels"] },
  { icon: "🕐", name: "Hourly Rental", price: "From $30/hr", desc: "Book a driver by the hour for errands, meetings, or city tours at your own pace.", features: ["Flexible stops", "No distance cap", "Dedicated driver"] },
];

export default function ServicesPage({ setPage }) {
  return (
    <>
      <PageHero title="Our Services" subtitle="From quick commutes to airport transfers — we've got a ride for every occasion." />

      <section style={{ padding: "80px 32px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
          {services.map((s, i) => (
            <Card key={i} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div style={{ fontSize: 40 }}>{s.icon}</div>
                <span style={{ background: `${COLORS.amber}22`, color: COLORS.amber, padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: 700 }}>{s.price}</span>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, color: COLORS.snow, marginBottom: 8 }}>{s.name}</h3>
              <p style={{ color: COLORS.steel, fontSize: 14, lineHeight: 1.7, marginBottom: 16, flex: 1 }}>{s.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {s.features.map((f, j) => (
                  <span key={j} style={{ background: COLORS.slate, color: COLORS.silver, fontSize: 12, padding: "4px 10px", borderRadius: 6 }}>{f}</span>
                ))}
              </div>
            </Card>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <PrimaryBtn onClick={() => setPage("booking")}>Book a Ride Now</PrimaryBtn>
        </div>
      </section>
    </>
  );
}
