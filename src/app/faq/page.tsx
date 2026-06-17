import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "FAQ — SUKA",
  description: "Frequently asked questions about Suka handloom sarees.",
}

const faqs = [
  {
    q: "What are the shipping timelines?",
    a: "Domestic orders are shipped within 5-7 business days. International orders may take 10-14 business days depending on the destination. Each saree is handcrafted, so please allow additional time for made-to-order pieces.",
  },
  {
    q: "What is your return policy?",
    a: "We accept returns within 7 days of delivery if the product is unused and in its original condition. Since each saree is handcrafted and unique, we inspect each return carefully. Custom or made-to-order pieces cannot be returned unless defective.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes, we ship to select countries worldwide. International shipping costs are calculated at checkout. Please note that customs duties and taxes may apply based on your country's regulations and are borne by the buyer.",
  },
  {
    q: "Will there be variations between the product shown and what I receive?",
    a: "Yes — and that's the beauty of handloom! Slight variations in color, texture, and pattern are natural characteristics of handcrafted products. No two sarees are exactly alike, which makes each piece truly one-of-a-kind.",
  },
  {
    q: "Do you accept custom orders?",
    a: "Yes, we do! We work directly with our weaver network to create custom pieces based on your preferences — color combinations, border designs, and fabric choices. Please contact us via our contact page or email to discuss your requirements. Custom orders typically take 4-6 weeks.",
  },
  {
    q: "How should I care for my handloom saree?",
    a: "Care instructions vary by fabric type. Generally, we recommend dry cleaning for silk sarees and gentle hand washing for cotton sarees. Always store your sarees in a cool, dry place wrapped in muslin cloth. Avoid direct sunlight and contact with perfumes or deodorants. Specific care instructions are included with each product.",
  },
  {
    q: "What makes handloom sarees different from power loom sarees?",
    a: "Handloom sarees are woven entirely by hand on traditional looms, giving them a unique character and feel. The process is slower and more labor-intensive, resulting in superior breathability, drape, and durability. Each handloom saree has slight irregularities that make it unique — unlike the uniform output of power looms.",
  },
  {
    q: "How does buying a Suka saree help weavers?",
    a: "Every purchase directly supports the weaver who made your saree. We ensure fair compensation, document the weaver's story, and work to create sustainable livelihoods. A portion of our proceeds goes toward weaver welfare initiatives including healthcare access and skill development programs.",
  },
]

export default function FAQPage() {
  return (
    <>
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              FAQ
            </Badge>
            <h1 className="font-heading text-5xl font-bold leading-tight sm:text-6xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Everything you need to know about Suka and our handloom sarees.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Accordion>
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  )
}
