const express = require ('express');
const router = express.Router();
const passport = require('passport');
const flash = require('connect-flash');

//import registration model
const Register = require('../models/Signup');

router.get('/login', (req,res) => {
    res.render('login',{error:req.flash('error')} );
});

router.post('/login', passport.authenticate('local', {
    failureRedirect: '/login', // if authentication fails, redirect back to login page
    failureFlash: true // this will allow us to use flash messages to show error messages
}), (req, res) => {
    console.log('login success , req.user.email, req.user.role');
    if(req.user.role === 'Admin') {
        res.redirect('/Admin-dashboard'); // if user is admin, redirect to admin dashboard
    } else if (req.user.role === 'Attendant') {
        res.redirect('/AttendantDashboard'); // if user is attendant, redirect to attendant dashboard
    } else if (req.user.role === 'Manager') {
        res.redirect('/managerDashboard'); // if user is manager, redirect to manager dashboard
    } else {
        res.redirect('/'); 
    }
    console.log(req.user);
});

router.get('/signup', (req,res) => {
    res.render('signup' );
}),

router.post('/signup',async (req,res) => {
    try{
        console.log(req.body);
        const newUser = new Register(req.body);
        await Register.register(newUser, req.body.password); // this will hash the password and save the user to the database
        console.log('user saved');
         res.redirect('/login'); // after registering user, redirect to login page
        } catch(error){
            console.error(error);
            res.send('not able to save users')
        }
});

router.get('/logout', (req,res, next) => {
    req.logout(function(err)  {
        if (err) {
            return next(err);
        }
        res.redirect('/'); // after logout, redirect to login page
    });
});

module.exports = router;