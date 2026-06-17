import { Badge } from "@/components/ui/badge"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Returns & Refunds — SUKA",
}

export default function ReturnsPage() {
  return (
    <>
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              Legal
            </Badge>
            <h1 className="font-heading text-5xl font-bold leading-tight sm:text-6xl">
              Return & Refund Policy
            </h1>
            <div className="mt-12 space-y-6 text-muted-foreground leading-relaxed">
              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Return Eligibility
              </h2>
              <p>
                We accept returns within 7 days of delivery. To be eligible,
                the product must be unused, unworn, and in its original
                condition with all tags attached. Custom or made-to-order pieces
                are not eligible for return unless defective.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Refund Timelines
              </h2>
              <p>
                Once we receive and inspect your return, we will notify you of
                the approval or rejection of your refund. Approved refunds will
                be processed within 7-10 business days and credited to your
                original payment method.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Exchange Policy
              </h2>
              <p>
                We offer exchanges for size or color variations subject to
                availability. Please contact us within 3 days of delivery to
                initiate an exchange. The customer is responsible for return
                shipping costs unless the item is defective.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Damaged Product Handling
              </h2>
              <p>
                If you receive a damaged or defective product, please contact us
                within 48 hours of delivery with photographs of the damage. We
                will arrange a replacement or full refund, including return
                shipping costs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
