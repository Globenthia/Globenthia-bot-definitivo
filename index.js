const express = require('express');
const { PORT } = require('./config');
const botController = require('./controllers/botController');
const logger = require('./utils/logger');

const app = express();
app.use(express.json());

// Ruta principal del bot
app.post('/webhook', botController.handleMessage);

// Servidor
app.listen(PORT, () => {
  logger.info(`🤖 Bot escuchando en puerto ${PORT}`);
});
