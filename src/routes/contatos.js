const { Router } = require('express');
const {
  createContato,
  listContatos,
  updateContato,
  deleteContato,
} = require('../controllers/contatosController');

const router = Router();

router.post('/', createContato);
router.get('/', listContatos);
router.patch('/:id', updateContato);
router.delete('/:id', deleteContato);

module.exports = router;
