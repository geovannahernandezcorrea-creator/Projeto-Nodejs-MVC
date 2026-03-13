const express = require('express');
const controller = require('./controller/funcionarioController');

const app = express();
const PORT = 3027;

app.use(controller);

app.listen(PORT, () => {
  console.log(`Servidor MVC na porta ${PORT}`);
});