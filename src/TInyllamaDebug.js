import React, { useState, useEffect } from 'react';
import { fetchEventSource } from '@microsoft/fetch-event-source';

const TinyllamaDebug = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedModel, setSelectedModel] = useState('tinyllama');
  const [availableModels, setAvailableModels] = useState([]);
  const [loadingModels, setLoadingModels] = useState(false);

  // Default models as fallback
  const defaultModels = [
    { id: 'tinyllama', name: 'TinyLlama (Fast)', description: 'Quick responses, good for simple issues' },
    { id: 'deepseek-r1:1.5b', name: 'DeepSeek R1 (Smart)', description: 'More detailed analysis, better for complex problems' }
  ];

  // Fetch available models from Ollama
  const fetchModels = async () => {
    setLoadingModels(true);
    try {
      const response = await fetch('http://localhost:11434/api/tags');
      if (response.ok) {
        const data = await response.json();
        const models = data.models.map(model => ({
          id: model.name,
          name: `${model.name} (${(model.size / 1024 / 1024).toFixed(1)}MB)`,
          description: `Model size: ${(model.size / 1024 / 1024).toFixed(1)}MB`
        }));
        setAvailableModels(models);
        if (models.length > 0 && !models.find(m => m.id === selectedModel)) {
          setSelectedModel(models[0].id);
        }
      } else {
        setAvailableModels(defaultModels);
      }
    } catch (err) {
      console.error('Error fetching models:', err);
      setAvailableModels(defaultModels);
    } finally {
      setLoadingModels(false);
    }
  };

  // Load models on component mount
  useEffect(() => {
    fetchModels();
  }, []);

  const handleSubmit = () => {
    if (!input.trim()) {
      setError('Please enter some code or error message first.');
      return;
    }

    setResponse('');
    setError('');
    setLoading(true);

    fetchEventSource('http://localhost:11434/v1/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: selectedModel,
        prompt: `Suggest a fix for this front-end issue:\n${input}`,
        max_tokens: 150,
        temperature: 0,
        stream: true,
      }),
      onmessage(event) {
        if (event.data === '[DONE]') {
          setLoading(false);
          return;
        }
        try {
          const data = JSON.parse(event.data);
          const chunk = data.choices?.[0]?.text || '';
          setResponse(prev => prev + chunk);
        } catch (err) {
          console.error('Error parsing SSE data:', err);
          setError('Error parsing response from Ollama');
          setLoading(false);
        }
      },
      onerror(err) {
        console.error('Streaming error:', err);
        setError(`Connection error: ${err.message}. Make sure Ollama is running.`);
        setLoading(false);
      },
    });
  };

  return (
    <div style={{ margin: '20px', maxWidth: '600px' }}>
      <h2>TinyLlama Frontend Debugger</h2>
      
      {/* Model Selector */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
          <label style={{ fontWeight: 'bold' }}>
            Choose AI Model:
          </label>
          <button 
            onClick={fetchModels}
            disabled={loadingModels}
            style={{ 
              padding: '4px 8px', 
              fontSize: '12px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '3px',
              cursor: 'pointer'
            }}
          >
            {loadingModels ? 'Loading...' : '🔄 Refresh'}
          </button>
        </div>
        <select 
          value={selectedModel} 
          onChange={(e) => setSelectedModel(e.target.value)}
          style={{ 
            padding: '8px', 
            borderRadius: '4px', 
            border: '1px solid #ccc',
            width: '100%',
            marginBottom: '5px'
          }}
        >
          {availableModels.map(model => (
            <option key={model.id} value={model.id}>
              {model.name}
            </option>
          ))}
        </select>
        <small style={{ color: '#666' }}>
          {availableModels.find(m => m.id === selectedModel)?.description || 'Select a model'}
        </small>
      </div>

      <textarea
        style={{ width: '100%', height: '120px' }}
        placeholder="Paste your front-end code or error message here..."
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <button onClick={handleSubmit} disabled={loading} style={{ marginTop: '10px' }}>
        {loading ? 'Loading...' : `Get Fix Suggestion (${selectedModel})`}
      </button>
      
      {error && (
        <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#ffebee', color: '#c62828', borderRadius: '5px' }}>
          <strong>Error:</strong> {error}
        </div>
      )}
      
      <pre style={{ marginTop: '20px', whiteSpace: 'pre-wrap', backgroundColor: '#f4f4f4', padding: '15px', borderRadius: '5px' }}>
        {response}
      </pre>
    </div>
  );
};

export default TinyllamaDebug;
