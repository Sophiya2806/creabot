import React from "react";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import Prototype from "./components/Prototype";
import Impact from "./components/Impact";
import Team from "./components/Team";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="site">
      <Hero />
      <main>
        <Problem />
        <Solution />
        <HowItWorks />
        <Features />
        <Prototype />
        <Impact />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
