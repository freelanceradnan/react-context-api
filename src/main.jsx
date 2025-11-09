import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import StudentProvider from './contexts/StudentContext.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StudentProvider>
    <App>

    </App>
  </StudentProvider>
)
export default App
