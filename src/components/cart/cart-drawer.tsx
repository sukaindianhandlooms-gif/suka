"use client"

import Link from "next/link"
import Image from "next/image"
import { X, ShoppingBag, Plus, Minus, Trash2 } from "lucide-react"
import { useCart, useCartTotalItems, useCartSubtotal } from "@/lib/cart-store"
import { Button, buttonVariants } from "@/components/ui/button"

export function CartDrawer() {
  const items = useCart((s) => s.items)
  const isOpen = useCart((s) => s.isOpen)
  const closeCart = useCart((s) => s.closeCart)
  const updateQuantity = useCart((s) => s.updateQuantity)
  const removeItem = useCart((s) => s.removeItem)
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          onClick={closeCart}
        />
      )}
      <div
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-background shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="size-5" />
            <span className="font-medium">Cart ({totalItems})</span>
          </div>
          <Button variant="ghost" size="icon" onClick={closeCart}>
            <X className="size-5" />
          </Button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-5 text-center">
            <ShoppingBag className="size-12 text-muted-foreground/50" />
            <p className="text-muted-foreground">Your cart is empty</p>
            <Link
              href="/shop"
              className={buttonVariants({ variant: "outline" })}
              onClick={closeCart}
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.variantId}
                    className="flex gap-4 rounded-lg border border-border/50 p-3"
                  >
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-muted">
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
                          className="text-sm font-medium hover:underline"
                          onClick={closeCart}
                        >
                          {item.title}
                        </Link>
                        <p className="text-xs text-muted-foreground">
                          {item.variantTitle}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon-xs"
                            onClick={() =>
                              updateQuantity(item.variantId, item.quantity - 1)
                            }
                          >
                            <Minus className="size-3" />
                          </Button>
                          <span className="w-6 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon-xs"
                            onClick={() =>
                              updateQuantity(item.variantId, item.quantity + 1)
                            }
                          >
                            <Plus className="size-3" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => removeItem(item.variantId)}
                          >
                            <Trash2 className="size-3 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-medium">Subtotal</span>
                <span className="font-heading text-xl font-bold">
                  ₹{subtotal.toLocaleString()}
                </span>
              </div>
              <Link
                href="/checkout"
                className={buttonVariants({ size: "lg" }) + " w-full inline-flex justify-center"}
                onClick={closeCart}
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/shop"
                className={buttonVariants({ variant: "ghost", size: "sm" }) + " mt-2 w-full inline-flex justify-center"}
                onClick={closeCart}
              >
                Continue Shopping
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  )
}
