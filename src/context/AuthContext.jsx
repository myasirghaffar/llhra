import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session in localStorage
    const storedUser = localStorage.getItem('llhar_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const signup = async (email, password, role) => {
    // Mock signup
    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      role,
      verified: false,
      profile_complete: false,
      documents_uploaded: false
    }
    setUser(newUser)
    localStorage.setItem('llhar_user', JSON.stringify(newUser))
    return { success: true, user: newUser }
  }

  const login = async (email, password) => {
    // Mock login
    const mockUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      fullName: 'Demo User',
      role: email.includes('owner') ? 'Owner' : 'Tenant',
      verified: true,
      profile_complete: true,
      documents_uploaded: true
    }
    setUser(mockUser)
    localStorage.setItem('llhar_user', JSON.stringify(mockUser))
    return { success: true, user: mockUser }
  }

  const loginAsDemo = (role) => {
    const demoUser = {
      id: 'demo-' + role.toLowerCase(),
      email: `demo.${role.toLowerCase()}@llhar.com`,
      fullName: `Demo ${role}`,
      role: role,
      verified: true,
      profile_complete: true,
      documents_uploaded: true
    }
    setUser(demoUser)
    localStorage.setItem('llhar_user', JSON.stringify(demoUser))
    return demoUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('llhar_user')
  }

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('llhar_user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    loading,
    signup,
    login,
    loginAsDemo,
    logout,
    updateUser
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

