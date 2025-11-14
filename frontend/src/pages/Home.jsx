import React from 'react';
import Navbar from '../components/Navbar';
import TranslationInterface from '../components/TranslationInterface';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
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
        
        <div className="mt-16 text-center text-gray-400">
          <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="p-6 bg-gray-800 rounded-lg">
              <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-blue-400 text-xl font-bold mb-4 mx-auto">1</div>
              <h3 className="text-xl font-medium mb-2">Record Your Voice</h3>
              <p className="text-gray-400">Click the record button and speak in Assamese</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-lg">
              <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-blue-400 text-xl font-bold mb-4 mx-auto">2</div>
              <h3 className="text-xl font-medium mb-2">AI Processing</h3>
              <p className="text-gray-400">Our system translates your speech to English</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-lg">
              <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-blue-400 text-xl font-bold mb-4 mx-auto">3</div>
              <h3 className="text-xl font-medium mb-2">Hear the Translation</h3>
              <p className="text-gray-400">Listen to the English translation instantly</p>
            </div>
          </div>
        </div>
      </main>
      
      <footer className="bg-gray-800 mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Assamese Voice Translator. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
