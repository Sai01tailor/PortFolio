import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './sketchy-filters.css'
import App from './App.jsx'
import { initializePortfolio } from './api/portfolioClient'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'motion/react'

initializePortfolio()
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
)
