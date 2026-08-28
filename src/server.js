const express = require('express');
const userRoutes = require('./routes/userRotes');

const app = express();
const PORT = 3000;

// Permite receber JSON
app.use(express.json());

// Utiliza as rotas
app.use(userRoutes);

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});