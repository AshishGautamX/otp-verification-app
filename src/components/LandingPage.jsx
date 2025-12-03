import React, { useState } from 'react';
import { Smartphone, ArrowRight } from 'lucide-react';
import Button from './common/Button';
import InputField from './common/InputField';
import { otpService } from '../api/otpService';

const LandingPage = ({ onNavigate, setMsisdn, showNotification }) => {
  const [inputNumber, setInputNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    // Allow only digits, no country code
    const value = e.target.value.replace(/\D/g, '');
    setInputNumber(value);
    if (error) setError('');
  };

  const validateMobileNumber = (number) => {
    // Validate mobile number (10 digits for most countries)
    if (number.length < 8) {
      return 'Mobile number must be at least 8 digits';
    }
    if (number.length > 15) {
      return 'Mobile number is too long';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    const validationError = validateMobileNumber(inputNumber);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Send mobile number without country code
      const response = await otpService.generatePin(inputNumber);
      
      console.log('API Response:', response);
      
      // Check for successful response
      // Handles multiple success indicators from API
      if (
        response && 
        (
          response.status === 'success' || 
          response.code === 200 || 
          response.success === true ||
          response.Status === 'success' ||
          response.Code === 200
        )
      ) {
        setMsisdn(inputNumber);
        showNotification(
          response.message || response.Message || "PIN sent successfully! Please check your mobile.", 
          'success'
        );
        // Navigate to OTP page after short delay
        setTimeout(() => {
          onNavigate('otp');
        }, 1000);
      } else {
        // Handle API errors
        const errorMessage = response.message || 
                           response.Message || 
                           response.error || 
                           response.Error ||
                           "Failed to generate PIN. Please try again.";
        showNotification(errorMessage, 'error');
        setError(errorMessage);
      }
    } catch (err) {
      console.error('Submit error:', err);
      const errorMessage = err.message || "Network error. Please check your connection.";
      showNotification(errorMessage, 'error');
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
          <Smartphone size={32} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Mobile Verification</h1>
        <p className="text-gray-500">Enter your mobile number to receive a verification code.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <InputField 
          icon={Smartphone}
          value={inputNumber}
          onChange={handleInputChange}
          placeholder="Mobile Number (without country code)"
          type="tel"
          error={error}
          maxLength={15}
        />
        
        <Button 
          className="bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200"
          isLoading={loading}
          disabled={!inputNumber || inputNumber.length < 8}
        >
          {loading ? 'Sending...' : (
            <>
              Send Code <ArrowRight size={20} />
            </>
          )}
        </Button>
      </form>
      
      <p className="mt-6 text-xs text-center text-gray-400">
        By continuing, you agree to our Terms of Service & Privacy Policy.
      </p>

      {/* Info note */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
        <p className="text-xs text-blue-600 text-center">
          💡 Enter your mobile number without country code
        </p>
      </div>
    </div>
  );
};

export default LandingPage;