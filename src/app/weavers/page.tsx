import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Weaver Stories — SUKA",
  description: "Meet the artisans behind the handlooms. Stories of tradition, skill, and resilience.",
}

const weavers = [
  {
    name: "Mohammad Shafi Ansari",
    location: "Varanasi, Uttar Pradesh",
    craft: "Benarasi Silk Weaving",
    generations: "4th Generation",
    quote: "My great-grandfather wove sarees for the Maharajas. Today, I weave for women who value tradition.",
    story: "Shafi learned the Kadhwa technique from his father at age 12. He has been weaving for over 35 years and has taught the craft to his two sons. Despite the rise of power looms, he continues to use the traditional handloom, preserving the authentic character of Benarasi silk.",
    challenge: "The younger generation in Varanasi is moving toward more stable professions. Shafi worries that the 400-year-old Benarasi weaving tradition may not survive another generation without greater recognition and fair compensation.",
  },
  {
    name: "Smt. Lakshmi Devi",
    location: "Pochampally, Telangana",
    craft: "Ikat Weaving",
    generations: "3rd Generation",
    quote: "Every thread I tie is a prayer. The patterns come from my mother, and hers before her.",
    story: "Lakshmi has been weaving ikat for two decades. Her family is one of the few that still practices the complete process — from tying and dyeing the yarn to weaving the final fabric. Her sarees are prized for their precise geometric patterns.",
    challenge: "Cheap machine-made imitations flood the market, making it hard for authentic ikat to compete. Lakshmi's income fluctuates seasonally, and there is no social security for independent weavers.",
  },
  {
    name: "Sri Venkatesh",
    location: "Pedana, Andhra Pradesh",
    craft: "Kalamkari Painting",
    generations: "3rd Generation",
    quote: "My brush is my voice. Every motif tells a story from the Ramayana or the Mahabharata.",
    story: "Venkatesh learned Kalamkari from his father, who learned from his father before him. Using natural dyes made from plants and minerals, he creates intricate hand-painted sarees that take weeks to complete. Each saree is a canvas of stories.",
    challenge: "Only a handful of families in Pedana still practice traditional Kalamkari. The younger generation finds the training too arduous and the returns too uncertain.",
  },
  {
    name: "Smt. Mamoni Das",
    location: "Sualkuchi, Assam",
    craft: "Muga Silk Weaving",
    generations: "4th Generation",
    quote: "Muga is not just silk — it is the golden thread of Assam's soul.",
    story: "Mamoni belongs to a family of master weavers in Sualkuchi, the 'Silk Village' of Assam. She specializes in Muga silk, the rare golden-hued fiber exclusive to the region. Her sarees are known for their durability and distinctive sheen.",
    challenge: "Muga silkworms are highly sensitive to climate change. Disease outbreaks and habitat loss have reduced production. Combined with low wages, the future of this ancient craft is uncertain.",
  },
]

export default function WeaversPage() {
  return (
    <>
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              Documentation
            </Badge>
            <h1 className="font-heading text-5xl font-bold leading-tight sm:text-6xl">
              Weaver Stories
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Behind every saree is a weaver. Here are their stories — of
              tradition, resilience, and an uncertain future.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {weavers.map((weaver, i) => (
              <article key={weaver.name}>
                <div className="grid gap-8 lg:grid-cols-5">
                  <div className="lg:col-span-2">
                    <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-secondary/20 via-accent/10 to-primary/5" />
                  </div>
                  <div className="lg:col-span-3">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">{weaver.generations}</Badge>
                      <Badge variant="outline">{weaver.craft}</Badge>
                    </div>
                    <h2 className="mt-4 font-heading text-3xl font-bold">
                      {weaver.name}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {weaver.location}
                    </p>

                    <blockquote className="mt-6 border-l-4 border-secondary pl-4 font-heading text-lg italic leading-relaxed text-muted-foreground">
                      &ldquo;{weaver.quote}&rdquo;
                    </blockquote>

                    <p className="mt-6 text-muted-foreground leading-relaxed">
                      {weaver.story}
                    </p>

                    <div className="mt-6 rounded-xl bg-muted/50 p-5">
                      <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-secondary">
                        The Challenge
                      </h4>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {weaver.challenge}
                      </p>
                    </div>
                  </div>
                </div>
                {i < weavers.length - 1 && <Separator className="mt-16" />}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
