'use client'

import { useEffect } from 'react'
import { captureAttribution } from '@/lib/tracking'

export default function Attribution() {
  useEffect(captureAttribution, [])
  return null
}
