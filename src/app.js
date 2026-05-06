const express = require('express');
const path = require('path');
const contatosRouter = require('./routes/contatos');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/contatos', contatosRouter);

module.exports = app;
