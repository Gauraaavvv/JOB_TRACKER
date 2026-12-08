import { createContext, useContext, useState } from "react"

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem("token"))

    function handleLogOut() {
        localStorage.removeItem("token")
        setToken(null)
    }

    function login(newToken) {
        localStorage.setItem("token", newToken)
        setToken(newToken)
    }

    return (
        <AuthContext.Provider value={{ token, handleLogOut, login }} >{children}</AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)