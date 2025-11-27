import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div style={{maxWidth:1100, margin:"0 auto"}}>
        <div>CREA-BOT — Prime Solvers • SIH 2025 • Problem ID: 25114</div>
        <div style={{fontSize:13, opacity:0.8}}>© {new Date().getFullYear()} CREA-BOT. All rights reserved.</div>
      </div>
    </footer>
  );
}
