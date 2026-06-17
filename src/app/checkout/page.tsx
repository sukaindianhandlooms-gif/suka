"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CreditCard, Truck, Shield } from "lucide-react"
import { useCart } from "@/lib/cart-store"
import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"

declare global {
  interface Window {
    Razorpay: any
  }
}

export default function CheckoutPage() {
  const items = useCart((s) => s.items)
  const clearCart = useCart((s) => s.clearCart)
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  })

  const handlePayment = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: subtotal,
          currency: "INR",
          receipt: `receipt_${Date.now()}`,
          notes: {
            items: JSON.stringify(
              items.map((i) => ({
                title: i.title,
                variant: i.variantTitle,
                quantity: i.quantity,
                price: i.price,
              }))
            ),
          },
        }),
      })

      const order = await res.json()

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "SUKA",
        description: "Handloom Sarees",
        order_id: order.id,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        handler: async function (response: any) {
          const verifyRes = await fetch("/api/razorpay/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
            }),
          })

          const verified = await verifyRes.json()

          if (verified.verified) {
            clearCart()
            window.location.href = `/order-confirmed?order_id=${response.razorpay_order_id}&payment_id=${response.razorpay_payment_id}`
          } else {
            alert("Payment verification failed. Please contact support.")
          }
        },
        modal: {
          ondismiss: function () {
            setLoading(false)
          },
        },
        theme: {
          color: "#1e1b4b",
        },
      }

      const rzp = new window.Razorpay(options)
      rzp.on("payment.failed", function () {
        setLoading(false)
      })
      rzp.open()
    } catch (error) {
      console.error("Payment error:", error)
      setLoading(false)
      alert("Something went wrong. Please try again.")
    }
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-32 text-center">
        <CreditCard className="size-16 text-muted-foreground/30" />
        <div>
          <h1 className="font-heading text-3xl font-bold">Nothing to checkout</h1>
          <p className="mt-2 text-muted-foreground">
            Add items to your cart before checking out.
          </p>
        </div>
        <Link href="/shop" className={buttonVariants({ size: "lg" })}>
          Browse Collections
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/cart"
        className="mb-8 flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Cart
      </Link>

      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Badge variant="outline" className="mb-2 text-xs tracking-widest uppercase">
            Checkout
          </Badge>
          <h1 className="font-heading text-4xl font-bold">Shipping Details</h1>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Full Name
                </label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block text-sm font-medium"
              >
                Phone
              </label>
              <Input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
              />
            </div>
            <div>
              <label
                htmlFor="address"
                className="mb-1.5 block text-sm font-medium"
              >
                Address
              </label>
              <Input
                id="address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Street, building, area"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="city"
                  className="mb-1.5 block text-sm font-medium"
                >
                  City
                </label>
                <Input
                  id="city"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Bengaluru"
                />
              </div>
              <div>
                <label
                  htmlFor="state"
                  className="mb-1.5 block text-sm font-medium"
                >
                  State
                </label>
                <Input
                  id="state"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  placeholder="Karnataka"
                />
              </div>
              <div>
                <label
                  htmlFor="pincode"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Pincode
                </label>
                <Input
                  id="pincode"
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  placeholder="560001"
                />
              </div>
            </div>
          </form>

          <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Truck className="size-4" />
              Free shipping on orders above ₹5,000
            </div>
            <div className="flex items-center gap-2">
              <Shield className="size-4" />
              Secure payment via Razorpay
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="sticky top-24 rounded-xl border border-border/50 bg-card p-6">
            <h2 className="font-heading text-xl font-semibold">Order Summary</h2>
            <Separator className="my-4" />
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.variantId} className="flex items-center gap-3">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-muted">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                        -
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Qty: {item.quantity} × ₹{item.price.toLocaleString()}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-medium">
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <Separator className="my-4" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
            </div>
            <Separator className="my-4" />
            <div className="flex items-center justify-between">
              <span className="font-medium">Total</span>
              <span className="font-heading text-2xl font-bold">
                ₹{subtotal.toLocaleString()}
              </span>
            </div>
            <Button
              size="lg"
              className="mt-6 w-full"
              onClick={handlePayment}
              disabled={loading || !form.name || !form.email || !form.phone || !form.address}
            >
              {loading ? "Processing..." : `Pay ₹${subtotal.toLocaleString()}`}
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Powered by Razorpay
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
