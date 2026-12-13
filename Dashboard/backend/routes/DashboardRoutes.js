let express = require("express")
let router = express.Router()

let DashboardController = require("../controllers/DashboardController")

let dashboard = new DashboardController()

router.get("/resumen", dashboard.resumen)
router.get("/prestamos", dashboard.prestamos)

module.exports = router