import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageReady from "@/components/PageReady";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SmartGuide — Apprendre le développement", template: "%s | SmartGuide" },
  description: "Des cours courts et un quiz pour découvrir le développement à votre rythme.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <Navbar />
        <div id="mascot-slot" />
        <PageReady />
        <main id="contenu" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
