#!/usr/bin/env node
/*
 * Draws stand-in plates for the photographs the design calls for.
 *
 * The real images live in the Claude Design project ("Carlos Loja - Portfolio",
 * uploads/) and are not in this repo. These placeholders hold the exact
 * intrinsic sizes the content registry declares, so the layout is correct and
 * swapping in a real photograph is a straight file overwrite.
 *
 *   node scripts/generate-image-placeholders.mjs
 *
 * See docs/design-import.md for which upload maps to which path.
 */
import { mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

/** Matches the night ground and accent ramp in styles/tokens.css. */
const GROUND = '#0f1319'
const GRID = '#1d2d3d'
const MARK = '#2c455d'

const PLATES = [
  { path: 'public/images/space-apps/stage-flag.jpg', width: 1600, height: 1200 },
  { path: 'public/images/space-apps/best-storytelling.jpg', width: 1600, height: 1200 },
  { path: 'public/images/space-apps/nasa-insignia.jpg', width: 1600, height: 1200 },
  { path: 'public/images/community/build-with-ai-cuenca-2026.jpg', width: 2400, height: 900 },
  { path: 'public/images/community/gdg-auditorium.jpg', width: 1600, height: 1067 },
  { path: 'public/images/community/devfest-organizers.jpg', width: 1600, height: 1067 },
]

function plateSvg(width, height) {
  const step = Math.round(Math.min(width, height) / 12)
  const lines = []

  for (let x = step; x < width; x += step) {
    lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${height}" />`)
  }
  for (let y = step; y < height; y += step) {
    lines.push(`<line x1="0" y1="${y}" x2="${width}" y2="${y}" />`)
  }

  const inset = Math.round(step * 0.75)
  const arm = Math.round(step * 0.5)
  const corners = [
    [inset, inset],
    [width - inset, inset],
    [inset, height - inset],
    [width - inset, height - inset],
  ]
    .map(
      ([x, y]) =>
        `<line x1="${x - arm}" y1="${y}" x2="${x + arm}" y2="${y}" />` +
        `<line x1="${x}" y1="${y - arm}" x2="${x}" y2="${y + arm}" />`,
    )
    .join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="${GROUND}" />
  <g stroke="${GRID}" stroke-width="2">${lines.join('')}</g>
  <g stroke="${MARK}" stroke-width="4">
    <line x1="0" y1="0" x2="${width}" y2="${height}" />
    <line x1="${width}" y1="0" x2="0" y2="${height}" />
    ${corners}
  </g>
  <rect x="${inset}" y="${inset}" width="${width - inset * 2}" height="${height - inset * 2}"
        fill="none" stroke="${MARK}" stroke-width="4" />
</svg>`
}

async function main() {
  for (const plate of PLATES) {
    const target = resolve(ROOT, plate.path)
    await mkdir(dirname(target), { recursive: true })
    await sharp(Buffer.from(plateSvg(plate.width, plate.height)))
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(target)
    console.log(`wrote ${plate.path} (${plate.width}x${plate.height})`)
  }
}

await main()
