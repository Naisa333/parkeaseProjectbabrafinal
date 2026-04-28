const express = require ('express');
const router = express.Router();

const Batterystock = require('../models/Batterystock');
const Tyre = require('../models/Tyreclinic')
//const {isManager} = require('../Middleware/auth');



router.get('/managerDashboard', (req,res) => {
    res.render('managerdashboard' );
});

router.post('/managerDashboard',  (req,res) => {
    console.log(req.body);
    res.redirect('/'); // after login, redirect to home page
})


router.get('/batterystock',  (req,res) => {
    res.render('batterystock' );
});

router.post('/batterystock',async (req,res) => {
    try{
            const newBattery = new Batterystock(req.body);
            console.log(newBattery);
            await newBattery.save();
            res.redirect('/')
        } catch(error){
            console.error(error);
            res.render('batterystock')
        }
    });
    

router.get('/batteryServices', (req,res) => {
    res.render('battery-services' );
});

router.post('/batteryServices',async (req,res) => {
     try{
            const newBattery = new Batterystock(req.body);
            console.log(newBattery);
            await newBattery.save();
            res.redirect('/')
        } catch(error){
            console.error(error);
            res.render('Battery')
        }
    });

router.get('/tyreclinic', (req,res) => {
    res.render('tyre-clinic' );
});

router.post('/tyreclinic', async(req,res) => {
    try{
    const newTyre = new Tyre (req.body)
    await newTyre.save();
    console.log(req.body);
    res.redirect('/'); 
    } catch(error){
        console.error(error);
        res.render('tyreclinic')
    }
});


router.get('/batterylist',async (req, res) => {
  try{
       let users = await Batterystock.find().sort({$natural:-1})
       res.render('batteryLists',{users});
        } catch(error){
      res.status(400).send('Unable to find users list');
   }
});


module.exports = router;