import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { LIBRARY_PHOTOS, neighbourPhoto } from './library'

describe('LIBRARY_PHOTOS', () => {
  it('points every entry at a file in public/', () => {
    for (const { src } of LIBRARY_PHOTOS) expect(existsSync(`public${src}`), src).toBe(true)
  })

  it('describes each photo in its own words', () => {
    const alts = LIBRARY_PHOTOS.map(({ alt }) => alt)
    expect(new Set(alts).size).toBe(alts.length)
    for (const alt of alts) expect(alt.length).toBeGreaterThan(10)
  })
})

describe('neighbourPhoto', () => {
  it('moves one photo at a time', () => {
    expect(neighbourPhoto(3, 1, 13)).toBe(4)
    expect(neighbourPhoto(3, -1, 13)).toBe(2)
  })

  it('wraps around at both ends', () => {
    expect(neighbourPhoto(12, 1, 13)).toBe(0)
    expect(neighbourPhoto(0, -1, 13)).toBe(12)
  })
})
