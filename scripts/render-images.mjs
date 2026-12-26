/**
 * Renders the social-preview image and home-screen icon from the HTML
 * templates in this folder using a locally installed Chrome or Edge.
 *
 *   npm run images
 *
 * Set CHROME_PATH to use a specific browser binary.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const publicDir = resolve(here, '../public')

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)

const browser = candidates.find((p) => existsSync(p))
if (!browser) {
  console.error('No Chrome/Edge found. Set CHROME_PATH to a Chromium-based browser binary.')
  process.exit(1)
}

const jobs = [
  { template: 'og-image.html', out: 'og-image.png', size: '1200,630' },
  { template: 'apple-touch-icon.html', out: 'apple-touch-icon.png', size: '180,180' },
]

// A throwaway profile keeps headless runs isolated from the user's browser profile.
const profile = mkdtempSync(join(tmpdir(), 'og-render-'))
try {
  for (const { template, out, size } of jobs) {
    const target = join(publicDir, out)
    execFileSync(
      browser,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--default-background-color=00000000',
        '--allow-file-access-from-files',
        '--virtual-time-budget=3000',
        `--user-data-dir=${profile}`,
        `--window-size=${size}`,
        `--screenshot=${target}`,
        pathToFileURL(join(here, template)).href,
      ],
      { stdio: 'ignore' },
    )
    console.log(`✓ ${out}`)
  }
} finally {
  rmSync(profile, { recursive: true, force: true })
}
