import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maison Frame — Luxury Art Framing Studio",
  description:
    "Museum-grade custom framing, art restoration, and gallery consultation. Preview your artwork with our interactive framing tool before placing an order.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="grain">
      <body>{children}</body>
    </html>
  );
}
