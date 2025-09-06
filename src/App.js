import React, { useState } from 'react';
import axios from 'axios';

export default function App() {
  const [text, setText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [language, setLanguage] = useState('es'); // default Spanish

  const translateText = async () => {
    try {
      const response = await axios.post(
        'https://your-rapidapi-endpoint-for-translation',
        {
          text: text,
          target_lang: language
        },
        {
          headers: {
            'X-RapidAPI-Key': 'YOUR_RAPIDAPI_KEY',
            'X-RapidAPI-Host': 'your-rapidapi-host'
          }
        }
      );
      setTranslatedText(response.data.translated_text);
    } catch (error) {
      console.error('Error translating text:', error);
      setTranslatedText('Translation failed');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Text Translator</h1>

      <textarea
        className="w-full max-w-xl p-4 border rounded-lg mb-4"
        rows={5}
        placeholder="Enter text in English..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select
        className="w-full max-w-xl p-2 mb-4 border rounded-lg"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="es">Spanish</option>
        <option value="fr">French</option>
        <option value="de">German</option>
        <option value="hi">Hindi</option>
        <option value="zh">Chinese</option>
      </select>

      <button
        className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
        onClick={translateText}
      >
        Translate
      </button>

      {translatedText && (
        <div className="mt-6 w-full max-w-xl p-4 bg-white rounded-lg shadow">
          <h2 className="font-semibold mb-2">Translated Text:</h2>
          <p>{translatedText}</p>
        </div>
      )}
    </div>
  );
}
