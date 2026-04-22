import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ClientShell from "@/components/ClientShell";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "MikoDes — Level up your UI/UX",
  description:
    "A microsite teaching the principles behind great UI/UX — typography, color, motion, and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={GeistMono.variable}
    >
      <body>
        <ClientShell>
          <Nav />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </ClientShell>
      </body>
    </html>
  );
}
