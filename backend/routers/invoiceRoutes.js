// import express from "express";
// import Invoice from "../models/Invoice.js";

// const router = express.Router();

// // Get all invoices
// router.get("/", async (req, res) => {
//   try {
//     // Populate passengerId with passenger details
//     const invoices = await Invoice.find().populate("passengerId", "name pnr flightDate");
//     res.json(invoices);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// export default router;
