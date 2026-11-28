/**
 * Generates src/app/favicon.ico so browsers don't 404 on direct /favicon.ico requests.
 * Run once: npx pnpm@10 run generate:favicon
 */
import { writeFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

const __dirname = dirname(fileURLToPath(import.meta.url))

const SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32">
  <rect width="32" height="32" rx="7" fill="#0B1220"/>
  <path d="M23 7H15A7 7 0 0 0 8 14V18A7 7 0 0 0 15 25H22"
        fill="none" stroke="#E6EBF3" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="23" cy="7" r="3.5" fill="#FF7A45"/>
</svg>`

async function main() {
  const png = await sharp(Buffer.from(SVG, 'utf-8')).png().toBuffer()

  // Minimal ICO wrapper (single 32×32 PNG image)
  const header = Buffer.allocUnsafe(6)
  header.writeUInt16LE(0, 0)  // reserved
  header.writeUInt16LE(1, 2)  // type: ICO
  header.writeUInt16LE(1, 4)  // image count

  const entry = Buffer.allocUnsafe(16)
  entry.writeUInt8(32, 0)           // width
  entry.writeUInt8(32, 1)           // height
  entry.writeUInt8(0, 2)            // palette size
  entry.writeUInt8(0, 3)            // reserved
  entry.writeUInt16LE(1, 4)         // planes
  entry.writeUInt16LE(32, 6)        // bit depth
  entry.writeUInt32LE(png.length, 8) // data length
  entry.writeUInt32LE(22, 12)       // data offset (6 header + 16 entry)

  const ico = Buffer.concat([header, entry, png])
  const dest = resolve(__dirname, '../../src/app/favicon.ico')
  writeFileSync(dest, ico)
  console.log(`favicon.ico written (${ico.length} bytes)`)
}

main().catch((e) => { console.error(e); process.exit(1) })
