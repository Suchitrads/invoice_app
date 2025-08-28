const path = require("path");
const fs = require("fs");
const airline = require("./airlineSimulator");

const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads");

if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
const PDF_DIR = path.join(UPLOAD_DIR, "pdfs");
if (!fs.existsSync(PDF_DIR)) fs.mkdirSync(PDF_DIR, { recursive: true });

async function downloadInvoicePdf(pnr) {
  const filename = `${pnr}.pdf`;
  const dest = path.join(PDF_DIR, filename);
  // call simulator (or real puppeteer logic)
  const result = await airline.fetchInvoiceForPNR(pnr, dest);
  if (!result.found) return null;
  return `/uploads/pdfs/${filename}`; // note: server will serve uploads folder
}

module.exports = { downloadInvoicePdf, PDF_DIR, UPLOAD_DIR };
