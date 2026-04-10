// frontend/src/utils/extractText.js
// Extracts readable text from PDF, DOCX, and TXT files

import * as pdfjsLib from "pdfjs-dist";
import mammoth from "mammoth";

// ✅ Required for pdfjs to work in browser
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();


// ─────────────────────────────────────────
// MAIN FUNCTION
// Call this before upload
// Returns extracted text string
// ─────────────────────────────────────────
export async function extractTextFromFile(file) {
  const name = file.name.toLowerCase();

  try {
    if (name.endsWith(".pdf")) {
      return await extractFromPDF(file);
    }

    if (name.endsWith(".docx")) {
      return await extractFromDOCX(file);
    }

    if (name.endsWith(".txt")) {
      return await extractFromTXT(file);
    }

    // For images, zip, etc → return filename only
    return file.name;

  } catch (err) {
    console.error("Text extraction failed:", err.message);
    return file.name; // fallback to filename
  }
}

// ─────────────────────────────────────────
// PDF EXTRACTOR
// ─────────────────────────────────────────
async function extractFromPDF(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let fullText = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items.map((item) => item.str).join(" ");
    fullText += pageText + " ";

    // Stop after 3 pages — enough for AI analysis
    if (i >= 3) break;
  }

  return fullText.trim();
}

// ─────────────────────────────────────────
// DOCX EXTRACTOR
// ─────────────────────────────────────────
async function extractFromDOCX(file) {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value.trim();
}

// ─────────────────────────────────────────
// TXT EXTRACTOR
// ─────────────────────────────────────────
async function extractFromTXT(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsText(file);
  });
}