import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <App />
      <Toaster
        position="bottom-center"
        toastOptions={{
          className:
            '!bg-zinc-900 !text-zinc-50 dark:!bg-zinc-100 dark:!text-zinc-900',
        }}
      />
    </HelmetProvider>
  </StrictMode>,
)
