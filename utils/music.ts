import { Audio } from 'expo-av'
import * as Speech from 'expo-speech'

let audioReady = false

export async function initAudio() {
  if (audioReady) return
  await Audio.setAudioModeAsync({
    allowsRecordingIOS: false,
    staysActiveInBackground: false,
    playsInSilentModeIOS: true,  // iOS fala mesmo no silencioso
    shouldDuckAndroid: true,     // Android reduz áudio de outros apps
    playThroughEarpieceAndroid: false,
    // ❌ Removidos: interruptionModeAndroid / interruptionModeIOS
  })
  audioReady = true
}

export async function play(uri?: string) {
  if (!uri) return
  await initAudio()
  const { sound } = await Audio.Sound.createAsync({ uri }, { shouldPlay: true })
  sound.setOnPlaybackStatusUpdate((st: any) => {
    if (st?.didJustFinish || st?.isLoaded === false) sound.unloadAsync()
  })
}

export async function speak(text: string, opts?: Speech.SpeechOptions) {
  await initAudio()
  Speech.stop()
  Speech.speak(text, { language: 'pt-BR', pitch: 1, rate: 1, ...opts })
}

export async function sayItem(name: string, audioUri?: string) {
  if (audioUri) return play(audioUri)
  return speak(name)
}

export async function sayPhraseWant(name: string, audioUri?: string, audioPhraseUri?: string) {
  if (audioPhraseUri) return play(audioPhraseUri)
  if (audioUri) return play(audioUri)
  return speak(`Eu quero ${name}`)
}

export async function recordAudio(maxDurationMs: number): Promise<string | undefined> {
  await initAudio() 
  const { recording } = await Audio.Recording.createAsync({
    // @ts-ignore RECORDING_OPTION_ANDROID_OUTPUT_FORMAT_M4A
    android: { extension: '.m4a', outputFormat: Audio.AndroidOutputFormat.M4A, audioEncoder: Audio.AndroidAudioEncoder.AAC, sampleRate: 44100, numberOfChannels: 2, bitRate: 128000 },
    // @ts-ignore
    ios: { extension: '.m4a', outputFormat: Audio.IOSOutputFormat.M4A, audioEncoder: Audio.AndroidAudioEncoder.AAC, sampleRate: 44100, numberOfChannels: 2, bitRate: 128000 },
  })
  await recording.prepareToRecordAsync()
  await recording.startAsync()
  await new Promise(resolve => setTimeout(resolve, maxDurationMs))
  await recording.stopAndUnloadAsync()
  const uri = recording.getURI()
  return uri ?? undefined
}
