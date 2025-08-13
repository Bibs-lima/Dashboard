import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { CasaProvider } from './context/CasaContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <CasaProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </CasaProvider>
);