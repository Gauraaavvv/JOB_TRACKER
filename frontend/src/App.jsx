import { useState } from 'react'
import RegisterForm from './components/RegisterForm'
import { Dashboard } from './components/Dashboard'
import { Routes, Route } from 'react-router-dom'
import { Navigate } from 'react-router-dom'
function App() {
  const [token, setToken] = useState(localStorage.getItem("token"))
  const [loading, setLoading] = useState(true)

  function handleLogOut() {
    localStorage.removeItem("token")
    setToken(null)
  }

  return (
    <>
      <div className={`min-h-screen bg-slate-900 text-white p-6 flex justify-center ${token ? 'items-start pt-10' : 'items-center'}`}>

        <Routes>
          <Route path="/dashboard" element={token ? <Dashboard onLogout={handleLogOut} token={token} /> : <Navigate to={"/register"} onAuthSucess={setToken} />} />
          <Route path="/register" element={!token ? <RegisterForm onAuthSucess={setToken} token={token} /> : <Navigate to={"/dashboard"} />} />
          <Route path="*" element={<Navigate to={token ? "/dashboard" : "/register"} replace />} />
        </Routes>

      </div >
    </>
  )

}
export default App 
