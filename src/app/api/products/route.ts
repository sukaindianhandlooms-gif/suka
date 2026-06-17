import { NextResponse } from "next/server"
import { getProducts } from "@/lib/shopify"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const first = parseInt(searchParams.get("first") || "50")
    const after = searchParams.get("after") || undefined

    const result = await getProducts(first, after)
    return NextResponse.json(result)
  } catch (error) {
    console.error("Failed to fetch products:", error)
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    )
  }
}
