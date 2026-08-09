import React from "react";

const projects = [
  {
    title: "Midtown Residential",
    year: 2023,
    role: "Structural Lead",
    summary: "6-storey residential building: reinforced concrete frame, podium carpark and basement retaining structures. Delivered detailed drawings and coordinated M&E interfaces."
  },
  {
    title: "Riverfront Bridge",
    year: 2022,
    role: "Project Engineer",
    summary: "60m span composite bridge: condition survey, finite-element modelling, fatigue checks and strengthening scheme to extend service life."
  },
  {
    title: "Coastal Park Drainage",
    year: 2021,
    role: "Designer",
    summary: "Retention basin and swale system to reduce peak flows to downstream network, with ecological-friendly outlet design."
  },
  {
    title: "Flood Resilience — Town Centre",
    year: 2020,
    role: "Consulting Engineer",
    summary: "Raised kerbwork, improved gullies and offline detention to protect retail quarter during storm events."
  }
];

export default function Projects() {
  return (
    <div>
      <h1>Projects</h1>
      <p style={{ color: "var(--muted)" }}>Selected projects across design and site delivery.</p>

      <div style={{ marginTop: 12 }} className="card-grid">
        {projects.map((p) => (
          <article className="card" key={p.title}>
            <h3>{p.title}</h3>
            <p style={{ color: "var(--muted)", marginBottom: 8 }}>{p.summary}</p>
            <p style={{ fontSize: 13, color: "var(--accent)" }}>{p.role} • {p.year}</p>
          </article>
        ))}
      </div>
    </div>
  );
}