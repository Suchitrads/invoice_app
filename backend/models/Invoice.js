import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema({
  passengerId: { type: mongoose.Schema.Types.ObjectId, ref: "Passenger", required: true },
  invoiceNumber: String,
  date: String,
  airline: String,
  amount: Number,
  gstin: String,
  status: { type: String, enum: ["Pending", "Success", "Error", "Not Found"], default: "Pending" },
  pdfPath: String,
});

export default mongoose.model("Invoice", invoiceSchema);
