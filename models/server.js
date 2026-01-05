const express = require('express');
const cors = require('cors');
const dbConnection = require('../database/config');

class Server{
    constructor(){
        this.app = express();
        this.port = process.env.PORT || 3000;
        this.authPath = '/api/auth';
        this.usuariosPath = '/api/usuarios';
        this.rutinasPath = '/api/rutinas';

        //Conectar con Base de Datos
        this.conectarDB();

        //Middelwares
        this.middlewares();

        //Rutas
        this.routes();
    }

    async conectarDB() {
        await dbConnection();
    }

    middlewares() {
        this.app.use(cors());
        this.app.use(express.json());
        this.app.use(express.static('public'));
    }

    routes(){
        this.app.use(this.usuariosPath, require('../routes/usuarios'));
        /* this.app.use(this.authPath, require('../routes/auth')); */
        /* this.app.use(this.app.rutinasPath, require('../routes/rutinas')); */
    }

    listen(){
        this.app.listen(this.port, () => {
            console.log('Server online port: ', this.port);
        })
    }

}

module.exports = Server;