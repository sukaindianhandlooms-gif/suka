let _client: ReturnType<typeof createClient> | null = null

function createClient() {
  const { createStorefrontApiClient } = require("@shopify/storefront-api-client") as typeof import("@shopify/storefront-api-client")

  const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN
  const version = process.env.SHOPIFY_API_VERSION || "2024-10"

  if (!domain || !token) {
    throw new Error(
      "Shopify Storefront API credentials not configured. " +
      "Set NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN in .env.local"
    )
  }

  return createStorefrontApiClient({
    storeDomain: domain,
    apiVersion: version,
    privateAccessToken: token,
  })
}

function getClient() {
  if (!_client) {
    _client = createClient()
  }
  return _client
}

const PRODUCTS_QUERY = `
  query Products($first: Int!, $after: String) {
    products(first: $first, after: $after) {
      edges {
        node {
          id
          title
          handle
          description
          availableForSale
          totalInventory
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
            maxVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 5) {
            edges {
              node {
                url
                altText
                width
                height
              }
            }
          }
          variants(first: 1) {
            edges {
              node {
                id
                title
                availableForSale
                price {
                  amount
                  currencyCode
                }
                compareAtPrice {
                  amount
                  currencyCode
                }
              }
            }
          }
          collections(first: 3) {
            edges {
              node {
                id
                title
                handle
              }
            }
          }
        }
        cursor
      }
      pageInfo {
        hasNextPage
      }
    }
  }
`

const PRODUCT_QUERY = `
  query Product($handle: String!) {
    productByHandle(handle: $handle) {
      id
      title
      handle
      description
      descriptionHtml
      availableForSale
      totalInventory
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
        maxVariantPrice {
          amount
          currencyCode
        }
      }
      images(first: 10) {
        edges {
          node {
            url
            altText
            width
            height
          }
        }
      }
      variants(first: 100) {
        edges {
          node {
            id
            title
            availableForSale
            price {
              amount
              currencyCode
            }
            compareAtPrice {
              amount
              currencyCode
            }
            selectedOptions {
              name
              value
            }
          }
        }
      }
      options {
        id
        name
        values
      }
      collections(first: 5) {
        edges {
          node {
            id
            title
            handle
          }
        }
      }
      metafields(first: 10) {
        edges {
          node {
            key
            namespace
            value
            type
          }
        }
      }
    }
  }
`

export interface ShopifyImage {
  url: string
  altText: string | null
  width: number
  height: number
}

export interface ShopifyProduct {
  id: string
  title: string
  handle: string
  description: string
  descriptionHtml?: string
  availableForSale: boolean
  totalInventory: number
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string }
    maxVariantPrice: { amount: string; currencyCode: string }
  }
  images: ShopifyImage[]
  variants: Array<{
    id: string
    title: string
    availableForSale: boolean
    price: { amount: string; currencyCode: string }
    compareAtPrice: { amount: string; currencyCode: string } | null
    selectedOptions?: Array<{ name: string; value: string }>
  }>
  options?: Array<{ id: string; name: string; values: string[] }>
  collections: Array<{ id: string; title: string; handle: string }>
  metafields?: Array<{ key: string; namespace: string; value: string; type: string }>
}

export interface ProductsResponse {
  products: ShopifyProduct[]
  pageInfo: { hasNextPage: boolean }
  cursor: string | null
}

export async function getProducts(first: number = 50, after?: string): Promise<ProductsResponse> {
  const client = getClient()
  const { data } = await client.request(PRODUCTS_QUERY, {
    variables: { first, after },
  })

  const edges = (data as any).products.edges
  const pageInfo = (data as any).products.pageInfo

  const products: ShopifyProduct[] = edges.map((edge: any) => ({
    ...edge.node,
    images: edge.node.images.edges.map((e: any) => e.node),
    variants: edge.node.variants.edges.map((e: any) => e.node),
    collections: edge.node.collections.edges.map((e: any) => e.node),
  }))

  return {
    products,
    pageInfo,
    cursor: edges.length > 0 ? edges[edges.length - 1].cursor : null,
  }
}

export async function getProduct(handle: string): Promise<ShopifyProduct | null> {
  const client = getClient()
  const { data } = await client.request(PRODUCT_QUERY, {
    variables: { handle },
  })

  const product = (data as any).productByHandle
  if (!product) return null

  return {
    ...product,
    images: product.images.edges.map((e: any) => e.node),
    variants: product.variants.edges.map((e: any) => e.node),
    collections: product.collections.edges.map((e: any) => e.node),
    metafields: product.metafields?.edges.map((e: any) => e.node) || [],
  }
}
