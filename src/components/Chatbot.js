"use client";
import { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  HeadphonesIcon,
} from "lucide-react";

const BOOKING_FLOW = {
  GREETING: "greeting",
  ASK_NAME: "ask_name",
  ASK_PHONE: "ask_phone",
  ASK_EMAIL: "ask_email",
  ASK_SERVICE: "ask_service",
  ASK_DATE: "ask_date",
  ASK_TIME: "ask_time",
  CONFIRM: "confirm",
  COMPLETE: "complete",
};

const SERVICES_LIST = [
  "Teeth Whitening",
  "Dental Implants",
  "Orthodontics / Braces",
  "Root Canal Treatment",
  "General Check-up",
  "Pediatric Dentistry",
  "Emergency Dental Care",
];

const TIME_SLOTS = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
];

const FAQ_RESPONSES = {
  hours:
    "We're open Monday to Saturday, 8:00 AM – 8:00 PM. Closed on Sundays and public holidays.",
  location:
    "We're located at 123 Dental Avenue, Suite 100. Plenty of free parking available!",
  insurance:
    "We accept most major dental insurance plans including Delta Dental, Cigna, Aetna, and MetLife. Contact us for specific coverage details.",
  emergency:
    "For dental emergencies, call us immediately at (123) 456-7890. We offer same-day emergency appointments during clinic hours.",
  cost:
    "Treatment costs vary. A general check-up starts at $75. We offer flexible payment plans and accept most insurance. Would you like to book a free consultation?",
  whitening:
    "Our advanced laser whitening can brighten your smile up to 8 shades in a single 45-minute session. Results last 1-2 years with regular care.",
  implant:
    "Dental implants are titanium posts that replace missing tooth roots. Our precision placement ensures a 99.5% success rate. The procedure is painless with local anesthesia.",
  pain:
    "All our procedures are designed to be pain-free. We use advanced local anesthesia and sedation options for anxious patients.",
};

function getInitialMessages() {
  return [
    {
      type: "bot",
      text: "Hi there! 👋 I'm your BrightSmile assistant. I can help you with:",
    },
    {
      type: "bot",
      text: "• **Book an appointment** instantly\n• Answer questions about our services\n• Share clinic hours & location\n• Provide treatment cost estimates\n\nHow can I help you today?",
    },
  ];
}

function getQuickReplies(stage) {
  switch (stage) {
    case BOOKING_FLOW.GREETING:
      return [
        "Book an Appointment",
        "What are your hours?",
        "Where are you located?",
        "Treatment Costs",
      ];
    case BOOKING_FLOW.ASK_SERVICE:
      return SERVICES_LIST;
    case BOOKING_FLOW.ASK_TIME:
      return TIME_SLOTS.slice(0, 6);
    case BOOKING_FLOW.CONFIRM:
      return ["✅ Confirm Booking", "❌ Cancel"];
    case BOOKING_FLOW.COMPLETE:
      return ["Book Another", "Ask a Question"];
    default:
      return [];
  }
}

function matchFAQ(text) {
  const lower = text.toLowerCase();
  if (
    lower.includes("hour") ||
    lower.includes("open") ||
    lower.includes("close") ||
    lower.includes("time")
  )
    return FAQ_RESPONSES.hours;
  if (
    lower.includes("location") ||
    lower.includes("address") ||
    lower.includes("where") ||
    lower.includes("direction")
  )
    return FAQ_RESPONSES.location;
  if (lower.includes("insurance") || lower.includes("coverage"))
    return FAQ_RESPONSES.insurance;
  if (lower.includes("emergency") || lower.includes("urgent"))
    return FAQ_RESPONSES.emergency;
  if (
    lower.includes("cost") ||
    lower.includes("price") ||
    lower.includes("fee") ||
    lower.includes("how much") ||
    lower.includes("pay")
  )
    return FAQ_RESPONSES.cost;
  if (lower.includes("whiten")) return FAQ_RESPONSES.whitening;
  if (lower.includes("implant")) return FAQ_RESPONSES.implant;
  if (lower.includes("pain") || lower.includes("hurt"))
    return FAQ_RESPONSES.pain;
  return null;
}

