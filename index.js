// index.js - Bot de Discord básico con keep-alive para hosting 24/7

require('dotenv').config();
const { Client, GatewayIntentBits, Events } = require('discord.js');
const express = require('express');
const app = express();

// Configuración del bot
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

// Evento ready - bot online
client.once(Events.ClientReady, () => {
  console.log(`Bot online como ${client.user.tag}!`);
  client.user.setActivity('hosting 24/7', { type: 'PLAYING' });
});

// Evento de mensaje - respuesta simple (personaliza aquí tu bot)
client.on(Events.MessageCreate, (message) => {
  if (message.content === '!ping') {
    message.reply('Pong! Estoy online 24/7 gracias a Discord-Bt.');
  }
});

// Login con token de .env
client.login(process.env.DISCORD_TOKEN).catch(err => {
  console.error('Error en login:', err);
  process.exit(1);
});

// Keep-alive server para Render (evita sleep)
app.get('/', (req, res) => {
  res.send('Bot online!');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Keep-alive server en puerto ${port}`);
});

// Error handling global
process.on('unhandledRejection', error => {
  console.error('Unhandled promise rejection:', error);
});

process.on('uncaughtException', error => {
  console.error('Uncaught exception:', error);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully');
  client.destroy();
  process.exit(0);
});

// Más funcionalidades curadas: auto-reconnect si disconnect
client.on(Events.Error, error => {
  console.error('Client error:', error);
});

client.on(Events.ShardDisconnect, (event, id) => {
  console.log(`Shard ${id} disconnected. Code: ${event.code}`);
});

// Export para tests (opcional)
module.exports = { client };
