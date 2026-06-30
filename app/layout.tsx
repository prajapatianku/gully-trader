import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gully Trader",
  description: "India's free trading journal for stocks, options, forex, and crypto traders."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

