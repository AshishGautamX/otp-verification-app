import React, { useState } from 'react';
import { Lock, CheckCircle2, ArrowLeft } from 'lucide-react';
import Button from './common/Button';
import InputField from './common/InputField';
import { otpService } from '../api/otpService';

const OtpPage = ({ msisdn, onNavigate, showNotification }) => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');
  
  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 6) {
      setOtp(value);
      if (error) setError('');
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    
    if (otp.length < 4) {
      setError('Please enter a valid PIN');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Send mobile number without country code and PIN
      const response = await otpService.verifyPin(msisdn, otp);
      
      console.log('Verification Response:', response);
      
      // Check for successful verification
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
        showNotification(
          response.message || response.Message || "Verification successful!", 
          'success'
        );
        
        // Optional: Navigate to success page or dashboard
        // setTimeout(() => {
        //   onNavigate('success');
        // }, 2000);
      } else {
        // Handle verification errors
        const errorMessage = response.message || 
                           response.Message || 
                           response.error || 
                           response.Error ||
                           "Invalid PIN. Please try again.";
        showNotification(errorMessage, 'error');
        setError(errorMessage);
        setOtp(''); // Clear OTP on error
      }
    } catch (err) {
      console.error('Verification error:', err);
      const errorMessage = err.message || "Network error. Please try again.";
      showNotification(errorMessage, 'error');
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setError('');
    setOtp('');

    try {
      const response = await otpService.generatePin(msisdn);
      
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
        showNotification(
          response.message || response.Message || "New PIN sent successfully!", 
          'success'
        );
      } else {
        showNotification(
          response.message || response.Message || "Failed to resend PIN", 
          'error'
        );
      }
    } catch (err) {
      console.error('Resend error:', err);
      showNotification(err.message || "Failed to resend PIN", 'error');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-500">
      <button 
        onClick={() => onNavigate('landing')}
        className="absolute top-0 left-0 -mt-16 text-white/80 hover:text-white flex items-center gap-2 font-medium transition-colors"
      >
        <ArrowLeft size={20} /> Back
      </button>

      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
          <Lock size={32} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Enter OTP</h1>
        <p className="text-gray-500">
          We've sent a code to <span className="font-semibold text-gray-800">{msisdn}</span>
        </p>
        <button 
          onClick={() => onNavigate('landing')}
          className="text-indigo-600 text-sm font-medium mt-1 hover:underline"
        >
          Change Number?
        </button>
      </div>

      <form onSubmit={handleVerify} className="space-y-6">
        <InputField 
          icon={Lock}
          value={otp}
          onChange={handleOtpChange}
          placeholder="Enter 4-6 digit PIN"
          type="tel"
          maxLength={6}
          error={error}
        />

        <Button 
          className="bg-emerald-600 hover:bg-emerald-700 hover:shadow-emerald-200"
          isLoading={loading}
          disabled={otp.length < 4}
        >
          {loading ? 'Verifying...' : (
            <>
              Verify Now <CheckCircle2 size={20} />
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 text-center">
         <p className="text-sm text-gray-500">
           Didn't receive code?{' '}
           <button 
             onClick={handleResend}
             disabled={resending}
             className="text-indigo-600 font-medium hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
           >
             {resending ? 'Resending...' : 'Resend'}
           </button>
         </p>
      </div>

      {/* Info note */}
      <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-100">
        <p className="text-xs text-amber-600 text-center">
          ⏱️ PIN is valid for 5 minutes
        </p>
      </div>
    </div>
  );
};

export default OtpPage;