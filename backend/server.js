import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Models
import Passenger from "./models/Passenger.js";
import Invoice from "./models/Invoice.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/invoiceDB";

// MongoDB connection
mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// === ROUTES ===

// GET /api/passengers
app.get("/api/passengers", async (req, res) => {
  try {
    const passengers = await Passenger.find();
    console.log("Passengers fetched:", passengers.length);
    res.json(passengers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch passengers" });
  }
});

// GET /api/invoices
app.get("/api/invoices", async (req, res) => {
  try {
    const invoices = await Invoice.find().populate("passengerId", "name pnr flightDate");
    console.log("Invoices fetched:", invoices.length);
    res.json(invoices);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch invoices" });
  }
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
