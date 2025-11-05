import { SlashCommandBuilder } from "discord.js";
import { wrapper } from "sugar-djs";

import { isCachedGuild } from "../middlewares";
import { setConnectionData } from "../connection";
import { joinVoiceChannel } from "@discordjs/voice";

export default wrapper
  .setCommand(
    new SlashCommandBuilder().setName("start").setDescription("Start TTS")
  )
  .addMiddleware(isCachedGuild)
  .setProcess(async ({ interaction }) => {
    const deferred = await interaction.deferReply();
    const userInVoiceChannel = interaction.member.voice.channel;

    if (!userInVoiceChannel) {
      deferred.edit({
        content: "ボイスチャンネルに参加していません",
      });
      return;
    }

    const connection = joinVoiceChannel({
      channelId: userInVoiceChannel.id,
      guildId: interaction.guildId,
      adapterCreator: interaction.guild.voiceAdapterCreator,
    });

    setConnectionData(interaction.guildId, interaction.channelId, connection);

    deferred.edit({ content: "TTSを開始しました！" });
  });
