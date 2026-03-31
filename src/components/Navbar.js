"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import ToothLogo from "./ToothLogo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-us" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`} id="main-nav">
        <div className="container">
          <div className="navbar-inner">
            <a href="#home" className="navbar-logo">
              <ToothLogo size={38} />
              <span>BrightSmile</span>
            </a>

            <div className="navbar-links">
              {links.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>

            <div className="navbar-cta">
              <a
                href="/dashboard"
                className="btn btn-ghost"
                style={{
                  color: scrolled
                    ? "var(--text-secondary)"
                    : "rgba(255,255,255,0.85)",
                }}
              >
                Doctor Portal
              </a>
              <a href="#contact" className="btn btn-primary">
                Book Now
              </a>
              <button
                className={`mobile-menu-btn ${mobileOpen ? "active" : ""}`}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`mobile-menu-overlay ${mobileOpen ? "active" : ""}`}
        onClick={() => setMobileOpen(false)}
      />
      <div className={`mobile-menu ${mobileOpen ? "active" : ""}`}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="/dashboard"
          className="btn btn-secondary"
          style={{ marginTop: "auto" }}
        >
          Doctor Portal
        </a>
      </div>
    </>
  );
}
