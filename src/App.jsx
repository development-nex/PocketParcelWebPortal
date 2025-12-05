import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Partners from "./components/Partners";
import Stats from "./components/Stats";
import Features from "./components/Features";
import WhyChooseUs from "./components/WhyChooseUs";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Download from "./components/Download";
import Footer from "./components/Footer";
import useTheme from "./hooks/useTheme";
import "./App.css";

function App() {
  useTheme();
  return (
    <main className="main" id="top">
      <Navbar />
      <Hero />
      <Services />
      <Partners />
      <Stats />
      <Features />
      <WhyChooseUs />
      <FAQ />
      <Contact />
      <Download />
      <Footer />
    </main>
  );
}

export default App;
