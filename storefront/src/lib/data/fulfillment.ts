import { sdk } from "@lib/config"
import { HttpTypes } from "@medusajs/types"
import { cache } from "react"

// See the note in regions.ts for why this is a client.fetch call rather than
// the sdk.store.* helper.
export const listCartShippingMethods = cache(async function (cartId: string) {
  return sdk.client
    .fetch<HttpTypes.StoreShippingOptionListResponse>(
      "/store/shipping-options",
      {
        method: "GET",
        query: { cart_id: cartId },
        cache: "no-store",
      }
    )
    .then(({ shipping_options }) =>
      shipping_options.filter((option) =>
        option.price_type === "calculated" ||
        ("amount" in option && typeof option.amount === "number")
      )
    )
    .catch(() => {
      return null
    })
})
