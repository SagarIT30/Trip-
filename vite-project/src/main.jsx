import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';

// ⚠️ REPLACE THIS WITH YOUR ACTUAL GOOGLE CLIENT ID
const VITE_GOOGLE_AUTH_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID_GOES_HERE";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={VITE_GOOGLE_AUTH_CLIENT_ID}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </GoogleOAuthProvider>
  </React.StrictMode>,
);