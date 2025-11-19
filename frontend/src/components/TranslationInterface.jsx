import React, { useState, useRef, useEffect } from 'react';
import { FaMicrophone, FaPlay, FaStop, FaSpinner } from 'react-icons/fa';

const TranslationInterface = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState(null);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [translatedText, setTranslatedText] = useState('');
  const [translatedAudio, setTranslatedAudio] = useState(null);
  const mediaRecorder = useRef(null);
  const audioChunks = useRef([]);
  const audioRef = useRef(null);
  const translatedAudioRef = useRef(null);

  // Initialize media recorder
  useEffect(() => {
    if (typeof window !== 'undefined') {
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
          mediaRecorder.current = new MediaRecorder(stream);
          
          mediaRecorder.current.ondataavailable = (event) => {
            if (event.data.size > 0) {
              audioChunks.current.push(event.data);
            }
          };

          mediaRecorder.current.onstop = () => {
            const audioBlob = new Blob(audioChunks.current, { type: 'audio/wav' });
            const audioUrl = URL.createObjectURL(audioBlob);
            setRecordedAudio(audioUrl);
            setRecordedBlob(audioBlob);
            
            // Here you would typically send the audio to your backend for processing
            // For now, we'll simulate a response
            simulateTranslation(audioBlob);
          };
        })
        .catch(err => {
          console.error('Error accessing microphone:', err);
        });
    }

    return () => {
      if (mediaRecorder.current && mediaRecorder.current.stream) {
        mediaRecorder.current.stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startRecording = () => {
    if (mediaRecorder.current && mediaRecorder.current.state !== 'recording') {
      audioChunks.current = [];
      mediaRecorder.current.start();
      setIsRecording(true);
      setRecordedAudio(null);
      setTranslatedText('');
      setTranslatedAudio(null);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && mediaRecorder.current.state === 'recording') {
      mediaRecorder.current.stop();
      setIsRecording(false);
      setIsProcessing(true);
    }
  };

  const playRecordedAudio = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  const playTranslatedAudio = () => {
    if (translatedAudioRef.current) {
      translatedAudioRef.current.play();
    }
  };

  // Simulate translation for demo purposes
  const simulateTranslation = async (audioBlob) => {
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.wav');

      const response = await fetch('http://localhost:8000/api/translate-audio', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Translation failed');
      }

      const contentType = response.headers.get('content-type') || '';

      if (contentType.includes('application/json')) {
        const data = await response.json();

        if (data.translatedText) {
          setTranslatedText(data.translatedText);
        }

        if (data.translatedAudioUrl) {
          setTranslatedAudio(data.translatedAudioUrl);
        } else if (data.translatedAudioBase64) {
          const audioUrl = `data:audio/wav;base64,${data.translatedAudioBase64}`;
          setTranslatedAudio(audioUrl);
        }
      } else if (contentType.startsWith('audio/')) {
        const translatedBlob = await response.blob();
        const translatedUrl = URL.createObjectURL(translatedBlob);
        setTranslatedAudio(translatedUrl);
      }
    } catch (error) {
      console.error('Error processing translation:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-8 bg-glass-dark/30 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/10 overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/20 rounded-full filter blur-3xl -z-10"></div>
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-purple-500/20 rounded-full filter blur-3xl -z-10"></div>
      
      <div className="relative">
        <h2 className="text-3xl font-bold text-white mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Assamese to English Voice Translator
        </h2>
        
        {/* Recording Section */}
        <div className="mb-10 p-8 bg-glass-darker/50 backdrop-blur-md rounded-xl border border-white/10 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-semibold text-white mb-1">Record Assamese Audio</h3>
              <p className="text-gray-400 text-sm">Speak clearly in Assamese for best results</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {!isRecording ? (
                <button
                  onClick={startRecording}
                  className={`flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 ${
                    isProcessing 
                      ? 'bg-gray-600 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-400 hover:to-pink-500 shadow-lg hover:shadow-red-500/30'
                  } text-white`}
                  disabled={isProcessing}
                >
                  <div className="flex items-center">
                    <FaMicrophone className="mr-2 text-lg" />
                    {recordedAudio ? 'Re-record' : 'Start Recording'}
                  </div>
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-red-600 to-pink-700 hover:from-red-500 hover:to-pink-600 text-white rounded-xl font-medium shadow-lg hover:shadow-red-500/30 transition-all duration-300 transform hover:scale-105"
                >
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                    <FaStop className="mr-2" />
                    Stop Recording
                  </div>
                </button>
              )}
              
              {recordedAudio && !isRecording && (
                <button
                  onClick={playRecordedAudio}
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-medium shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105"
                >
                  <FaPlay className="mr-2" />
                  Preview Recording
                </button>
              )}
            </div>
          </div>
          
          {isProcessing && (
            <div className="mt-6 p-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
              <div className="flex items-center justify-center space-x-3">
                <div className="relative">
                  <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FaMicrophone className="text-blue-400 text-sm" />
                  </div>
                </div>
                <span className="text-blue-300 font-medium">Translating your audio...</span>
              </div>
            </div>
          )}
          
          {recordedAudio && (
            <div className="mt-6">
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                  style={{ width: isProcessing ? '100%' : '0%' }}
                ></div>
              </div>
              <audio ref={audioRef} src={recordedAudio} className="w-full mt-2" />
            </div>
          )}
        </div>

        {/* Translation Result Section */}
        {translatedText && (
          <div className="p-8 bg-glass-darker/50 backdrop-blur-md rounded-xl border border-white/10 shadow-lg transition-all duration-500 transform hover:scale-[1.01]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">English Translation</h3>
              <span className="text-xs px-2 py-1 bg-white/10 text-blue-300 rounded-full">
                {translatedText.split(' ').length} words
              </span>
            </div>
            
            <div className="bg-black/30 p-6 rounded-lg border border-white/5 mb-6">
              <p className="text-gray-200 text-lg leading-relaxed">{translatedText}</p>
            </div>
            
            {translatedAudio && (
              <div className="flex justify-end">
                <button
                  onClick={playTranslatedAudio}
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white rounded-xl font-medium shadow-lg hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-105"
                >
                  <FaPlay className="mr-2" />
                  Play Translation
                </button>
              </div>
            )}
            <audio ref={translatedAudioRef} src={translatedAudio} className="invisible" />
          </div>
        )}
      </div>
    </div>
  );
};

export default TranslationInterface;
