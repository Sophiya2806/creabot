import React from "react";

export default function Features() {
  return (
    <section className="section" id="features">
      <h2>Features</h2>
      <p>Why CREA-BOT is user-friendly and investor-ready.</p>
      <div className="grid">
        <div className="card"><h3>AI Insights</h3><p>Personalized results based on age, gender, and history.</p></div>
        <div className="card"><h3>Secure Cloud</h3><p>Encrypted storage and role-based access control.</p></div>
        <div className="card"><h3>Mobile Dashboard</h3><p>Track trends and history over time.</p></div>
        <div className="card"><h3>OTA Updates</h3><p>Remote firmware updates for the dongle and app.</p></div>
      </div>
    </section>
  );
}
