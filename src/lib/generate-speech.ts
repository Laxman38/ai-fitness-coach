export async function generateSpeech(text: string): Promise<string> {
  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.error || "TTS API failed");
    }

    const data = await res.json();

    // Return a base64 data URL
    return `data:audio/mpeg;base64,${data.audio}`;
  } catch (err) {
    console.error("generateSpeech error:", err);
    throw err;
  }
}
