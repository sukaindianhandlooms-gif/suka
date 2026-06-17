import Link from "next/link"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ChevronLeft } from "lucide-react"
import { AddToCartButton } from "@/components/shop/add-to-cart-button"
import type { Metadata } from "next"

const products: Record<string, {
  name: string
  region: string
  technique: string
  category: string
  story: string
  impact: string
  care: string[]
  weaver: string
  daysToMake: string
  price: number
}> = {
  "benarasi-silk": {
    name: "Benarasi Silk Saree",
    region: "Varanasi, Uttar Pradesh",
    technique: "Kadhwa & Cutwork",
    category: "Silk",
    story: "Woven on traditional handlooms by master artisans in the ancient city of Varanasi, each Benarasi silk saree is a masterpiece of intricate craftsmanship. The Kadhwa technique involves individually knotting each motif, creating raised patterns that shimmer with every movement. These sarees have adorned brides for centuries, carrying the weight of tradition and celebration.",
    impact: "Your purchase supports weaver families in the Varanasi cluster who have preserved this 400-year-old weaving tradition. It helps provide stable income, access to healthcare, and education for the next generation of artisans.",
    care: ["Dry clean only", "Store in a muslin cloth", "Keep away from perfumes directly", "Avoid prolonged exposure to sunlight"],
    weaver: "Mohammad Shafi Ansari (4th generation weaver)",
    daysToMake: "45-60 days",
    price: 45000,
  },
  "pochampally-ikat": {
    name: "Pochampally Ikat Saree",
    region: "Pochampally, Telangana",
    technique: "Ikat",
    category: "Silk",
    story: "The geometric precision of Pochampally ikat is achieved through a painstaking process. The yarn is dyed first in intricate patterns before it even touches the loom. The weaver aligns each thread with mathematical accuracy to create the final design — a true testament to the skill of Telangana's artisans.",
    impact: "Your purchase helps sustain the ikat weaving community of Pochampally, a cluster that received a GI tag for its unique craft. It supports fair wages and the preservation of this 500-year-old technique.",
    care: ["Dry clean recommended", "Hand wash in cold water with mild detergent", "Dry in shade", "Iron while slightly damp"],
    weaver: "Smt. Lakshmi Devi (20 years of ikat weaving experience)",
    daysToMake: "30-45 days",
    price: 35000,
  },
  "kalamkari": {
    name: "Kalamkari Saree",
    region: "Pedana, Andhra Pradesh",
    technique: "Kalamkari",
    category: "Cotton",
    story: "Each Kalamkari saree begins as a blank canvas. Using a bamboo pen (kalam) and natural dyes sourced from plants, roots, and minerals, the artist hand-paints intricate motifs inspired by mythology, nature, and daily life. Every saree is a unique work of art that can take weeks to complete.",
    impact: "Buying a Kalamkari saree directly supports the traditional hand-painting artists of Pedana. It helps keep alive a craft that requires years of apprenticeship and dedication.",
    care: ["Hand wash in cold water", "Use mild natural detergent", "Do not bleach", "Dry in shade, iron on medium heat"],
    weaver: "Sri Venkatesh (Kalamkari artist, 3rd generation)",
    daysToMake: "20-40 days",
    price: 28000,
  },
  "muga-silk": {
    name: "Muga Silk Saree",
    region: "Assam",
    technique: "Muga Weaving",
    category: "Silk",
    story: "Muga silk is the pride of Assam — a golden-hued natural fiber produced only by the silkworms of this region. The saree has a natural sheen that deepens with age, making it a treasured heirloom. The weaving tradition dates back to the Ahom kingdom and is deeply intertwined with Assamese culture.",
    impact: "Your purchase supports Assamese weaver cooperatives working to preserve the endangered Muga silk tradition. It helps sustain the entire ecosystem — from sericulture to weaving — across rural Assam.",
    care: ["Dry clean only", "Avoid exposure to harsh sunlight", "Store in a cool, dry place", "Do not use chemical detergents"],
    weaver: "Smt. Mamoni Das (Master weaver from Sualkuchi)",
    daysToMake: "30-50 days",
    price: 55000,
  },
  "dharamavaram-silk": {
    name: "Dharamavaram Silk Saree",
    region: "Dharamavaram, Andhra Pradesh",
    technique: "Dharamavaram Weave",
    category: "Silk",
    story: "Known for their stunning contrast borders and rich pallu designs, Dharamavaram silk sarees often feature temple-inspired motifs and intricate zari work. The weaving technique, passed down through generations, creates sarees that are both regal and comfortable.",
    impact: "Your purchase directly supports the weaving community of Dharamavaram, one of Andhra Pradesh's most renowned handloom clusters.",
    care: ["Dry clean recommended", "Store wrapped in soft cloth", "Avoid contact with rough surfaces", "Keep away from moisture"],
    weaver: "Sri Narasimha Rao (Weaver with 25 years of experience)",
    daysToMake: "25-40 days",
    price: 32000,
  },
  "tussar-silk": {
    name: "Tussar Silk Saree",
    region: "Bhagalpur, Bihar",
    technique: "Tussar Weaving",
    category: "Silk",
    story: "Tussar silk, also known as 'wild silk,' has a distinctive textured appearance and a natural golden-brown hue. Sourced from the cocoons of silkworms that feed on local forest trees, each saree carries the warmth of Bihar's Bhagalpur region — famous for its silk since ancient times.",
    impact: "Your purchase supports the Bhagalpur silk cluster, providing sustainable livelihoods for thousands of weavers in one of India's most economically challenged regions.",
    care: ["Dry clean preferred", "Hand wash in lukewarm water", "Use silk-friendly detergent", "Dry in shade, iron on low heat"],
    weaver: "Smt. Shanti Devi (Weaver from Bhagalpur silk cluster)",
    daysToMake: "20-35 days",
    price: 25000,
  },
  "gollabama": {
    name: "Gollabama Saree",
    region: "Siddipet, Telangana",
    technique: "Gollabama Weave",
    category: "Cotton",
    story: "Gollabama is a distinctive geometric weave from Siddipet, featuring bold patterns that have been woven for generations. The name itself comes from a traditional Telangana folk design, and each saree reflects the rich cultural identity of the region.",
    impact: "Your purchase supports the weaver families of Siddipet, helping preserve a unique weaving tradition that might otherwise fade away.",
    care: ["Hand wash in cold water", "Mild detergent only", "Dry in shade", "Iron on medium heat"],
    weaver: "Sri Mallesh (Traditional Gollabama weaver)",
    daysToMake: "15-25 days",
    price: 18000,
  },
  "cotton-handloom": {
    name: "Cotton Handloom Saree",
    region: "Various, India",
    technique: "Various",
    category: "Cotton",
    story: "The humble cotton handloom saree is the backbone of Indian textile heritage. From the fine cottons of Bengal to the robust weaves of Maharashtra, each region brings its own character. Light, breathable, and effortlessly elegant — it is the choice of the discerning woman who values comfort and tradition.",
    impact: "Your purchase supports cotton handloom weavers across India, ensuring that this essential craft continues to provide livelihoods to millions of rural artisans.",
    care: ["Machine wash in gentle cycle", "Use mild detergent", "Dry in shade", "Iron on high heat for best results"],
    weaver: "Various master weavers across India",
    daysToMake: "10-20 days",
    price: 12000,
  },
}

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Metadata {
  return {
    title: "Product — SUKA",
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = products[slug]

  if (!product) {
    notFound()
  }

  return (
    <>
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/shop"
            className="mb-8 flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ChevronLeft className="size-4" />
            Back to Collections
          </Link>

          <div className="grid gap-12 lg:grid-cols-2">
            <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-secondary/20 via-accent/10 to-primary/5" />

            <div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">{product.category}</Badge>
                <Badge variant="outline">{product.technique}</Badge>
              </div>
              <h1 className="mt-4 font-heading text-4xl font-bold sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {product.region}
              </p>

              <p className="mt-4 font-heading text-3xl font-bold text-secondary">
                ₹{product.price.toLocaleString()}
              </p>

              <p className="mt-6 text-muted-foreground leading-relaxed">
                {product.story}
              </p>

              <Separator className="my-8" />

              <div>
                <h3 className="font-heading text-lg font-semibold">
                  Product Details
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Weaver</dt>
                    <dd className="font-medium">{product.weaver}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Time to weave</dt>
                    <dd className="font-medium">{product.daysToMake}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Technique</dt>
                    <dd className="font-medium">{product.technique}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Region</dt>
                    <dd className="font-medium">{product.region}</dd>
                  </div>
                </dl>
              </div>

              <Separator className="my-8" />

              <div className="rounded-xl bg-secondary/10 p-5">
                <h3 className="font-heading text-lg font-semibold">
                  Impact of Your Purchase
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {product.impact}
                </p>
              </div>

              <Separator className="my-8" />

              <div>
                <h3 className="font-heading text-lg font-semibold">
                  Care Instructions
                </h3>
                <ul className="mt-3 space-y-2">
                  {product.care.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="size-1.5 rounded-full bg-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <AddToCartButton
                variantId={slug}
                productId={slug}
                handle={slug}
                title={product.name}
                variantTitle="Default"
                image=""
                price={product.price}
                currency="INR"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
