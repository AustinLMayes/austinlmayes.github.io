const os = require("os"), path = require("path")
const { chromium } = require(path.join(os.homedir(), ".npm/_npx/e41f203b7505f1fb/node_modules/playwright"))
const CHROME = path.join(os.homedir(), "Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64",
  "Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing")
const out = path.join(__dirname, "..", "assets/images")

const font = `system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif`

const og = `<body style="margin:0;width:1200px;height:630px;background:#121417;color:#e9eaec;font-family:${font};display:flex;flex-direction:column;justify-content:center;padding:0 96px;box-sizing:border-box">
  <div style="width:72px;height:6px;background:#7cb7f5;border-radius:3px;margin-bottom:40px"></div>
  <div style="font-size:84px;font-weight:700;letter-spacing:-1px">Austin Mayes</div>
  <div style="font-size:40px;color:#a8adb4;margin-top:16px">Backend and Platform Engineer</div>
  <div style="font-size:30px;color:#a8adb4;margin-top:40px">Java · Rust · Kubernetes · Kafka · Spark</div>
  <div style="font-size:30px;color:#121417;background:#7cb7f5;display:inline-block;align-self:flex-start;padding:8px 18px;border-radius:8px;margin-top:40px;font-weight:700">Open to new roles</div>
  <div style="font-size:28px;color:#7cb7f5;margin-top:28px">austinlmayes.com</div>
</body>`

const icon = size => `<body style="margin:0;width:${size}px;height:${size}px;background:#121417;color:#e9eaec;font-family:${font};display:flex;align-items:center;justify-content:center">
  <div style="font-size:${Math.round(size * 0.46)}px;font-weight:700;letter-spacing:-1px">AM</div>
</body>`

;(async () => {
  const browser = await chromium.launch({ executablePath: CHROME })
  const shots = [["og.png", og, 1200, 630], ["apple-touch-icon.png", icon(180), 180, 180]]
  for (const [name, html, width, height] of shots) {
    const page = await browser.newPage({ viewport: { width, height } })
    await page.setContent(html)
    await page.screenshot({ path: path.join(out, name) })
    await page.close()
  }
  await browser.close()
})().catch(e => { console.error(e.message); process.exit(1) })
