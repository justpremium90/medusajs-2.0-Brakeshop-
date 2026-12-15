import { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils"
import { updateRegionsWorkflow, createShippingOptionsWorkflow, linkSalesChannelsToStockLocationWorkflow, updateServiceZonesWorkflow } from "@medusajs/medusa/core-flows"

// Additive, restart-safe setup scoped to Pip Garden's production project.
const PROJECT_ID = "305976c2-d96e-47da-8ba5-9342c0d317c7"
const REGION_ID = "reg_01M55AWSBWR72M4MWJJ59FWKAC"
const LEGACY_EUROPE_ID = "reg_01M4X0FBRWTEZK6VAKF2CFJNEE"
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
  const allRegions = await regions.listRegions({}, { relations: ["countries"], take: 100 })
  const region = allRegions.find((entry) => entry.id === REGION_ID)
  if (!region || region.currency_code !== "try") throw new Error("TRY sales region not found")
  const countryRecords = await regions.listCountries({}, { take: 300 })
  const available = new Set(countryRecords.map((country) => country.iso_2))
  const owners = new Map<string, string>()
  allRegions.forEach((entry) => entry.countries?.forEach((country) => {
    owners.set(country.iso_2, entry.id)
  }))
  const requested = CHECKOUT_COUNTRIES.filter((code) => {
    const owner = owners.get(code)
    return available.has(code) && (!owner || owner === REGION_ID || owner === LEGACY_EUROPE_ID)
  })
  const countries = Array.from(new Set([
    ...(region.countries ?? []).map((country) => country.iso_2),
    ...requested,
  ])).sort()
  const legacy = allRegions.find((entry) => entry.id === LEGACY_EUROPE_ID)
  const legacyCountries = (legacy?.countries ?? []).map((country) => country.iso_2)
  const remainingLegacy = legacyCountries.filter((code) => !requested.includes(code))
  const mustMoveLegacy = legacy && remainingLegacy.length !== legacyCountries.length
  if (mustMoveLegacy) {
    await updateRegionsWorkflow(container).run({
      input: { selector: { id: legacy.id }, update: { countries: remainingLegacy } },
    })
  }
  try {
    if (countries.length !== region.countries.length) {
      await updateRegionsWorkflow(container).run({
        input: { selector: { id: region.id }, update: { countries } },
      })
    }
  } catch (error) {
    if (mustMoveLegacy) {
      await updateRegionsWorkflow(container).run({
        input: { selector: { id: legacy.id }, update: { countries: legacyCountries } },
      })
    }
    throw error
  }

  const fulfillment = container.resolve(Modules.FULFILLMENT)
  const stores = container.resolve(Modules.STORE)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const link = container.resolve(ContainerRegistrationKeys.LINK)
  const [store] = await stores.listStores()
  const salesChannelId = process.env.GARDEN_SALES_CHANNEL_ID || store?.default_sales_channel_id
  if (!salesChannelId) throw new Error("Sales channel not found")
  const { data: locations } = await query.graph({
    entity: "stock_location",
    fields: ["id", "fulfillment_providers.id", "fulfillment_sets.id", "sales_channels.id"],
  })
  const location = locations.find((entry) => entry.id === store.default_location_id) ||
    locations.find((entry) => entry.sales_channels?.some((channel) => channel.id === salesChannelId)) ||
    locations[0]
  if (!location) throw new Error("Stock location not found")
  if (!location.sales_channels?.some((channel) => channel.id === salesChannelId)) {
    await linkSalesChannelsToStockLocationWorkflow(container).run({
      input: { id: location.id, add: [salesChannelId] },
    })
  }
  if (!location.fulfillment_providers?.some((provider) => provider.id === "manual_manual")) {
    await link.create({
      [Modules.STOCK_LOCATION]: { stock_location_id: location.id },
      [Modules.FULFILLMENT]: { fulfillment_provider_id: "manual_manual" },
    })
  }
  const setName = "Pip Garden international delivery"
  const [existingSet] = await fulfillment.listFulfillmentSets(
    { name: setName }, { relations: ["service_zones", "service_zones.geo_zones"] }
  )
  const set = existingSet || await fulfillment.createFulfillmentSets({
    name: setName,
    type: "shipping",
    service_zones: [{
      name: "Pip Garden destinations",
      geo_zones: countries.map((country_code) => ({ type: "country" as const, country_code })),
    }],
  })
  if (!location.fulfillment_sets?.some((entry) => entry.id === set.id)) {
    await link.create({
      [Modules.STOCK_LOCATION]: { stock_location_id: location.id },
      [Modules.FULFILLMENT]: { fulfillment_set_id: set.id },
    })
  }
  const zone = set.service_zones[0]
  const covered = new Set((zone.geo_zones ?? []).map((geo) => geo.country_code))
  const missing = countries.filter((code) => !covered.has(code))
  if (existingSet && missing.length) {
    await updateServiceZonesWorkflow(container).run({
      input: {
        selector: { id: zone.id },
        update: {
          geo_zones: [
            ...(zone.geo_zones ?? []).map((geo) => ({ id: geo.id })),
            ...missing.map((country_code) => ({ type: "country" as const, country_code })),
          ],
        },
      },
    })
  }
  const profiles = await fulfillment.listShippingProfiles({}, { take: 100 })
  if (!profiles.length) throw new Error("Shipping profile not found")
  const options = await fulfillment.listShippingOptions(
    {}, { take: 1000 }
  )
  for (const profile of profiles) {
    if (options.some((option) => option.service_zone_id === zone.id &&
      option.shipping_profile_id === profile.id &&
      option.name === "Ücretsiz Kargo")) continue
    await createShippingOptionsWorkflow(container).run({
      input: [{
        name: "Ücretsiz Kargo",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: zone.id,
        shipping_profile_id: profile.id,
        type: {
          label: "Ücretsiz Kargo",
          description: "Desteklenen ülkelere ücretsiz teslimat.",
          code: "pipgarden-free",
        },
        prices: [{ currency_code: "try", amount: 0 }, { region_id: region.id, amount: 0 }],
        rules: [
          { attribute: "enabled_in_store", value: "true", operator: "eq" },
          { attribute: "is_return", value: "false", operator: "eq" },
        ],
      }],
    })
  }
  logger.info("[Pip Garden checkout] Free shipping ready for " + countries.length + " destinations")

  const skipped = CHECKOUT_COUNTRIES.filter((code) => !countries.includes(code))
  logger.info("[Pip Garden checkout] TRY countries ready: " + countries.join(", ") +
    (skipped.length ? "; unavailable/already assigned: " + skipped.join(", ") : ""))
}
