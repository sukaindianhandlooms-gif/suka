import { NextResponse } from "next/server"
import { createRazorpayOrder } from "@/lib/razorpay"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { amount, currency, receipt, notes } = body

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: "Invalid amount" },
        { status: 400 }
      )
    }

    const order = await createRazorpayOrder({
      amount: Math.round(amount * 100),
      currency: currency || "INR",
      receipt: receipt || `receipt_${Date.now()}`,
      notes,
    })

    return NextResponse.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      status: order.status,
    })
  } catch (error) {
    console.error("Failed to create Razorpay order:", error)
    return NextResponse.json(
      { error: "Failed to create payment order" },
      { status: 500 }
    )
  }
}
