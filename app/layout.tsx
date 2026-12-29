import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Egg Server Hop",
  description: "Find Roblox egg servers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
