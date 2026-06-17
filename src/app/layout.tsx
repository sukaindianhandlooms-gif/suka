import type { Metadata } from "next"
import "./globals.css"
import "lenis/dist/lenis.css"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { RazorpayScript } from "@/components/cart/razorpay-script"
import { Providers } from "@/components/providers"

export const metadata: Metadata = {
  title: "SUKA — Celebrating Indian Handlooms",
  description:
    "Discover the timeless art of Indian handloom sarees. Each weave tells a story of heritage, craftsmanship, and the hands that created it.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </Providers>
        <RazorpayScript />
      </body>
    </html>
  )
}
