import React from "react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="left">
        <h1>Hi — I'm Your Name</h1>
        <p style={{ color: "var(--muted)" }}>
          Civil Engineer focusing on structural design, bridge rehabilitation and sustainable infrastructure. I turn technical challenges into buildable solutions.
        </p>

        <div style={{ display: "flex", gap: 12 }}>
          <a className="cta" href="#projects">View Projects</a>
          <a style={{ alignSelf: "center", color: "var(--muted)", textDecoration: "none" }} href="#contact">Get in touch</a>
        </div>
      </div>

      <div style={{ minWidth: 220 }}>
        <div style={{ background: "linear-gradient(135deg,#fff,#f3f8ff)", padding: 16, borderRadius: 12, textAlign: "center", boxShadow: "0 8px 20px rgba(11,108,255,0.06)" }}>
          <div style={{ width: 96, height: 96, borderRadius: 96, background:"#fff", display:"inline-block", marginBottom:12, boxShadow:"0 6px 14px rgba(11,108,255,0.06)" }}>
            {/* Placeholder for photo */}
          </div>
          <div style={{ fontWeight:600 }}>Civil Engineer</div>
          <div style={{ color:"var(--muted)", fontSize:13 }}>Structural Design • Site Works • Project Management</div>
        </div>
      </div>
    </section>
  );
}