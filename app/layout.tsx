import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import { GoogleAnalytics } from "@/components/google-analytics";
import "./globals.css";

const SITE_URL = "https://fraternize.com.br";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zpay by Fraternize — Sistema Cashless para Eventos",
    template: "%s | Zpay — Fraternize",
  },
  description:
    "Chega de fichas, filas e falta de controle. O Zpay, da Fraternize, é o sistema cashless com leitura de QR Code que traz segurança, agilidade e gestão em tempo real para o seu evento.",
  keywords: [
    "Zpay",
    "Fraternize",
    "sistema cashless",
    "cashless para eventos",
    "cartão cashless",
    "QR Code eventos",
    "sistema sem fichas para eventos",
    "gestão de vendas eventos",
    "quermesse cashless",
  ],
  authors: [{ name: "Fraternize", url: SITE_URL }],
  creator: "Fraternize",
  publisher: "Fraternize",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Zpay by Fraternize — Sistema Cashless para Eventos",
    description:
      "Mais segurança, agilidade no atendimento e controle financeiro em tempo real para o seu evento — do início ao fim.",
    url: SITE_URL,
    siteName: "Zpay — Fraternize",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zpay by Fraternize — Sistema Cashless para Eventos",
    description:
      "Mais segurança, agilidade no atendimento e controle financeiro em tempo real para o seu evento.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${poppins.variable} ${inter.variable} font-sans antialiased bg-[#F7F5F2] text-[#002B36]`}
      >
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
