import { describe, expect, it } from 'vitest'
import { QUALITY } from '../src/config/gameConfig'
import type { DeviceInfo } from '../src/platform/DeviceDetector'
import { selectQuality } from '../src/rendering/createRenderer'

const device = (kind: DeviceInfo['kind']): DeviceInfo => ({
  kind,
  confidence: 'high',
  touch: kind !== 'desktop',
})

describe('render quality policy', () => {
  it('uses the reduced preset on phones', () => {
    expect(selectQuality(device('mobile'))).toBe(QUALITY.low)
  })

  it('uses the full preset on tablets and desktops', () => {
    expect(selectQuality(device('tablet'))).toBe(QUALITY.high)
    expect(selectQuality(device('desktop'))).toBe(QUALITY.high)
  })
})
