import React from 'react'
import ReactDOM from 'react-dom/client'
import { GoogleOAuthProvider } from '@react-oauth/google'
import App from './App.jsx'
import './index.css'

const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim()
const isGoogleOAuthConfigured = Boolean(
  GOOGLE_CLIENT_ID &&
    !GOOGLE_CLIENT_ID.includes('YOUR_') &&
    GOOGLE_CLIENT_ID.endsWith('.apps.googleusercontent.com')
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID || '000000000000-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.apps.googleusercontent.com'}>
      <App googleOAuthConfigured={isGoogleOAuthConfigured} />
    </GoogleOAuthProvider>
  </React.StrictMode>
)
