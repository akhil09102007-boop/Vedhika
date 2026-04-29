import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import './AuthForms.css';

const OTPVerification = ({ phoneNumber, verificationId, onVerified }) => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [resendDisabled, setResendDisabled] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          setResendDisabled(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/verify-otp', {
        verificationId,
        otp,
        phoneNumber
      });

      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        toast.success('Verification successful!');
        navigate('/home');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setLoading(true);
    setTimer(60);
    setResendDisabled(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/send-otp', {
        phoneNumber
      });

      if (response.data.verificationId) {
        toast.success('OTP resent successfully!');
      }
    } catch (error) {
      toast.error('Failed to resend OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form-container">
      <h2 className="form-title">Verify Your Phone Number</h2>

      <div className="otp-info">
        <p>We've sent a verification code to</p>
        <p className="phone-display">{phoneNumber}</p>
      </div>

      <form onSubmit={handleVerifyOTP} className="auth-form">
        <div className="form-group">
          <label htmlFor="otp">Enter OTP</label>
          <input
            type="text"
            id="otp"
            value={otp}
            onChange={(e) => setOtp(e.target.value.slice(0, 6))}
            placeholder="000000"
            maxLength="6"
            required
            className="otp-input"
          />
        </div>

        <button
          type="submit"
          className="btn-primary"
          disabled={loading || otp.length < 6}
        >
          {loading ? 'Verifying...' : 'Verify OTP'}
        </button>
      </form>

      <div className="otp-footer">
        {timer > 0 ? (
          <p className="timer">Resend OTP in {timer}s</p>
        ) : (
          <button
            onClick={handleResendOTP}
            className="btn-link"
            disabled={resendDisabled || loading}
          >
            Resend OTP
          </button>
        )}
      </div>
    </div>
  );
};

export default OTPVerification;