"use client"

import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-store"

interface AddToCartButtonProps {
  variantId: string
  productId: string
  handle: string
  title: string
  variantTitle: string
  image: string
  price: number
  currency: string
  disabled?: boolean
}

export function AddToCartButton({
  variantId,
  productId,
  handle,
  title,
  variantTitle,
  image,
  price,
  currency,
  disabled,
}: AddToCartButtonProps) {
  const addItem = useCart((s) => s.addItem)
  const openCart = useCart((s) => s.openCart)

  return (
    <Button
      size="lg"
      className="mt-8 w-full sm:w-auto"
      disabled={disabled}
      onClick={() => {
        addItem({
          variantId,
          productId,
          handle,
          title,
          variantTitle,
          image,
          price,
          currency,
          quantity: 1,
        })
        openCart()
      }}
    >
      {disabled ? "Sold Out" : "Add to Cart"}
    </Button>
  )
}
