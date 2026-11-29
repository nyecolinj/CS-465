const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

const tripsList = async (req, res) => {
    try {
        const q = await Trip.find({}).exec();
        return res.status(200).json(q);
    }
    catch (err) {
        return res.status(500).json(err);
    }
};

const tripsFindByCode = async (req, res) => {

    const q = await Trip.find({
        code: req.params.tripCode
    }).exec();

    if (!q) {
        return res.status(404).json({});
    }

    return res.status(200).json(q);
};

module.exports = {
    tripsList,
    tripsFindByCode
};