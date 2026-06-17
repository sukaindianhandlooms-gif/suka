import { Badge } from "@/components/ui/badge"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Shipping Policy — SUKA",
}

export default function ShippingPage() {
  return (
    <>
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              Legal
            </Badge>
            <h1 className="font-heading text-5xl font-bold leading-tight sm:text-6xl">
              Shipping Policy
            </h1>
            <div className="mt-12 space-y-6 text-muted-foreground leading-relaxed">
              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Domestic Delivery Timelines
              </h2>
              <p>
                We ship to all major cities and towns across India. Standard
                delivery takes 5-7 business days from the date of dispatch.
                Express shipping is available at an additional cost — please
                contact us for details.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                International Delivery Timelines
              </h2>
              <p>
                International orders typically take 10-14 business days for
                delivery, depending on the destination country and customs
                clearance. Shipping costs are calculated at checkout and vary
                based on weight and destination.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Shipping Partners
              </h2>
              <p>
                We partner with reliable courier services including India Post,
                Delhivery, and DHL for domestic and international shipments. A
                tracking number will be provided once your order is dispatched.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Delays for Handmade Products
              </h2>
              <p>
                Since our products are handcrafted, please allow 2-3 additional
                business days for order processing. Made-to-order pieces may
                require 4-6 weeks. We will keep you informed about the status of
                your order throughout the process.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Customs & Duties
              </h2>
              <p>
                International customers are responsible for any customs duties,
                import taxes, or brokerage fees that may apply in their country.
                SUKA is not responsible for delays caused by customs clearance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
