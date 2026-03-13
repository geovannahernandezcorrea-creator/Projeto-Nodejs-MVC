const express = require('express');
const service = require('../service/funcionarioService');
const router = express.Router();

router.use(express.json());


router.get('/funcionarios', (req, res) => {
  const lista = service.listar();
  res.json(lista);
});


router.post('/funcionarios', (req, res) => {
  const novo = req.body;
  const inserido = service.inserir(novo);
  res.status(201).json(inserido);
});


router.put('/funcionarios/:id', (req, res) => {
  const id = req.params.id;
  const dados = req.body;
  const resultado = service.atualizar(id, dados);
  if (resultado) {
    res.json(resultado);
  } else {
    res.status(404).json({ erro: 'Funcionário não encontrado' });
  }
});


router.delete('/funcionarios/:id', (req, res) => {
  const id = req.params.id;
  const resultado = service.excluir(id);
  res.json(resultado);
});

module.exports = router;