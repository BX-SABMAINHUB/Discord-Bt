import { Client, GatewayIntentBits, Events, ActivityType } from 'discord.js';
import express from 'express';
import dotenv from 'dotenv';
import chalk from 'chalk';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

const app = express();
const PORT = process.env.PORT || 3000;

// ────────────────────────────────────────────────
//  Logs modernos con Chalk (estilo Railway/Render)
// ────────────────────────────────────────────────
const log = {
  info: (msg) => console.log(chalk.blue(`[${new Date().toISOString()}] ${chalk.bold('INFO')} ${msg}`)),
  success: (msg) => console.log(chalk.green(`[${new Date().toISOString()}] ${chalk.bold('SUCCESS')} ${msg}`)),
  warn: (msg) => console.log(chalk.yellow(`[${new Date().toISOString()}] ${chalk.bold('WARN')} ${msg}`)),
  error: (msg) => console.log(chalk.red(`[${new Date().toISOString()}] ${chalk.bold('ERROR')} ${msg}`)),
  fatal: (msg) => console.log(chalk.bgRed.white(`[${new Date().toISOString()}] ${chalk.bold('FATAL')} ${msg}`))
};

// ────────────────────────────────────────────────
//  Bot Ready - Status chulo y moderno
// ────────────────────────────────────────────────
client.once(Events.ClientReady, () => {
  log.success(`Bot conectado como ${chalk.cyan(client.user.tag)}`);
  client.user.setPresence({
    activities: [{ name: '24/7 Hosting • discord-bt', type: ActivityType.Playing }],
    status: 'online'
  });
});

// ────────────────────────────────────────────────
//  Comandos básicos (expande aquí lo que quieras)
// ────────────────────────────────────────────────
client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  const prefix = '!';
  if (!message.content.startsWith(prefix)) return;

  const args = message.content.slice(prefix.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  if (command === 'ping') {
    await message.reply(`Pong! Latencia: ${client.ws.ping}ms • Online 24/7 con Discord-Bt`);
  }

  if (command === 'status') {
    await message.reply(`Uptime: ${Math.floor(process.uptime() / 3600)}h ${Math.floor((process.uptime() % 3600) / 60)}m\nServidores: ${client.guilds.cache.size}`);
  }

  if (command === 'help') {
    await message.reply('Comandos disponibles: !ping, !status, !help');
  }
});

// ────────────────────────────────────────────────
//  Error Handling premium (estilo producción)
// ────────────────────────────────────────────────
client.on(Events.Error, (error) => log.error(`Client error: ${error}`));

client.on(Events.ShardDisconnect, (closeEvent, shardId) => {
  log.warn(`Shard ${shardId} desconectado (code ${closeEvent.code}). Reintentando...`);
  setTimeout(() => client.login(process.env.DISCORD_TOKEN), 5000);
});

process.on('unhandledRejection', (error) => log.error(`Unhandled Rejection: ${error}`));

process.on('uncaughtException', (error) => {
  log.fatal(`Uncaught Exception: ${error.stack}`);
  process.exit(1);
});

// ────────────────────────────────────────────────
//  Keep-alive server (para Render no duerma)
// ────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.status(200).send(`
    <html>
      <head><title>Discord-Bt Status</title></head>
      <body style="background:#0f0f0f;color:#00ff9d;font-family:monospace;text-align:center;padding:50px;">
        <h1 style="color:#00ff9d;">Discord-Bt Online 24/7</h1>
        <p>Status: <strong>Active</strong> • Uptime: ${Math.floor(process.uptime() / 3600)}h</p>
        <p style="color:#888;">Powered by Render • Made with ❤️ by AlexDev</p>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  log.success(`Keep-alive server activo en puerto ${chalk.cyan(PORT)}`);
});

// ────────────────────────────────────────────────
//  Login del bot (último paso)
// ────────────────────────────────────────────────
if (!process.env.DISCORD_TOKEN) {
  log.fatal('DISCORD_TOKEN no encontrado en .env');
  process.exit(1);
}

client.login(process.env.DISCORD_TOKEN).catch(err => {
  log.fatal(`Error al iniciar sesión: ${err}`);
  process.exit(1);
});
