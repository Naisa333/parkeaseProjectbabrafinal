//1.dependencies
const express = require ('express');
const path = require ('path');
const mongoose = require('mongoose');
const expressSession = require('express-session');
const passport = require('passport');
const flash = require('connect-flash');


require('dotenv').config(); // this will load environment variables from a .env file into process.env

//importing model
const Register =require ('./models/Signup.js');


//import routes
const indexRoutes = require('./routes/indexRoutes');
const attendantRoutes= require('./routes/attendantRoutes');
const adminRoutes = require('./routes/adminRoutes..js');
const authRoutes = require('./routes/authRoutes');
const managerRoutes = require('./routes/managerRoutes.js');
const signoutRoutes = require('./routes/signoutRoutes.js');

//2.Instatiations.
const app = express();
const PORT = 3000;

//3.Configurations.
//setting up database connection
mongoose.connect(process.env.DATABASE), 
mongoose.connection.
once('open', () => {
    console.log('connected to database');
}).on('error', (err) => {
    console.error(`database connection error: ${err.message}`);
});






app.set('view engine', 'pug'); // tells project that we are going to use pug
app.set('views', path.join(__dirname, 'views')) //1st view means that all our front end pages will be found after underscore _dirname.
// 2nd views, specifies the views directory,





4.//Middleware.
app.use(express.static(path.join (__dirname, 'public'))); //this helps to serve static files
app.use(express.urlencoded({extended: false})); 
app.use(express.json());// this helps to parse data from forms.
//to parse JSON data.

app.use(expressSession({
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false
}));
app.use(flash());

// Initialize Passport.js
app.use(passport.initialize());
app.use(passport.session());
//passport local authentication strategy
passport.use(Register.createStrategy());
passport.serializeUser(Register.serializeUser());
passport.deserializeUser(Register.deserializeUser());

//global varriable to make the logged in user available
app.use((req, res, next) => {
    res.locals.user=req.user || null;
    next();
});

5.//routes
//using the imported routes
app.use('/', indexRoutes); // this will use the routes defined in indexRoutes.js for the root path.
app.use('/', attendantRoutes); // this will use the routes defined in attendantRoutes.js for the root path.
app.use('/', adminRoutes); // this will use the routes defined in adminRoutes.js for the root path.
app.use('/', authRoutes); // this will use the routes defined in authRoutes.js for the root pa // this will use the routes defined in attendantDashboardRoutes.js for the root path.
app.use('/', managerRoutes); // this will use the routes defined in managerRoutes.js for the root path.
app.use('/', signoutRoutes); // this will use the routes defined in signoutRoutes.js for the root path.



 




// handling non existence routes regardles the method.
app.use((req,res) => {
    res.status(404).send('oops! page not found');
});
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
