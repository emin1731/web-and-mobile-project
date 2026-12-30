import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ActiveUserProvider } from './context/ActiveUserProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ActiveUserProvider>
      <App />
    </ActiveUserProvider>
  </StrictMode>,
)
