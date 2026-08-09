import React from "react";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <small>© {new Date().getFullYear()} Alex Morgan — Chartered Civil Engineer • alex.morgan@example.com</small>
      </div>
    </footer>
  );
}