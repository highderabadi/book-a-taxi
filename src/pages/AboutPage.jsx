import React from "react";
import COLORS from "../colors";
import { PageHero, Card } from "../components/UIComponents";

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" subtitle="The story behind Book_A_Taxi — and the people who keep you moving." />

      <section style={{ padding: "80px 32px", maxWidth: 900, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, color: COLORS.snow, marginBottom: 16 }}>Our Mission</h2>
        <p style={{ color: COLORS.steel, lineHeight: 1.8, fontSize: 16, marginBottom: 40 }}>
          Book_A_Taxi was founded with a simple vision: make urban transportation accessible, affordable, and delightful. We believe that getting from point A to point B shouldn't be stressful — it should be the easiest part of your day. By connecting passengers with vetted, professional drivers through our platform, we're building a future where reliable rides are always within reach.
        </p>

        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, color: COLORS.snow, marginBottom: 16 }}>Our Story</h2>
        <p style={{ color: COLORS.steel, lineHeight: 1.8, fontSize: 16, marginBottom: 40 }}>
          Started in 2022 as a local ride-hailing service, Book_A_Taxi has grown into a nationwide network spanning 50+ cities. Our team of engineers, designers, and operations experts work around the clock to ensure that every ride is smooth, safe, and on time. We've served over 10,000 happy riders and partnered with 500+ verified drivers — and we're just getting started.
        </p>

        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, color: COLORS.snow, marginBottom: 24 }}>Meet the Team</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 24 }}>
          {[
            { name: "Alex Morgan", role: "CEO & Founder", emoji: "👩‍💼" },
            { name: "James Patel", role: "CTO", emoji: "👨‍💻" },
            { name: "Maria Santos", role: "Head of Operations", emoji: "👩‍🔧" },
            { name: "David Kim", role: "Lead Designer", emoji: "🎨" },
          ].map((t, i) => (
            <Card key={i} style={{ textAlign: "center", padding: 32 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>{t.emoji}</div>
              <h4 style={{ color: COLORS.snow, fontSize: 17, fontWeight: 700 }}>{t.name}</h4>
              <p style={{ color: COLORS.amber, fontSize: 13, fontWeight: 600, marginTop: 4 }}>{t.role}</p>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
