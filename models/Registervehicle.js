const mongoose = require('mongoose');


const RegistervehicleSchema = new mongoose.Schema({
    driverName:{
        type: String,
        trim: true
    },
     phone: {
        type: String,
        trim: true
    
    },
    vehicleType: {
        type: String,
        trim: true   
    },
    numberPlate: {
        type: String,
    },
    vehiclemodel: { 
        type: String,
        trim: true
    },
    nin: {
        type: String,
        trim: true
    },
    receipt: {
        type: String,
        trim: true
    },
    status: {
        type: String,
        enum: ['Parked', 'signed-out'],
        default: 'Parked'
    },

});
module.exports = mongoose.model('Registervehicle', RegistervehicleSchema);    