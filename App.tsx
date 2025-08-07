import React, { useState } from 'react';
import SignInButton, { UserData } from './components/SignInButton';
import AdmissionForm from './components/AdmissionForm';

const App: React.FC = () => {
  const [isVerified, setIsVerified] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);

  const handleVerificationSuccess = (data: UserData) => {
    setUserData(data);
    setIsVerified(true);
  };

  const handleGoBack = () => {
    setIsVerified(false);
    setUserData(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-200 animate-fade-in">
        {!isVerified ? (
          <>
            <header className="text-center mb-8">
              <div className="inline-block bg-blue-500 p-3 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900">Admission Verification</h1>
              <p className="text-gray-500 mt-2">Please verify your phone number to proceed with the admission form.</p>
            </header>
            
            <main>
              <SignInButton onVerificationSuccess={handleVerificationSuccess} />
            </main>

            <footer className="text-center mt-8">
                <p className="text-xs text-gray-500">Powered by Phone.Email</p>
            </footer>
          </>
        ) : (
          <AdmissionForm userData={userData!} onGoBack={handleGoBack} />
        )}
      </div>
    </div>
  );
};

export default App;