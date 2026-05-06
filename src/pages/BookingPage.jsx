import React, { useState } from "react";
import COLORS from "../colors";
import { PageHero, Card, PrimaryBtn, SecondaryBtn, Field, Input, Select } from "../components/UIComponents";

const initialForm = { name: "", email: "", phone: "", pickup: "", dropoff: "", date: "", time: "", service: "", passengers: "1" };

export default function BookingPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: undefined }));
  };

  /* ── Form Validation ── */
  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^\+?[\d\s\-()]{7,15}$/.test(form.phone)) e.phone = "Enter a valid phone number";
    if (!form.pickup.trim()) e.pickup = "Pickup location is required";
    if (!form.dropoff.trim()) e.dropoff = "Drop-off location is required";
    if (!form.date) e.date = "Date is required";
    if (!form.time) e.time = "Time is required";
    if (!form.service) e.service = "Please select a service";
    if (!form.passengers || Number(form.passengers) < 1) e.passengers = "At least 1 passenger required";
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) setSubmitted(true);
  }

  /* ── Confirmation Screen ── */
  if (submitted) {
    return (
      <>
        <PageHero title="Booking Confirmed!" subtitle="Your ride has been booked successfully." />
        <section style={{ padding: "60px 32px", maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: 72, marginBottom: 16 }}>🎉</div>
          <Card style={{ padding: 32, textAlign: "left" }}>
            <p style={{ color: COLORS.snow, fontWeight: 700, marginBottom: 16, fontSize: 18 }}>Booking Summary</p>
            {[
              ["Name", form.name], ["Email", form.email], ["Phone", form.phone],
              ["Pickup", form.pickup], ["Drop-off", form.dropoff],
              ["Date", form.date], ["Time", form.time],
              ["Service", form.service], ["Passengers", form.passengers],
            ].map(([l, v], i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${COLORS.slate}` }}>
                <span style={{ color: COLORS.steel, fontSize: 14 }}>{l}</span>
                <span style={{ color: COLORS.snow, fontSize: 14, fontWeight: 600 }}>{v}</span>
              </div>
            ))}
          </Card>
          <div style={{ marginTop: 32 }}>
            <SecondaryBtn onClick={() => { setSubmitted(false); setForm(initialForm); }}>Book Another Ride</SecondaryBtn>
          </div>
        </section>
      </>
    );
  }

  /* ── Booking Form ── */
  return (
    <>
      <PageHero title="Book a Ride" subtitle="Fill in the details below and we'll match you with a driver in seconds." />

      <section style={{ padding: "60px 32px", maxWidth: 720, margin: "0 auto" }}>
        <Card style={{ padding: "40px 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
            <Field label="Full Name" error={errors.name}>
              <Input value={form.name} onChange={e => set("name", e.target.value)} placeholder="John Doe" error={errors.name} />
            </Field>
            <Field label="Email Address" error={errors.email}>
              <Input type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="john@example.com" error={errors.email} />
            </Field>
            <Field label="Phone Number" error={errors.phone}>
              <Input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="+1 (555) 000-0000" error={errors.phone} />
            </Field>
            <Field label="Service Type" error={errors.service}>
              <Select value={form.service} onChange={e => set("service", e.target.value)} error={errors.service}
                options={[
                  { v: "", l: "Select a service" },
                  { v: "Standard Ride", l: "🚗  Standard Ride" },
                  { v: "Premium Ride", l: "🚙  Premium Ride" },
                  { v: "XL / Group Ride", l: "🚐  XL / Group Ride" },
                  { v: "Airport Transfer", l: "✈️  Airport Transfer" },
                  { v: "Parcel Delivery", l: "📦  Parcel Delivery" },
                  { v: "Hourly Rental", l: "🕐  Hourly Rental" },
                ]}
              />
            </Field>
            <Field label="Pickup Location" error={errors.pickup} full>
              <Input value={form.pickup} onChange={e => set("pickup", e.target.value)} placeholder="123 Main St, Downtown" error={errors.pickup} />
            </Field>
            <Field label="Drop-off Location" error={errors.dropoff} full>
              <Input value={form.dropoff} onChange={e => set("dropoff", e.target.value)} placeholder="456 Airport Blvd" error={errors.dropoff} />
            </Field>
            <Field label="Date" error={errors.date}>
              <Input type="date" value={form.date} onChange={e => set("date", e.target.value)} error={errors.date} />
            </Field>
            <Field label="Time" error={errors.time}>
              <Input type="time" value={form.time} onChange={e => set("time", e.target.value)} error={errors.time} />
            </Field>
            <Field label="Passengers" error={errors.passengers}>
              <Input type="number" min="1" max="10" value={form.passengers} onChange={e => set("passengers", e.target.value)} error={errors.passengers} />
            </Field>
          </div>
          <div style={{ marginTop: 32, textAlign: "center" }}>
            <PrimaryBtn onClick={handleSubmit} style={{ width: "100%", maxWidth: 360 }}>Confirm Booking</PrimaryBtn>
          </div>
        </Card>
      </section>
    </>
  );
}
