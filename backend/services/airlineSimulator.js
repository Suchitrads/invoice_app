// simulator: returns true/false for "found" and provides a sample PDF path to copy
const path = require("path");
const fs = require("fs");

module.exports = {
  async fetchInvoiceForPNR(pnr, destPath) {
    // rule: simulate Not Found if PNR ends with 'X' or '3'
    const notFound = /[X3]$/.test(pnr);
    if (notFound) return { found: false };

    // else copy sample PDF (we assume backend/public/sample.pdf exists)
    const sample = path.join(process.cwd(), "src", "services", "sample.pdf");
    // create a small placeholder if not present
    if (!fs.existsSync(sample)) fs.writeFileSync(sample, "Sample PDF placeholder");
    fs.copyFileSync(sample, destPath);
    return { found: true, path: destPath };
  }
};
