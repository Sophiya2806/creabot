import React from "react";

export default function HowItWorks() {
  return (
    <section className="section" id="how">
      <h2>How it works</h2>
      <p>Follow these simple 4 steps to test kidney health at home.</p>
      <div className="grid">
        <div className="card">
          <div className="step">
            <div className="num">1</div>
            <div>
              <h3>Collect sample</h3>
              <p>Use the provided urine strip according to instructions.</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="step">
            <div className="num">2</div>
            <div>
              <h3>Insert into CREA-BOT</h3>
              <p>Plug the strip into the dongle connected to your phone.</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="step">
            <div className="num">3</div>
            <div>
              <h3>Sensor read</h3>
              <p>RGB color values are measured and mapped to creatinine levels.</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="step">
            <div className="num">4</div>
            <div>
              <h3>View & share results</h3>
              <p>Results appear in the app; share securely with doctors or family.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
