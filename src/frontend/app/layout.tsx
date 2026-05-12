import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OvaFlow",
  description: "AI-powered enterprise ticketing and incident management platform"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

