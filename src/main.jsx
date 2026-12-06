import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
<<<<<<< HEAD
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
=======
import "bootstrap/dist/css/bootstrap.min.css";
import './Login.css'
>>>>>>> b0c597c26a97d3f6f11d48059b400c1d2e412475
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
