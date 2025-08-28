const Passenger = require("../models/Passenger");
const Invoice = require("../models/Invoice");
const path = require("path");
const fs = require("fs");
const { downloadInvoicePdf } = require("../services/pdfDownloader");
const { parseInvoicePdf } = require("../services/pdfParser");

exports.getInvoices = async (req, res) => {
  const invoices = await Invoice.find().populate("passenger").lean();
  res.json(invoices);
};

exports.getSummary = async (req, res) => {
  // simple airline-wise totals
  const all = await Invoice.find().lean();
  const byAirline = {};
  all.forEach(inv => {
    if (!inv.airline) return;
    byAirline[inv.airline] = (byAirline[inv.airline] || 0) + (inv.amount || 0);
  });
  res.json({ totalInvoices: all.length, byAirline });
};

exports.downloadForPassenger = async (req, res) => {
  const { passengerId } = req.params;
  const p = await Passenger.findById(passengerId);
  if (!p) return res.status(404).json({ message: "Passenger not found" });

  try {
    const pdfVirtualPath = await downloadInvoicePdf(p.pnr); // returns /uploads/pdfs/PNR.pdf or null
    if (!pdfVirtualPath) {
      p.downloadStatus = "Not Found";
      await p.save();
      return res.json({ status: "Not Found" });
    }
    p.downloadStatus = "Success";
    p.pdfPath = pdfVirtualPath;
    await p.save();
    return res.json({ status: "Success", pdfPath: pdfVirtualPath });
  } catch (err) {
    p.downloadStatus = "Error";
    await p.save();
    return res.status(500).json({ status: "Error", error: err.message });
  }
};

exports.parseForPassenger = async (req, res) => {
  const { passengerId } = req.params;
  const p = await Passenger.findById(passengerId);
  if (!p) return res.status(404).json({ message: "Passenger not found" });
  if (!p.pdfPath) {
    p.parseStatus = "Error";
    await p.save();
    return res.status(400).json({ message: "No PDF to parse" });
  }

  // absolute file path for parsing
  const absolutePdfPath = path.join(process.cwd(), p.pdfPath.replace(/^\/+/, ""));
  if (!fs.existsSync(absolutePdfPath)) {
    p.parseStatus = "Error";
    await p.save();
    return res.status(500).json({ message: "PDF file missing" });
  }

  try {
    const parsed = await parseInvoicePdf(absolutePdfPath);
    // create invoice record
    const inv = await Invoice.create({
      passenger: p._id,
      invoiceNumber: parsed.invoiceNumber || `AUTO-${Date.now()}`,
      date: parsed.date || new Date().toISOString().split("T")[0],
      airline: parsed.airline || "Unknown",
      amount: parsed.amount || 0,
      gstin: parsed.gstin || null,
      pdfPath: p.pdfPath
    });

    p.parseStatus = "Success";
    await p.save();

    res.json({ status: "Success", invoice: inv });
  } catch (err) {
    p.parseStatus = "Error";
    await p.save();
    res.status(500).json({ status: "Error", error: err.message });
  }
};
