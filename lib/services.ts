import { COMPANY, PLACEHOLDERS } from './site'

export type Service = {
  slug: string
  code: string
  name: string
  h1: string
  title: string
  description: string
  /** Omit to show the drawn lane sign instead of a photo. */
  photo?: string
  photoAlt: string
  /** object-position so the truck stays in frame when cropped */
  photoPos?: string
  /** Hero frame shape; '3 / 4' for portrait photos. */
  photoRatio?: string
  /** Caption on the hero photo. */
  photoTag?: string
  lede: string
  points: string[]
  manifest: [string, string][]
  accent?: 'cold'
}

export const SERVICES: Service[] = [
  {
    slug: 'dry-van',
    code: 'DV',
    name: 'Dry Van',
    h1: 'Dry van truckload',
    title: 'Dry Van Truckload Carrier in Pennsylvania',
    description:
      'Asset-based dry van truckload from MSA Transportation Inc. — new trucks and trailers, experienced drivers, round trips and contracted lanes across the 48 contiguous states.',
    photo: 'equip-dryvan.jpg',
    photoTag: 'Unit 999 · 53 ft dry van',
    photoRatio: '3 / 4',
    photoPos: '55% 72%',
    photoAlt: 'MSA Transportation Volvo tractor, unit 999, with dry van trailer MSA3026',
    lede: 'Full truckload dry freight on our own trucks and trailers, run by drivers with years behind the wheel.',
    points: [
      'Full truckload, one shipper per trailer',
      'New 53 ft dry van trailers',
      'Spot loads and recurring lanes',
      'Round trips planned from our Fairless Hills, PA yard',
      'Dispatch you can reach by phone',
    ],
    manifest: [
      ['Equipment', 'Dry van trailer'],
      ['Trailer length', '53 ft'],
      ['Load type', 'Full truckload'],
      ['Coverage', COMPANY.coverage],
      ['Booking', 'Spot or contracted lane'],
    ],
  },
  {
    slug: 'reefer',
    code: 'RF',
    name: 'Reefer',
    h1: 'Refrigerated (reefer) truckload',
    title: 'Reefer Trucking — Refrigerated Truckload Carrier',
    description:
      'Temperature-controlled reefer truckload from MSA Transportation Inc. New reefer trailers, experienced drivers and contracted lanes across the lower 48.',
    photo: 'equip-reefer.jpg',
    photoTag: 'Unit 033 · 53 ft reefer',
    photoPos: '42% 60%',
    photoAlt: 'MSA Transportation Volvo tractor, unit 033, with a refrigerated trailer',
    lede: 'Temperature-controlled freight in new reefer trailers. Tell us the set point and we run it to spec.',
    points: [
      'Continuous or cycle mode, set to your bill of lading',
      'New 53 ft reefer trailers',
      'Drivers experienced with temperature-sensitive freight',
      'Recurring lanes with large freight brokers',
    ],
    manifest: [
      ['Equipment', 'Refrigerated trailer'],
      ['Trailer length', '53 ft'],
      ['Temperature range', PLACEHOLDERS.REEFER_RANGE],
      ['Coverage', COMPANY.coverage],
      ['Booking', 'Spot or contracted lane'],
    ],
    accent: 'cold',
  },
  {
    slug: 'power-only',
    code: 'PO',
    name: 'Power Only',
    h1: 'Power only trucking',
    title: 'Power Only Trucking — Tractor and Driver for Your Trailer',
    description:
      'Power only from MSA Transportation Inc.: our tractor and experienced driver pull your preloaded or drop trailer, on spot moves or recurring lanes.',
    photo: 'equip-poweronly.jpg',
    photoTag: 'New Volvo VNL tractor',
    photoRatio: '3 / 4',
    photoPos: '50% 55%',
    photoAlt: 'New Volvo VNL tractor, front view',
    lede: 'Your trailer, our tractor and driver. For preloaded trailers, drop-and-hook programs and trailer repositioning.',
    points: [
      'Preloaded and drop trailers',
      'Trailer pool and repositioning moves',
      'New tractors',
      'Recurring or one-time',
    ],
    manifest: [
      ['Equipment', 'Tractor + driver'],
      ['Trailer', 'Supplied by shipper / broker'],
      ['Coverage', COMPANY.coverage],
      ['Booking', 'Spot or contracted lane'],
    ],
  },
  {
    slug: 'dedicated-lanes',
    code: 'DL',
    name: 'Dedicated Lanes',
    h1: 'Dedicated and contracted lanes',
    title: 'Dedicated Truckload Lanes for Brokers and Shippers',
    description:
      'MSA Transportation Inc. runs dedicated lanes contracted with large freight brokers, plus round trips from Fairless Hills, PA. Dry van, reefer and power only.',
    photoAlt: 'Highway sign: contracted lanes out of Fairless Hills, PA and round trips back',
    lede: 'Most of our work is planned freight: lanes we run again and again for large freight brokers, built around round trips.',
    points: [
      'Lanes contracted with large freight brokers',
      'Round trips that bring trucks and drivers home',
      'The same equipment and dispatch on every load',
      'Dry van, reefer or power only',
    ],
    manifest: [
      ['Model', 'Contracted lanes + round trips'],
      ['Equipment', COMPANY.equipment.join(' / ')],
      ['Base', 'Fairless Hills, PA'],
      ['Coverage', COMPANY.coverage],
    ],
  },
]

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug)
