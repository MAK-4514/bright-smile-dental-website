"use client";
import {
  Sparkles,
  Scan,
  SmilePlus,
  Microscope,
  ShieldCheck,
  Baby,
} from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Teeth Whitening",
    description:
      "Advanced laser whitening technology to give you a brilliant, confident smile in just one session.",
    color: "#fef3c7",
    textColor: "#d97706",
  },
  {
    icon: Scan,
    title: "Dental Implants",
    description:
      "Premium titanium implants with precision-guided placement for natural-looking, permanent results.",
    color: "#dbeafe",
    textColor: "#2563eb",
  },
  {
    icon: SmilePlus,
    title: "Orthodontics",
    description:
      "Invisible aligners and modern braces with optimized treatment plans for perfect alignment.",
    color: "#d1fae5",
    textColor: "#059669",
  },
  {
    icon: Microscope,
    title: "Root Canal",
    description:
      "Painless, precise root canal therapy using the latest digital imaging and micro-surgical tools.",
    color: "#fce7f3",
    textColor: "#db2777",
  },
  {
    icon: ShieldCheck,
    title: "Preventive Care",
    description:
      "Comprehensive check-ups, advanced cavity detection, and personalized hygiene plans for lifelong health.",
    color: "#e0e7ff",
    textColor: "#4f46e5",
  },
  {
    icon: Baby,
    title: "Pediatric Dentistry",
    description:
      "Gentle, child-friendly dental care in a fun environment with specialized pediatric experts.",
    color: "#ccfbf1",
    textColor: "#0d9488",
  },
];

export default function Services() {
  return (
    <section
      className="section"
      id="services"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="container">
        <div className="section-header reveal">
          <span className="badge">
            <Sparkles size={14} /> Our Services
          </span>
          <h2 className="heading-lg">
            Comprehensive Dental Care, Powered by Technology
          </h2>
          <p>
            From routine check-ups to advanced cosmetic procedures, our
            expert-assisted treatments deliver precision results with maximum
            comfort.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                className="card service-card reveal"
                key={index}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  className="service-icon"
                  style={{
                    background: service.color,
                    color: service.textColor,
                  }}
                >
                  <IconComponent size={30} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
