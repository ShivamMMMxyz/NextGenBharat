import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/common/Input';
import styles from './Auth.module.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(60);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email');
      return;
    }
    
    // Simulate OTP send
    setShowOTP(true);
    setError('');
    
    // Start countdown timer
    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(countdown);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleOTPChange = (index, value) => {
    if (value.length > 1) value = value[0];
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleOTPKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleOTPSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    
    if (otpValue.length !== 6) {
      setError('Please enter complete OTP');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate OTP verification
    const result = await login(email, otpValue);

    setLoading(false);

    if (result.success) {
      // Redirect based on role
      if (result.user.role === 'admin') {
        navigate('/dashboard');
      } else {
        navigate('/dashboard');
      }
    } else {
      setError(result.error || 'Invalid OTP');
    }
  };

  const handleResendOTP = () => {
    setTimer(60);
    setOtp(['', '', '', '', '', '']);
    setError('');
    // Simulate resend
    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(countdown);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className={styles['auth-container']}>
      <div className={styles['auth-card']}>
        <div className={styles['auth-header']}>
          <div className={styles['auth-logo']}>N</div>
          <h1 className={styles['auth-title']}>
            {showOTP ? 'Verify OTP' : 'Welcome Back'}
          </h1>
          <p className={styles['auth-subtitle']}>
            {showOTP
              ? `Enter the 6-digit code sent to ${email}`
              : 'Sign in to NextGen Bharat'}
          </p>
        </div>

        {!showOTP ? (
          <form onSubmit={handleEmailSubmit} className={styles['auth-form']}>
            <Input
              type="email"
              label="Email Address"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              icon="📧"
            />

            {error && (
              <div style={{ color: 'var(--color-danger)', fontSize: 'var(--font-size-sm)' }}>
                {error}
              </div>
            )}

            <button type="submit" className={styles['submit-button']}>
              Continue with Email
            </button>

            <div className={styles['info-box']}>
              💡 <strong>Demo:</strong> Use any email to get started. For admin access, use an email containing "admin".
            </div>
          </form>
        ) : (
          <form onSubmit={handleOTPSubmit} className={styles['auth-form']}>
            <div className={styles['otp-inputs']}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleOTPChange(index, e.target.value)}
                  onKeyDown={(e) => handleOTPKeyDown(index, e)}
                  className={styles['otp-input']}
                  autoFocus={index === 0}
                />
              ))}
            </div>

            {error && (
              <div style={{ 
                color: 'var(--color-danger)', 
                fontSize: 'var(--font-size-sm)',
                textAlign: 'center'
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              className={styles['submit-button']}
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Verify & Continue'}
            </button>

            <div className={styles.timer}>
              {timer > 0 ? (
                <span>Resend OTP in {timer}s</span>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOTP}
                  className={styles['resend-button']}
                >
                  Resend OTP
                </button>
              )}
            </div>

            <div className={styles['info-box']}>
              💡 <strong>Demo:</strong> Enter any 6-digit code to continue (e.g., 123456)
            </div>
          </form>
        )}

        <div className={styles['auth-footer']}>
          {showOTP ? (
            <span>
              Wrong email?{' '}
              <button
                onClick={() => {
                  setShowOTP(false);
                  setOtp(['', '', '', '', '', '']);
                  setError('');
                }}
                className={styles['auth-link']}
                style={{ background: 'none', border: 'none', padding: 0 }}
              >
                Change Email
              </button>
            </span>
          ) : (
            <span>Secure authentication powered by NextGen Bharat</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
