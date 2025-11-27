import React from "react";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <h2>Contact & Demo Requests</h2>
      <p>Request a demo or pilot project using the form below.</p>
      <form className="contact-form" onSubmit={(e)=>{ e.preventDefault(); alert("Demo request sent!"); }}>
        <input className="input" name="name" placeholder="Your Name" required />
        <input className="input" name="email" type="email" placeholder="Email" required />
        <textarea className="input" name="message" placeholder="Message / Demo Details" rows="4" />
        <button className="btn" type="submit">Request Demo</button>
      </form>
      <p style={{marginTop:12, color:"#cfc"}}>Or email: <strong>sophiya2806@gmail.com</strong></p>
    </section>
  );
}
