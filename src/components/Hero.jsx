// src/components/Hero.jsx
import React, { useState, useEffect, useRef } from "react";
import { data } from "../data/portfolioData";
import PixelBlast from "./PixelBlast";
import "./Hero.css";

const Hero = () => {
  const { name, roles = [], aboutMe, email } = data.personal ?? {};
  const [currentRole, setCurrentRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const typingTimerRef = useRef(null);
  const holdTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(typingTimerRef.current);
      clearTimeout(holdTimerRef.current);
    };
  }, []);

  useEffect(() => {
    // guard: roles must be an array with at least one non-empty string
    if (!Array.isArray(roles) || roles.length === 0) {
      setCurrentRole("");
      return;
    }

    // ensure we have a safe role string
    const role = String(roles[roleIndex] ?? "");
    if (role.length === 0) {
      // skip empty role quickly
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    let charIndex = 0;
    setCurrentRole(""); // start fresh for this role

    const typeNextChar = () => {
      // Use slice to avoid ever appending `undefined`
      if (charIndex < role.length) {
        setCurrentRole(role.slice(0, charIndex + 1));
        charIndex += 1;
        typingTimerRef.current = setTimeout(typeNextChar, 80);
      } else {
        // finished typing — hold, then clear and move to next role
        holdTimerRef.current = setTimeout(() => {
          setCurrentRole("");
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 1400);
      }
    };

    // start typing with a small startup delay
    typingTimerRef.current = setTimeout(typeNextChar, 300);

    return () => {
      clearTimeout(typingTimerRef.current);
      clearTimeout(holdTimerRef.current);
    };
  }, [roleIndex, roles]);

  return (
    <section id="hero" className="hero-section relative overflow-hidden">
      {/* PixelBlast full-screen background (local component) */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <PixelBlast
          className="w-full h-full"
          variant="square"
          pixelSize={3}
          color="#00d4ff"
          patternScale={2}
          patternDensity={0.9}
          enableRipples={true}
          rippleIntensityScale={1}
          rippleThickness={0.12}
          rippleSpeed={0.3}
          edgeFade={0.55}
          speed={0.7}
          transparent={true}
        />
      </div>

      {/* Foreground content */}
      <div className="hero-content" style={{ position: "relative", zIndex: 10 }}>
        <h1 className="hero-title">Hi, I'm {name}</h1>
        <h2 className="hero-role">
          {currentRole}
          <span className="blinking-cursor">|</span>
        </h2>
        <p className="hero-description">{aboutMe}</p>
        <div className="hero-actions">
          <a href="#projects" className="cta-button primary">
            View Projects
          </a>
          <a href={`mailto:${email}`} className="cta-button secondary">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
