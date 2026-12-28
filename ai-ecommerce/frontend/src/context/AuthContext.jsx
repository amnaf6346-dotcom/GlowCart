
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {

  const [token, setToken] = useState(
    sessionStorage.getItem('access_token')
  )

  const login = (accessToken) => {
    sessionStorage.setItem('access_token', accessToken)
    setToken(accessToken)
  }

  const logout = () => {
    sessionStorage.removeItem('access_token')
    setToken(null)
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated: Boolean(token),
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
