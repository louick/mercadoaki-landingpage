import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "MercadoAki — Sua loja inteira no celular do cliente",
  description:
    "Catálogo, pedidos, WhatsApp automático, agendamento, assinaturas e pagamento. O sistema que vende por você, mesmo quando a loja está fechada.",
  metadataBase: new URL("https://mercadoaki.com.br"),
  openGraph: {
    title: "MercadoAki — Sua loja inteira no celular do cliente",
    description:
      "Catálogo digital, pedidos por link, WhatsApp automático e pagamento. Sem app pra baixar, sem complicação.",
    type: "website",
    locale: "pt_BR",
  },
  themeColor: "#1e4fd6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geist.variable} antialiased`}>
      <body className="min-h-screen bg-bg text-fg font-sans">{children}</body>
    </html>
  );
}
