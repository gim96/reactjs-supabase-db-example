import React from 'react'
import './index.css'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import Home from './pages/Home.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)

// Wrapper to pass Outlet context as props to Dashboard
function DashboardWrapper() {
  const { useOutletContext } = require('react-router-dom')
  const ctx = useOutletContext()
  return <Dashboard user={ctx.user} onLogout={() => ctx.setUser(null)} />
}
