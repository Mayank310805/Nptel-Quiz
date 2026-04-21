import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { QuizProvider } from './context/QuizContext.js';
import './styles/App.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QuizProvider>
      <App />
    </QuizProvider>
  </React.StrictMode>,
);
