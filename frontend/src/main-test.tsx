import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/globals.css';

const TestApp = () => {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-4">🎬 BOSS AI</h1>
        <p className="text-xl text-white/90 mb-8">Video Generation Engine</p>
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-8 max-w-md">
          <p className="text-white text-lg">✅ Frontend is loading correctly!</p>
          <p className="text-white/70 mt-4">Servers: </p>
          <ul className="text-white/70 mt-2 text-left">
            <li>✓ Frontend: localhost:3000</li>
            <li>✓ Backend: localhost:3001</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <TestApp />
  </React.StrictMode>,
);
