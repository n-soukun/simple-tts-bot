import { SlashCommandBuilder } from "discord.js";
import { wrapper } from "sugar-djs";

import { isCachedGuild } from "../middlewares";

export default wrapper
  .setCommand(
    new SlashCommandBuilder().setName("ping").setDescription("Send message!")
  )
  .addMiddleware(isCachedGuild)
  .setProcess(({ interaction }) => {
    interaction.reply({ content: "Ping!" });
  });
