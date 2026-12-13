
let express = require('express')
let router = express.Router()
const jwt = require("jsonwebtoken")

let RegistroController = require('../controllers/RegistroController')

let RegistroRoute = new RegistroController()

function verificarT(req,res,next){
    let token = req.headers.authorization
    if(!token){
        return res.json({mensaje:"token no proporcionado"})
    }
    jwt.verify(token,process.env.TOKEN_SECRET,(error,user)=>{
       if(error){
        return res.json({mensaje:"token invalido"})
       }
       else{
        req.usuario = user
        next()
       }
    })
}

router.post('/registrarse', RegistroRoute.registrarse)

module.exports = router
