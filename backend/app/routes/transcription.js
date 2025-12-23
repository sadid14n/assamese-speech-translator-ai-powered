import { Router } from "express";
import multer from "multer";
import fs from "fs";
import path from "path";

import { transcribeAudio } from "../services/transcriptionService.js";

const router = Router();

const upload = multer({
  dest: path.join(process.cwd(), "uploads"),
  limits: {
    fileSize: 25 * 1024 * 1024,
  },
});

router.post("/transcribe", upload.single("audio"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No audio file provided" });
  }

  const language = req.body.language || "as";

  try {
    const transcript = await transcribeAudio({
      filePath: req.file.path,
      originalName: req.file.originalname,
      language,
    });

    fs.unlink(req.file.path, () => {});

    res.json({ transcript });
  } catch (error) {
    console.error("Transcription error:", error);
    res.status(500).json({
      error: "Failed to transcribe audio",
      details:
        process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
});

export default router;
