const {request, response} = require('express');
const bcrypt = require('bcryptjs');
const Usuario = require('../models/usuario');

const usuarioGet = async (req=request, res=response) => {
    const {desde=0, limite=5} = req.query;
    const query = {estado: true};

    const [total, usuarios] = await Promise.all([
        Usuario.countDocuments(query),
        Usuario.find(query).skip(desde).limit(limite)
    ]);

    res.json({
        mensaje: "Usuarios obtenidos",
        total, 
        usuarios
    });
};

const usuarioGetId = async (req=request, res=repsonse) => {
    const {id} = req.params;

    const usuario = await Usuario.findById(id)

    res.json({
        mensaje: "Usuario obtenido",
        usuario
    })
};

const usuarioPost = async (req=request, res=response) => {
    const datos = req.body;

    const {nombre, apellido, correo, password, datos_fisicos, rol } = datos;
    const usuario = new Usuario({nombre, apellido, correo, password, datos_fisicos, rol});

    const salt = bcrypt.genSaltSync(10);
    usuario.password = bcrypt.hashSync(password, salt);

    await usuario.save();

    res.json({
        mensaje: "Usuario cargado correctamente",
        usuario
    });
};

const usuarioPut = async (req=request, res=response) => {
    const {id} = req.params;

    const {password, correo, ...resto} = req.body;

    if(password){
        const salt = bcrypt.genSaltSync(10);
        resto.password = bcrypt.hashSync(password, salt);
    }

    resto.correo = correo;

    const usuario = await Usuario.findByIdAndUpdate(id, resto, {new:true});

    res.json({
        mensaje: "Usuario actualizado correctamente",
        usuario
    })
}

const usuarioInhabilitado = async (req=request, res=response) => {
    const {id} = req.params;
    
    try {
        const usuarioDeshabilitado = await Usuario.findByIdAndUpdate(id, {estado: false}, {new:true});  
        
        res.status(200).json({
            mensaje: "El usuario ha sido deshabilitado",
            usuarioDeshabilitado
        })
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al procesar la solicitud"
        })
        
    }
}

const usuarioDelete = async (req=request, res=response) => {
    const {id} = req.params;

    const usuarioEliminado = await Usuario.findByIdAndDelete(id);

    res.json({
        mensaje: "Usuario eliminado correctamente",
        usuarioEliminado
    })
}

module.exports = {
    usuarioGet,
    usuarioGetId,
    usuarioPost,
    usuarioPut,
    usuarioInhabilitado,
    usuarioDelete
}