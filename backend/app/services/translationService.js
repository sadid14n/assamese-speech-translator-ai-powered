import openai from "./openaiClient.js";

const DEFAULT_TRANSLATION_MODEL = process.env.TRANSLATION_MODEL || "gpt-4o-mini";

export async function translateText({ text, targetLanguage }) {
  if (!openai) {
    throw new Error("OpenAI client is not configured");
  }

  const trimmed = text.trim();

  const systemPrompt =
    "You are a helpful translation engine. Translate the given Assamese text into the requested target language. " +
    "Return only the translated text, without additional commentary.";

  const completion = await openai.chat.completions.create({
    model: DEFAULT_TRANSLATION_MODEL,
    messages: [
      { role: "system", content: systemPrompt },
      {
        role: "user",
        content: `Target language: ${targetLanguage}\nAssamese text:\n${trimmed}`,
      },
    ],
    temperature: 0.3,
  });

  const choice = completion.choices?.[0]?.message?.content;
  if (!choice) {
    throw new Error("Empty translation from OpenAI");
  }

  return choice.trim();
}
