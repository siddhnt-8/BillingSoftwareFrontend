import React, { useContext } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import Menubax from './Components/Menubar/Menubax'
import Dashboard from './pages/Dashboard/Dashboard'
import Explore from './pages/Explore/Explore'
import ManageItems from './pages/ManageItems/ManageItems'
import ManageCategories from './pages/ManageCategories/ManageCategories'
import ManageUsers from './pages/ManageUsers/ManageUsers'
import Login from './pages/Login/Login'
import OrderHistory from './pages/OrderHistory/OrderHistory'

import { AppContext } from './Context/AppContext'

/* ✅ OUTSIDE COMPONENT */
const ProtectedRoute = ({ element, allowedRoles }) => {
  const { auth } = useContext(AppContext)

  if (!auth?.token) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(auth?.role)) {
    return <Navigate to="/dashboard" replace />
  }

  return element
}

/* ✅ OUTSIDE COMPONENT */
const LoginRoute = ({ element }) => {
  const { auth } = useContext(AppContext)

  if (auth?.token) {
    return <Navigate to="/dashboard" replace />
  }

  return element
}

function App() {
  const location = useLocation()

  return (
    <div>
      {/* Hide menu on login */}
      {location.pathname !== "/login" && <Menubax />}

      <Toaster />

      <Routes>

        {/* Default */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Protected */}
        <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />} />
        <Route path="/explore" element={<ProtectedRoute element={<Explore />} />} />
        <Route path="/orders" element={<ProtectedRoute element={<OrderHistory />} />} />

        {/* Admin only */}
        <Route
          path="/items"
          element={
            <ProtectedRoute
              element={<ManageItems />}
              allowedRoles={["ROLE_ADMIN"]}
            />
          }
        />

        <Route
          path="/categories"
          element={
            <ProtectedRoute
              element={<ManageCategories />}
              allowedRoles={["ROLE_ADMIN"]}
            />
          }
        />

        <Route
          path="/users"
          element={
            <ProtectedRoute
              element={<ManageUsers />}
              allowedRoles={["ROLE_ADMIN"]}
            />
          }
        />

        {/* Login */}
        <Route path="/login" element={<LoginRoute element={<Login />} />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />

      </Routes>
    </div>
  )
}

export default App