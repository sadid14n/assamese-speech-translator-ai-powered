import React from 'react';
import Navbar from '../components/Navbar';
import TranslationInterface from '../components/TranslationInterface';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-28 pb-12 md:pt-32">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            Assamese to English Voice Translator
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Speak in Assamese and get instant English voice translation powered by AI
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <TranslationInterface />
        </div>
      </main>
      
      <footer className="bg-gray-900 mt-16 py-10 border-t border-white/10">
        <div className="container mx-auto px-4 text-gray-400 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Assamese Voice Translator</h3>
            <p className="text-sm text-gray-400">
              A simple interface to record Assamese speech and hear instant English translations powered by AI.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wide">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wide">Feedback & Support</h4>
            <p className="text-sm text-gray-400 mb-2">
              Have ideas to improve the translator or found an issue?
            </p>
            <p className="text-sm text-gray-300">Reach out to us anytime at</p>
            <p className="text-sm text-blue-400">support@assamese-voice-translator.app</p>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-4 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Assamese Voice Translator. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
