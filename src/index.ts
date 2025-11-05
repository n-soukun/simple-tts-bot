import "dotenv/config";
import { Client, GatewayIntentBits, Message } from "discord.js";

import wrappers from "./sugardjs";
import { getConnectionData } from "./connection";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
  ],
});

client.once("ready", () => {
  console.log(`Ready! Logged in as ${client.user?.tag}`);
});

client.on("interactionCreate", wrappers.interactionCreateHandler);

client.on("messageCreate", (message: Message) => {
  const data = getConnectionData(message.guildId!);
  if (!data) return;
  if (message.channelId !== data.channelId) return;
  data.connection.read(message.content);
});

client.login(process.env.DISCORD_TOKEN);
