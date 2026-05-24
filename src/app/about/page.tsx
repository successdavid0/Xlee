"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const expertise = [
  {
    title: "Web3 Marketing",
    items: ["Viral thread campaigns", "Tokenomics storytelling", "Launch strategies", "Growth funnels"],
  },
  {
    title: "Community Building",
    items: ["Telegram & Discord management", "Moderation systems", "Engagement programs", "Anti-FUD operations"],
  },
  {
    title: "AMA Hosting",
    items: ["Project introductions", "Live Q&A sessions", "Community education", "Investor relations"],
  },
  {
    title: "Content & Copy",
    items: ["Long-form threads", "Short-form promo posts", "Published articles", "Campaign narratives"],
  },
];

const timeline = [
  {
    year: "2021",
    title: "Entered Web3",
    desc: "Started as a community member in multiple DeFi projects, quickly recognized the gap between projects with good tech and poor communication.",
  },
  {
    year: "2022",
    title: "Community Manager",
    desc: "Took on the first official community management role, growing and moderating communities of 10K+ members, running daily engagement and AMA sessions.",
  },
  {
    year: "2023",
    title: "AMA Host & Brand Ambassador",
    desc: "Expanded into AMA hosting, representing multiple projects to their communities. Partnered with 20+ protocols as a brand ambassador.",
  },
  {
    year: "2024",
    title: "Full-Stack Web3 Marketer",
    desc: "Combined community management, content strategy, and partnership campaigns into a comprehensive offering — delivering end-to-end marketing for Web3 projects.",
  },
  {
    year: "Now",
    title: "Building & Collaborating",
    desc: "Available to help your project grow — from pre-launch community building to sustained engagement and conversion campaigns.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* PAGE HERO */}
        <section style={{
          paddingTop: "120px", paddingBottom: "80px", paddingLeft: "24px", paddingRight: "24px",
          background: "linear-gradient(180deg, #140A18 0%, #0D0614 100%)",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: "-100px", right: "-100px", width: "500px", height: "500px",
            background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
            borderRadius: "50%", pointerEvents: "none",
          }} />
          <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
            <span style={{
              display: "block", fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em",
              color: "#7C3AED", textTransform: "uppercase", marginBottom: "16px"
            }}>About</span>
            <h1 style={{
              fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 900, letterSpacing: "-0.04em",
              lineHeight: 1.05, marginBottom: "24px",
              background: "linear-gradient(135deg, #FFFFFF 0%, #C4B5FD 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              The story behind<br />
              <span style={{
                background: "linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>the brand.</span>
            </h1>
            <p style={{ color: "#9CA3AF", fontSize: "18px", maxWidth: "560px", lineHeight: 1.7, fontWeight: 300 }}>
              Web3 marketer, community builder, AMA host — and someone who genuinely cares about the projects he works with.
            </p>
          </div>
        </section>

        {/* MAIN ABOUT CONTENT */}
        <section style={{ padding: "80px 24px", background: "#140A18" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }} className="about-grid">
              {/* Left: Image */}
              <div style={{ position: "relative" }}>
                <div style={{
                  position: "absolute", inset: "-16px",
                  background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
                  borderRadius: "32px", filter: "blur(16px)",
                }} />
                <div style={{ position: "relative" }}>
                  <Image
                    src="/pfp.jpg"
                    alt="Xlee King"
                    width={520}
                    height={520}
                    style={{
                      width: "100%", height: "auto", display: "block",
                      borderRadius: "24px",
                      border: "1px solid rgba(124, 58, 237, 0.3)",
                    }}
                  />
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(135deg, rgba(124,58,237,0.08) 0%, transparent 60%)",
                    borderRadius: "24px", pointerEvents: "none",
                  }} />
                </div>

                {/* Floating badges */}
                <div style={{
                  position: "absolute", bottom: "-20px", right: "-20px",
                  background: "rgba(20, 10, 24, 0.95)", backdropFilter: "blur(20px)",
                  border: "1px solid rgba(124, 58, 237, 0.3)",
                  borderRadius: "16px", padding: "16px 20px",
                  display: "flex", alignItems: "center", gap: "12px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                }}>
                  <div style={{
                    width: "40px", height: "40px", borderRadius: "10px",
                    background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "18px",
                  }}>🏆</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "14px", color: "#FFFFFF" }}>Top Performer</div>
                    <div style={{ color: "#9CA3AF", fontSize: "12px" }}>Web3 Community Space</div>
                  </div>
                </div>
              </div>

              {/* Right: Text */}
              <div>
                <h2 style={{
                  fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 800, letterSpacing: "-0.03em",
                  color: "#FFFFFF", marginBottom: "24px", lineHeight: 1.2,
                }}>
                  I bridge the gap between great projects and the communities that champion them.
                </h2>

                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <p style={{ color: "#9CA3AF", fontSize: "16px", lineHeight: 1.8 }}>
                    Xlee King is a Web3 professional with deep roots in community management, marketing, and brand ambassadorship. Since entering the decentralized space in 2021, he has worked across DeFi, NFT, and Web3 infrastructure projects — helping them build real communities, not just follower counts.
                  </p>
                  <p style={{ color: "#9CA3AF", fontSize: "16px", lineHeight: 1.8 }}>
                    What sets him apart is a genuine understanding of what Web3 communities need: transparency, energy, and consistent engagement. He doesn&apos;t just manage — he builds culture. From crafting viral threads to hosting AMAs that actually convert, every piece of work is focused on outcomes.
                  </p>
                  <p style={{ color: "#9CA3AF", fontSize: "16px", lineHeight: 1.8 }}>
                    He&apos;s collaborated with 50+ projects as a community manager, AMA host, brand ambassador, and partnership lead — across bull and bear markets, which means he knows how to keep communities engaged when it matters most.
                  </p>
                </div>

                {/* Contact quick links */}
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "36px" }}>
                  <a href="mailto:xleeking98@gmail.com" style={{
                    display: "flex", alignItems: "center", gap: "12px",
                    color: "#C4B5FD", textDecoration: "none", fontSize: "14px",
                    transition: "color 0.2s",
                  }}>
                    <span style={{
                      width: "36px", height: "36px", borderRadius: "8px",
                      background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#A78BFA",
                    }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                      </svg>
                    </span>
                    xleeking98@gmail.com
                  </a>
                  <a href="https://t.me/king_xlee" target="_blank" rel="noopener noreferrer" style={{
                    display: "flex", alignItems: "center", gap: "12px",
                    color: "#C4B5FD", textDecoration: "none", fontSize: "14px",
                    transition: "color 0.2s",
                  }}>
                    <span style={{
                      width: "36px", height: "36px", borderRadius: "8px",
                      background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#A78BFA",
                    }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                      </svg>
                    </span>
                    @king_xlee on Telegram
                  </a>
                </div>

                <div style={{ marginTop: "32px" }}>
                  <Link href="/contact" style={{
                    padding: "13px 28px", borderRadius: "10px", fontSize: "14px", fontWeight: 600,
                    textDecoration: "none", color: "#FFFFFF",
                    background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
                    display: "inline-flex", alignItems: "center", gap: "8px",
                  }}>
                    Work with me
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m9 18 6-6-6-6"/>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERTISE GRID */}
        <section style={{ padding: "80px 24px", background: "#000000" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <span style={{
                fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em",
                color: "#7C3AED", textTransform: "uppercase", display: "block", marginBottom: "12px"
              }}>Expertise</span>
              <h2 style={{
                fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em",
                background: "linear-gradient(135deg, #FFFFFF 0%, #C4B5FD 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>Deep in every discipline</h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }} className="expertise-grid">
              {expertise.map((area, i) => (
                <div key={i} style={{
                  background: "rgba(20, 10, 24, 0.6)", border: "1px solid rgba(124, 58, 237, 0.15)",
                  borderRadius: "16px", padding: "28px 24px",
                }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#A78BFA", marginBottom: "16px" }}>
                    {area.title}
                  </h3>
                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                    {area.items.map((item, j) => (
                      <li key={j} style={{
                        display: "flex", alignItems: "center", gap: "8px",
                        color: "#D1D5DB", fontSize: "13px",
                      }}>
                        <span style={{
                          width: "5px", height: "5px", borderRadius: "50%",
                          background: "#7C3AED", flexShrink: 0, display: "inline-block"
                        }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section style={{ padding: "80px 24px", background: "#140A18" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <span style={{
                fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em",
                color: "#7C3AED", textTransform: "uppercase", display: "block", marginBottom: "12px"
              }}>Journey</span>
              <h2 style={{
                fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em",
                background: "linear-gradient(135deg, #FFFFFF 0%, #C4B5FD 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>From community member to Web3 force</h2>
            </div>

            <div style={{ position: "relative" }}>
              {/* Vertical line */}
              <div style={{
                position: "absolute", left: "80px", top: "8px", bottom: "8px",
                width: "1px", background: "linear-gradient(180deg, rgba(124,58,237,0.5) 0%, rgba(124,58,237,0.05) 100%)",
              }} className="timeline-line" />

              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                {timeline.map((item, i) => (
                  <div key={i} style={{
                    display: "grid", gridTemplateColumns: "80px auto",
                    gap: "32px", paddingBottom: "40px", position: "relative",
                  }}>
                    {/* Year */}
                    <div style={{ textAlign: "right", paddingTop: "4px", position: "relative" }}>
                      <span style={{
                        fontSize: "13px", fontWeight: 700, color: "#7C3AED",
                        display: "block",
                      }}>{item.year}</span>
                      {/* Dot */}
                      <div style={{
                        position: "absolute", right: "-20px", top: "6px",
                        width: "10px", height: "10px", borderRadius: "50%",
                        background: i === timeline.length - 1 ? "#7C3AED" : "rgba(124,58,237,0.4)",
                        border: i === timeline.length - 1 ? "2px solid rgba(167,139,250,0.5)" : "none",
                        zIndex: 1,
                      }} />
                    </div>

                    {/* Content */}
                    <div style={{
                      background: "rgba(0,0,0,0.3)", border: "1px solid rgba(124, 58, 237, 0.12)",
                      borderRadius: "12px", padding: "20px 24px",
                    }}>
                      <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#FFFFFF", marginBottom: "8px" }}>
                        {item.title}
                      </h3>
                      <p style={{ color: "#9CA3AF", fontSize: "14px", lineHeight: 1.7 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          .expertise-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .timeline-line { left: 60px !important; }
        }
        @media (max-width: 480px) {
          .expertise-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
