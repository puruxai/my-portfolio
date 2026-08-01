"use client";

// Phonetic Text Formatter for Flawless Pronunciation (Purusottam Dash = Pu-roo-sot-tum Dash)
export function sanitizeTextForSpeech(text: string): string {
  if (!text) return "";

  let s = text;

  // 1. EXACT NAME PRONUNCIATION FIX: "Purusottam Dash" -> "Puroosottum Dash" (Pu-roo-sot-tum Dash)
  s = s.replace(/Purusottam Dash/gi, "Puroosottum Dash");
  s = s.replace(/Purushottam Dash/gi, "Puroosottum Dash");
  s = s.replace(/Purusottam/gi, "Puroosottum");
  s = s.replace(/Purushottam/gi, "Puroosottum");

  // 2. TECHNICAL TERMS PRONUNCIATION FIXES
  s = s.replace(/PyTorch/gi, "Pie Torch");
  s = s.replace(/TensorFlow/gi, "Tensor Flow");
  s = s.replace(/FastAPI/gi, "Fast A P I");
  s = s.replace(/YOLOv8-Seg/gi, "YOLO v 8 Segmentation");
  s = s.replace(/YOLOv8/gi, "YOLO v 8");
  s = s.replace(/YOLO/gi, "YOLO");
  s = s.replace(/OpenCV/gi, "Open C V");
  s = s.replace(/SQL/gi, "Sequel");
  s = s.replace(/React\.js/gi, "React J S");
  s = s.replace(/LSTM/gi, "L S T M");
  s = s.replace(/GRU/gi, "G R U");
  s = s.replace(/WCAG/gi, "W C A G");
  s = s.replace(/PWA/gi, "P W A");
  s = s.replace(/ATS/gi, "A T S");
  s = s.replace(/ITER/gi, "I T E R");
  s = s.replace(/SOA/gi, "S O A");

  return s;
}

// Neural AI Voice Selector (Young, Soft, Warm 20-22 Year Old Male Persona)
export function getYoungMaleVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;

  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  // Priority 1: Neutral Indian English Neural Male Voices (Microsoft Rishi, Prabhat, Google en-IN)
  const inMale = voices.find(
    (v) => (v.lang.includes("en-IN") || v.lang.includes("en_IN")) &&
           (v.name.includes("Rishi") || v.name.includes("Prabhat") || v.name.includes("Male") || v.name.includes("Natural"))
  );
  if (inMale) return inMale;

  // Priority 2: Premium Neural Natural English Male Voices (Google US English, Microsoft David/Guy/Natural)
  const neuralMale = voices.find(
    (v) => v.lang.includes("en") &&
           (v.name.includes("Google US English") ||
            v.name.includes("Google UK English Male") ||
            v.name.includes("David") ||
            v.name.includes("Guy") ||
            v.name.includes("Natural") ||
            v.name.includes("Male")) &&
           !v.name.includes("Female") && !v.name.includes("Zira") && !v.name.includes("Samantha")
  );
  if (neuralMale) return neuralMale;

  // Priority 3: Any Non-female English voice
  const englishMale = voices.find(
    (v) => v.lang.includes("en") &&
           !v.name.includes("Female") &&
           !v.name.includes("Zira") &&
           !v.name.includes("Samantha") &&
           !v.name.includes("Karen") &&
           !v.name.includes("Victoria") &&
           !v.name.includes("Siri")
  );
  if (englishMale) return englishMale;

  return voices.find((v) => v.lang.includes("en")) || voices[0] || null;
}

export function speakText(
  text: string,
  onEnd?: () => void,
  onError?: () => void
): SpeechSynthesisUtterance | null {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;

  // Cancel any ongoing speech to eliminate audio overlap and clipping glitches
  window.speechSynthesis.cancel();

  // Apply phonetic text sanitization for name & tech terms
  const phoneticText = sanitizeTextForSpeech(text);
  const utterance = new SpeechSynthesisUtterance(phoneticText);
  const voice = getYoungMaleVoice();

  if (voice) {
    utterance.voice = voice;
  }

  // Smooth, calm, unhurried pacing & natural pitch (20-22 yr young male persona)
  utterance.rate = 0.94;
  utterance.pitch = 1.0;
  utterance.volume = 1.0;

  if (onEnd) utterance.onend = onEnd;
  if (onError) utterance.onerror = onError;

  window.speechSynthesis.speak(utterance);
  return utterance;
}
