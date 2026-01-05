const {Schema, model} = require('mongoose');

const RutinaSchema = Schema({
    nivelEntrenamiento: {type:String, required:[true, 'El nivel de entrenamiento es obligatorio']},
    diasEntrenamiento: {type: Number, required:[true, 'La cantidad de días de entrenamiento es obligatoria']},
    conAparatos: {type: Boolean, required: [true, 'Si es con o sin aparatos es obligatorio.'], default: true},
    descripción: {type: String},
    usuarioAlumno: {type:Schema.Types.ObjectId, ref: 'Usuario', required: true},
    profesor: {type:Schema.Types.ObjectId, ref: 'Usuario', required: true}
});

module.exports = model('DatosRutina', RutinaSchema);