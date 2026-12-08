import { useAuth } from './context/AuthContext'
import RegisterForm from './components/RegisterForm'
import { Dashboard } from './components/Dashboard'
import { Routes, Route } from 'react-router-dom'
import { Navigate } from 'react-router-dom'

function App() {
  const { token } = useAuth()

  return (
    <>
      <div className={`min-h-screen bg-slate-900 text-white p-6 flex justify-center ${token ? 'items-start pt-10' : 'items-center'}`}>

        <Routes>
          <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to={"/register"} replace />} />
          <Route path="/register" element={!token ? <RegisterForm /> : <Navigate to={"/dashboard"} replace />} />
          <Route path="*" element={<Navigate to={token ? "/dashboard" : "/register"} replace />} />
        </Routes>

      </div >
    </>
  )

}
export default App 
