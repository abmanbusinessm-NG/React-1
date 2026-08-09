import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: 40 }}>
      <h1>Page not found</h1>
      <p style={{ color: "var(--muted)" }}>The page you're looking for doesn't exist.</p>
      <Link to="/" className="cta">Go home</Link>
    </div>
  );
}