import React, { useEffect, useRef, useState } from 'react';

// Define global interface for TypeScript
declare global {
    interface Window {
      phoneEmailListener?: (userObj: { user_json_url: string }) => void;
    }
}

// Define and export the structure of the user data
export interface UserData {
    status: string;
    country_code: string;
    phone_no: string;
    ph_no_plus_cc: string;
}

// Client ID for Phone.Email service
const CLIENT_ID = '18916899238123945181';

interface SignInButtonProps {
    onVerificationSuccess: (userData: UserData) => void;
}

const SignInButton: React.FC<SignInButtonProps> = ({ onVerificationSuccess }) => {
    const [isLoading, setIsLoading] = useState(false);
    const buttonContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Ensure the script is only loaded once
        if (buttonContainerRef.current && buttonContainerRef.current.children.length === 0) {
            const script = document.createElement('script');
            script.src = "https://www.phone.email/sign_in_button_v1.js";
            script.async = true;
            buttonContainerRef.current.appendChild(script);
        }

        // Define the listener function to handle the post-verification callback
        window.phoneEmailListener = (userObj: { user_json_url: string }) => {
            setIsLoading(true);
            
            // --- SIMULATED BACKEND FETCH ---
            // In a real application, this user_json_url MUST be sent to your backend server.
            console.log(`Received verification URL: ${userObj.user_json_url}`);
            console.log("Simulating a successful backend fetch...");

            setTimeout(() => {
                const mockUserData: UserData = {
                    status: 'success',
                    country_code: '91',
                    phone_no: '8958963106',
                    ph_no_plus_cc: '+918958963106',
                };
                // Call the callback to pass data to parent and switch views
                onVerificationSuccess(mockUserData);
            }, 1500); // Simulate network delay
        };

        // Cleanup the listener when the component unmounts
        return () => {
            window.phoneEmailListener = undefined;
        };
    }, [onVerificationSuccess]);
    
    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center p-8 animate-fade-in">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                <p className="text-gray-600 mt-4">Verifying details...</p>
            </div>
        );
    }

    return (
        <div className="flex justify-center">
            <div 
                ref={buttonContainerRef}
                className="pe_signin_button" 
                data-client-id={CLIENT_ID}
            ></div>
        </div>
    );
};

export default SignInButton;