import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/auth/Login';
import RequesterDashboard from './components/requester/RequesterDashboard';
import ApproverDashboard from './components/approver/ApproverDashboard';
import Layout from './components/layout/Layout';

function PrivateRoute({ children, allowedRoles }) {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }
  
  return children;
}

function AppRoutes() {
  const { user } = useAuth();
  
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route 
        path="/requester/*" 
        element={
          <PrivateRoute allowedRoles={['requester']}>
            <Layout>
              <RequesterDashboard />
            </Layout>
          </PrivateRoute>
        } 
      />
      <Route 
        path="/approver/*" 
        element={
          <PrivateRoute allowedRoles={['approver']}>
            <Layout>
              <ApproverDashboard />
            </Layout>
          </PrivateRoute>
        } 
      />
      <Route 
        path="/" 
        element={
          <Navigate 
            to={user?.role === 'approver' ? '/approver' : '/requester'} 
            replace 
          />
        } 
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <AppRoutes />
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
