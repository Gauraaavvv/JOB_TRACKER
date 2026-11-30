import { useState } from 'react'
import RegisterForm from './components/RegisterForm'
import { Dashboard } from './components/Dashboard'

function App() {
  const [count, setCount] = useState(0)
  const [token, setToken] = useState(localStorage.getItem("token"))

  function handleLogOut() {
    localStorage.removeItem("token")
    setToken(null)
  }

  return (
    <>
      <div className='min-h-screen bg-slate-50 text-black flex justify-center items-center'>
        {token ?
          <Dashboard token={token} onLogout={handleLogOut} /> :
          <RegisterForm onAuthSucess={setToken} />}
      </div>
    </>
  )
}

export default App 
