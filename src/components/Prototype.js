import React from "react";

export default function Prototype() {
  return (
    <section className="section" id="prototype">
      <h2>Prototype & Status</h2>
      <p>Hardware integration and data transmission (≈70% complete). AI model training and clinical validation are ongoing.</p>
      <div className="grid">
        <div className="card"><h3>Hardware</h3><p>ESP32 + TCS3200 color sensor integration.</p></div>
        <div className="card"><h3>AI</h3><p>Regression + classification prototype models in progress.</p></div>
        <div className="card"><h3>App</h3><p>Basic Kivy prototype migrating to cross-platform app (Flutter/React Native).</p></div>
      </div>
    </section>
  );
}
