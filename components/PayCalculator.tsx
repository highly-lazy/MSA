'use client'

import { useState } from 'react'
import { DRIVER_PAY, usd } from '@/lib/driverPay'

type Mode = 'solo' | 'team'
type Basis = 'mile' | 'percent'

const WEEKS_PER_MONTH = 52 / 12

// Rough weekly pay before taxes, from miles × rate or gross × percentage.
export default function PayCalculator() {
  const [mode, setMode] = useState<Mode>('solo')
  const [basis, setBasis] = useState<Basis>('mile')
  const [miles, setMiles] = useState(2800)
  const [rate, setRate] = useState<number>(DRIVER_PAY.perMile)
  const [gross, setGross] = useState(14000)
  const [percent, setPercent] = useState<number>(DRIVER_PAY.percentMin)

  const team = mode === 'team'
  const mileMax = team ? 7000 : 3500
  const grossMin = team ? DRIVER_PAY.teamGrossMin : DRIVER_PAY.soloGrossMin
  const grossMax = team ? 30000 : DRIVER_PAY.soloGrossMax

  const switchMode = (m: Mode) => {
    setMode(m)
    setMiles(m === 'team' ? 5500 : 2800)
    setGross(m === 'team' ? 22000 : 14000)
  }

  const weekly = basis === 'mile' ? miles * rate : (gross * percent) / 100
  const perDriver = team ? weekly / 2 : weekly

  const toggle = (on: boolean) =>
    `flex-1 px-4 py-2.5 text-sm font-semibold transition-colors ${on ? 'bg-brand text-white' : 'text-asphalt hover:bg-paper-2'}`

  return (
    <div className="grid gap-8 border-2 border-asphalt bg-white p-6 sm:p-8 lg:grid-cols-2">
      <div className="grid content-start gap-6">
        <div className="grid gap-2">
          <span className="field-label">Driving</span>
          <div className="flex border border-rule" role="group" aria-label="Solo or team">
            <button type="button" className={toggle(!team)} aria-pressed={!team} onClick={() => switchMode('solo')}>Solo</button>
            <button type="button" className={toggle(team)} aria-pressed={team} onClick={() => switchMode('team')}>Team</button>
          </div>
        </div>
        <div className="grid gap-2">
          <span className="field-label">Paid by</span>
          <div className="flex border border-rule" role="group" aria-label="Pay basis">
            <button type="button" className={toggle(basis === 'mile')} aria-pressed={basis === 'mile'} onClick={() => setBasis('mile')}>Per mile</button>
            <button type="button" className={toggle(basis === 'percent')} aria-pressed={basis === 'percent'} onClick={() => setBasis('percent')}>Percentage</button>
          </div>
        </div>

        {basis === 'mile' ? (
          <>
            <label className="grid gap-2">
              <span className="field-label flex justify-between"><span>Miles per week{team ? ' (truck)' : ''}</span><span className="text-asphalt">{miles.toLocaleString('en-US')} mi</span></span>
              <input type="range" min={1000} max={mileMax} step={100} value={miles} onChange={(e) => setMiles(Number(e.target.value))} className="accent-[var(--color-brand)]" />
            </label>
            <label className="grid gap-2">
              <span className="field-label">Rate per mile ($)</span>
              <input
                type="number"
                min={0.3}
                max={1.5}
                step={0.01}
                value={rate}
                onChange={(e) => setRate(Math.max(0, Number(e.target.value) || 0))}
                className="input"
                inputMode="decimal"
              />
            </label>
          </>
        ) : (
          <>
            <label className="grid gap-2">
              <span className="field-label flex justify-between"><span>Weekly truck gross</span><span className="text-asphalt">{usd(gross)}</span></span>
              <input type="range" min={grossMin} max={grossMax} step={500} value={gross} onChange={(e) => setGross(Number(e.target.value))} className="accent-[var(--color-brand)]" />
            </label>
            <div className="grid gap-2">
              <span className="field-label">Your percentage (by experience)</span>
              <div className="flex border border-rule" role="group" aria-label="Percentage">
                {Array.from({ length: DRIVER_PAY.percentMax - DRIVER_PAY.percentMin + 1 }, (_, i) => DRIVER_PAY.percentMin + i).map((p) => (
                  <button key={p} type="button" className={toggle(percent === p)} aria-pressed={percent === p} onClick={() => setPercent(p)}>{p}%</button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      <div className="on-dark grid content-between gap-6 bg-asphalt p-6 text-paper sm:p-8" aria-live="polite">
        <div>
          <p className="label text-sky">{team ? 'Estimated pay per driver' : 'Estimated pay'}</p>
          <p className="mt-2 font-display text-6xl font-extrabold leading-none sm:text-7xl">{usd(perDriver)}</p>
          <p className="mt-1 text-paper/70">per week</p>
        </div>
        <dl className="grid grid-cols-2 gap-4 border-t border-rule-dark pt-5">
          <div><dt className="label text-concrete-light">Per month</dt><dd className="text-xl font-semibold">{usd(perDriver * WEEKS_PER_MONTH)}</dd></div>
          <div><dt className="label text-concrete-light">Per year</dt><dd className="text-xl font-semibold">{usd(perDriver * 52)}</dd></div>
          {team && <div className="col-span-2"><dt className="label text-concrete-light">Truck total, split 50/50</dt><dd className="text-xl font-semibold">{usd(weekly)} / week</dd></div>}
        </dl>
        <p className="text-xs text-paper/60">Estimate before taxes and deductions. Real pay depends on the loads you run; dispatch confirms your rate when you start.</p>
      </div>
    </div>
  )
}
