import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {App} from './App'
import './style/theme.css'
import './style/global.css'




//import App from './App.tsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
