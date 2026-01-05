const { Schema, model } = require('mongoose');

const UsuarioSchema = Schema({
    nombre: { type: String, required: [true, 'El nombre es obligatorio.'] },
    apellido: { type: String, required: [true, 'El apellido es obligatorio.'] },
    correo: { type: String, required: [true, ' El correo es obligatorio'], unique: true },
    password: { type: String, required: [true, 'La contraseña es obligatoria'] },
    datos_fisicos: {
        sexo: { type: String, required: [true, 'El sexo es un campo requerido'] },
        altura: { type: Number, required: [true, 'La altura es obligatoria'] },
        peso_inicial: { type: Number, required: [true, 'El peso es obligatorio'] },
        objetivo: {type: String, required: [true, 'El objetivo del entrenamiento es obligatorio']}
    },
    rol: { type: String, enum: ['admin', 'profesor', 'alumno'], required: [true, 'El rol es obligatorio'] },
    img: { type: String },
    fechaRegistro: { type: Date, default: Date.now },
    estado: { type: Boolean, default: true }
});

module.exports = model('Usuario', UsuarioSchema);