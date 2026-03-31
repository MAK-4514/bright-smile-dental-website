"use client";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ToothLogo from "./ToothLogo";

// Custom SVG social icons (Lucide doesn't include brand icons)
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);
const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1.5rem",
              }}
            >
              <ToothLogo size={38} />
              <span>BrightSmile</span>
            </div>
            <p>
              Premium dental care that puts your comfort first. Experience
              modern dentistry with smart booking, personalized treatments, and
              24/7 consultation support.
            </p>
          </div>

          <div className="footer-column">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Teeth Whitening</a></li>
              <li><a href="#services">Dental Implants</a></li>
              <li><a href="#services">Orthodontics</a></li>
              <li><a href="#services">Root Canal</a></li>
              <li><a href="#services">Preventive Care</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Clinic</h4>
            <ul>
              <li><a href="#why-us">About Us</a></li>
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Insurance</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="#" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <MapPin size={14} /> 123 Dental Ave, Suite 100
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Phone size={14} /> (123) 456-7890
                </a>
              </li>
              <li>
                <a href="mailto:hello@brightsmile.com" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Mail size={14} /> hello@brightsmile.com
                </a>
              </li>
              <li>
                <a href="#" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Clock size={14} /> Mon-Sat: 8AM - 8PM
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 BrightSmile Dental. All rights reserved.</p>
          <div className="footer-socials">
            <a href="#" aria-label="Facebook"><FacebookIcon /></a>
            <a href="#" aria-label="Instagram"><InstagramIcon /></a>
            <a href="#" aria-label="Twitter"><TwitterIcon /></a>
            <a href="#" aria-label="LinkedIn"><LinkedinIcon /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
