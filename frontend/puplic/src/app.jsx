import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// صفحات التطبيق
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AttendanceList from './pages/AttendanceList';
import Employees from './pages/Employees';
import AddEmployee from './pages/AddEmployee';
import QRScanner from './pages/QRScanner';
import Statistics from './pages/Statistics';

// Navbar Component
const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-bold fs-4" href="/dashboard">
          <i className="fas fa-fingerprint me-2"></i>
          نظام الحضور
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="/dashboard">
                <i className="fas fa-tachometer-alt me-1"></i>لوحة التحكم
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/employees">
                <i className="fas fa-users me-1"></i>الموظفين
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/attendance">
                <i className="fas fa-clock me-1"></i>الحضور
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/statistics">
                <i className="fas fa-chart-pie me-1"></i>الإحصائيات
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/">
                <i className="fas fa-sign-out-alt me-1"></i>خروج
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = sessionStorage.getItem('isAuthenticated');
  return isAuthenticated ? children : <Navigate to="/" />;
};

function App() {
  return (
    <Router>
      <div className="App" dir="rtl" lang="ar">
        <Navbar />
        
        <div className="main-content py-4 bg-light min-vh-100">
          <Routes>
            {/* صفحات عامة */}
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* صفحات محمية */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/attendance" 
              element={
                <ProtectedRoute>
                  <AttendanceList />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/employees" 
              element={
                <ProtectedRoute>
                  <Employees />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/add-employee" 
              element={
                <ProtectedRoute>
                  <AddEmployee />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/qr-scanner" 
              element={
                <ProtectedRoute>
                  <QRScanner />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/statistics" 
              element={
                <ProtectedRoute>
                  <Statistics />
                </ProtectedRoute>
              } 
            />

            {/* صفحة 404 */}
            <Route path="*" element={
              <div className="container mt-5 text-center">
                <div className="row justify-content-center">
                  <div className="col-md-6">
                    <div className="card border-0 shadow">
                      <div className="card-body p-5">
                        <i className="fas fa-exclamation-triangle fa-4x text-warning mb-4"></i>
                        <h1 className="display-4 fw-bold text-muted mb-3">404</h1>
                        <h2 className="h4 mb-4">الصفحة غير موجودة</h2>
                        <p className="text-muted mb-4">
                          يبدو أن الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
                        </p>
                        <a href="/dashboard" className="btn btn-primary btn-lg">
                          <i className="fas fa-home me-2"></i>
                          العودة للوحة التحكم
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            } />
          </Routes>
        </div>

        {/* Toaster */}
        <Toaster 
          position="top-right"
          gutter={8}
          toastOptions={{
            duration: 4000,
            style: {
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: '#fff',
              fontFamily: 'Cairo, Arial, sans-serif',
              fontWeight: 500,
              borderRadius: '12px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              style: {
                background: 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
              },
              iconTheme: {
                primary: '#fff',
                secondary: '#f87171',
              },
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;