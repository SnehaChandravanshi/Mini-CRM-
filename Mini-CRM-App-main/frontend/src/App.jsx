import { Routes, Route, Navigate, Link } from 'react-router-dom'
import './App.css'

import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import CustomersPage from './pages/CustomersPage'
import CustomerDetailPage from './pages/CustomerDetailPage'
import { useAuthStore } from './store/authStore'

function ProtectedRoute({ children }) {
  const token = useAuthStore((s) => s.token)
  if (!token) return <Navigate to="/login" replace />
  return children
}

function App() {
  const token = useAuthStore((s) => s.token)
  const logout = useAuthStore((s) => s.logout)
  return (
    <div>
     <nav style={{ 
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  padding: '16px 24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  position: 'sticky',
  top: 0,
  zIndex: 1000,
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
}}>
  {/* Logo/Brand Section */}
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  }}>
    <div style={{
      width: '36px',
      height: '36px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: '700',
      fontSize: '18px'
    }}>
      CRM
    </div>
    <span style={{
      fontSize: '20px',
      fontWeight: '700',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    }}>
      CustomerHub
    </span>
  </div>

  {/* Navigation Links */}
  <div style={{ 
    display: 'flex', 
    alignItems: 'center',
    gap: '8px' 
  }}>
    <Link 
      to="/" 
      style={{
        padding: '10px 20px',
        textDecoration: 'none',
        color: '#374151',
        fontWeight: '500',
        fontSize: '16px',
        borderRadius: '8px',
        transition: 'all 0.2s ease',
        position: 'relative',
        overflow: 'hidden'
      }}
      onMouseEnter={(e) => {
        e.target.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        e.target.style.color = 'white'
        e.target.style.transform = 'translateY(-1px)'
      }}
      onMouseLeave={(e) => {
        e.target.style.background = 'transparent'
        e.target.style.color = '#374151'
        e.target.style.transform = 'translateY(0)'
      }}
    >
      📊 Dashboard
    </Link>
    
    <Link 
      to="/customers" 
      style={{
        padding: '10px 20px',
        textDecoration: 'none',
        color: '#374151',
        fontWeight: '500',
        fontSize: '16px',
        borderRadius: '8px',
        transition: 'all 0.2s ease',
        position: 'relative',
        overflow: 'hidden'
      }}
      onMouseEnter={(e) => {
        e.target.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        e.target.style.color = 'white'
        e.target.style.transform = 'translateY(-1px)'
      }}
      onMouseLeave={(e) => {
        e.target.style.background = 'transparent'
        e.target.style.color = '#374151'
        e.target.style.transform = 'translateY(0)'
      }}
    >
      👥 Customers
    </Link>

    {/* Auth Section */}
    <div style={{
      borderLeft: '2px solid #e5e7eb',
      paddingLeft: '16px',
      marginLeft: '8px',
      display: 'flex',
      gap: '8px'
    }}>
      {token ? (
        <button 
          onClick={logout}
          style={{
            padding: '10px 20px',
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 4px rgba(239, 68, 68, 0.2)'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)'
            e.target.style.transform = 'translateY(-1px)'
            e.target.style.boxShadow = '0 4px 8px rgba(239, 68, 68, 0.3)'
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
            e.target.style.transform = 'translateY(0)'
            e.target.style.boxShadow = '0 2px 4px rgba(239, 68, 68, 0.2)'
          }}
        >
          🚪 Logout
        </button>
      ) : (
        <>
          <Link 
            to="/login"
            style={{
              padding: '10px 20px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              transition: 'all 0.2s ease',
              boxShadow: '0 2px 4px rgba(59, 130, 246, 0.2)',
              display: 'inline-block'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)'
              e.target.style.transform = 'translateY(-1px)'
              e.target.style.boxShadow = '0 4px 8px rgba(59, 130, 246, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = '0 2px 4px rgba(59, 130, 246, 0.2)'
            }}
          >
            🔐 Login
          </Link>
          
          <Link 
            to="/register"
            style={{
              padding: '10px 20px',
              background: 'transparent',
              color: '#374151',
              textDecoration: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              transition: 'all 0.2s ease',
              border: '2px solid #e5e7eb'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
              e.target.style.color = 'white'
              e.target.style.borderColor = 'transparent'
              e.target.style.transform = 'translateY(-1px)'
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent'
              e.target.style.color = '#374151'
              e.target.style.borderColor = '#e5e7eb'
              e.target.style.transform = 'translateY(0)'
            }}
          >
            ✨ Register
          </Link>
        </>
      )}
    </div>
  </div>
</nav>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customers"
          element={
            <ProtectedRoute>
              <CustomersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customers/:id"
          element={
            <ProtectedRoute>
              <CustomerDetailPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  )
}

export default App
