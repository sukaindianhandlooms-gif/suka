import { NextResponse } from "next/server"
import { verifyPaymentSignature } from "@/lib/razorpay"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { orderId, paymentId, signature } = body

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json(
        { error: "Missing payment verification fields" },
        { status: 400 }
      )
    }

    const isValid = verifyPaymentSignature(orderId, paymentId, signature)

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid payment signature" },
        { status: 400 }
      )
    }

    return NextResponse.json({
      verified: true,
      message: "Payment verified successfully",
    })
  } catch (error) {
    console.error("Failed to verify payment:", error)
    return NextResponse.json(
      { error: "Failed to verify payment" },
      { status: 500 }
    )
  }
}
