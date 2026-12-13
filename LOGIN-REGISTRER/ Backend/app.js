
let express = require('express');
let cors = require('cors');
require('dotenv').config();
let conexion = require('./conexion/db');

let app = express();

app.use(express.json());
app.use(cors());

conexion.authenticate()
    .then(() => {
        console.log("Conexión a la base de datos STOKTECH exitosa");
    })
    .catch((error) => {
        console.log("Error al conectar con la base de datos:", error);
    });

let RegistroRoutes = require('./routes/RegistroRoutes');
let InicioRoutes = require('./routes/InicioRoutes');

app.use('/api/', RegistroRoutes);
app.use('/api', InicioRoutes);

app.get('/', (req, res) => {
    return res.json({
        mensaje: "Servidor STOKTECH funcionando"
    });
});

let port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log("Servidor ejecutandose correctamente en el puerto " + port);
});
