import { SlashCommandBuilder } from "discord.js";
import { wrapper } from "sugar-djs";

import { isCachedGuild } from "../middlewares";
import { deleteConnectionData } from "../connection";

export default wrapper
  .setCommand(
    new SlashCommandBuilder().setName("stop").setDescription("Stop TTS")
  )
  .addMiddleware(isCachedGuild)
  .setProcess(async ({ interaction }) => {
    deleteConnectionData(interaction.guildId);
    interaction.reply({ content: "TTSを停止しました！" });
  });
