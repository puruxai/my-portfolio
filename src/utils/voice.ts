"use client";

// High-Quality Neural AI Voice Selector for Young Male Accent (Purusottam Dash Persona)
export function getYoungMaleVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;

  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  // Priority 1: Indian English Natural Male Voices (e.g. Microsoft Rishi, Prabhat, Google en-IN)
  const inMale = voices.find(
    (v) => (v.lang.includes("en-IN") || v.lang.includes("en_IN")) &&
           (v.name.includes("Rishi") || v.name.includes("Prabhat") || v.name.includes("Male") || v.name.includes("Natural"))
  );
  if (inMale) return inMale;

  // Priority 2: Premium Neural English Male Voices (Google US English, Microsoft David/Guy/Natural)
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

  // Priority 3: Any English Male voice
  const englishMale = voices.find(
    (v) => v.lang.includes("en") &&
           !v.name.includes("Female") &&
           !v.name.includes("Zira") &&
           !v.name.includes("Samantha") &&
           !v.name.includes("Karen") &&
           !v.name.includes("Victoria")
  );
  if (englishMale) return englishMale;

  // Fallback: Default English voice
  return voices.find((v) => v.lang.includes("en")) || voices[0] || null;
}

export function speakText(
  text: string,
  onEnd?: () => void,
  onError?: () => void
): SpeechSynthesisUtterance | null {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;

  // Cancel any ongoing speech to prevent overlapping playback
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const voice = getYoungMaleVoice();

  if (voice) {
    utterance.voice = voice;
  }

  // Pacing and pitch for confident, friendly, 20-22 year old young male persona
  utterance.rate = 0.96;
  utterance.pitch = 1.0;

  if (onEnd) utterance.onend = onEnd;
  if (onError) utterance.onerror = onError;

  window.speechSynthesis.speak(utterance);
  return utterance;
}
