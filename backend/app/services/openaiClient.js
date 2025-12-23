import OpenAI from "openai";

if (!process.env.OPENAI_API_KEY) {
  console.warn(
    "[backend] OPENAI_API_KEY is not set. Transcription and translation will fail until it is configured in backend/.env."
  );
}

const openaiClient = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default openaiClient;
