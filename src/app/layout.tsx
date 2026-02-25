import type { Metadata } from "next";
import "@/styles/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Floresce – Clínica de Medicina e Psicoterapia | Brasília",
  description:
    "Clínica integrada de medicina e psicoterapia para crianças, adolescentes e adultos em Brasília. Avaliação neuropsicológica, psiquiatria, TCC, musicoterapia e mais.",
  keywords: ["psiquiatria brasília", "psicoterapia brasília", "clínica saúde mental df", "tcc brasília", "avaliação neuropsicológica"],
  openGraph: {
    title: "Floresce – Onde ciência e cuidado caminham juntos",
    description: "Clínica integrada de medicina e psicoterapia em Brasília, DF.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Outfit:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
