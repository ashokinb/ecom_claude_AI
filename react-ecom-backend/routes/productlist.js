var express = require('express');
const getProducts = require('../dboperations');
var router = express.Router();

router.get('/', async(req, res)=>{
   let result = await getProducts();  
    res.json(result);
});

module.exports = router;