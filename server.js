const express = require('express');
const controller = require('./controller/controller');

const app = express();
const PORT = 3055;

app.use(controller);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
