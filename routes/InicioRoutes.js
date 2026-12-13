
let express = require('express')
let router = express.Router()
const jwt = require("jsonwebtoken")

let InicioController = require('../controllers/InicioController')

let InicioRoute = new InicioController()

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

router.post('/registrarse', InicioRoute.registrarse)
router.post('/login', InicioRoute.login)
router.get('/usuarios', verificarT, InicioRoute.listar)

router.get('/verificar', verificarT, (req,res)=>{
    res.json({mensaje:"token valido", usuario:req.usuario})
})

module.exports = router
