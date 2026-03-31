"use client";
import { Cpu, Smartphone, Zap, Lock } from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: Cpu,
    title: "Advanced Diagnostics",
    description:
      "Our digital scanning system analyzes dental scans in real-time, detecting issues early with high accuracy for proactive treatment.",
  },
  {
    icon: Smartphone,
    title: "Smart Booking System",
    description:
      "Chat with our virtual assistant to book appointments instantly. Get automatic SMS, WhatsApp, and email confirmations.",
  },
  {
    icon: Zap,
    title: "Zero Wait Time",
    description:
      "Optimized scheduling ensures efficient appointment management so you never have to wait at the clinic.",
  },
  {
    icon: Lock,
    title: "Secure Patient Records",
    description:
      "HIPAA-compliant digital records with end-to-end encryption, accessible securely from any device.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section why-section" id="why-us">
      <div className="container">
        <div className="why-grid">
          <div className="why-image reveal">
            <Image
              src="/images/dentist.webp"
              alt="Expert dental team"
              width={600}
              height={500}
              style={{ objectFit: "cover", width: "100%", height: "500px" }}
              quality={75}
            />
          </div>

          <div>
            <div
              className="section-header reveal"
              style={{
                textAlign: "left",
                marginBottom: "var(--space-10)",
              }}
            >
              <span className="badge">
                <Zap size={14} /> Why BrightSmile
              </span>
              <h2 className="heading-lg" style={{ color: "white" }}>
                The Future of Dental Care is Here
              </h2>
              <p style={{ color: "rgba(255,255,255,0.6)" }}>
                We combine cutting-edge technology with compassionate care to
                deliver an unmatched dental experience.
              </p>
            </div>

            <div className="why-features">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div
                    className="why-feature reveal"
                    key={index}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    <div className="why-feature-icon">
                      <IconComponent size={22} />
                    </div>
                    <div>
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
