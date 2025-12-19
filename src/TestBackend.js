import React, { useState } from 'react';

const TestBackend = () => {
  const [result, setResult] = useState('');

  const testConnection = async () => {
    try {
      const response = await fetch('http://localhost:5000/test');
      const data = await response.json();
      setResult(`✅ Backend connected: ${data.message}`);
    } catch (error) {
      setResult(`❌ Backend connection failed: ${error.message}`);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Backend Connection Test</h2>
      <button onClick={testConnection}>Test Backend</button>
      <p>{result}</p>
    </div>
  );
};

export default TestBackend;