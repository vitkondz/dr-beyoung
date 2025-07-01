import { createContext, useContext, useEffect, useState } from 'react'
import axios from 'axios'

const serverUrl = import.meta.env.VITE_SERVER_URL
const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) setUser(JSON.parse(storedUser))
  }, [])

  const login = async (email, password) => {
    const res = await axios.post(`${serverUrl}/api/auth/login`, { email, password }, { withCredentials: true })
    setUser(res.data.user)
    localStorage.setItem("user", JSON.stringify(res.data.user))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
    axios.post(`${SERVER_URL}/api/auth/logout`, {}, { withCredentials: true })
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
