import {
  AudioPlayer,
  createAudioPlayer,
  createAudioResource,
  VoiceConnection,
  entersState,
  AudioPlayerStatus,
} from "@discordjs/voice";
import * as openjtalk from "openjtalk.js";

export class TTSVoiceConnection {
  queue: string[] = [];
  audioPlayer: AudioPlayer;
  speaking: boolean = false;
  constructor(private connection: VoiceConnection) {
    this.audioPlayer = createAudioPlayer();
    this.connection.subscribe(this.audioPlayer);
  }

  read(content: string) {
    this.queue.push(content);
    if (!this.speaking) {
      this.playNext();
    }
  }

  destroy() {
    this.connection.destroy();
  }

  private async playNext() {
    const nextContent = this.queue.shift();
    if (nextContent) {
      this.speaking = true;
      const stream = openjtalk.stream(nextContent);
      const audioResource = createAudioResource(stream);
      this.audioPlayer.play(audioResource);
      await entersState(this.audioPlayer, AudioPlayerStatus.Playing, 5_000);
      await entersState(this.audioPlayer, AudioPlayerStatus.Idle, 30_000);
      this.playNext();
    } else {
      this.speaking = false;
    }
  }
}
