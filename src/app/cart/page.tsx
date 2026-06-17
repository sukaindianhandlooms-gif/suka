"use client"

import Link from "next/link"
import Image from "next/image"
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from "lucide-react"
import { useCart } from "@/lib/cart-store"
import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export default function CartPage() {
  const items = useCart((s) => s.items)
  const updateQuantity = useCart((s) => s.updateQuantity)
  const removeItem = useCart((s) => s.removeItem)
  const clearCart = useCart((s) => s.clearCart)
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  if (items.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-32 text-center">
        <ShoppingBag className="size-16 text-muted-foreground/30" />
        <div>
          <h1 className="font-heading text-3xl font-bold">Your cart is empty</h1>
          <p className="mt-2 text-muted-foreground">
            Add some handloom sarees to get started.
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
      <div className="flex items-center justify-between">
        <div>
          <Badge variant="outline" className="mb-2 text-xs tracking-widest uppercase">
            Cart
          </Badge>
          <h1 className="font-heading text-4xl font-bold">
            Shopping Cart ({totalItems})
          </h1>
        </div>
        <Button variant="ghost" onClick={clearCart}>
          Clear Cart
        </Button>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <div
              key={item.variantId}
              className="flex gap-5 rounded-xl border border-border/50 p-4"
            >
              <div className="relative size-28 shrink-0 overflow-hidden rounded-lg bg-muted">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                    No image
                  </div>
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <Link
                    href={`/shop/${item.handle}`}
                    className="font-heading text-lg font-semibold hover:underline"
                  >
                    {item.title}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    {item.variantTitle}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon-sm"
                      onClick={() =>
                        updateQuantity(item.variantId, item.quantity - 1)
                      }
                    >
                      <Minus className="size-3.5" />
                    </Button>
                    <span className="w-8 text-center font-medium">
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon-sm"
                      onClick={() =>
                        updateQuantity(item.variantId, item.quantity + 1)
                      }
                    >
                      <Plus className="size-3.5" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-heading text-xl font-bold">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(item.variantId)}
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="sticky top-24 rounded-xl border border-border/50 bg-card p-6">
            <h2 className="font-heading text-xl font-semibold">Order Summary</h2>
            <Separator className="my-4" />
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>Calculated at checkout</span>
              </div>
            </div>
            <Separator className="my-4" />
            <div className="flex items-center justify-between">
              <span className="font-medium">Total</span>
              <span className="font-heading text-2xl font-bold">
                ₹{subtotal.toLocaleString()}
              </span>
            </div>
            <Link
              href="/checkout"
              className={buttonVariants({ size: "lg" }) + " mt-6 w-full inline-flex justify-center"}
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/shop"
              className={buttonVariants({ variant: "ghost", size: "sm" }) + " mt-3 w-full inline-flex justify-center"}
            >
              <ArrowLeft className="size-4" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
