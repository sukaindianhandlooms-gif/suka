import { Badge } from "@/components/ui/badge"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms & Conditions — SUKA",
}

export default function TermsPage() {
  return (
    <>
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              Legal
            </Badge>
            <h1 className="font-heading text-5xl font-bold leading-tight sm:text-6xl">
              Terms & Conditions
            </h1>
            <div className="mt-12 space-y-6 text-muted-foreground leading-relaxed">
              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Purchase Terms
              </h2>
              <p>
                By placing an order with SUKA, you agree to purchase the
                selected products in accordance with these terms. All orders are
                subject to availability and confirmation of the order price.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Pricing & Availability
              </h2>
              <p>
                Prices are listed in Indian Rupees (INR) and are inclusive of
                applicable taxes. We reserve the right to modify prices at any
                time without prior notice. Product availability is subject to
                change based on stock and production cycles.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Intellectual Property
              </h2>
              <p>
                All content on this website — including text, images, designs,
                logos, and product descriptions — is the intellectual property
                of SUKA. Reproduction, distribution, or unauthorized use of any
                content is strictly prohibited.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Order Cancellation
              </h2>
              <p>
                Orders can be cancelled within 24 hours of placement at no
                charge. After 24 hours, cancellation may be subject to a
                processing fee. Custom and made-to-order pieces cannot be
                cancelled once production has begun.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Product Variations
              </h2>
              <p>
                As all our products are handcrafted, slight variations in color,
                pattern, and texture are natural and should be celebrated. These
                variations do not constitute defects and are not grounds for
                return or exchange.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
