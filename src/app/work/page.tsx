"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = [
  { id: "all", label: "All Work" },
  { id: "community", label: "Community" },
  { id: "ama", label: "AMA Hosting" },
  { id: "content", label: "Content" },
  { id: "campaign", label: "Campaigns" },
];

const featuredWork = [
  {
    category: "community",
    type: "Community Management",
    title: "Community Growth — DeFi Protocol",
    context: "Managed the full community stack for a DeFi lending protocol from pre-launch through token generation event.",
    outcome: "Grew Telegram from 0 → 28K members in 90 days. Daily active engagement rate: 34%.",
    tags: ["Telegram", "Discord", "Moderation", "Growth"],
    highlight: true,
  },
  {
    category: "ama",
    type: "AMA Hosting",
    title: "Multi-Project AMA Series",
    context: "Hosted a recurring weekly AMA series across 15 Web3 projects, covering tokenomics, roadmaps, and community Q&A.",
    outcome: "Average 800+ live attendees per session. 12 projects reported increased community trust post-AMA.",
    tags: ["AMA", "Twitter Spaces", "Telegram Live", "Education"],
    highlight: true,
  },
  {
    category: "content",
    type: "Content Campaign",
    title: "Viral Thread Campaign — NFT Launch",
    context: "Led the content strategy and wrote the full thread series for an NFT project launch, covering lore, utility, and team.",
    outcome: "4 threads totaling 2.3M impressions. Mint sold out within 6 hours of launch.",
    tags: ["X/Twitter", "Threads", "NFT", "Copywriting"],
    highlight: true,
  },
  {
    category: "campaign",
    type: "Partnership Campaign",
    title: "Cross-Protocol Partnership Drive",
    context: "Identified and brokered partnership integrations between a GameFi project and 8 complementary Web3 protocols.",
    outcome: "8 partnerships secured. Combined community reach of 200K+ users. Co-marketing increased project TVL 40%.",
    tags: ["Partnerships", "BD", "GameFi", "Web3"],
    highlight: false,
  },
  {
    category: "community",
    type: "Brand Ambassador",
    title: "Layer 2 Protocol Brand Push",
    context: "Served as brand ambassador for a Layer 2 blockchain, representing it in community events, AMAs, and marketing content.",
    outcome: "Contributed to 15K new community joins over 3 months. Represented at 6 virtual blockchain events.",
    tags: ["L2", "Ambassador", "Events", "Brand"],
    highlight: false,
  },
  {
    category: "content",
    type: "Content Strategy",
    title: "Web3 Education Article Series",
    context: "Published a 12-part educational article series on DeFi concepts for a major Web3 media outlet and partner projects.",
    outcome: "12 articles, 180K+ total reads. Syndicated by 4 additional Web3 publications.",
    tags: ["Articles", "DeFi", "Education", "Media"],
    highlight: false,
  },
];

