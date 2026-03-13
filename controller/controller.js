const express = require("express");
const router = express.Router();

// Rota /usuario: lista JSON com id, nome, rg
router.get('/usuario', (req, res) => {
  const usuarios = [
    { id: 1, nome: 'Carlos', rg: '1234567' },
    { id: 2, nome: 'Maria', rg: '9876543' }
  ];
  res.json(usuarios);
});

// Rota /site: texto com duas linhas
router.get('/site', (req, res) => {
  res.type('text/plain');
  res.send("Bem-vindo ao servidor Node.js\nEste é um exemplo de rota simples.");
});

// Rota /calculo<valor>: valor elevado ao quadrado
router.get('/calculo/:valor', (req, res) => {
  const valor = parseInt(req.params.valor);
  const resultado = valor * valor;
  res.type('text/plain');
  res.send("O valor ${valor} elevado ao quadrado ${resultado}");
});

module.exports = router;
