var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  const {a,b,operation} = req.query;
  console.log(a);
  console.log(b);
  console.log(operation);
  //res.send(a + "," + b);
  let result = calculator(parseInt(a), parseInt(b), operation)
  //let sum = parseInt(a) + parseInt(b);
  res.send(result.toString());
});

function calculator(a, b, operation) {
    switch (operation) {
    case "add":
      return add(a, b);
    case "subtract":
      return subtract(a, b);
    case "multiply":
      return multiply(a, b);
    case "divide":
      return divide(a, b);
    default:
      return "Invalid operation";
  }
}
function add(a, b) {
    return a + b
}
function multiply(a, b) {
    return a * b
}
function divide(a, b) {
    return a / b
}
function subtract(a, b) {
    return a - b
}


module.exports = router;
