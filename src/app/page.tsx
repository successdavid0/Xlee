"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const roles = ["Web3 Marketer", "Community Manager", "AMA Host", "Brand Ambassador"];

const stats = [
  { value: "50+", label: "Projects Supported" },
  { value: "100K+", label: "Community Members" },
  { value: "200+", label: "AMAs Hosted" },
  { value: "3+ Yrs", label: "Web3 Experience" },
];

const services = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: "Community Management",
    desc: "Building and nurturing engaged Web3 communities across Telegram, Discord, and X — from launch to scale.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    title: "AMA Hosting",
    desc: "Running high-energy AMAs that educate, excite, and convert — positioning your project in front of the right audience.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10"/>
        <path d="M12 20V4"/>
        <path d="M6 20v-6"/>
      </svg>
    ),
    title: "Web3 Marketing",
    desc: "Crafting viral threads, strategic content campaigns, and growth funnels tailored for the decentralized space.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    title: "Brand Ambassadorship",
    desc: "Representing your brand with authenticity — driving awareness, trust, and organic adoption across Web3.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
      </svg>
    ),
    title: "Content Creation",
    desc: "Long-form threads, short-form posts, published articles — bold content that educates and drives engagement.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
        <path d="M4 22h16"/>
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
      </svg>
    ),
    title: "Partnership Campaigns",
    desc: "Identifying and executing cross-project collaborations that expand reach and reinforce credibility.",
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section style={{
          minHeight: "100vh", display: "flex", alignItems: "center",
          position: "relative", overflow: "hidden",
          background: "linear-gradient(135deg, #140A18 0%, #0D0614 50%, #000000 100%)",
          padding: "120px 24px 80px",
        }}>
          <div style={{
            position: "absolute", top: "10%", left: "-10%", width: "600px", height: "600px",
            background: "radial-gradient(circle, rgba(124, 58, 237, 0.12) 0%, transparent 70%)",
            borderRadius: "50%", pointerEvents: "none",
          }} className="animate-pulse-glow" />
          <div style={{
            position: "absolute", bottom: "0%", right: "-5%", width: "500px", height: "500px",
            background: "radial-gradient(circle, rgba(109, 40, 217, 0.1) 0%, transparent 70%)",
            borderRadius: "50%", pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.04,
            backgroundImage: "linear-gradient(rgba(124,58,237,1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,1) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }} />

          <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "48px", alignItems: "center" }} className="hero-grid">
              <div>
                <div className="animate-fade-up" style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  background: "rgba(124, 58, 237, 0.1)", border: "1px solid rgba(124, 58, 237, 0.3)",
                  borderRadius: "100px", padding: "6px 16px", marginBottom: "32px",
                }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#7C3AED", display: "inline-block" }} className="animate-pulse-glow" />
                  <span style={{ color: "#A78BFA", fontSize: "13px", fontWeight: 500, letterSpacing: "0.05em" }}>
                    Available for new projects
                  </span>
                </div>

                <h1 className="animate-fade-up delay-100" style={{
                  fontSize: "clamp(52px, 7vw, 88px)", fontWeight: 900, lineHeight: 1.0,
                  marginBottom: "20px", letterSpacing: "-0.04em",
                }}>
                  <span style={{
                    display: "block",
                    background: "linear-gradient(135deg, #FFFFFF 0%, #E9D5FF 50%, #C4B5FD 100%)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                  }}>Xlee</span>
                  <span style={{
                    display: "block",
                    background: "linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                  }}>King.</span>
                </h1>

                <div className="animate-fade-up delay-200" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
                  {roles.map((role, i) => (
                    <span key={i} style={{
                      padding: "5px 14px", borderRadius: "6px", fontSize: "13px", fontWeight: 500,
                      color: "#C4B5FD", background: "rgba(124, 58, 237, 0.1)",
                      border: "1px solid rgba(124, 58, 237, 0.2)", letterSpacing: "0.02em",
                    }}>{role}</span>
                  ))}
                </div>

                <p className="animate-fade-up delay-300" style={{
                  fontSize: "clamp(16px, 2vw, 20px)", color: "#9CA3AF", lineHeight: 1.7,
                  maxWidth: "540px", marginBottom: "40px", fontWeight: 300,
                }}>
                  I help Web3 projects{" "}
                  <span style={{ color: "#C4B5FD", fontWeight: 500 }}>grow audiences</span>,{" "}
                  <span style={{ color: "#C4B5FD", fontWeight: 500 }}>build communities</span>, and{" "}
                  <span style={{ color: "#C4B5FD", fontWeight: 500 }}>convert attention into trust</span>.
                </p>

                <div className="animate-fade-up delay-400" style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <Link href="/work" style={{
                    padding: "14px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 600,
                    textDecoration: "none", color: "#FFFFFF",
                    background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
                    border: "1px solid rgba(124, 58, 237, 0.5)",
                    display: "inline-flex", alignItems: "center", gap: "8px",
                  }}>
                    View my work
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m9 18 6-6-6-6"/>
                    </svg>
                  </Link>
                  <Link href="/contact" style={{
                    padding: "14px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 600,
                    textDecoration: "none", color: "#C4B5FD",
                    background: "rgba(124, 58, 237, 0.08)",
                    border: "1px solid rgba(124, 58, 237, 0.25)",
                    display: "inline-flex", alignItems: "center", gap: "8px",
                  }}>
                    Get in touch
                  </Link>
                </div>

                <div className="animate-fade-up delay-500" style={{ display: "flex", gap: "20px", marginTop: "40px", flexWrap: "wrap" }}>
                  <a href="mailto:xleeking98@gmail.com" style={{
                    color: "#6B7280", fontSize: "13px", textDecoration: "none",
                    display: "flex", alignItems: "center", gap: "6px", transition: "color 0.2s",
                  }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                    xleeking98@gmail.com
                  </a>
                  <a href="https://t.me/king_xlee" target="_blank" rel="noopener noreferrer" style={{
                    color: "#6B7280", fontSize: "13px", textDecoration: "none",
                    display: "flex", alignItems: "center", gap: "6px", transition: "color 0.2s",
                  }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                    </svg>
                    @king_xlee
                  </a>
                </div>
              </div>

              {/* Hero image */}
              <div className="hero-image-wrap animate-fade-up delay-300" style={{ position: "relative" }}>
                <div style={{
                  position: "absolute", inset: "-20px",
                  background: "radial-gradient(circle, rgba(124, 58, 237, 0.25) 0%, transparent 70%)",
                  borderRadius: "50%", filter: "blur(20px)",
                }} className="animate-pulse-glow" />
                <div style={{ position: "relative" }}>
                  <Image
                    src="/hero-penguin.jpg"
                    alt="Xlee King"
                    width={440}
                    height={340}
                    priority
                    style={{
                      width: "440px", maxWidth: "100%", height: "340px", objectFit: "cover",
                      display: "block", borderRadius: "24px",
                      border: "1px solid rgba(124, 58, 237, 0.3)",
                    }}
                  />
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(135deg, rgba(124,58,237,0.1) 0%, transparent 60%)",
                    borderRadius: "24px", pointerEvents: "none",
                  }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section style={{
          background: "#000000",
          borderTop: "1px solid rgba(124, 58, 237, 0.1)",
          borderBottom: "1px solid rgba(124, 58, 237, 0.1)",
          padding: "48px 24px",
        }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "32px" }} className="stats-grid">
              {stats.map((stat, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{
                    fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 900, letterSpacing: "-0.03em",
                    background: "linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    lineHeight: 1,
                  }}>{stat.value}</div>
                  <div style={{ color: "#6B7280", fontSize: "13px", marginTop: "8px", letterSpacing: "0.02em" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section style={{ padding: "100px 24px", background: "#140A18" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <span style={{
                fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em",
                color: "#7C3AED", textTransform: "uppercase", display: "block", marginBottom: "16px"
              }}>What I do</span>
              <h2 style={{
                fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, letterSpacing: "-0.03em",
                background: "linear-gradient(135deg, #FFFFFF 0%, #C4B5FD 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                marginBottom: "16px",
              }}>Full-Stack Web3 Presence</h2>
              <p style={{ color: "#9CA3AF", fontSize: "16px", maxWidth: "500px", margin: "0 auto", lineHeight: 1.7 }}>
                From community to content, AMAs to ambassadorship — I cover every angle of your Web3 growth.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }} className="services-grid">
              {services.map((service, i) => (
                <div key={i} style={{
                  background: "rgba(0,0,0,0.4)", border: "1px solid rgba(124, 58, 237, 0.15)",
                  borderRadius: "16px", padding: "32px 28px", transition: "all 0.3s ease", cursor: "default",
                }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.border = "1px solid rgba(124, 58, 237, 0.4)";
                    el.style.background = "rgba(124, 58, 237, 0.06)";
                    el.style.transform = "translateY(-4px)";
                    el.style.boxShadow = "0 20px 40px rgba(124,58,237,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.border = "1px solid rgba(124, 58, 237, 0.15)";
                    el.style.background = "rgba(0,0,0,0.4)";
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                  }}
                >
                  <div style={{
                    width: "48px", height: "48px", borderRadius: "12px",
                    background: "rgba(124, 58, 237, 0.1)", border: "1px solid rgba(124, 58, 237, 0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#A78BFA", marginBottom: "20px",
                  }}>{service.icon}</div>
                  <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#FFFFFF", marginBottom: "10px" }}>
                    {service.title}
                  </h3>
                  <p style={{ color: "#9CA3AF", fontSize: "14px", lineHeight: 1.7 }}>{service.desc}</p>
                </div>
              ))}
            </div>

            <div style={{ textAlign: "center", marginTop: "56px" }}>
              <Link href="/work" style={{
                padding: "14px 36px", borderRadius: "10px", fontSize: "15px", fontWeight: 600,
                textDecoration: "none", color: "#FFFFFF",
                background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
                border: "1px solid rgba(124, 58, 237, 0.4)",
                display: "inline-flex", alignItems: "center", gap: "8px",
              }}>
                See my work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section style={{ background: "#000000", padding: "80px 24px", borderTop: "1px solid rgba(124, 58, 237, 0.1)" }}>
          <div style={{
            maxWidth: "800px", margin: "0 auto", textAlign: "center",
            background: "linear-gradient(135deg, rgba(124,58,237,0.1) 0%, rgba(109,40,217,0.05) 100%)",
            border: "1px solid rgba(124, 58, 237, 0.25)",
            borderRadius: "24px", padding: "64px 48px",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: "-50%", left: "50%", transform: "translateX(-50%)",
              width: "400px", height: "400px",
              background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
              borderRadius: "50%", pointerEvents: "none",
            }} />
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em",
              color: "#FFFFFF", marginBottom: "16px", position: "relative",
            }}>Ready to grow your Web3 project?</h2>
            <p style={{ color: "#9CA3AF", fontSize: "16px", lineHeight: 1.7, marginBottom: "36px", position: "relative" }}>
              Let&apos;s discuss your goals and build something that moves the needle.
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
              <a href="mailto:xleeking98@gmail.com" style={{
                padding: "14px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 600,
                textDecoration: "none", color: "#FFFFFF",
                background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
                display: "inline-flex", alignItems: "center", gap: "8px",
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                Email me directly
              </a>
              <a href="https://t.me/king_xlee" target="_blank" rel="noopener noreferrer" style={{
                padding: "14px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 600,
                textDecoration: "none", color: "#C4B5FD",
                background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.3)",
                display: "inline-flex", alignItems: "center", gap: "8px",
              }}>
                Telegram @king_xlee
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-image-wrap { display: none !important; }
        }
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
