import puppeteer from 'puppeteer';
import { PDFDocument } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

const targetLesson = process.argv[2]; 

if (!targetLesson) {
  console.error("❌ Error: Missing lesson name.");
  console.error("👉 Usage: node capture.js [FilenameWithoutExtension]");
  process.exit(1);
}

const URL = `http://localhost:5173/?lesson=${targetLesson}`;
const OUTPUT_DIR = 'output';
const OUTPUT_PATH = path.join(OUTPUT_DIR, `${targetLesson}.pdf`);

(async () => {
  console.log(`📸 Starting capture for lesson: "${targetLesson}"`);
  
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  try {
    console.log(`   Loading ${URL}...`);
    await page.goto(URL, { waitUntil: 'networkidle0', timeout: 15000 });

    // --- CRITICAL FIX: WAIT FOR THE LESSON TO LOAD ---
    // We wait up to 5 seconds for the "Next" button to appear.
    // If it doesn't appear, it means the lesson name is wrong or the file didn't load.
    try {
        console.log("   Waiting for lesson to mount...");
        await page.waitForSelector('button:has(.lucide-chevron-right)', { timeout: 5000 });
    } catch (e) {
        console.error("❌ Error: Lesson failed to load. Is the filename correct? (Case-sensitive!)");
        console.error(`   Looking for file: src/lessons/${targetLesson}.jsx`);
        await browser.close();
        process.exit(1);
    }
    // ------------------------------------------------

  } catch (e) {
    console.error("❌ Error: Could not connect. Is 'npm run dev' running?");
    await browser.close();
    process.exit(1);
  }

  const pdfDoc = await PDFDocument.create();
  let slideCount = 0;
  let hasNext = true;

  while (hasNext) {
    slideCount++;
    console.log(`   Capturing Slide ${slideCount}...`);
    
    // Tiny pause to ensure text renders
    await new Promise(r => setTimeout(r, 500));

    const pngBuffer = await page.screenshot({ fullPage: true });
    const pngImage = await pdfDoc.embedPng(pngBuffer);
    const pdfPage = pdfDoc.addPage([1920, 1080]);
    pdfPage.drawImage(pngImage, { x: 0, y: 0, width: 1920, height: 1080 });

    // Find the Next button
    const nextButton = await page.$('button:has(.lucide-chevron-right)');
    
    if (nextButton) {
        const isDisabled = await page.evaluate(el => el.disabled, nextButton);
        if (isDisabled) {
            hasNext = false;
        } else {
            await nextButton.click();
            // Wait for slide transition
            await new Promise(r => setTimeout(r, 500));
        }
    } else {
        hasNext = false;
    }
  }

  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR);
  fs.writeFileSync(OUTPUT_PATH, await pdfDoc.save());

  console.log(`✅ Victory! PDF saved to: ${OUTPUT_PATH}`);
  await browser.close();
})();