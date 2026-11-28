import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { ProjectExplainer } from './ProjectExplainer'
import './styles.css'

const projectRoute = window.location.pathname.match(/^\/work\/([^/]+)\/?$/)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {projectRoute ? <ProjectExplainer slug={projectRoute[1]} /> : <App />}
  </StrictMode>,
)
