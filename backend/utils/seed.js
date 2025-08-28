// seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Passenger from "../models/Passenger.js"; // adjust path if needed
import Invoice from "../models/Invoice.js"; // adjust path if needed

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/invoiceDB";

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected");

    // Clear existing data
    await Passenger.deleteMany({});
    await Invoice.deleteMany({});

    // Create passengers
    const passengers = await Passenger.insertMany([
      { name: "Alice", pnr: "PNR001", flightDate: "2025-08-28" },
      { name: "Bob", pnr: "PNR002", flightDate: "2025-08-29" },
      { name: "Charlie", pnr: "PNR003", flightDate: "2025-08-30" }
    ]);
    console.log("✅ Passengers seeded");

    // Create invoices
    const invoices = await Invoice.insertMany([
      {
        passengerId: passengers[0]._id,
        invoiceNumber: "INV001",
        date: "2025-08-28",
        airline: "Airline A",
        amount: 1500,
        gstin: "22ABCDE1234F1Z5",
        status: "Pending",
        pdfPath: null
      },
      {
        passengerId: passengers[1]._id,
        invoiceNumber: "INV002",
        date: "2025-08-29",
        airline: "Airline B",
        amount: 2500,
        gstin: "22ABCDE5678G1Z5",
        status: "Pending",
        pdfPath: null
      }
    ]);
    console.log("✅ Invoices seeded");

    mongoose.disconnect();
    console.log("✅ Seeding complete, disconnected from DB");
  } catch (err) {
    console.error("❌ Seeding error:", err);
  }
}

seed();
