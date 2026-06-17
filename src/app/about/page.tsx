import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us — SUKA",
  description: "Learn about Suka's mission to preserve Indian handloom heritage and support weavers.",
}

const values = [
  {
    title: "Sustainability",
    desc: "We champion slow fashion — garments made to last, with minimal environmental footprint.",
  },
  {
    title: "Fair Support for Artisans",
    desc: "Every purchase directly supports the weaver, ensuring fair compensation and dignity of craft.",
  },
  {
    title: "Transparency",
    desc: "We document every step — from the weaver's loom to your wardrobe — so you know the story behind your saree.",
  },
  {
    title: "Slow Fashion",
    desc: "In a world of fast trends, we celebrate timeless design and mindful consumption.",
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              About Us
            </Badge>
            <h1 className="font-heading text-5xl font-bold leading-tight sm:text-6xl">
              Our Story
            </h1>
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-8 text-lg leading-relaxed text-muted-foreground">
            <p>
              Suka was born from a love for handlooms and a deep concern for how
              they are looked down upon. In a world increasingly dominated by
              synthetic fabrics and fast fashion, the timeless art of Indian
              handloom weaving was being forgotten — and with it, the livelihoods
              of thousands of skilled weavers.
            </p>
            <p>
              Our founder saw this decline firsthand. The weavers who once
              commanded respect for their craft were struggling to make ends
              meet. The next generation was leaving the loom, seeking
              more stable incomes elsewhere. Something had to change.
            </p>
            <p>
              Suka was created to bridge this gap — to bring the beauty,
              uniqueness, and cultural significance of handloom sarees to a
              modern audience while ensuring that weavers receive the
              recognition and compensation they deserve.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted/50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              Vision
            </Badge>
            <h2 className="font-heading text-4xl font-bold sm:text-5xl">
              A Future for Indian Handlooms
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              We envision a world where every handloom saree is valued not just
              as a garment, but as a piece of living heritage — and where the
              weaver is celebrated as an artist.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              Our Values
            </Badge>
            <h2 className="font-heading text-4xl font-bold sm:text-5xl">
              What We Stand For
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-xl border border-border/50 bg-card p-8"
              >
                <h3 className="font-heading text-xl font-semibold">{v.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              Team
            </Badge>
            <h2 className="font-heading text-4xl font-bold sm:text-5xl">
              The People Behind Suka
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              A passionate team driven by a shared love for Indian handlooms and
              a commitment to the weavers who keep this tradition alive.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
