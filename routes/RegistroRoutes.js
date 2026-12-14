
let express = require('express')
let router = express.Router()

let RegistroController = require('../controllers/RegistroController')

let RegistroRoute = new RegistroController()

router.post('/registrarse', RegistroRoute.registrarse)

module.exports = router
