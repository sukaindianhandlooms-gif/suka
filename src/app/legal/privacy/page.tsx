import { Badge } from "@/components/ui/badge"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy — SUKA",
}

export default function PrivacyPage() {
  return (
    <>
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              Legal
            </Badge>
            <h1 className="font-heading text-5xl font-bold leading-tight sm:text-6xl">
              Privacy Policy
            </h1>
            <div className="mt-12 space-y-6 text-muted-foreground leading-relaxed">
              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Information We Collect
              </h2>
              <p>
                When you make a purchase or attempt to make a purchase through
                our website, we collect certain information from you, including
                your name, billing address, shipping address, payment
                information (credit card numbers, UPI, etc.), email address, and
                phone number.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                How We Use Your Information
              </h2>
              <p>
                We use the information we collect to process your orders,
                communicate with you about your purchases, screen orders for
                potential risk or fraud, and provide you with information or
                advertising relating to our products or services.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Payment Gateways
              </h2>
              <p>
                We use secure third-party payment gateways to process payments.
                Your payment details are encrypted and handled directly by the
                payment processor. We do not store full credit card details on
                our servers.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Marketing & Email Usage
              </h2>
              <p>
                With your consent, we may send you emails about our products,
                new collections, weaver stories, and other updates. You can
                unsubscribe at any time using the link provided in our emails.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Data Protection
              </h2>
              <p>
                We implement a variety of security measures to maintain the
                safety of your personal information when you place an order or
                enter, submit, or access your personal information.
              </p>

              <h2 className="font-heading text-2xl font-semibold text-foreground">
                Your Rights
              </h2>
              <p>
                You have the right to access, correct, or delete your personal
                data at any time. Please contact us at privacy@suka.in for any
                data-related requests.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
