"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(20, 10, 24, 0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(124, 58, 237, 0.15)"
          : "1px solid transparent",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "72px",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "2px solid rgba(124, 58, 237, 0.6)",
              flexShrink: 0,
            }}
          >
            <Image
              src="/pfp.jpg"
              alt="Xlee King"
              width={38}
              height={38}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              background: "linear-gradient(135deg, #FFFFFF 0%, #C4B5FD 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.02em",
            }}
          >
            Xlee King
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }} className="desktop-nav">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: "8px 18px",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontWeight: isActive ? 600 : 400,
                  textDecoration: "none",
                  color: isActive ? "#A78BFA" : "#C4B5C8",
                  background: isActive ? "rgba(124, 58, 237, 0.12)" : "transparent",
                  border: isActive ? "1px solid rgba(124, 58, 237, 0.3)" : "1px solid transparent",
                  transition: "all 0.2s ease",
                  letterSpacing: "0.01em",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.target as HTMLElement).style.color = "#FFFFFF";
                    (e.target as HTMLElement).style.background = "rgba(124, 58, 237, 0.08)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.target as HTMLElement).style.color = "#C4B5C8";
                    (e.target as HTMLElement).style.background = "transparent";
                  }
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            style={{
              marginLeft: "8px",
              padding: "9px 22px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 600,
              textDecoration: "none",
              color: "#FFFFFF",
              background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
              border: "1px solid rgba(124, 58, 237, 0.5)",
              transition: "all 0.2s ease",
              letterSpacing: "0.01em",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.background = "linear-gradient(135deg, #8B5CF6, #7C3AED)";
              (e.target as HTMLElement).style.boxShadow = "0 4px 20px rgba(124, 58, 237, 0.4)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.background = "linear-gradient(135deg, #7C3AED, #6D28D9)";
              (e.target as HTMLElement).style.boxShadow = "none";
            }}
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-btn"
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            color: "#C4B5C8",
          }}
          aria-label="Toggle menu"
        >
          <div style={{ width: "22px", display: "flex", flexDirection: "column", gap: "5px" }}>
            <span style={{
              display: "block", height: "2px", background: menuOpen ? "#A78BFA" : "#C4B5C8",
              borderRadius: "1px", transition: "all 0.3s",
              transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none"
            }} />
            <span style={{
              display: "block", height: "2px", background: menuOpen ? "#A78BFA" : "#C4B5C8",
              borderRadius: "1px", transition: "all 0.3s",
              opacity: menuOpen ? 0 : 1
            }} />
            <span style={{
              display: "block", height: "2px", background: menuOpen ? "#A78BFA" : "#C4B5C8",
              borderRadius: "1px", transition: "all 0.3s",
              transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none"
            }} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(20, 10, 24, 0.98)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid rgba(124, 58, 237, 0.15)",
            padding: "16px 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
          className="mobile-menu"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                padding: "12px 16px",
                borderRadius: "8px",
                fontSize: "15px",
                fontWeight: pathname === link.href ? 600 : 400,
                textDecoration: "none",
                color: pathname === link.href ? "#A78BFA" : "#C4B5C8",
                background: pathname === link.href ? "rgba(124, 58, 237, 0.1)" : "transparent",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            style={{
              marginTop: "8px",
              padding: "13px 16px",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: 600,
              textDecoration: "none",
              color: "#FFFFFF",
              background: "linear-gradient(135deg, #7C3AED, #6D28D9)",
              textAlign: "center",
            }}
          >
            Hire Me
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
