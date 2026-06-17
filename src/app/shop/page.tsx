import { Suspense } from "react"
import type { Metadata } from "next"
import { ShopContent } from "@/components/shop/shop-content"

export const metadata: Metadata = {
  title: "Shop — SUKA",
  description: "Browse our collection of handloom sarees from across India.",
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="py-32 text-center text-muted-foreground">Loading...</div>}>
      <ShopContent />
    </Suspense>
  )
}
