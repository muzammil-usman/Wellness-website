// App.js
import React, { useEffect, useRef } from "react";
import { ThemeProvider } from "./Components/ThemeContext";
import Header from "./Components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Apps from "./components/Apps";
import WhyWellnex from "./components/WhyWellnex";
import WhatsNext from "./components/WhatsNext";
import Testimonials from "./components/Testimonials";
import Waitlist from "./components/Waitlist";
import Contact from "./components/Contact";
import Footer from "./Components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import CustomCursor from "./Components/CustomCursor";
import ScrollProgress from "./Components/ScrollProgress";
import { initGSAPAnimations } from "./Components/animations";

function App() {
  const appRef = useRef(null);

  useEffect(() => {
    initGSAPAnimations();
  }, []);

  return (
    <ThemeProvider>
      <div className="App" ref={appRef}>
        <CustomCursor />
        <ScrollProgress />
        <Header />
        <main>
          <Hero />
          <About />
          <Apps />
          <WhyWellnex />
          <WhatsNext />
          <Testimonials />
          <Waitlist />
          <Contact />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </ThemeProvider>
  );
}

export default App;
