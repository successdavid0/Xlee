"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const contactMethods = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    label: "Email",
    value: "xleeking98@gmail.com",
    href: "mailto:xleeking98@gmail.com",
    desc: "Best for project briefs and formal collaboration",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
    label: "Telegram",
    value: "@king_xlee",
    href: "https://t.me/king_xlee",
    desc: "Fastest response — direct and quick conversations",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    label: "Twitter / X",
    value: "@xleeking",
    href: "https://x.com/xleeking",
    desc: "Follow for Web3 content and updates",
  },
];

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate submission — replace with your actual API endpoint
    await new Promise((res) => setTimeout(res, 1500));
    setStatus("sent");
  };

  const inputStyle = {
    width: "100%", padding: "13px 16px", borderRadius: "10px",
    background: "rgba(0,0,0,0.4)", border: "1px solid rgba(124, 58, 237, 0.2)",
    color: "#FFFFFF", fontSize: "14px", outline: "none",
    transition: "border-color 0.2s ease",
    fontFamily: "inherit",
  };

  return (
    <>
      <Navbar />
      <main>
        {/* PAGE HERO */}
        <section style={{
          paddingTop: "120px", paddingBottom: "64px", paddingLeft: "24px", paddingRight: "24px",
          background: "linear-gradient(180deg, #0D0614 0%, #140A18 100%)",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", bottom: "-100px", right: "-100px", width: "500px", height: "500px",
            background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
            borderRadius: "50%", pointerEvents: "none",
          }} />
          <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
            <span style={{
              display: "block", fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em",
              color: "#7C3AED", textTransform: "uppercase", marginBottom: "16px"
            }}>Contact</span>
            <h1 style={{
              fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 900, letterSpacing: "-0.04em",
              lineHeight: 1.05, marginBottom: "20px",
              background: "linear-gradient(135deg, #FFFFFF 0%, #C4B5FD 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              Looking to collaborate?<br />
              <span style={{
                background: "linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>Let&apos;s connect.</span>
            </h1>
            <p style={{ color: "#9CA3AF", fontSize: "17px", maxWidth: "500px", lineHeight: 1.7, fontWeight: 300 }}>
              Whether you have a project in mind or just want to explore possibilities — reach out and let&apos;s talk.
            </p>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section style={{ padding: "72px 24px 96px", background: "#140A18" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }} className="contact-grid">
              {/* Left: Info */}
              <div>
                <h2 style={{
                  fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 800, color: "#FFFFFF",
                  letterSpacing: "-0.03em", marginBottom: "16px",
                }}>Get in touch</h2>
                <p style={{ color: "#9CA3AF", fontSize: "15px", lineHeight: 1.8, marginBottom: "40px" }}>
                  I work with Web3 projects that are serious about community, marketing, and growth. If that&apos;s you, let&apos;s have a conversation. Response within 24 hours guaranteed.
                </p>

                {/* Contact methods */}
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {contactMethods.map((method, i) => (
                    <a
                      key={i}
                      href={method.href}
                      target={method.href.startsWith("http") ? "_blank" : undefined}
                      rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      style={{
                        display: "flex", alignItems: "flex-start", gap: "16px",
                        padding: "20px", borderRadius: "14px", textDecoration: "none",
                        background: "rgba(0,0,0,0.4)", border: "1px solid rgba(124,58,237,0.15)",
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.borderColor = "rgba(124,58,237,0.4)";
                        el.style.background = "rgba(124,58,237,0.06)";
                        el.style.transform = "translateX(4px)";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.borderColor = "rgba(124,58,237,0.15)";
                        el.style.background = "rgba(0,0,0,0.4)";
                        el.style.transform = "translateX(0)";
                      }}
                    >
                      <div style={{
                        width: "44px", height: "44px", borderRadius: "11px", flexShrink: 0,
                        background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.25)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#A78BFA",
                      }}>
                        {method.icon}
                      </div>
                      <div>
                        <div style={{ fontSize: "11px", color: "#7C3AED", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>
                          {method.label}
                        </div>
                        <div style={{ fontSize: "15px", fontWeight: 600, color: "#FFFFFF", marginBottom: "4px" }}>
                          {method.value}
                        </div>
                        <div style={{ fontSize: "13px", color: "#6B7280" }}>{method.desc}</div>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Quick note */}
                <div style={{
                  marginTop: "32px", padding: "20px", borderRadius: "12px",
                  background: "rgba(124,58,237,0.06)", border: "1px solid rgba(124,58,237,0.15)",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                    <span style={{ fontSize: "16px" }}>⚡</span>
                    <span style={{ fontSize: "13px", fontWeight: 700, color: "#A78BFA" }}>Fastest route</span>
                  </div>
                  <p style={{ color: "#6B7280", fontSize: "13px", lineHeight: 1.7 }}>
                    For the quickest response, hit me on Telegram directly: <a href="https://t.me/king_xlee" target="_blank" rel="noopener noreferrer" style={{ color: "#A78BFA", textDecoration: "none" }}>@king_xlee</a>
                  </p>
                </div>
              </div>

              {/* Right: Form */}
              <div>
                {status === "sent" ? (
                  <div style={{
                    padding: "48px", borderRadius: "20px", textAlign: "center",
                    background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.3)",
                  }}>
                    <div style={{ fontSize: "48px", marginBottom: "16px" }}>✅</div>
                    <h3 style={{ fontSize: "22px", fontWeight: 700, color: "#FFFFFF", marginBottom: "12px" }}>
                      Message sent!
                    </h3>
                    <p style={{ color: "#9CA3AF", fontSize: "15px", lineHeight: 1.7 }}>
                      Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                    </p>
                    <p style={{ color: "#6B7280", fontSize: "13px", marginTop: "16px" }}>
                      For faster response, ping me on{" "}
                      <a href="https://t.me/king_xlee" target="_blank" rel="noopener noreferrer" style={{ color: "#A78BFA" }}>Telegram</a>
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#FFFFFF", marginBottom: "4px" }}>
                      Send a message
                    </h3>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="form-row">
                      <div>
                        <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#A78BFA", marginBottom: "8px", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                          Name
                        </label>
                        <input
                          name="name"
                          type="text"
                          required
                          placeholder="Your name"
                          value={form.name}
                          onChange={handleChange}
                          style={inputStyle}
                          onFocus={(e) => { e.target.style.borderColor = "rgba(124,58,237,0.5)"; }}
                          onBlur={(e) => { e.target.style.borderColor = "rgba(124,58,237,0.2)"; }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#A78BFA", marginBottom: "8px", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                          Email
                        </label>
                        <input
                          name="email"
                          type="email"
                          required
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={handleChange}
                          style={inputStyle}
                          onFocus={(e) => { e.target.style.borderColor = "rgba(124,58,237,0.5)"; }}
                          onBlur={(e) => { e.target.style.borderColor = "rgba(124,58,237,0.2)"; }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#A78BFA", marginBottom: "8px", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                        Subject
                      </label>
                      <select
                        name="subject"
                        required
                        value={form.subject}
                        onChange={handleChange}
                        style={{ ...inputStyle, cursor: "pointer" }}
                        onFocus={(e) => { e.target.style.borderColor = "rgba(124,58,237,0.5)"; }}
                        onBlur={(e) => { e.target.style.borderColor = "rgba(124,58,237,0.2)"; }}
                      >
                        <option value="" style={{ background: "#140A18" }}>Select a topic...</option>
                        <option value="community" style={{ background: "#140A18" }}>Community Management</option>
                        <option value="ama" style={{ background: "#140A18" }}>AMA Hosting</option>
                        <option value="marketing" style={{ background: "#140A18" }}>Web3 Marketing</option>
                        <option value="ambassador" style={{ background: "#140A18" }}>Brand Ambassador</option>
                        <option value="content" style={{ background: "#140A18" }}>Content Creation</option>
                        <option value="partnership" style={{ background: "#140A18" }}>Partnership Campaign</option>
                        <option value="other" style={{ background: "#140A18" }}>Other</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#A78BFA", marginBottom: "8px", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                        Message
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell me about your project — what you're building, what you need, and what success looks like..."
                        value={form.message}
                        onChange={handleChange}
                        style={{ ...inputStyle, resize: "vertical", minHeight: "130px" }}
                        onFocus={(e) => { e.target.style.borderColor = "rgba(124,58,237,0.5)"; }}
                        onBlur={(e) => { e.target.style.borderColor = "rgba(124,58,237,0.2)"; }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      style={{
                        padding: "14px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 600,
                        color: "#FFFFFF", border: "none", cursor: status === "sending" ? "not-allowed" : "pointer",
                        background: status === "sending"
                          ? "rgba(124,58,237,0.4)"
                          : "linear-gradient(135deg, #7C3AED, #6D28D9)",
                        display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                        transition: "all 0.2s ease",
                        fontFamily: "inherit",
                      }}
                    >
                      {status === "sending" ? (
                        <>
                          <span style={{
                            width: "16px", height: "16px", borderRadius: "50%",
                            border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#FFFFFF",
                            display: "inline-block",
                            animation: "spin 0.8s linear infinite",
                          }} />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send message
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>
                          </svg>
                        </>
                      )}
                    </button>

                    <p style={{ color: "#4B5563", fontSize: "12px", textAlign: "center" }}>
                      Or reach out directly at{" "}
                      <a href="mailto:xleeking98@gmail.com" style={{ color: "#7C3AED" }}>xleeking98@gmail.com</a>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}
