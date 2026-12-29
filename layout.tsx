import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OUR YEAR, IN FRAME. — 2026 Archive",
  description: "A year of two stories, one archive.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
