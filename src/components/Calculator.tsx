import { useMemo, useState } from 'react'
import {
  DEFAULT_UNITS,
  MAX_UNITS,
  MIN_UNITS,
  UNIT_PRICE,
  estimatePayout,
  formatUsd,
  properties,
  type PropertyId,
} from '../data'

type CalculatorProps = {
  propertyId: PropertyId
  onPropertyChange: (id: PropertyId) => void
}

export function Calculator({ propertyId, onPropertyChange }: CalculatorProps) {
  const [units, setUnits] = useState(DEFAULT_UNITS)
  const property = properties[propertyId]
  const figures = useMemo(
    () => estimatePayout(units, property.yieldPct),
    [units, property.yieldPct],
  )

  return (
    <section className="section" id="calculator" aria-labelledby="calculator-title">
      <div className="wrap calculator-layout">
        <div>
          <p className="section-kicker">Share economics</p>
          <h2 className="section-title" id="calculator-title">
            Estimate a holding
          </h2>
          <p className="prose" style={{ marginTop: '1.1rem' }}>
            Choose a sanctuary and a unit count. Each unit is {formatUsd(UNIT_PRICE)}. Figures
            below are illustrative projections based on the stated estimated net yields, not a
            promise of future distributions.
          </p>
        </div>

        <div className="calc-panel">
          <div className="field">
            <span className="field-label" id="calc-property-label">
              Sanctuary
            </span>
            <div className="segmented" role="group" aria-labelledby="calc-property-label">
              <button
                type="button"
                className="property-switch"
                aria-pressed={propertyId === 'alpine'}
                onClick={() => onPropertyChange('alpine')}
              >
                Alpine Meadow, 8.4% est. net
              </button>
              <button
                type="button"
                className="property-switch"
                aria-pressed={propertyId === 'cliff'}
                onClick={() => onPropertyChange('cliff')}
              >
                Ocean Cliff, 9.1% est. net
              </button>
            </div>
          </div>

          <div className="field">
            <div className="range-row">
              <label htmlFor="unit-range">Units</label>
              <span className="mono">
                {units} {units === 1 ? 'unit' : 'units'}, {formatUsd(figures.investment)}
              </span>
            </div>
            <input
              id="unit-range"
              type="range"
              min={MIN_UNITS}
              max={MAX_UNITS}
              value={units}
              onChange={(event) => setUnits(Number(event.target.value))}
            />
            <p className="subtle">Select between {MIN_UNITS} and {MAX_UNITS} units.</p>
          </div>

          <div className="payout-grid">
            <div>
              <div className="stat-label">Total investment</div>
              <strong>{formatUsd(figures.investment)}</strong>
            </div>
            <div>
              <div className="stat-label">Illustrative quarterly</div>
              <strong>{formatUsd(figures.quarterly, 2)}</strong>
            </div>
            <div>
              <div className="stat-label">Illustrative annual</div>
              <strong className="stat-value accent">{formatUsd(figures.annual, 2)}</strong>
            </div>
          </div>

          <p className="disclosure">
            Illustrative estimate only. Quarterly and annual figures apply the selected
            sanctuary&apos;s stated estimated net yield to the chosen unit count. Actual
            distributions depend on operating receipts, costs, and the terms of the property SPV.
          </p>
        </div>
      </div>
    </section>
  )
}
