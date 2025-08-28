const Passenger = require("../models/Passenger");

exports.getPassengers = async (req, res) => {
  const list = await Passenger.find().lean();
  res.json(list);
};

exports.seedPassengers = async (req, res) => {
  // Accept body as array of passenger objects or load example
  let payload = req.body;
  if (!payload || payload.length === 0) {
    payload = [
      { name: "John Doe", pnr: "ABC123", flightDate: "2025-08-01" },
      { name: "Jane Smith", pnr: "XYZ456", flightDate: "2025-08-02" },
      { name: "Ravi Kumar", pnr: "PNR789", flightDate: "2025-07-28" }
    ];
  }
  await Passenger.deleteMany({});
  const inserted = await Passenger.insertMany(payload.map(p => ({ ...p })));
  res.json({ insertedCount: inserted.length, inserted });
};
