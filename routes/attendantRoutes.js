const express = require ('express');
const router = express.Router();
const crypto = require('crypto')
//const { isAttendant} = require('../Middleware/auth');

const Registervehicle = require('../models/Registervehicle');


router.get('/registerVehicle' , (req,res) => {
    res.render('registervehicle' ,);
});

router.post('/registerVehicle', async(req,res) => {
    try{
        const uniqueTicket = 'RCPT-' + crypto.randomBytes(16).toString('hex').toUpperCase(); // generates a unique receipt number
        const newVehicle = new Registervehicle({
            driverName: req.body.driverName,
            phone     : req.body.phone ,
            vehicleType: req.body.vehicleType,
            numberPlate: req.body.numberPlate,
            vehiclemodel: req.body.vehiclemodel,
            receipt     : uniqueTicket,
        });
        console.log(newVehicle);
        await newVehicle.save();
        res.redirect('/'); // after registering vehicle, redirect to vehicle lists
    } catch(error){
        console.error(error);
        res.render('registervehicle' , )
    }
});




router.get('/AttendantDashboard', (req,res) => {
    res.render('attendantdashboard' );
});

router.post('/AttendantDashboard', (req,res) => {
    console.log(req.body);
    res.redirect('/'); // after registering vehicle, redirect to home page
});

router.get('/vehicleList', async(req, res) => {
        try{
            let vehicles = await Registervehicle.find({status: 'Parked'}).sort({$natural:-1})
            res.render('vehiclelists',{vehicles});
        }catch(error){
            res.status(400).send('Unable to find vehicle list');
        }
      
   });
// update vehicle routes
//show the update form
router.get('/vehicles/update/:id', async (req, res) => {
    try {
        const vehicle = await Registervehicle.findById(req.params.id);      
        if (!vehicle) {
            return res.redirect('/vehicleList'); // if vehicle not found, redirect to vehicle list
        }
        res.render('updatevehicle', { vehicle });
    } catch (error) {
        res.status(400).send('Unable to find vehicle');
    }
});

router.post('/vehicles/update/:id', async (req, res) => {
    try {
       const updatedvehicle= await Registervehicle.findByIdAndUpdate(req.params.id, req.body);
       console.log('updatedvehicle')
        res.redirect('/vehicleList');
    } catch (error) {
        res.status(400).send('Unable to update vehicle');
    }
});

router.post('/vehicles/delete/', async (req, res) => {
    try {
        await Registervehicle.deleteOne({ _id: req.body.id });
        res.redirect('/vehicleList');
    } catch (error) {
        res.status(400).send('Unable to delete vehicle');
    }
});

module.exports = router;