var express = require('express');
var router = express.Router();
require('../models/connection')

const Booking = require('../models/bookings');
const Cart = require('../models/carts');

// Affichage de la page Booking et des bookings 
router.get("/", (req, res) => {
  Booking.find()
    .sort({ date: 1 })
    .then((data) => {
      if (data.length === 0) {
        return res.json({
          result: true,
          bookings: [],
          message: "No booking yet. Why not plan a trip?",
        });
      }

      res.json({ result: true, bookings: data });
    })
    .catch((error) => {
      res.json({ result: false, error: error.message });
    });
});

// enregistre les trajets sur booking

router.post("/", (req, res) => {
  const tripsWithoutId = req.body.trips.map(trip => {
    return {
      departure: trip.departure,
      arrival: trip.arrival,
      date: trip.date,
      price: trip.price,
    };
  });

  Booking.insertMany(tripsWithoutId)
    .then((data) => {
      return Cart.deleteMany().then(() => {
        res.json({
          result: true,
          bookings: data,
        });
      });
    })
    .catch((error) => {
      res.json({
        result: false,
        error: error.message,
      });
    });
});


// // POST bookings (quand paiement panier)
// router.post("/add", async (req, res) => {
//   const { trips } = req.body;
//   if (!trips || !Array.isArray(trips)) {
//     return res.json({ result: false, error: "Invalid trips" });
//   }
//   try {
//     const result = await Booking.insertMany(trips);
//     res.json({ result: true, bookings: result });
//   } catch (err) {
//     res.json({ result: false, error: err.message });
//   }
// });

module.exports = router;