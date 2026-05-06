import React from "react";
import COLORS from "../colors";

/* ── Taxi SVG Icon ── */
export function TaxiIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={COLORS.amber} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17h14v-5H5z" />
      <path d="M7 12l1-5h8l1 5" />
      <circle cx="7.5" cy="17.5" r="1.5" />
      <circle cx="16.5" cy="17.5" r="1.5" />
      <path d="M10 7V5h4v2" />
    </svg>
  );
}

/* ── Primary Button ── */
export function PrimaryBtn({ children, onClick, style = {} }) {
  return (
    <button onClick={onClick} style={{
      background: COLORS.amber, color: COLORS.night, border: "none", borderRadius: 10,
      padding: "14px 32px", fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 700,
      cursor: "pointer", transition: "all .2s", ...style
    }}
      onMouseEnter={e => { e.target.style.background = COLORS.amberDk; e.target.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.target.style.background = COLORS.amber; e.target.style.transform = "translateY(0)"; }}
    >{children}</button>
  );
}

/* ── Secondary Button ── */
export function SecondaryBtn({ children, onClick, style = {} }) {
  return (
    <button onClick={onClick} style={{
      background: "transparent", color: COLORS.amber, border: `2px solid ${COLORS.amber}`, borderRadius: 10,
      padding: "12px 28px", fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 700,
      cursor: "pointer", transition: "all .2s", ...style
    }}
      onMouseEnter={e => { e.target.style.background = `${COLORS.amber}18`; }}
      onMouseLeave={e => { e.target.style.background = "transparent"; }}
    >{children}</button>
  );
}

/* ── Card ── */
export function Card({ children, style = {} }) {
  return (
    <div style={{
      background: COLORS.carbon, border: `1px solid ${COLORS.slate}`, borderRadius: 16, padding: 24,
      transition: "border-color .25s,transform .25s", cursor: "default", ...style
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.amber; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.slate; e.currentTarget.style.transform = "translateY(0)"; }}
    >{children}</div>
  );
}

/* ── Page Hero Banner ── */
export function PageHero({ title, subtitle }) {
  return (
    <section style={{
      background: `linear-gradient(135deg,${COLORS.carbon},${COLORS.slate})`,
      padding: "64px 32px 56px", textAlign: "center", position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: -60, right: -60, width: 220, height: 220, borderRadius: "50%", background: `${COLORS.amber}10` }} />
      <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(28px,5vw,44px)", fontWeight: 800, color: COLORS.snow, position: "relative" }}>{title}</h1>
      {subtitle && <p style={{ color: COLORS.steel, fontSize: 16, marginTop: 12, maxWidth: 560, margin: "12px auto 0", position: "relative" }}>{subtitle}</p>}
    </section>
  );
}

/* ── Section Title ── */
export function SectionTitle({ children }) {
  return (
    <div style={{ textAlign: "center" }}>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, color: COLORS.snow, marginBottom: 8 }}>{children}</h2>
      <div style={{ width: 60, height: 4, background: COLORS.amber, borderRadius: 2, margin: "0 auto" }} />
    </div>
  );
}

/* ── Form Field Wrapper ── */
export function Field({ label, error, full, children }) {
  return (
    <div style={{ gridColumn: full ? "1/-1" : undefined }}>
      <label style={{ display: "block", color: COLORS.silver, fontSize: 13, fontWeight: 600, marginBottom: 6 }}>{label}</label>
      {children}
      {error && <p style={{ color: COLORS.red, fontSize: 12, marginTop: 4 }}>{error}</p>}
    </div>
  );
}

/* ── Text Input ── */
export function Input({ error, style = {}, ...props }) {
  return (
    <input {...props} style={{
      width: "100%", padding: "12px 14px", borderRadius: 10,
      border: `1.5px solid ${error ? COLORS.red : COLORS.slate}`,
      background: COLORS.night, color: COLORS.snow,
      fontFamily: "'DM Sans',sans-serif", fontSize: 14,
      outline: "none", transition: "border .2s", ...style
    }}
      onFocus={e => { if (!error) e.target.style.borderColor = COLORS.amber; }}
      onBlur={e => { if (!error) e.target.style.borderColor = COLORS.slate; }}
    />
  );
}

/* ── Select Dropdown ── */
export function Select({ options, error, style = {}, ...props }) {
  return (
    <select {...props} style={{
      width: "100%", padding: "12px 14px", borderRadius: 10,
      border: `1.5px solid ${error ? COLORS.red : COLORS.slate}`,
      background: COLORS.night, color: COLORS.snow,
      fontFamily: "'DM Sans',sans-serif", fontSize: 14,
      outline: "none", transition: "border .2s", appearance: "none",
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%238B949E' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E")`,
      backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", ...style
    }}>
      {options.map(o => <option key={o.v} value={o.v} style={{ background: COLORS.carbon }}>{o.l}</option>)}
    </select>
  );
}
