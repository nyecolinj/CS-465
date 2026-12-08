var express = require('express');
var router = express.Router();

const ctrlTrips = require('../controllers/trips');

router.get('/trips', (req, res, next) => {
    console.log('TRIPS ROUTE HIT');
    next();
});

router
  .route('/trips')
  .get(ctrlTrips.tripsList)
  .post(ctrlTrips.tripsAddTrip);

router
  .route('/trips/:tripCode')
  .get(ctrlTrips.tripsFindByCode)
  .put(ctrlTrips.tripsUpdateTrip);

module.exports = router;
