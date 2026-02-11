// index.js - Bot de Discord curado con keep-alive para Render 24/7

require('dotenv').config();
const { Client, GatewayIntentBits, Events, ActivityType } = require('discord.js');
const express = require('express');
const app = express();

// Configuración del bot con intents curados
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

// Logging avanzado
function log(message, level = 'INFO') {
  console.log(`[${new Date().toISOString()}] [${level}] ${message}`);
}

// Evento ready - bot online con status personalizado
client.once(Events.ClientReady, () => {
  log(`Bot online como ${client.user.tag}`);
  client.user.setActivity('online 24/7 con Discord-Bt', { type: ActivityType.Playing });
});

// Evento de mensaje - comandos curados (expande aquí)
client.on(Events.MessageCreate, (message) => {
  if (message.author.bot) return;

  if (message.content.startsWith('!ping')) {
    message.reply('Pong! Estoy online 24/7 gracias a Discord-Bt.').catch(err => log(`Error reply: ${err}`, 'ERROR'));
  } else if (message.content.startsWith('!help')) {
    message.reply('Comandos: !ping, !help, !status').catch(err => log(`Error reply: ${err}`, 'ERROR'));
  } else if (message.content.startsWith('!status')) {
    message.reply(`Uptime: ${process.uptime()} segundos. Servidores: ${client.guilds.cache.size}`).catch(err => log(`Error reply: ${err}`, 'ERROR'));
  }
});

// Error handling curado
client.on(Events.Error, error => {
  log(`Client error: ${error}`, 'ERROR');
});

client.on(Events.ShardDisconnect, (event, id) => {
  log(`Shard ${id} disconnected. Code: ${event.code}`, 'WARN');
  // Auto-reconnect logic
  setTimeout(() => client.login(process.env.DISCORD_TOKEN), 5000);
});

// Login seguro con token de .env
client.login(process.env.DISCORD_TOKEN).catch(err => {
  log(`Login error: ${err}`, 'FATAL');
  process.exit(1);
});

// Keep-alive server para Render (ping cada 5 min con UptimeRobot)
app.get('/', (req, res) => {
  res.send('Bot online 24/7!');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  log(`Keep-alive server corriendo en puerto ${port}`);
});

// Graceful shutdown curado
process.on('SIGTERM', () => {
  log('SIGTERM recibido. Cerrando...');
  client.destroy();
  process.exit(0);
});

process.on('uncaughtException', error => {
  log(`Uncaught exception: ${error.stack}`, 'FATAL');
  process.exit(1);
});

process.on('unhandledRejection', error => {
  log(`Unhandled rejection: ${error.stack}`, 'ERROR');
});
