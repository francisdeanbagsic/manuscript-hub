import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Box } from '@chakra-ui/react';
import NavBar from './components/NavBar';
import PageTransition from './components/motion/PageTransition';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Projects from './pages/Projects';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import DocumentDetails from './pages/DocumentDetails';
import ServerDown from './pages/ServerDown';

const AppContent: React.FC = () => {
  const [serverDown, setServerDown] = useState(false);
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  const isDashboardPage = location.pathname === '/dashboard';
  const showNav = !isLoginPage && !isDashboardPage;

  useEffect(() => {
    const handleServerDown = () => setServerDown(true);
    window.addEventListener('api-server-down', handleServerDown);
    return () => window.removeEventListener('api-server-down', handleServerDown);
  }, []);

  if (serverDown) {
    return <ServerDown />;
  }

  return (
    <Box minH="100dvh" bg="#0b0f1a">
      {showNav && <NavBar />}
      <PageTransition>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/categories/:category" element={<Categories />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/documents/:id" element={<DocumentDetails />} />
          <Route path="*" element={<ServerDown />} />
        </Routes>
      </PageTransition>
    </Box>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
