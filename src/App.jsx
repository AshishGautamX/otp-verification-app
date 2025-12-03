import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import OtpPage from './components/OTPPage';
import Notification from './components/common/Notification';
import './App.css';

const App = () => {
  const [currentPage, setCurrentPage] = useState('landing');
  const [msisdn, setMsisdn] = useState('');
  const [notification, setNotification] = useState(null);

  const triggerNotification = (message, type) => {
    setNotification({ message, type });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4 md:p-6 font-sans">
      {notification && (
        <Notification 
          message={notification.message} 
          type={notification.type} 
          onClose={() => setNotification(null)} 
        />
      )}

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden relative">
        <div className="h-2 w-full bg-gradient-to-r from-indigo-400 to-pink-400"></div>
        
        <div className="p-8 md:p-10">
          {currentPage === 'landing' && (
            <LandingPage 
              onNavigate={setCurrentPage} 
              setMsisdn={setMsisdn} 
              showNotification={triggerNotification} 
            />
          )}
          
          {currentPage === 'otp' && (
            <OtpPage 
              msisdn={msisdn} 
              onNavigate={setCurrentPage} 
              showNotification={triggerNotification} 
            />
          )}
        </div>
      </div>

      <div className="fixed bottom-4 text-white/60 text-xs text-center w-full">
        &copy; 2024 Secure Verify. All rights reserved.
      </div>
    </div>
  );
};

export default App;