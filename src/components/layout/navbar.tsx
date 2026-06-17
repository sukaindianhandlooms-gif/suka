"use client"

import Link from "next/link"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { Menu, X, ShoppingBag } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { useCart } from "@/lib/cart-store"
import { motion } from "motion/react"
import { useUiStore } from "@/lib/ui-store"

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/weavers", label: "Weavers" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === "/"
  const { isHeroScrolled } = useUiStore()
  const openCart = useCart((s) => s.openCart)
  const totalItems = useCart((s) => s.items.reduce((sum, i) => sum + i.quantity, 0))

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left Side: Navigation Links (Desktop) */}
        <nav className="hidden flex-1 items-center gap-8 md:flex">
          {links.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button (Left) */}
        <div className="flex flex-1 items-center justify-start md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>

        {/* Center: Animated Logo via Framer Motion layoutId */}
        <div className="flex flex-1 justify-center relative">
          <Link href="/" className="flex items-center gap-2 relative z-10 w-full justify-center">
            {(!isHome || isHeroScrolled) && (
              <motion.span
                layoutId="brand-logo"
                className="font-heading text-xl font-bold tracking-widest text-primary origin-center"
                transition={{ type: "spring", stiffness: 200, damping: 30 }}
              >
                SUKA
              </motion.span>
            )}
          </Link>
        </div>

        {/* Right Side: Navigation & Cart */}
        <nav className="hidden flex-1 items-center justify-end gap-8 md:flex">
          {links.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Button variant="ghost" size="icon" onClick={openCart} className="relative">
            <ShoppingBag className="size-5" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground">
                {totalItems}
              </span>
            )}
          </Button>
        </nav>

        {/* Mobile Cart Button (Right) */}
        <div className="flex flex-1 items-center justify-end gap-2 md:hidden">
          <Button variant="ghost" size="icon" onClick={openCart} className="relative">
            <ShoppingBag className="size-5" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-secondary-foreground">
                {totalItems}
              </span>
            )}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/40 bg-background md:hidden">
          <nav className="flex flex-col gap-2 px-4 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/shop"
              className={buttonVariants() + " mt-2"}
              onClick={() => setOpen(false)}
            >
              Shop Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
