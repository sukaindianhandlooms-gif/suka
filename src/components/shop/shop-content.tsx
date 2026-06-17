"use client"

import Link from "next/link"
import { useQueryState, parseAsString, parseAsStringLiteral } from "nuqs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const allCollections = [
  { name: "Benarasi Silk", region: "Varanasi, Uttar Pradesh", desc: "Rich, opulent silks woven with gold and silver threads — the epitome of bridal elegance.", technique: "Kadhwa & Cutwork", slug: "benarasi-silk", category: "Silk" },
  { name: "Pochampally Ikat", region: "Pochampally, Telangana", desc: "Geometric patterns created through a meticulous tie-dye resist technique on both warp and weft.", technique: "Ikat", slug: "pochampally-ikat", category: "Silk" },
  { name: "Kalamkari", region: "Pedana, Andhra Pradesh", desc: "Hand-painted or block-printed with natural dyes — each piece tells a story from mythology or nature.", technique: "Kalamkari", slug: "kalamkari", category: "Cotton" },
  { name: "Muga Silk", region: "Assam", desc: "The golden silk of Assam, known for its natural sheen, durability, and royal legacy.", technique: "Muga Weaving", slug: "muga-silk", category: "Silk" },
  { name: "Dharamavaram Silk", region: "Dharamavaram, Andhra Pradesh", desc: "Known for its rich borders and contrast pallu, often featuring temple-inspired designs.", technique: "Dharamavaram Weave", slug: "dharamavaram-silk", category: "Silk" },
  { name: "Tussar Silk", region: "Bhagalpur, Bihar", desc: "Textured, earthy silk with a natural gold hue — cherished for its understated elegance.", technique: "Tussar Weaving", slug: "tussar-silk", category: "Silk" },
  { name: "Gollabama", region: "Siddipet, Telangana", desc: "A distinctive geometric weave with a rich cultural heritage from the Siddipet region.", technique: "Gollabama Weave", slug: "gollabama", category: "Cotton" },
  { name: "Cotton Handloom", region: "Various, India", desc: "Breathable, lightweight, and perfect for everyday elegance — the backbone of Indian handloom.", technique: "Various", slug: "cotton-handloom", category: "Cotton" },
]

const categories = ["All", "Silk", "Cotton", "Tussar", "Ikat", "Kalamkari"]
const sortOptions = ["name", "name-desc"] as const

export function ShopContent() {
  const [category, setCategory] = useQueryState(
    "category",
    parseAsString.withDefault("All")
  )
  const [sort, setSort] = useQueryState(
    "sort",
    parseAsStringLiteral(sortOptions).withDefault("name")
  )

  const filtered = allCollections
    .filter((c) => category === "All" || c.category === category)
    .sort((a, b) =>
      sort === "name-desc"
        ? b.name.localeCompare(a.name)
        : a.name.localeCompare(b.name)
    )

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-heading text-3xl font-bold">Shop Sarees</h1>
      </div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat === "All" ? null : cat)}
                  className="cursor-pointer"
                >
                  <Badge
                    variant={category === cat ? "secondary" : "outline"}
                    className="transition-colors"
                  >
                    {cat}
                  </Badge>
                </button>
              ))}
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value === "name" ? null : e.target.value as "name-desc")}
              className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
            >
              <option value="name">Name: A-Z</option>
              <option value="name-desc">Name: Z-A</option>
            </select>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((col) => (
              <Link
                key={col.slug}
                href={`/shop/${col.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-border/50 bg-card transition-all hover:shadow-lg"
              >
                <div className="aspect-[4/5] bg-gradient-to-br from-secondary/20 via-accent/10 to-primary/5" />
                <div className="flex flex-1 flex-col p-5">
                  <Badge variant="outline" className="mb-2 w-fit text-xs">
                    {col.technique}
                  </Badge>
                  <h3 className="font-heading text-lg font-semibold group-hover:text-secondary transition-colors">
                    {col.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {col.region}
                  </p>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground line-clamp-2">
                    {col.desc}
                  </p>
                  <Button variant="link" className="mt-3 h-auto p-0 text-sm">
                    View Details
                  </Button>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-muted-foreground">
                No collections match this filter.
              </p>
            </div>
          )}
    </div>
  )
}
