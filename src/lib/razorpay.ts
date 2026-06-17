import { createHmac } from "crypto"

let _razorpay: any = null

function getRazorpay() {
  if (!_razorpay) {
    const Razorpay = require("razorpay") as any
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
    const keySecret = process.env.RAZORPAY_KEY_SECRET

    if (!keyId || !keySecret) {
      throw new Error(
        "Razorpay credentials not configured. " +
        "Set NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local"
      )
    }

    _razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    })
  }
  return _razorpay
}

export interface RazorpayOrderParams {
  amount: number
  currency?: string
  receipt?: string
  notes?: Record<string, string>
}

export async function createRazorpayOrder(params: RazorpayOrderParams) {
  const razorpay = getRazorpay()
  const order = await razorpay.orders.create({
    amount: params.amount,
    currency: params.currency || "INR",
    receipt: params.receipt,
    notes: params.notes,
  })
  return order
}

export function verifyPaymentSignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  const keySecret = process.env.RAZORPAY_KEY_SECRET
  if (!keySecret) return false

  const expectedSignature = createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex")

  return expectedSignature === signature
}