const pastWork = [
  {
    category: "community",
    title: "NFT Project Community Lead",
    type: "Community Management",
    desc: "Moderated and grew a blue-chip NFT community across Telegram and Discord during bear market — maintained 80%+ retention.",
  },
  {
    category: "ama",
    title: "CEX Listing AMA — Tier 2 Exchange",
    type: "AMA Hosting",
    desc: "Hosted the listing AMA for a mid-cap token on a Tier 2 exchange with 1,200 live participants.",
  },
  {
    category: "content",
    title: "DAO Governance Thread Campaign",
    type: "Twitter Threads",
    desc: "Wrote and published governance threads explaining complex DAO proposals in accessible language for a DeFi protocol.",
  },
  {
    category: "campaign",
    title: "Airdrop Campaign Management",
    type: "Growth Campaign",
    desc: "Managed end-to-end airdrop campaign for a DeFi project — task tracking, community announcements, and distribution comms.",
  },
  {
    category: "community",
    title: "Telegram Anti-Scam System",
    type: "Community Operations",
    desc: "Built and deployed a moderation framework with bot integration that reduced scam attempts by 94% in a 45K member community.",
  },
  {
    category: "content",
    title: "Tokenomics Explainer Series",
    type: "Content Creation",
    desc: "Broke down complex tokenomics structures into digestible threads and posts for 3 separate Web3 projects.",
  },
  {
    category: "campaign",
    title: "Referral Program Launch",
    type: "Growth Campaign",
    desc: "Designed and launched a referral program that drove 8,000 new verified users in the first 30 days.",
  },
  {
    category: "ama",
    title: "Investor AMA — Seed Round",
    type: "AMA Hosting",
    desc: "Hosted a closed-door AMA for seed-round investors of a DeFi startup, translating complex tech into accessible investment narrative.",
  },
  {
    category: "campaign",
    title: "KOL Partnership Network",
    type: "Campaign Management",
    desc: "Built and managed a network of 30+ micro-KOLs across X and Telegram for a sustained awareness campaign.",
  },
];

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* PAGE HERO */}
        <section style={{
          paddingTop: "120px", paddingBottom: "72px", paddingLeft: "24px", paddingRight: "24px",
          background: "linear-gradient(180deg, #0D0614 0%, #140A18 100%)",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: "-80px", left: "-80px", width: "480px", height: "480px",
            background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
            borderRadius: "50%", pointerEvents: "none",
          }} />
          <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
            <span style={{
              display: "block", fontSize: "12px", fontWeight: 600, letterSpacing: "0.12em",
              color: "#7C3AED", textTransform: "uppercase", marginBottom: "16px"
            }}>Work</span>
            <h1 style={{
              fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 900, letterSpacing: "-0.04em",
              lineHeight: 1.05, marginBottom: "20px",
              background: "linear-gradient(135deg, #FFFFFF 0%, #C4B5FD 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              Results-first.<br />
              <span style={{
                background: "linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>Always.</span>
            </h1>
            <p style={{ color: "#9CA3AF", fontSize: "17px", maxWidth: "520px", lineHeight: 1.7, fontWeight: 300 }}>
              A selection of campaigns, community builds, AMAs, and content pieces — each one focused on measurable outcomes.
            </p>
          </div>
        </section>

        {/* FEATURED WORK */}
        <section style={{ padding: "72px 24px", background: "#140A18" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ marginBottom: "48px" }}>
              <h2 style={{
                fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 800, letterSpacing: "-0.03em",
                color: "#FFFFFF", marginBottom: "8px",
              }}>Featured Work</h2>
              <p style={{ color: "#6B7280", fontSize: "14px" }}>Best pieces from each category</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }} className="featured-grid">
              {featuredWork.map((work, i) => (
                <div key={i} style={{
                  background: "rgba(0,0,0,0.5)",
                  border: work.highlight
                    ? "1px solid rgba(124, 58, 237, 0.35)"
                    : "1px solid rgba(124, 58, 237, 0.12)",
                  borderRadius: "16px", padding: "28px 24px",
                  display: "flex", flexDirection: "column", gap: "16px",
                  position: "relative", overflow: "hidden",
                  transition: "all 0.3s ease",
                }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(124, 58, 237, 0.5)";
                    el.style.transform = "translateY(-3px)";
                    el.style.boxShadow = "0 16px 40px rgba(124,58,237,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = work.highlight ? "rgba(124, 58, 237, 0.35)" : "rgba(124, 58, 237, 0.12)";
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                  }}
                >
                  {work.highlight && (
                    <div style={{
                      position: "absolute", top: "0", right: "0",
                      background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
                      fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em",
                      color: "#FFFFFF", textTransform: "uppercase",
                      padding: "4px 12px",
                      borderBottomLeftRadius: "8px",
                    }}>Featured</div>
                  )}

                  {/* Logo placeholder */}
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{
                      width: "44px", height: "44px", borderRadius: "10px",
                      background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(109,40,217,0.2))",
                      border: "1px solid rgba(124,58,237,0.3)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      overflow: "hidden", flexShrink: 0,
                    }}>
                      <Image src="/pfp.jpg" alt="project" width={44} height={44}
                        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.6 }} />
                    </div>
                    <span style={{
                      fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em",
                      color: "#7C3AED", textTransform: "uppercase",
                    }}>{work.type}</span>
                  </div>

                  <div>
                    <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#FFFFFF", marginBottom: "8px", lineHeight: 1.3 }}>
                      {work.title}
                    </h3>
                    <p style={{ color: "#9CA3AF", fontSize: "13px", lineHeight: 1.7, marginBottom: "12px" }}>
                      {work.context}
                    </p>
                    <div style={{
                      padding: "10px 14px", borderRadius: "8px",
                      background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.15)",
                    }}>
                      <span style={{ fontSize: "11px", fontWeight: 600, color: "#7C3AED", textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: "4px" }}>
                        Outcome
                      </span>
                      <p style={{ color: "#C4B5FD", fontSize: "13px", lineHeight: 1.6 }}>{work.outcome}</p>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "auto" }}>
                    {work.tags.map((tag, j) => (
                      <span key={j} style={{
                        padding: "3px 10px", borderRadius: "100px", fontSize: "11px",
                        color: "#A78BFA", background: "rgba(124,58,237,0.08)",
                        border: "1px solid rgba(124,58,237,0.15)",
                      }}>{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PAST WORK */}
        <section style={{ padding: "72px 24px 96px", background: "#000000" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ marginBottom: "48px" }}>
              <h2 style={{
                fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 800, letterSpacing: "-0.03em",
                color: "#FFFFFF", marginBottom: "8px",
              }}>Past Work & Portfolio</h2>
              <p style={{ color: "#6B7280", fontSize: "14px" }}>Broader archive of projects, collaborations, and campaigns</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }} className="past-grid">
              {pastWork.map((work, i) => (
                <div key={i} style={{
                  background: "rgba(20,10,24,0.5)",
                  border: "1px solid rgba(124, 58, 237, 0.1)",
                  borderRadius: "12px", padding: "22px 20px",
                  transition: "all 0.2s ease",
                }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(124, 58, 237, 0.3)";
                    el.style.background = "rgba(124, 58, 237, 0.04)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "rgba(124, 58, 237, 0.1)";
                    el.style.background = "rgba(20,10,24,0.5)";
                  }}
                >
                  <span style={{
                    fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em",
                    color: "#7C3AED", textTransform: "uppercase", display: "block", marginBottom: "8px",
                  }}>{work.type}</span>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#FFFFFF", marginBottom: "8px", lineHeight: 1.3 }}>
                    {work.title}
                  </h3>
                  <p style={{ color: "#6B7280", fontSize: "13px", lineHeight: 1.7 }}>{work.desc}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{
              marginTop: "64px", textAlign: "center",
              padding: "48px", borderRadius: "20px",
              background: "rgba(124,58,237,0.06)", border: "1px solid rgba(124,58,237,0.2)",
            }}>
              <h3 style={{ fontSize: "24px", fontWeight: 700, color: "#FFFFFF", marginBottom: "12px" }}>
                Need something specific?
              </h3>
              <p style={{ color: "#9CA3AF", fontSize: "15px", marginBottom: "28px", lineHeight: 1.7 }}>
                Reach out directly to discuss your project — happy to share specific samples, references, and metrics on request.
              </p>
              <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
                <Link href="/contact" style={{
                  padding: "13px 28px", borderRadius: "10px", fontSize: "14px", fontWeight: 600,
                  textDecoration: "none", color: "#FFFFFF",
                  background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
                  display: "inline-flex", alignItems: "center", gap: "8px",
                }}>
                  Get in touch
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </Link>
                <a href="https://t.me/king_xlee" target="_blank" rel="noopener noreferrer" style={{
                  padding: "13px 28px", borderRadius: "10px", fontSize: "14px", fontWeight: 600,
                  textDecoration: "none", color: "#C4B5FD",
                  background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.25)",
                  display: "inline-flex", alignItems: "center", gap: "8px",
                }}>
                  Message on Telegram
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 1024px) {
          .featured-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 768px) {
          .featured-grid { grid-template-columns: 1fr !important; }
          .past-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .past-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
