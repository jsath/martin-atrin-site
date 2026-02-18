import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Martin Atrin — AI-Enabled Builder",
  description: "Portfolio of Martin Atrin. PM turned AI-enabled coder building real products from shelved ideas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#0a0a0a] text-gray-100 antialiased">
        {children}
      </body>
    </html>
  );
}
