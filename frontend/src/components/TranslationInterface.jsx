import { useEffect, useRef, useState } from "react";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

function TranslationInterface() {
  const [audioUrl, setAudioUrl] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");

  const [transcript, setTranscript] = useState("");
  const [translation, setTranslation] = useState("");
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);

  const canRecord =
    typeof navigator !== "undefined" &&
    navigator.mediaDevices &&
    typeof window !== "undefined" &&
    "MediaRecorder" in window;

  useEffect(() => {
    if (!isRecording) return;
    timerRef.current = setInterval(() => {
      setDuration((d) => d + 1);
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  function resetTimer() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setDuration(0);
  }

  const processRecording = async (blob) => {
    if (!blob) return;
    setError("");
    setTranscript("");
    setTranslation("");
    setIsTranscribing(true);
    setIsTranslating(false);

    try {
      const file = new File([blob], `recording-${Date.now()}.webm`, {
        type: "audio/webm",
      });

      const formData = new FormData();
      formData.append("audio", file);
      formData.append("language", "as");

      const response = await fetch(`${API_BASE_URL}/transcribe`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "Transcription failed");
      }

      const transcriptText = data.transcript || "";
      setTranscript(transcriptText);

      if (!transcriptText.trim()) {
        setIsTranscribing(false);
        return;
      }

      setIsTranslating(true);

      const translateResponse = await fetch(`${API_BASE_URL}/translate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: transcriptText,
          targetLanguage: "en",
        }),
      });

      const translateData = await translateResponse.json().catch(() => ({}));
      if (!translateResponse.ok) {
        throw new Error(translateData.error || "Translation failed");
      }

      setTranslation(translateData.translatedText || "");
    } catch (err) {
      console.error("Processing error", err);
      setError(err.message || "Failed to process recording.");
    } finally {
      setIsTranscribing(false);
      setIsTranslating(false);
    }
  };

  const startRecording = async () => {
    try {
      setError("");
      setTranscript("");
      setTranslation("");
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        setAudioUrl("");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      const mediaRecorder = new MediaRecorder(stream);
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        if (audioUrl) {
          URL.revokeObjectURL(audioUrl);
        }

        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        setIsRecording(false);
        resetTimer();
        processRecording(blob);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setDuration(0);
      mediaRecorderRef.current = mediaRecorder;
    } catch (err) {
      console.error("Error starting recording", err);
      setError(
        "Unable to access microphone. Please check browser permissions and try again."
      );
    }
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current) return;
    mediaRecorderRef.current.stop();
    mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
    mediaRecorderRef.current = null;
  };

  const handleCopy = async (value) => {
    if (!value) return;
    if (!navigator.clipboard) {
      setError("Clipboard not available in this browser.");
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
    } catch (err) {
      console.error("Copy error", err);
      setError("Failed to copy text.");
    }
  };

  const handleTextToSpeech = () => {
    if (!translation) return;
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setError("Text-to-speech is not available in this browser.");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(translation);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Assamese input card */}
        <section className="relative rounded-2xl bg-white/95 p-6 shadow-xl text-slate-900">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Assamese Input</span>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px]">
              Dialect: Standard
            </span>
          </div>

          <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
            <span className="font-mono text-sm">
              {formatDuration(duration)}
            </span>
            {(isTranscribing || isTranslating) && (
              <span className="text-emerald-600">
                {isTranscribing
                  ? "Transcribing..."
                  : "Translating..."}
              </span>
            )}
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              disabled={!canRecord}
              onClick={isRecording ? stopRecording : startRecording}
              className={`relative flex h-20 w-20 items-center justify-center rounded-full border-4 shadow-lg transition-colors duration-150 ${
                isRecording
                  ? "border-rose-300 bg-rose-500 text-rose-50"
                  : "border-emerald-300 bg-emerald-500 text-emerald-50"
              }`}
            >
              <span className="text-2xl">
                {isRecording ? "■" : "🎙"}
              </span>
            </button>

            <div className="flex-1 h-16 rounded-xl border border-emerald-200/60 bg-gradient-to-r from-emerald-100/70 via-teal-100/70 to-sky-100/70" />
          </div>

          <div className="mt-6 min-h-[3rem] text-sm text-slate-700">
            {transcript
              ? transcript
              : "Your Assamese transcript will appear here after recording."}
          </div>

          {!canRecord && (
            <p className="mt-3 text-xs text-amber-600">
              Browser recording is not available in this environment.
            </p>
          )}

          {error && (
            <p className="mt-3 text-xs text-rose-600">{error}</p>
          )}
        </section>

        {/* English output card */}
        <section className="flex flex-col rounded-2xl bg-white/95 p-6 shadow-xl text-slate-900">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>English Output (Translation)</span>
          </div>

          <div className="flex-1 min-h-[4rem] rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800">
            {translation
              ? translation
              : "Your English translation will appear here after processing."}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleCopy(translation)}
              disabled={!translation}
              className="inline-flex items-center rounded-md bg-emerald-500 px-3 py-1.5 font-medium text-emerald-950 disabled:cursor-not-allowed disabled:bg-emerald-300"
            >
              Copy
            </button>
            <button
              type="button"
              onClick={handleTextToSpeech}
              disabled={!translation}
              className="inline-flex items-center rounded-md border border-slate-300 px-3 py-1.5 font-medium text-slate-800 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-400"
            >
              Text-to-Speech
            </button>
          </div>
        </section>
      </div>

      {audioUrl && (
        <div className="hidden">
          <audio src={audioUrl} />
        </div>
      )}
    </div>
  );
}

export default TranslationInterface;
