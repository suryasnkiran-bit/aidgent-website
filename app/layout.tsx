import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIdgent — Describe. Build. Automate.",
  description: "Turn ideas into powerful software workflows with AI.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}