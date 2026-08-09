import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <section className="hero" id="home">
        <div className="left">
          <h1>Hi — I'm Alex Morgan</h1>
          <p style={{ color: "var(--muted)" }}>
            Chartered Civil Engineer specialising in structural design, bridge rehabilitation and flood mitigation. I combine practical site experience with design to deliver safe, economical and sustainable infrastructure.
          </p>

          <div style={{ display: "flex", gap: 12, justifyContent: "flex-start" }}>
            <Link className="cta" to="/projects">View Projects</Link>
            <a style={{ alignSelf: "center", color: "var(--muted)", textDecoration: "none" }} href="/#contact">Get in touch</a>
          </div>
        </div>

        <div style={{ minWidth: 220 }}>
          <div style={{ background: "linear-gradient(135deg,#fff,#f3f8ff)", padding: 16, borderRadius: 12, textAlign: "center", boxShadow: "0 8px 20px rgba(11,108,255,0.06)" }}>
            <div style={{ width: 96, height: 96, borderRadius: 96, background:"#fff", display:"inline-block", marginBottom:12, boxShadow:"0 6px 14px rgba(11,108,255,0.06)" }}>
              {/* Placeholder photo */}
            </div>
            <div style={{ fontWeight:600 }}>Chartered Civil Engineer</div>
            <div style={{ color:"var(--muted)", fontSize:13 }}>Structural Design • Site Supervision • Flood Risk</div>
          </div>
        </div>
      </section>

      <section id="featured" style={{ marginTop: 12 }}>
        <h2>Featured Projects</h2>
        <div className="card-grid">
          <article className="card">
            <h3>Midtown Residential — Structural Design</h3>
            <p style={{ color: "var(--muted)", marginBottom: 8 }}>
              Full structural design and reinforcement detailing for a 6-storey concrete building. Coordinated MEP and foundation interfaces.
            </p>
            <p style={{ fontSize: 13, color: "var(--accent)" }}>Role: Structural Lead • Year: 2023</p>
          </article>

          <article className="card">
            <h3>Riverfront Bridge — Rehabilitation</h3>
            <p style={{ color: "var(--muted)", marginBottom: 8 }}>
              Condition survey, modeling and design of strengthening interventions for a 60m span steel-concrete composite bridge.
            </p>
            <p style={{ fontSize: 13, color: "var(--accent)" }}>Role: Project Engineer • Year: 2022</p>
          </article>

          <article className="card">
            <h3>Coastal Park Drainage — Flood Mitigation</h3>
            <p style={{ color: "var(--muted)", marginBottom: 8 }}>
              Hydraulic modelling and retention basin design to reduce peak flows into the urban drainage network.
            </p>
            <p style={{ fontSize: 13, color: "var(--accent)" }}>Role: Designer • Year: 2021</p>
          </article>
        </div>
        <div style={{ marginTop: 12 }}>
          <Link to="/projects" className="cta">All Projects</Link>
        </div>
      </section>
    </div>
  );
}