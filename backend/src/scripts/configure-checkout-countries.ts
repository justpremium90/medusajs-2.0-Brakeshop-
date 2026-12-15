import { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils"
import { updateRegionsWorkflow } from "@medusajs/medusa/core-flows"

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
  const skipped = CHECKOUT_COUNTRIES.filter((code) => !countries.includes(code))
  logger.info("[Pip Garden checkout] TRY countries ready: " + countries.join(", ") +
    (skipped.length ? "; unavailable/already assigned: " + skipped.join(", ") : ""))
}
