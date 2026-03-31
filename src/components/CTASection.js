"use client";
import { MessageCircle } from "lucide-react";

export default function CTASection() {
  return (
    <section className="section cta-section" id="contact">
      <div className="container">
        <div className="cta-card reveal">
          <h2>Ready to Transform Your Smile?</h2>
          <p>
            Start a conversation with our smart assistant and book your free
            consultation in under 60 seconds. No forms, no waiting.
          </p>
          <button
            className="btn"
            onClick={() =>
              document.dispatchEvent(new CustomEvent("open-chatbot"))
            }
          >
            <MessageCircle size={20} />
            Start Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
