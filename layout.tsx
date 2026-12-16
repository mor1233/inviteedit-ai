import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "InviteEdit AI",
  description: "Replace existing text in wedding invitation videos."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}