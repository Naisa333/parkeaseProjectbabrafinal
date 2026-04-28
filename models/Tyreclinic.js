const mongoose = require('mongoose');
const TyreSchema = new mongoose.Schema({
    tyreType: {
        type: String,
    },
    tyreService: {
        type: String,
    },
   
    
    
});
module.exports = mongoose.model('Tyre', TyreSchema);