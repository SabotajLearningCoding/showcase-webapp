import { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Showcase WebApp",
  description: "Auth, upload, chat and shop (sandbox)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="da">
      <body>
        <Navbar />
        <div className="mx-auto max-w-5xl p-4">{children}</div>
      </body>
    </html>
  );
}
