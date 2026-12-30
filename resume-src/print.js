// Regenerate public/Ronric-Manguiat-Resume.pdf from resume.html:
//   node resume-src/print.js   (needs puppeteer-core + Chrome)
const puppeteer = require("puppeteer-core");
const path = require("path");
(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: "new",
  });
  const p = await browser.newPage();
  await p.goto("file://" + path.join(__dirname, "resume.html"), { waitUntil: "networkidle0" });
  await p.pdf({
    path: path.join(__dirname, "..", "public", "Ronric-Manguiat-Resume.pdf"),
    format: "A4", printBackground: true,
    margin: { top: "0", bottom: "0", left: "0", right: "0" },
  });
  await browser.close();
  console.log("pdf written to public/");
})().catch((e) => { console.error(e); process.exit(1); });
