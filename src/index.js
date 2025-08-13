import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import { CasaProvider } from './context/CasaContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <CasaProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </CasaProvider>
);
