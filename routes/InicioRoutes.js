
let express = require('express');
let router = express.Router();
let InicioController = require('../controllers/InicioController');

let inicio = new InicioController();

router.post('/login', inicio.login);

module.exports = router;
