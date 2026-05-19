import { default as gv } from '../GlobalVars.js'
import { soundEffects, musics } from './Sounds.js';

export const AudioSystem = {
  context: new AudioContext(),
  buffers: {},

  async load(name, src) {
    const response = await fetch(src);//Baixa o arquivo de áudio
    const arrayBuffer = await response.arrayBuffer(); // Converte a resposta em um ArrayBuffer
    const audioBuffer = await this.context.decodeAudioData(arrayBuffer);//
    this.buffers[name] = audioBuffer;//Armazena o AudioBuffer no objeto buffers
  },

  play(name) {
    const buffer = this.buffers[name];
    if (!buffer) return;

    const volume = this.context.createGain()
    const source = this.context.createBufferSource();
    volume.gain.value = 0.2;
    source.buffer = buffer;
    source.connect(volume);
    volume.connect(this.context.destination);

    console.log(name);
    source.start(0);
  }
};

(async () => {
  console.log("carregando soundEffects ...")
  for (let soundEffect of soundEffects) {
    console.log(soundEffect);
    await AudioSystem.load(soundEffect.name, soundEffect.src).catch((error) => {
      console.error(
        `Erro ao carregar o efeito sonoro "${soundEffect.name}" \n Error: ${error}`);
    });
  }
  gv.carregando.sounds = true;
})();


// setInterval(() => {
//   AudioSystem.play("Silencio");
// }, 1500);

