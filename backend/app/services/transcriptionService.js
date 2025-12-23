import fs from "fs";
import path from "path";

import openai from "./openaiClient.js";

const DEFAULT_WHISPER_MODEL = process.env.WHISPER_MODEL || "whisper-1";

export async function transcribeAudio({ filePath, originalName, language = "as" }) {
  if (!openai) {
    throw new Error("OpenAI client is not configured");
  }

  const resolvedPath = path.resolve(filePath);
  const fileStream = fs.createReadStream(resolvedPath);

  const response = await openai.audio.transcriptions.create({
    file: fileStream,
    model: DEFAULT_WHISPER_MODEL,
    language,
  });

  if (!response || typeof response.text !== "string") {
    throw new Error("Unexpected transcription response from OpenAI");
  }

  return response.text;
}
