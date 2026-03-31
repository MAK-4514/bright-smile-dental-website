"use client";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    initials: "SJ",
    role: "Teeth Whitening Patient",
    quote:
      "The booking system was incredible! I chatted with the assistant, got booked in minutes, and received instant confirmation. The whitening results were amazing!",
    stars: 5,
  },
  {
    name: "Michael Chen",
    initials: "MC",
    role: "Dental Implant Patient",
    quote:
      "I was nervous about implants, but the consultation answered all my questions instantly. The procedure was painless and the results look completely natural.",
    stars: 5,
  },
  {
    name: "Priya Sharma",
    initials: "PS",
    role: "Orthodontics Patient",
    quote:
      "Booking my family's appointments through the chatbot saved so much time. The kids loved the friendly environment, and the invisible aligners are working perfectly!",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="section-header reveal">
          <span className="badge">
            <Star size={14} /> Patient Stories
          </span>
          <h2 className="heading-lg">
            Trusted by Thousands of Happy Patients
          </h2>
          <p>
            Real stories from real patients who experienced the BrightSmile
            difference.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div
              className="card testimonial-card reveal"
              key={i}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="testimonial-stars">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star
                    key={j}
                    size={18}
                    fill="#fbbf24"
                    color="#fbbf24"
                  />
                ))}
              </div>
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initials}</div>
                <div className="testimonial-author-info">
                  <h5>{t.name}</h5>
                  <p>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
