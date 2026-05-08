const express = require('express');
const routes = require('./src/routes/index');
require('dotenv').config();

const app = express();

app.use(express.json());

// Alterado de '/escola' para '/doacoes'
app.use('/doacoes', routes);

app.listen(3000, () => {
    // Atualizado para mostrar o endereço correto no terminal
    console.log(`Rodando em: http://localhost:3000/doacoes`);
    console.log(`Rotas disponíveis: /usuarios, /turmas, /doacoes, /config`);
});