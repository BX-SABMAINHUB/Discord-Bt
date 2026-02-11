# Discord-Bt

![Discord-Bt Logo](https://via.placeholder.com/150?text=Discord-Bt)  <!-- Agrega un logo real si quieres -->

Template para hostear bots de Discord 24/7 GRATIS en Render, como Railway. Cada usuario forkea este repo, pone su token y deploya su bot propio. Súper estable con logging, error handling y auto-reconnect.

## Por qué esto?
- Railway/Render free tienen límites, pero con keep-alive + UptimeRobot, tu bot está online siempre.
- Fácil: Fork, config, deploy en 5 min.
- Multi-gente: Cada uno forkea y hostea su bot – no server compartido (para seguridad).
- Curado: Bot básico listo, expande con comandos.

## Paso a Paso para Usar (para ti o otros)
1. **Crea/Fork el Repo**:
   - Fork este repo en GitHub (botón Fork arriba).
   - Clona tu fork: `git clone https://github.com/tuusuario/Discord-Bt.git`.

2. **Configura el Bot**:
   - Copia `.env.example` a `.env`.
   - Pega tu DISCORD_TOKEN (de discord.com/developers > Tu app > Bot > Token).
   - Edita `index.js` para agregar comandos (e.g., !kick, !ban).

3. **Test Local (opcional)**:
   - `npm install`
   - `npm start`
   - Invita el bot a tu server: Developer Portal > OAuth2 > URL Generator > bot scope > permissions > generate URL y agrega.

4. **Deploy a Render (gratis, 24/7)**:
   - Ve a render.com, login con GitHub.
   - New > Web Service > Connect tu fork de Discord-Bt.
   - Runtime: Node.
   - Build Command: `npm install`
   - Start Command: `node index.js`
   - Add Env Var: DISCORD_TOKEN = tu-token.
   - Plan: Free.
   - Deploy! (Obtén URL como discord-bt-tuyo.onrender.com).

5. **Hazlo 24/7 con Pings**:
   - Render free duerme después de 15 min sin tráfico.
   - Usa UptimeRobot (uptimerobot.com, gratis): New Monitor > HTTP > URL = tu-render-url > cada 5 min.
   - ¡Bot online siempre!

6. **Personaliza y Update**:
   - Edita código, git push.
   - Render auto-deploya desde GitHub.
   - Agrega más: Slash commands (discord.js guide), database (Mongo free tier).

## Troubleshooting Súper Curado
- **Error Login**: Token inválido – regenera en Developer Portal, activa intents.
- **Bot no responde**: Check logs en Render > Logs. Asegura intents en portal.
- **Sleep en Render**: Confirma UptimeRobot pings cada 5 min.
- **Límite Free**: Si bot grande, upgrada Render ($7/mes) o usa Oracle VPS free (más potente, busca tutorial).
- **Seguridad**: Nunca subas .env a GitHub – usa .gitignore.

## Expansión Avanzada
- Agrega slash commands: client.commands = new Collection(); etc (discord.js docs).
- Database: Integra MongoDB Atlas free.
- Multi-bot: Para hostear varios en uno, usa PM2 (npm i pm2), pero free tier limita CPU.

Made by AlexDev – Star si te sirve. Si error, issue en repo!
