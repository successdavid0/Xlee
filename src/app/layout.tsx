import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Xlee King — Web3 Marketer & Community Builder",
  description:
    "Xlee King is a Web3 Marketer, Community Manager, AMA Host, and Brand Ambassador helping projects grow, engage, and convert.",
  keywords: [
    "Web3 Marketing",
    "Community Manager",
    "AMA Host",
    "Brand Ambassador",
    "Crypto Marketing",
    "Web3",
    "Xlee King",
  ],
  authors: [{ name: "Xlee King" }],
  openGraph: {
    title: "Xlee King — Web3 Marketer & Community Builder",
    description:
      "Dark, premium portfolio of Xlee King — Web3 marketer, community manager, AMA host, and brand ambassador.",
    type: "website",
    images: ["/pfp.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Xlee King — Web3 Marketer & Community Builder",
    description:
      "Web3 Marketer · Community Manager · AMA Host · Brand Ambassador",
    images: ["/pfp.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
