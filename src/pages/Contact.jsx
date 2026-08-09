import React, { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    // non-functional demo: simply show a success state
    setSent(true);
  };

  return (
    <div>
      <h1>Contact</h1>
      <p style={{ color: "var(--muted)" }}>
        I'm available for consultancy, project work and collaboration. Typical response time: 2 working days.
      </p>

      <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
        <div className="card">
          <strong>Email</strong>
          <p style={{ color: "var(--muted)" }}>alex.morgan@example.com</p>
          <strong>Phone</strong>
          <p style={{ color: "var(--muted)" }}>+44 7700 900123</p>
          <strong>Location</strong>
          <p style={{ color: "var(--muted)" }}>Manchester, UK</p>
        </div>

        <div className="card">
          <h3>Send a message</h3>
          {sent ? (
            <div style={{ color: "var(--accent)" }}>Thanks — your message has been noted (demo).</div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 8 }}>
                <input required name="name" placeholder="Your name" style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #e6e9ef" }} />
              </div>
              <div style={{ marginBottom: 8 }}>
                <input required name="email" placeholder="Your email" style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #e6e9ef" }} />
              </div>
              <div style={{ marginBottom: 8 }}>
                <textarea required name="message" rows="4" placeholder="Message" style={{ width: "100%", padding: 8, borderRadius: 6, border: "1px solid #e6e9ef" }} />
              </div>
              <button className="cta" type="submit">Send</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}