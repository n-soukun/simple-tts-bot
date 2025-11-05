import { VoiceConnection } from "@discordjs/voice";
import { TTSVoiceConnection } from "./tts";

interface ConnectionMapData {
  channelId: string;
  connection: TTSVoiceConnection;
}

const connections = new Map<string, ConnectionMapData>();

export const getConnectionData = (
  guildId: string
): ConnectionMapData | undefined => {
  return connections.get(guildId);
};

export const setConnectionData = (
  guildId: string,
  channelId: string,
  connection: VoiceConnection
): void => {
  const ttsConnection = new TTSVoiceConnection(connection);
  connections.set(guildId, {
    channelId,
    connection: ttsConnection,
  });
};

export const deleteConnectionData = (guildId: string): void => {
  const data = connections.get(guildId);
  if (data) {
    data.connection.destroy();
  }
  connections.delete(guildId);
};
