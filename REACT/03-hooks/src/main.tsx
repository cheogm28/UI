import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Hooks } from './Hooks'
import "./index.css";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Hooks></Hooks>
  </StrictMode>,
)
