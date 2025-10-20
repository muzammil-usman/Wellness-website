// utils/animations.js
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const initGSAPAnimations = () => {
  gsap.registerPlugin(ScrollTrigger);

  // Navbar animation
  gsap.fromTo(
    "#siteHeader",
    { y: -100, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power3.out",
      delay: 0.5,
    }
  );

  // Setup scroll triggers for all sections
  setupSectionAnimations();
};

const setupSectionAnimations = () => {
  // Hero animations
  const heroTl = gsap.timeline({ delay: 1 });

  heroTl
    .from("#hero-subtitle", {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    })
    .from(
      "#hero-title",
      {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      },
      "-=0.6"
    )
    .from(
      "#hero-description",
      {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      },
      "-=0.8"
    )
    .from(
      "#hero-buttons",
      {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      },
      "-=0.6"
    )
    .from(
      "#hero-features",
      {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
      },
      "-=0.4"
    );

  // About section
  gsap.from("#about-subtitle", {
    scrollTrigger: {
      trigger: "#about",
      start: "top 85%",
    },
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  // Add more section animations as needed...
};
