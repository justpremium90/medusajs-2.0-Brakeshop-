"use client"

import { getCheckoutCountries } from "@lib/data/cart"
import { T } from "@lib/i18n/client"
import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react"

import NativeSelect, {
  NativeSelectProps,
} from "@modules/common/components/native-select"
import { HttpTypes } from "@medusajs/types"

const CountrySelect = forwardRef<
  HTMLSelectElement,
  NativeSelectProps & {
    region?: HttpTypes.StoreRegion
  }
>(({ placeholder = "Country", region, defaultValue, ...props }, ref) => {
  const innerRef = useRef<HTMLSelectElement>(null)
  const [countries, setCountries] = useState(region?.countries ?? [])
  useEffect(() => {
    let active = true
    getCheckoutCountries()
      .then((all) => { if (active && all.length) setCountries(all) })
      .catch(() => { /* Keep the supplied region usable if loading fails. */ })
    return () => { active = false }
  }, [region])

  useImperativeHandle<HTMLSelectElement | null, HTMLSelectElement | null>(
    ref,
    () => innerRef.current
  )

  const countryOptions = useMemo(() => {
    return Array.from(new Map(countries.map((country) => [
      country.iso_2,
      { value: country.iso_2, label: country.display_name ?? country.name ?? country.iso_2 ?? "" },
    ])).values()).sort((a, b) => a.label.localeCompare(b.label))
  }, [countries])

  return (
    <NativeSelect
      ref={innerRef}
      placeholder={placeholder}
      defaultValue={defaultValue}
      {...props}
    >
      {countryOptions?.map(({ value, label }, index) => (
        <option key={index} value={value}>
          <T>{label}</T>
        </option>
      ))}
    </NativeSelect>
  )
})

CountrySelect.displayName = "CountrySelect"

export default CountrySelect
