"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { CheckCircle, Package } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Suspense } from "react"

function OrderConfirmedContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("order_id")
  const paymentId = searchParams.get("payment_id")

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-32 text-center">
      <div className="rounded-full bg-green-100 p-4 dark:bg-green-900/30">
        <CheckCircle className="size-12 text-green-600" />
      </div>
      <div>
        <h1 className="font-heading text-4xl font-bold">Order Confirmed!</h1>
        <p className="mt-2 text-muted-foreground">
          Thank you for your purchase. Your handloom sarees are being prepared.
        </p>
      </div>
      <div className="rounded-xl border border-border/50 bg-card p-4 text-left text-sm">
        <div className="space-y-1">
          {orderId && (
            <p>
              <span className="text-muted-foreground">Order ID: </span>
              <span className="font-mono text-xs">{orderId}</span>
            </p>
          )}
          {paymentId && (
            <p>
              <span className="text-muted-foreground">Payment ID: </span>
              <span className="font-mono text-xs">{paymentId}</span>
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Link href="/shop" className={buttonVariants({ size: "lg" })}>
          <Package className="size-4" />
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}

export default function OrderConfirmedPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center py-32">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      }
    >
      <OrderConfirmedContent />
    </Suspense>
  )
}
