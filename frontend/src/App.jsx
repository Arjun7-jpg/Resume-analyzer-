import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import './styles.css'

const Layout = lazy(() => import('./components/Layout.jsx'))
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const AnalyzeResume = lazy(() => import('./pages/AnalyzeResume.jsx'))
const CareerPathAnalyzer = lazy(() => import('./pages/CareerPathAnalyzer.jsx'))
const ForgotPassword = lazy(() => import('./pages/ForgotPassword.jsx'))
const Login = lazy(() => import('./pages/Login.jsx'))
const MyResumes = lazy(() => import('./pages/MyResumes.jsx'))
const Profile = lazy(() => import('./pages/Profile.jsx'))
const Register = lazy(() => import('./pages/Register.jsx'))
const ResetPassword = lazy(() => import('./pages/ResetPassword.jsx'))
const Settings = lazy(() => import('./pages/Settings.jsx'))

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" toastOptions={{ duration: 3500 }} />
        <Suspense fallback={<main className="auth-scene grid min-h-screen place-items-center text-sm text-slate-300">Loading folio...</main>}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
            <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/analyze" element={<AnalyzeResume />} />
              <Route path="/career-path" element={<CareerPathAnalyzer />} />
              <Route path="/resumes" element={<MyResumes />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/workspace" element={<Navigate to="/dashboard" replace />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
