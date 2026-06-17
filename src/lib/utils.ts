import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export interface CartItem {
  variantId: string
  productId: string
  handle: string
  title: string
  variantTitle: string
  image: string
  price: number
  currency: string
  quantity: number
}
