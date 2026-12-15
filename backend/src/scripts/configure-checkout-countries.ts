import { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils"
import { updateRegionsWorkflow, updateServiceZonesWorkflow } from "@medusajs/medusa/core-flows"

// Additive, restart-safe setup scoped to Pip Garden's production project.
const PROJECT_ID = "305976c2-d96e-47da-8ba5-9342c0d317c7"
const REGION_ID = "reg_01M4X0FBRWTEZK6VAKF2CFJNEE"
export const CHECKOUT_COUNTRIES = [
  "al", "ad", "at", "be", "ba", "bg", "hr", "cy", "cz", "dk",
  "ee", "fi", "fr", "de", "gr", "hu", "is", "ie", "it", "lv",
  "li", "lt", "lu", "mt", "md", "mc", "me", "nl", "mk", "no",
  "pl", "pt", "ro", "sm", "rs", "sk", "si", "es", "se", "ch",
  "ua", "gb", "va", "ge", "am", "az", "by", "ru", "xk",
  "us", "ca", "au", "nz", "jp", "kr", "sg", "ae", "sa",
]

export default async function configureCheckoutCountries({ container }: ExecArgs) {
  if (process.env.RAILWAY_PROJECT_ID !== PROJECT_ID) return
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const regions = container.resolve(Modules.REGION)
  const fulfillment = container.resolve(Modules.FULFILLMENT)
  const region = await regions.retrieveRegion(REGION_ID, { relations: ["countries"] })
  if (region.currency_code !== "eur") throw new Error("Unexpected checkout region currency")
  const countryRecords = await regions.listCountries({}, { take: 300 })
  const available = new Map(countryRecords.map((c) => [c.iso_2, c]))
  const requested = CHECKOUT_COUNTRIES.filter((code) => {
    const country = available.get(code)
    // Never steal a country already assigned to another region.
    return country && (!country.region_id || country.region_id === REGION_ID)
  })
  const countries = Array.from(new Set([
    ...(region.countries ?? []).map((c) => c.iso_2),
    ...requested,
  ])).sort()
  const zones = await fulfillment.listServiceZones(
    { name: "Europe" },
    { relations: ["geo_zones", "shipping_options"] }
  )
  const shippingZones = zones.filter((zone) => zone.shipping_options?.length &&
    zone.geo_zones?.some((geo) => geo.type === "country" && geo.country_code === "de"))
  if (!shippingZones.length) throw new Error("Existing Europe shipping zone not found")

  // Reuse existing shipping options and prices; preserve every existing geo zone.
  for (const zone of shippingZones) {
    const existing = new Set(zone.geo_zones
      .filter((geo) => geo.type === "country").map((geo) => geo.country_code))
    const missing = countries.filter((code) => !existing.has(code))
    if (missing.length) {
      await updateServiceZonesWorkflow(container).run({
        input: {
          selector: { id: zone.id },
          update: {
            geo_zones: [
              ...zone.geo_zones.map((geo) => ({ id: geo.id })),
              ...missing.map((country_code) => ({ type: "country" as const, country_code })),
            ],
          },
        },
      })
    }
  }
  if (countries.length !== region.countries.length) {
    await updateRegionsWorkflow(container).run({
      input: { selector: { id: region.id }, update: { countries } },
    })
  }
  const skipped = CHECKOUT_COUNTRIES.filter((code) => !countries.includes(code))
  logger.info("[Pip Garden checkout] Countries ready: " + countries.join(", ") +
    (skipped.length ? "; unavailable/already assigned: " + skipped.join(", ") : ""))
}
