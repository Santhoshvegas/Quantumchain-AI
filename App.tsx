import React, { useState, useCallback } from 'react';
import Header from './components/landing/Header';
import Hero from './components/landing/Hero';
import About from './components/landing/About';
import Products from './components/landing/Products';
import Vision from './components/landing/Vision';
import Contact from './components/landing/Contact';
import Footer from './components/landing/Footer';
import Dashboard from './components/dashboard/Dashboard';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = useCallback(() => {
    setIsLoggedIn(true);
  }, []);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
  }, []);

  return (
    <div className="bg-slate-900 min-h-screen text-slate-300 selection:bg-blue-600 selection:text-white">
      {isLoggedIn ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <>
          <Header onLaunchApp={handleLogin} />
          <main>
            <Hero onLaunchApp={handleLogin} />
            <About />
            <Products />
            <Vision />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;