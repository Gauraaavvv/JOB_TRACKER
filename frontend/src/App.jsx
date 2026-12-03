import { useState } from 'react'
import RegisterForm from './components/RegisterForm'
import { Dashboard } from './components/Dashboard'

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
        {token ?
          <Dashboard token={token} onLogout={handleLogOut} /> :
          <RegisterForm onAuthSucess={setToken} />}
      </div>
    </>
  )
}

export default App 
