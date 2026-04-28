const mongoose = require('mongoose');
const BatterystockSchema = new mongoose.Schema({
    batteryType: {
        type: String,
    },
    batterysize: {
        type: String,
    },
   
    notes: {
        type: String,
    },
});
module.exports = mongoose.model('Batterystock', BatterystockSchema);