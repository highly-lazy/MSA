// Driver pay terms, as given by MSA. The Drivers page, the home page and the
// pay calculator all read from here, so change numbers in one place.
export const DRIVER_PAY = {
  /** Cents-per-mile pay, in dollars. */
  perMile: 0.75,
  /** Percentage of the truck's gross, set by experience. */
  percentMin: 27,
  percentMax: 30,
  /** Weekly truck gross MSA plans for. */
  soloGrossMin: 12000,
  soloGrossMax: 17000,
  teamGrossMin: 20000,
} as const

export const PAY_SUMMARY = `$${DRIVER_PAY.perMile.toFixed(2)} per mile or ${DRIVER_PAY.percentMin}–${DRIVER_PAY.percentMax}% of gross`

export const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
