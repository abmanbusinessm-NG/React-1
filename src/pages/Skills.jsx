import React from "react";

const skills = [
  { name: "Structural Design (RC & Steel)", level: 90 },
  { name: "Bridge Assessment & Rehab", level: 85 },
  { name: "Hydraulic Modelling", level: 78 },
  { name: "AutoCAD / Revit / Tekla", level: 82 },
  { name: "Site Supervision & QA", level: 88 },
  { name: "Project Management", level: 80 }
];

export default function Skills() {
  return (
    <div>
      <h1>Skills</h1>
      <p style={{ color: "var(--muted)" }}>
        A practical and technical skillset developed across design offices and live construction sites.
      </p>

      <section style={{ marginTop: 14 }}>
        <div className="card">
          {skills.map((s) => (
            <div key={s.name} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <strong>{s.name}</strong>
                <small style={{ color: "var(--muted)" }}>{s.level}%</small>
              </div>
              <div className="progress" aria-hidden>
                <i style={{ width: `${s.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 20 }}>
        <h2>Software & Tools</h2>
        <div className="card-grid" style={{ marginTop: 8 }}>
          <div className="card">
            <strong>AutoCAD</strong>
            <p style={{ color: "var(--muted)" }}>2D & drafting for construction drawings.</p>
          </div>

          <div className="card">
            <strong>Revit / Tekla</strong>
            <p style={{ color: "var(--muted)" }}>BIM modelling and coordination.</p>
          </div>

          <div className="card">
            <strong>STAAD / ETABS</strong>
            <p style={{ color: "var(--muted)" }}>Structural analysis and design checks.</p>
          </div>
        </div>
      </section>
    </div>
  );
}