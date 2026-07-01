var express = require('express');
var router = express.Router();
require('../models/connection')

const Trip = require('../models/trips');

//Affichage des trajets 
router.post('/search', (req, res) => {
  const departure = req.body.departure.trim();
  const arrival = req.body.arrival.trim();
  const date = req.body.date;

  if (!departure || !arrival || !date) {
    res.json({ result: false, error: 'Missing fields' });
    return;
  }

  const startDate = new Date(date);
  const endDate = new Date(date);
  endDate.setDate(endDate.getDate() + 1);

  Trip.find({
    departure: { $regex: `^${departure}$`, $options: 'i' },
    arrival: { $regex: `^${arrival}$`, $options: 'i' },
    date: { $gte: startDate, $lt: endDate },
  }).then(data => {
    if (data.length > 0) {
      res.json({ result: true, trips: data });
    } else {
      res.json({ result: false, error: 'No trip found.' });
    }
  });
});

//
module.exports = router;
