import { KokoroTTS } from "kokoro-js";

const t0 = Date.now();
const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "q8" });
console.log("Loaded cached model in", ((Date.now() - t0) / 1000).toFixed(2), "s");

const script = "Most AI video pipelines burn two hundred dollars a month on APIs. We just built one on a single Mac Mini for zero dollars. Here is the exact local benchmark on Apple M4.";
const t1 = Date.now();
const audio = await tts.generate(script, { voice: "am_michael" });
const genSec = (Date.now() - t1) / 1000;
await audio.save("test_kokoro.wav");
const durSec = audio.audio.length / audio.sampling_rate;
console.log(`Generated ${durSec.toFixed(2)}s audio in ${genSec.toFixed(2)}s (${(durSec / genSec).toFixed(2)}x real-time)`);
