import React from "react";

export default function Solution() {
  return (
    <section className="section" id="solution">
      <h2>Our Solution</h2>
      <p>
        CREA-BOT is a compact dongle + mobile app that reads urine test strip color with a sensor, maps RGB values to creatinine concentration, and uses AI to produce personalized insights.
      </p>
      <div className="grid">
        <div className="card"><h3>Non-invasive</h3><p>No needles required — urine-based testing.</p></div>
        <div className="card"><h3>Fast</h3><p>Results in under 2 minutes via the app.</p></div>
        <div className="card"><h3>Connected</h3><p>Cloud sync allows remote monitoring by doctors.</p></div>
        <div className="card"><h3>Affordable</h3><p>Low-cost hardware for mass deployment.</p></div>
      </div>
    </section>
  );
}
