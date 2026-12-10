import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Conselhos MT",
  description: "Plataforma de gestao de conselhos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
