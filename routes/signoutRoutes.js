const express = require('express');
const router = express.Router();
const calculateParkingFee = require('../utils/feeCalculator')

const Registervehicle = require('../models/Registervehicle');
const Signout = require('../models/Signout');



router.get('/signout', (req, res) => {
    res.render('signout');
});

router.post('/signout/verify', async (req, res) => {
    try {
        const vehicle = await Registervehicle.findOne({receiptNumber: req.body.receiptNumber, status: 'Parked' });
        if (!vehicle) {
            res.render('/signout');
        }   
        const fee = calculateParkingFee(vehicle.vehicleType, vehicle.arrivalTime);

    } catch(error){
        res.render('signout')
    }
});

router.post('/signout/confirm', async (req, res) => {
    try {
        const newSignout=  new Signout.findOne(req.body);
        const savedSignout = await newSignout.save();
        await Registervehicle.findOneAndUpdate(req.body.vehicleId, {status: 'signed out'});
        res.redirect(`/signout/receipt/${savedSignout._id}`); // after signing out vehicle, redirect to attendantdashboard
    } catch(error){
        res.render('signout')
    }
});

router.get('/signout/receipt:savedSignout', async (req, res) => {
    try {
        const Record= await Signout.findById(req.params.Id).populate('vehicleId');
        if(!Record){
            return res.redirect('/signout');
            res.render('receipt',{Record});
        }
    } catch(error){
        
        res.render('signout')
    }
});
 module.exports = router;