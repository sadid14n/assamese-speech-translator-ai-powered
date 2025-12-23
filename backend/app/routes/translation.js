import { Router } from "express";
import { translateText } from "../services/translationService.js";

const router = Router();

router.post("/translate", async (req, res) => {
  const { text, targetLanguage } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: "Text is required for translation" });
  }
  if (!targetLanguage) {
    return res
      .status(400)
      .json({ error: "Target language is required for translation" });
  }

  try {
    const translatedText = await translateText({ text, targetLanguage });
    res.json({ translatedText });
  } catch (error) {
    console.error("Translation error:", error);
    res.status(500).json({
      error: "Failed to translate text",
      details:
        process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

export default router;
