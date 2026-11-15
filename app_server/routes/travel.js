console.log('Inside routes/travel.js');

var express = require('express');
var router = express.Router();

console.log('Travel route loaded');

const ctrlTravel = require('../controllers/travel');

router.get('/', ctrlTravel.travel);

module.exports = router;