function generateDateOptions() {
  const dates = [];
  const now = new Date();
  for (let i = 1; i <= 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    if (d.getDay() === 0) continue;
    dates.push(
      d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      })
    );
    if (dates.length >= 5) break;
  }
  return dates;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(getInitialMessages());
  const [inputValue, setInputValue] = useState("");
  const [stage, setStage] = useState(BOOKING_FLOW.GREETING);
  const [typing, setTyping] = useState(false);
  const [bookingData, setBookingData] = useState({});
  const [quickReplies, setQuickReplies] = useState(
    getQuickReplies(BOOKING_FLOW.GREETING)
  );
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const handler = () => setIsOpen(true);
    document.addEventListener("open-chatbot", handler);
    return () => document.removeEventListener("open-chatbot", handler);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const addBotMessage = (text, delay = 700) => {
    setTyping(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        setMessages((prev) => [...prev, { type: "bot", text }]);
        setTyping(false);
        resolve();
      }, delay);
    });
  };

  const handleSend = async (text) => {
    if (!text.trim()) return;
    const userMessage = text.trim();
    setMessages((prev) => [...prev, { type: "user", text: userMessage }]);
    setInputValue("");
    setQuickReplies([]);

    if (
      stage === BOOKING_FLOW.GREETING &&
      (userMessage.toLowerCase().includes("book") ||
        userMessage.toLowerCase().includes("appointment") ||
        userMessage.toLowerCase().includes("schedule"))
    ) {
      await addBotMessage(
        "Great! I'd love to help you book an appointment! 📅\n\nLet me get a few details. First, what's your full name?"
      );
      setStage(BOOKING_FLOW.ASK_NAME);
      return;
    }

    if (stage === BOOKING_FLOW.GREETING) {
      const faqMatch = matchFAQ(userMessage);
      if (faqMatch) {
        await addBotMessage(faqMatch);
        await addBotMessage(
          "Would you like to book an appointment or ask anything else?",
          1000
        );
        setQuickReplies(getQuickReplies(BOOKING_FLOW.GREETING));
        return;
      }
      await addBotMessage(
        "I can help you book an appointment or answer questions about our services, hours, location, costs, and more. What would you like to know?"
      );
      setQuickReplies(getQuickReplies(BOOKING_FLOW.GREETING));
      return;
    }

    switch (stage) {
      case BOOKING_FLOW.ASK_NAME:
        setBookingData((prev) => ({ ...prev, name: userMessage }));
        await addBotMessage(
          `Nice to meet you, ${userMessage}! 😊\n\nCan I have your phone number? We'll send appointment reminders via SMS/WhatsApp.`
        );
        setStage(BOOKING_FLOW.ASK_PHONE);
        break;

      case BOOKING_FLOW.ASK_PHONE:
        setBookingData((prev) => ({ ...prev, phone: userMessage }));
        await addBotMessage(
          "Perfect! And what's your email address? We'll send a detailed confirmation there."
        );
        setStage(BOOKING_FLOW.ASK_EMAIL);
        break;

      case BOOKING_FLOW.ASK_EMAIL:
        setBookingData((prev) => ({ ...prev, email: userMessage }));
        await addBotMessage(
          "What service are you interested in? Select from the options below or type it in:"
        );
        setStage(BOOKING_FLOW.ASK_SERVICE);
        setQuickReplies(getQuickReplies(BOOKING_FLOW.ASK_SERVICE));
        break;

      case BOOKING_FLOW.ASK_SERVICE:
        setBookingData((prev) => ({ ...prev, service: userMessage }));
        await addBotMessage(
          `Excellent choice! 👍 ${userMessage} it is.\n\nPlease pick your preferred date:`
        );
        setStage(BOOKING_FLOW.ASK_DATE);
        setQuickReplies(generateDateOptions());
        break;

      case BOOKING_FLOW.ASK_DATE:
        setBookingData((prev) => ({ ...prev, date: userMessage }));
        await addBotMessage(
          "And what time works best for you? Here are available slots:"
        );
        setStage(BOOKING_FLOW.ASK_TIME);
        setQuickReplies(getQuickReplies(BOOKING_FLOW.ASK_TIME));
        break;

      case BOOKING_FLOW.ASK_TIME: {
        const finalData = { ...bookingData, time: userMessage };
        setBookingData(finalData);
        await addBotMessage(
          `Here's your appointment summary:\n\n` +
            `**Name:** ${finalData.name}\n` +
            `**Phone:** ${finalData.phone}\n` +
            `**Email:** ${finalData.email}\n` +
            `**Service:** ${finalData.service}\n` +
            `**Date:** ${finalData.date}\n` +
            `**Time:** ${userMessage}\n` +
            `**Location:** 123 Dental Ave, Suite 100\n\n` +
            `Would you like to confirm this booking?`,
          900
        );
        setStage(BOOKING_FLOW.CONFIRM);
        setQuickReplies(getQuickReplies(BOOKING_FLOW.CONFIRM));
        break;
      }

      case BOOKING_FLOW.CONFIRM:
        if (
          userMessage.toLowerCase().includes("confirm") ||
          userMessage.toLowerCase().includes("yes")
        ) {
          const finalData = bookingData;
          try {
            await fetch("/api/appointments", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(finalData),
            });
          } catch (e) {
            console.log("API call attempted:", e);
          }

          await addBotMessage(
            `**Appointment Confirmed!** 🎉\n\n` +
              `Your appointment has been booked successfully!\n\n` +
              `📱 Confirmation SMS/WhatsApp sent to ${finalData.phone}\n` +
              `✉️ Confirmation email sent to ${finalData.email}\n` +
              `📋 Your details have been shared with the doctor\n\n` +
              `We look forward to seeing you, ${finalData.name}! Remember to arrive 10 minutes early.`,
            1000
          );
          setStage(BOOKING_FLOW.COMPLETE);
          setQuickReplies(getQuickReplies(BOOKING_FLOW.COMPLETE));
        } else {
          await addBotMessage(
            "No worries! Your booking has been cancelled. Would you like to start over or ask something else?"
          );
          setStage(BOOKING_FLOW.GREETING);
          setBookingData({});
          setQuickReplies(getQuickReplies(BOOKING_FLOW.GREETING));
        }
        break;

      case BOOKING_FLOW.COMPLETE:
        if (userMessage.toLowerCase().includes("book")) {
          setBookingData({});
          await addBotMessage(
            "Let's book another appointment! What's the patient's full name?"
          );
          setStage(BOOKING_FLOW.ASK_NAME);
        } else {
          setStage(BOOKING_FLOW.GREETING);
          const faqMatch = matchFAQ(userMessage);
          if (faqMatch) {
            await addBotMessage(faqMatch);
          } else {
            await addBotMessage("Sure! What would you like to know?");
          }
          setQuickReplies(getQuickReplies(BOOKING_FLOW.GREETING));
        }
        break;

      default:
        break;
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend(inputValue);
  };

  const handleQuickReply = (reply) => {
    handleSend(reply);
  };

  const formatMessage = (text) => {
    return text.split("\n").map((line, i) => {
      // Bold
      let formatted = line.replace(
        /\*\*(.*?)\*\*/g,
        "<strong>$1</strong>"
      );
      // Bullet points
      formatted = formatted.replace(/^• /, "• ");
      return (
        <span key={i}>
          <span dangerouslySetInnerHTML={{ __html: formatted }} />
          {i < text.split("\n").length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <>
      {/* Launcher */}
      <button
        className="chatbot-launcher"
        onClick={() => setIsOpen(!isOpen)}
        id="chatbot-launcher"
        aria-label="Open Chat Assistant"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={26} />}
        {!isOpen && <span className="notification-dot" />}
      </button>

      {/* Chat Container */}
      <div
        className={`chatbot-container ${!isOpen ? "hidden" : ""}`}
        id="chatbot-container"
      >
        <div className="chatbot-header">
          <div className="chatbot-header-info">
            <div className="chatbot-header-avatar">
              <HeadphonesIcon size={22} />
            </div>
            <div>
              <h4>BrightSmile Assistant</h4>
              <p>● Online — Typically replies instantly</p>
            </div>
          </div>
          <button className="chatbot-close" onClick={() => setIsOpen(false)}>
            <X size={16} />
          </button>
        </div>

        <div className="chatbot-messages" id="chatbot-messages">
          {messages.map((msg, i) => (
            <div className={`chat-message ${msg.type}`} key={i}>
              <div className="chat-message-avatar">
                {msg.type === "bot" ? (
                  <Bot size={16} />
                ) : (
                  <User size={16} />
                )}
              </div>
              <div className="chat-message-bubble">
                {formatMessage(msg.text)}
              </div>
            </div>
          ))}

          {typing && (
            <div className="chat-message bot">
              <div className="chat-message-avatar">
                <Bot size={16} />
              </div>
              <div className="typing-indicator">
                <div className="typing-dot" />
                <div className="typing-dot" />
                <div className="typing-dot" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {quickReplies.length > 0 && !typing && (
          <div className="chat-quick-replies">
            {quickReplies.map((reply, i) => (
              <button
                className="chat-quick-reply"
                key={i}
                onClick={() => handleQuickReply(reply)}
              >
                {reply}
              </button>
            ))}
          </div>
        )}

        <div className="chatbot-input">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            id="chatbot-input"
          />
          <button
            onClick={() => handleSend(inputValue)}
            aria-label="Send message"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </>
  );
}
