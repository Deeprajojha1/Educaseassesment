import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import LandingPage from './component/LandingPage.jsx'
import LoginPage from './component/LoginPage.jsx'
import SignupPage from './component/SignupPage.jsx'
import HomePage from './component/HomePage.jsx'
import ProtectedRoute from './component/ProtectedRoute.jsx'

function AuthAwareRedirect({ children }) {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated)

  if (isAuthenticated) {
    return <Navigate to="/home" replace />
  }

  return children
}

function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '12px',
            fontWeight: 600,
          },
        }}
      />
      <Routes>
        <Route
          path="/"
          element={
            <AuthAwareRedirect>
              <LandingPage />
            </AuthAwareRedirect>
          }
        />
        <Route
          path="/signup"
          element={
            <AuthAwareRedirect>
              <SignupPage />
            </AuthAwareRedirect>
          }
        />
        <Route
          path="/login"
          element={
            <AuthAwareRedirect>
              <LoginPage />
            </AuthAwareRedirect>
          }
        />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
