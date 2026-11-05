import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/figma.css'
import './styles/figmaScale.css'
import './styles/policyFlags.css'
import './styles/catalogLifecycle.css'
import './styles/masterMenu.css'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
