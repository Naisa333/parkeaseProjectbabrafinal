const mongoose = require('mongoose');

const signoutSchema = new mongoose.Schema({
    receiverName:{
        type:String,
        trim:true

    },
    receiverPhone:{
        type:String,
        trim:true
    },
    receiverNin:{
        type:String,
        trim:true
    },
    receiverGender:{
        type:String
    },
    signoutTime:{
        type:Date,
        default:Date.now
    },
    vehicleType:{
        type:String
    },
    numberPlate:{
        type:String,
        trim:true
    },
        
});
module.exports = mongoose.model('Signout', signoutSchema);