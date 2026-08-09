import React from "react";

export default function About() {
  return (
    <div>
      <h1>About — Alex Morgan</h1>

      <section style={{ marginTop: 12 }}>
        <div className="card">
          <p style={{ color: "var(--muted)" }}>
            I am a Chartered Civil Engineer with over 9 years' experience in structural design, bridge rehabilitation and flood risk management. My work spans project concept through to construction, with a focus on safety, constructability and lifecycle performance.
          </p>

          <h3 style={{ marginTop: 12 }}>Education</h3>
          <ul style={{ color: "var(--muted)" }}>
            <li>MEng Civil Engineering, University of Manchester (2014)</li>
            <li>Chartered Engineer (CEng), Institution of Civil Engineers (2019)</li>
          </ul>

          <h3 style={{ marginTop: 12 }}>Experience Highlights</h3>
          <ul style={{ color: "var(--muted)" }}>
            <li>Lead structural design for multi-storey residential and commercial buildings</li>
            <li>Bridge condition assessment and design of strengthening schemes</li>
            <li>Hydraulic modelling and design of stormwater systems to reduce urban flood risk</li>
            <li>Construction stage support and site supervision for complex projects</li>
          </ul>
        </div>
      </section>

      <section style={{ marginTop: 16 }}>
        <h2>Timeline</h2>

        <div className="card-grid" style={{ marginTop: 8 }}>
          <div className="card">
            <strong>2019–Present</strong>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>Senior Structural Engineer — Infrastructure Consultancy. Responsible for leading design teams and client technical liaison.</p>
          </div>

          <div className="card">
            <strong>2016–2019</strong>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>Project Engineer — Contractor. Hands-on site coordination and QA for reinforced concrete works.</p>
          </div>

          <div className="card">
            <strong>2014–2016</strong>
            <p style={{ color: "var(--muted)", marginTop: 8 }}>Graduate Engineer — Design Office. Design calculations and modelling support.</p>
          </div>
        </div>
      </section>
    </div>
  );
}