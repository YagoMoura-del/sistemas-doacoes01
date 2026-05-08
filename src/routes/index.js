const express = require('express');
const router = express.Router();

const usuariosController = require('../controllers/usuariosControllers');
const turmasController = require('../controllers/turmasControllers');
const doacoesController = require('../controllers/doacoesControllers');
const configController = require('../controllers/configControllers');

const viewsController = require('../controllers/viewsControllers');

router.get('/usuarios', usuariosController.getUsuarios);
router.post('/usuarios', usuariosController.createUsuario);
router.put('/usuarios/:id', usuariosController.updateUsuario);
router.delete('/usuarios/:id', usuariosController.deleteUsuario);

router.get('/turmas', turmasController.getTurmas);
router.post('/turmas', turmasController.createTurma);
router.put('/turmas/:id', turmasController.updateTurma);
router.delete('/turmas/:id', turmasController.deleteTurma);

router.get('/doacoes', doacoesController.getDoacoes);
router.post('/doacoes', doacoesController.createDoacao);
router.put('/doacoes/:id', doacoesController.updateDoacao);
router.delete('/doacoes/:id', doacoesController.deleteDoacao);

router.get('/config', configController.getConfig);
router.post('/config', configController.createConfig);
router.put('/config/:id', configController.updateConfig);
router.delete('/config/:id', configController.deleteConfig);

router.get('/views/doacoes_detalhadas', viewsController.getDoacoesDetalhadas);
router.get('/views/turmas_responsaveis', viewsController.getTurmasResponsaveis);
router.get('/views/progresso_metas', viewsController.getProgressoMetas);

module.exports = router;