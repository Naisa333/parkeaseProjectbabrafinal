const express = require ('express');
const router = express.Router();

const Batterystock = require('../models/Batterystock'); 
const Register = require('../models/Signup');


router.get('/Admin-dashboard', (req,res) => {
    res.render('admindashboard' );
});

//router.post('/Admin-dashboard', (req,res) => {
  //  console.log(req.body);
  //  res.redirect('/'); // after login, redirect to home page
//});

router.get('/manageusers', (req,res) => {
    res.render('manage-users' );
}),


        
router.get('/usersLists',async (req, res) => {
  try{
       let users = await Register.find().sort({$natural:-1})
       res.render('userslists',{users});
        } catch(error){
      res.status(400).send('Unable to find users list');
   }
});

router.get('/batterylist',async (req, res) => {
  try{
       let batteries = await Batterystock.find().sort({$natural:-1})
       res.render('batterylists',{batteries});
        } catch(error){
      res.status(400).send('Unable to find users list');
   }
});
router.get('/reports', (req,res) => {
    res.render('reports' );
});









module.exports = router;