import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { setAuthToken } from './utils';

// Set token on page load
const token = localStorage.getItem('token');
if (token) {
  setAuthToken(token);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);