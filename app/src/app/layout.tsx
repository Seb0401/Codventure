import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Hud } from "@/components/Hud";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Codventure — el RPG de los algoritmos",
  description:
    "Domina estructuras de datos y algoritmos jugando: forja tus propias implementaciones, derrota jefes y sube de rango. Tu código corre y se juzga en tu navegador.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Hud />
        {children}
      </body>
    </html>
  );
}
