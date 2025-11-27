import React from "react";

export default function Problem() {
  return (
    <section className="section" id="problem">
      <h2>Problem</h2>
      <p>
        Kidney diseases affect millions globally. Traditional diagnostics rely on blood tests which are invasive, slow, and hard to access for rural or mobility-impaired patients.
      </p>
      <div className="grid">
        <div className="card">
          <h3>Painful blood tests</h3>
          <p>Invasive sampling creates barriers for hemophilia and wound-sensitive patients.</p>
        </div>
        <div className="card">
          <h3>Slow results</h3>
          <p>Lab turnaround can take hours to days, delaying intervention.</p>
        </div>
        <div className="card">
          <h3>Limited access</h3>
          <p>Rural areas lack easy access to diagnostic labs and specialists.</p>
        </div>
      </div>
    </section>
  );
}
