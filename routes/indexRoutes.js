const express = require ('express');
const router = express.Router();

router.get('/', (req,res) => {
    res.render('index' );
});


router.get('/batteryList', (req, res) => {
      res.render('batterylist');
   });

  

     module.exports = router;