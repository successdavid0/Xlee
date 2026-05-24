"use client";

import Link from "next/link";
import Image from "next/image";

const socials = [
  {
    label: "Telegram",
    href: "https://t.me/king_xlee",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "https://x.com/xleeking",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:xleeking98@gmail.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "#000000",
        borderTop: "1px solid rgba(124, 58, 237, 0.15)",
        padding: "60px 24px 32px",
        marginTop: "auto",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Top */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: "48px",
            marginBottom: "48px",
            alignItems: "start",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <div style={{
                width: "40px", height: "40px", borderRadius: "50%", overflow: "hidden",
                border: "2px solid rgba(124, 58, 237, 0.5)"
              }}>
                <Image src="/pfp.jpg" alt="Xlee King" width={40} height={40}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <span style={{
                fontSize: "18px", fontWeight: 700,
                background: "linear-gradient(135deg, #FFFFFF 0%, #C4B5FD 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
              }}>
                Xlee King
              </span>
            </div>
            <p style={{ color: "#9CA3AF", fontSize: "14px", lineHeight: "1.7", maxWidth: "320px" }}>
              Web3 Marketer · Community Manager · AMA Host · Brand Ambassador.
              Building engaged communities and driving growth in the decentralized space.
            </p>
            {/* Socials */}
            <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  style={{
                    width: "40px", height: "40px", borderRadius: "10px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(124, 58, 237, 0.08)",
                    border: "1px solid rgba(124, 58, 237, 0.2)",
                    color: "#9CA3AF",
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(124, 58, 237, 0.2)";
                    (e.currentTarget as HTMLElement).style.color = "#A78BFA";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(124, 58, 237, 0.5)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(124, 58, 237, 0.08)";
                    (e.currentTarget as HTMLElement).style.color = "#9CA3AF";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(124, 58, 237, 0.2)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <nav style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <span style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", color: "#7C3AED", textTransform: "uppercase" }}>
              Navigation
            </span>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  color: "#9CA3AF",
                  textDecoration: "none",
                  fontSize: "14px",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "#A78BFA"; }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "#9CA3AF"; }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "rgba(124, 58, 237, 0.1)", marginBottom: "24px" }} />

        {/* Bottom */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <p style={{ color: "#4B5563", fontSize: "13px" }}>
            © {new Date().getFullYear()} Xlee King. All rights reserved.
          </p>
          <p style={{ color: "#4B5563", fontSize: "13px" }}>
            Built for the{" "}
            <span style={{ color: "#7C3AED" }}>Web3</span> era
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
