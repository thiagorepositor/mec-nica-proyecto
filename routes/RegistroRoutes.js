
let express = require('express');
let router = express.Router();
let RegistroController = require('../controllers/RegistroController');

let registro = new RegistroController();

router.post('/registro', registro.registrarse);

module.exports = router;
