"use client";
import { useEffect, useRef } from "react";
import { Calendar, Shield, Users, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const particlesRef = useRef(null);

  useEffect(() => {
    if (!particlesRef.current) return;
    const container = particlesRef.current;
    for (let i = 0; i < 12; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.width = `${Math.random() * 5 + 2}px`;
      particle.style.height = particle.style.width;
      particle.style.animationDuration = `${Math.random() * 15 + 12}s`;
      particle.style.animationDelay = `${Math.random() * 10}s`;
      container.appendChild(particle);
    }
    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <Image
          src="/images/hero-bg.webp"
          alt="Modern dental clinic"
          fill
          style={{ objectFit: "cover", opacity: 0.4 }}
          priority
          quality={75}
        />
        <div className="hero-bg-overlay" />
      </div>
      <div className="hero-particles" ref={particlesRef} />

      <div className="hero-content container">
        <div className="hero-grid">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="pulse-dot" />
              Advanced Dental Care
            </div>

            <h1 className="hero-title">
              Your Smile,{" "}
              <span className="gradient-text">Perfected With Care</span>
            </h1>

            <p className="hero-subtitle">
              Experience next-generation dental care with our smart consultation
              assistant. Book appointments instantly, get personalized treatment
              plans, and achieve the smile you&apos;ve always dreamed of.
            </p>

            <div className="hero-actions">
              <button
                className="btn btn-primary btn-lg"
                onClick={() => {
                  document.dispatchEvent(new CustomEvent("open-chatbot"));
                }}
              >
                <Calendar size={20} />
                Book Free Consultation
              </button>
              <a href="#services" className="btn btn-secondary btn-lg">
                Explore Services
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <h4>15K+</h4>
                <p>Happy Patients</p>
              </div>
              <div className="hero-stat">
                <h4>98%</h4>
                <p>Satisfaction Rate</p>
              </div>
              <div className="hero-stat">
                <h4>12+</h4>
                <p>Years Experience</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrapper">
              <div className="hero-image-main">
                <Image
                  src="/images/patient-smile.webp"
                  alt="Beautiful smile"
                  width={480}
                  height={480}
                  quality={75}
                  priority
                />
              </div>

              <div className="floating-card card-1">
                <div className="floating-card-icon teal">
                  <Calendar size={22} />
                </div>
                <div className="floating-card-text">
                  <h5>Smart Booking</h5>
                  <p>24/7 Available</p>
                </div>
              </div>

              <div className="floating-card card-2">
                <div className="floating-card-icon blue">
                  <Shield size={22} />
                </div>
                <div className="floating-card-text">
                  <h5>Certified Care</h5>
                  <p>Instant Confirmation</p>
                </div>
              </div>

              <div className="floating-card card-3">
                <div className="floating-card-icon green">
                  <Users size={22} />
                </div>
                <div className="floating-card-text">
                  <h5>15,247 Patients</h5>
                  <p>Trusted by many</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
