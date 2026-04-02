import type { Metadata } from "next"
import { Playfair_Display, Lato } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "700"],
})

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "700"],
})

export const metadata: Metadata = {
  title: "Grillz Indian Restaurant | Premium Tandoor Grills & Modern Indian Dining",
  description:
    "Grillz is a premium Indian restaurant serving tandoor-fired grills, slow-cooked curries, fresh-baked naan, and craft cocktails. Reserve a table, explore the menu, and visit us in Austin.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lato.variable} bg-background text-foreground`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
