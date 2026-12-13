class DashboardController {

    resumen = (req, res) => {
        res.status(200).json({
            totalHerramientas: 250,
            disponibles: 180,
            enPrestamo: 55,
            mantenimiento: 15
        })
    }

    prestamos = (req, res) => {
        res.status(200).json([
            { mes: "Enero", cantidad: 20 },
            { mes: "Febrero", cantidad: 30 },
            { mes: "Marzo", cantidad: 25 },
            { mes: "Abril", cantidad: 40 },
            { mes: "Mayo", cantidad: 35 },
            { mes: "Junio", cantidad: 45 }
        ])
    }

}

module.exports = DashboardController