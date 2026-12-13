let express = require("express")
let cors = require("cors")

let DashboardRoutes = require("./routes/DashboardRoutes")

let app = express()

app.use(cors())
app.use(express.json())

app.use("/api/dashboard", DashboardRoutes)

app.get("/", (req, res) => {
    res.send("Backend de StockTech funcionando")
})

app.listen(3000, () => {
    console.log("Servidor funcionando en el puerto 3000")
})