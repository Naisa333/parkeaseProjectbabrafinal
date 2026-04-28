const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose') .default || require('passport-local-mongoose');

const RegistrationSchema = new mongoose.Schema({
    fullName: {
        type: String,
        trim: true,
    },
     email: {
        type: String,
        required: true,
        
    },
    phone: {
        type: String
    },
    role: {
        type: String,
        required: true,
        enum: ['Attendant', 'Admin', 'Manager']
    },
})
    RegistrationSchema.plugin(passportLocalMongoose, {usernameField: 'email'});
// this will add username and password fields to the schema and also add some methods for authentication.
module.exports = mongoose.model('Register',RegistrationSchema);