import React, { useState } from "react";
import COLORS from "../colors";
import { PageHero, Card, PrimaryBtn, SecondaryBtn, Field, Input } from "../components/UIComponents";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [cf, setCf] = useState({ name: "", email: "", message: "" });
  const [ce, setCe] = useState({});

  function handleContact(ev) {
    ev.preventDefault();
    const e = {};
    if (!cf.name.trim()) e.name = "Name is required";
    if (!cf.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cf.email)) e.email = "Enter a valid email";
    if (!cf.message.trim()) e.message = "Message is required";
    setCe(e);
    if (Object.keys(e).length === 0) setSent(true);
  }

  return (
    <>
      <PageHero title="Contact Us" subtitle="Have a question or feedback? We'd love to hear from you." />

      <section style={{ padding: "80px 32px", maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 32 }}>
          {/* Contact Info */}
          <div>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, color: COLORS.snow, marginBottom: 24 }}>Get in Touch</h3>
            {[
              { icon: "📍", label: "Address", value: "100 Taxi Lane, Suite 300, Metro City, USA" },
              { icon: "📞", label: "Phone", value: "+1 (800) 555-TAXI" },
              { icon: "✉️", label: "Email", value: "support@bookataxi.com" },
              { icon: "🕐", label: "Hours", value: "24/7 — We never close" },
            ].map((c, i) => (
              <div key={i} style={{ display: "flex", gap: 14, marginBottom: 20 }}>
                <div style={{ fontSize: 24 }}>{c.icon}</div>
                <div>
                  <p style={{ color: COLORS.steel, fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>{c.label}</p>
                  <p style={{ color: COLORS.snow, fontSize: 15, marginTop: 2 }}>{c.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <Card style={{ padding: 32 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: 24 }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
                <h3 style={{ color: COLORS.snow, fontSize: 20, marginBottom: 8 }}>Message Sent!</h3>
                <p style={{ color: COLORS.steel, fontSize: 14 }}>We'll get back to you within 24 hours.</p>
                <SecondaryBtn onClick={() => { setSent(false); setCf({ name: "", email: "", message: "" }); }} style={{ marginTop: 20 }}>Send Another</SecondaryBtn>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <Field label="Your Name" error={ce.name}>
                  <Input value={cf.name} onChange={e => { setCf(f => ({ ...f, name: e.target.value })); setCe(x => ({ ...x, name: undefined })); }} placeholder="Jane Smith" error={ce.name} />
                </Field>
                <Field label="Your Email" error={ce.email}>
                  <Input type="email" value={cf.email} onChange={e => { setCf(f => ({ ...f, email: e.target.value })); setCe(x => ({ ...x, email: undefined })); }} placeholder="jane@example.com" error={ce.email} />
                </Field>
                <Field label="Message" error={ce.message}>
                  <textarea value={cf.message} onChange={e => { setCf(f => ({ ...f, message: e.target.value })); setCe(x => ({ ...x, message: undefined })); }}
                    placeholder="How can we help?"
                    rows={5}
                    style={{
                      width: "100%", padding: "12px 14px", borderRadius: 10,
                      border: `1.5px solid ${ce.message ? COLORS.red : COLORS.slate}`,
                      background: COLORS.night, color: COLORS.snow,
                      fontFamily: "'DM Sans',sans-serif", fontSize: 14, resize: "vertical",
                      outline: "none", transition: "border .2s",
                    }}
                    onFocus={e => { if (!ce.message) e.target.style.borderColor = COLORS.amber; }}
                    onBlur={e => { if (!ce.message) e.target.style.borderColor = COLORS.slate; }}
                  />
                </Field>
                <PrimaryBtn onClick={handleContact} style={{ width: "100%" }}>Send Message</PrimaryBtn>
              </div>
            )}
          </Card>
        </div>
      </section>
    </>
  );
}
