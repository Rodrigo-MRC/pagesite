import type React from "react"
import { Playfair_Display, DM_Sans } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata = {
  title: "Yasmin amor",
  description:
    "Yasmin, celebrando nuestro amor con poemas, recuerdos y momentos especiales.",
  openGraph: {
    title: "Yasmin historia de amor",
    description: "Un tributo digital romántico lleno de amor, poemas y recuerdos especiales.",
    type: "website",
  },
    
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${playfair.variable} ${dmSans.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
