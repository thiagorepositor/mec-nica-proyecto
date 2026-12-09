
let express = require('express');
let cors = require('cors');
require('dotenv').config();

let app = express();

app.use(express.json());
app.use(cors());

let RegistroRoutes = require('./routes/RegistroRoutes');
let InicioRoutes = require('./routes/InicioRoutes');

app.use('/api/registro', RegistroRoutes);
app.use('/api/login', InicioRoutes);

app.get('/', (req, res) => {
    return res.json({
        mensaje: "Servidor STOKTECH funcionando"
    });
});

let port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log("Servidor ejecutandose correctamente en el puerto " + port);
});
