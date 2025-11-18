"use client";

import { useState } from 'react';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [isMultimodal, setIsMultimodal] = useState(false);
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const inputData = isMultimodal
        ? { text: prompt, image: "placeholder.jpg" }
        : { text: prompt };

      const payload = {
        model_name: isMultimodal ? "anthropic-model" : "minimax-model",
        input_data: inputData,
      };

      const res = await fetch('http://127.0.0.1:8000/process', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      setResponse(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container mx-auto p-8 bg-gray-900 text-white min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Anthropic/MiniMax API Interface</h1>

      <div className="max-w-md mx-auto">
        <div className="mb-4">
          <label htmlFor="prompt-input" className="block text-sm font-medium mb-2">
            Enter your prompt:
          </label>
          <textarea
            id="prompt-input"
            rows={4}
            className="w-full p-2 rounded-md bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Explain quantum computing in simple terms."
          />
        </div>

        <div className="flex items-center mb-6">
          <input
            id="multimodal-checkbox"
            type="checkbox"
            className="h-4 w-4 rounded border-gray-600 bg-gray-800 text-blue-600 focus:ring-blue-500"
            checked={isMultimodal}
            onChange={(e) => setIsMultimodal(e.target.checked)}
          />
          <label htmlFor="multimodal-checkbox" className="ml-2 text-sm">
            Simulate Multi-modal Request (uses Anthropic API)
          </label>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md disabled:bg-gray-500"
        >
          {loading ? 'Processing...' : 'Submit'}
        </button>

        {error && (
          <div className="mt-6 p-4 bg-red-900 border border-red-700 text-red-200 rounded-md">
            <h2 className="font-bold">Error:</h2>
            <p>{error}</p>
          </div>
        )}

        {response && (
          <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-md">
            <h2 className="text-xl font-bold mb-2">API Response:</h2>
            <pre className="whitespace-pre-wrap text-sm">
              {JSON.stringify(response, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
