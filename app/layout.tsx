
import type { Metadata } from "next";
import { Merriweather, Poppins } from "next/font/google";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

import "./globals.css";

const SITE_URL = "https://zion-school-psi.vercel.app";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Zion School | Educação Cristã que Forma para a Vida",
    template: "%s | Zion School",
  },

  description:
    "Na Zion School, acreditamos que a educação transforma vidas. Excelência acadêmica, princípios cristãos e formação integral para preparar alunos para a vida.",

  keywords: [
    "Zion School",
    "educação cristã",
    "escola cristã",
    "educação infantil",
    "ensino fundamental",
    "ensino médio",
    "escola em Nova Iguaçu",
  ],

  openGraph: {
    title: "Zion School | Educação Cristã que Forma para a Vida",
    description:
      "O futuro começa com princípios eternos. Conheça a proposta educacional da Zion School.",
    url: SITE_URL,
    siteName: "Zion School",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Zion School - O futuro começa com princípios eternos.",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Zion School | Educação Cristã que Forma para a Vida",
    description:
      "O futuro começa com princípios eternos. Conheça a proposta educacional da Zion School.",
    images: [OG_IMAGE],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${merriweather.variable} ${poppins.variable} min-h-screen`}
      >
        <Navbar />

        <main>{children}</main>

        <Footer />

        <WhatsAppButton />
      </body>
    </html>
  );
}
