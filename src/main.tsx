import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { isDevMode } from './components/devStepControl'
import './styles/figma.css'
import './styles/figmaScale.css'
import './styles/approvalModal.css'

// 주소의 `?dev`를 앱이 처음 열릴 때 읽어 둔다. (화면 이동 후에는 주소의 쿼리가 사라지므로)
isDevMode()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
