const {Router} = require('express');
const {check} = require('express-validator');
const { usuarioGet, usuarioGetId, usuarioPost, usuarioPut, usuarioDelete, usuarioInhabilitado } = require('../controllers/usuarios');


const router = Router();

router.get('/', usuarioGet);

router.get('/:id', usuarioGetId);

router.post('/', usuarioPost);

router.put('/:id', usuarioPut);

router.patch('/:id', usuarioInhabilitado);

router.delete('/:id', usuarioDelete);    

module.exports = router;