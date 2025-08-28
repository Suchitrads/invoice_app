// backend/models/Passenger.js
import mongoose from "mongoose";

const PassengerSchema = new mongoose.Schema({
  name: String,
  pnr: String,
  flightDate: String,
  downloadStatus: { type: String, enum: ["Pending", "Success", "Not Found", "Error"], default: "Pending" },
  parseStatus: { type: String, enum: ["Pending", "Success", "Error"], default: "Pending" },
  pdfPath: { type: String, default: null }
});

const Passenger = mongoose.model("Passenger", PassengerSchema);
export default Passenger; // ✅ make sure this is export default
