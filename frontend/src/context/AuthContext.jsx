import { useState } from 'react'
import AuthContext from './authContextValue.js'
import api from '../utils/api.js'

const TOKEN_KEY = 'folio.auth.token'
const USER_KEY = 'folio.auth.user'

function readSession() {
  const storage = localStorage.getItem(TOKEN_KEY) ? localStorage : sessionStorage
  const token = storage.getItem(TOKEN_KEY)
  if (!token) return { token: null, user: null }

  try {
    return { token, user: JSON.parse(storage.getItem(USER_KEY) || 'null') }
  } catch {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    sessionStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(USER_KEY)
    return { token: null, user: null }
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession)

  function saveSession(data, rememberMe = true) {
    const storage = rememberMe ? localStorage : sessionStorage
    const otherStorage = rememberMe ? sessionStorage : localStorage
    otherStorage.removeItem(TOKEN_KEY)
    otherStorage.removeItem(USER_KEY)
    storage.setItem(TOKEN_KEY, data.token)
    storage.setItem(USER_KEY, JSON.stringify(data.user))
    setSession({ token: data.token, user: data.user })
  }

  async function login(credentials, rememberMe = true) {
    const { data } = await api.post('/auth/login', credentials)
    saveSession(data, rememberMe)
    return data
  }

  async function register(details) {
    const { data } = await api.post('/auth/register', details)
    saveSession(data)
    return data
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    sessionStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(USER_KEY)
    setSession({ token: null, user: null })
  }

  async function requestPasswordReset(email) {
    const { data } = await api.post('/auth/forgot-password', { email })
    return data
  }

  async function resetPassword(token, password) {
    const { data } = await api.post(`/auth/reset-password/${encodeURIComponent(token)}`, { password })
    return data
  }

  async function updateProfile(name) {
    const { data } = await api.patch('/auth/profile', { name })
    const storage = localStorage.getItem(TOKEN_KEY) ? localStorage : sessionStorage
    storage.setItem(USER_KEY, JSON.stringify(data.user))
    setSession((current) => ({ ...current, user: data.user }))
    return data.user
  }

  async function changePassword(currentPassword, newPassword) {
    const { data } = await api.patch('/auth/change-password', { currentPassword, newPassword })
    return data
  }

  const value = {
    user: session.user,
    token: session.token,
    isAuthenticated: Boolean(session.token),
    login,
    register,
    logout,
    requestPasswordReset,
    resetPassword,
    updateProfile,
    changePassword,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}