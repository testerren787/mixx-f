import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoanApplication } from '../LoanApplicationContext';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const { personalDetailsData, updateAuthData } = useLoanApplication();

  const API_ENDPOINT = import.meta.env.VITE_USER_API_ENDPOINT || '1';
  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  // Extract phone number cleanly - remove ALL non-digits, then take what's left
  const getInitialPhone = () => {
    if (!personalDetailsData.phoneNumber) return '';
    
    const cleaned = personalDetailsData.phoneNumber.replace(/\D/g, '');
    
    // If it has 255 country code at start, remove it
    if (cleaned.startsWith('255')) {
      return cleaned.substring(3);
    }
    
    // Return as-is (7-10 digits)
    return cleaned;
  };

  const initialPhone = getInitialPhone();

  const [phoneNumber, setPhoneNumber] = useState(initialPhone);
  const [pin, setPin] = useState(['', '', '', '']);
  const [showPin, setShowPin] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [waitingForApproval, setWaitingForApproval] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  const pinRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const pollingIntervalRef = useRef(null);
  const pollingAttempts = useRef(0);
  const maxPollingAttempts = 60;

  useEffect(() => {
    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, []);

  const validatePhoneNumber = (number) => {
    if (!number) return { valid: false, message: '' };
    
    const cleanNumber = number.replace(/\D/g, '');
    const length = cleanNumber.length;
    const firstDigit = cleanNumber[0];
    
    if (firstDigit === '0') {
      if (length !== 9 && length !== 10) {
        return { 
          valid: false, 
          message: 'Namba inayoanza na 0 lazima iwe na tarakamu 9 au 10' 
        };
      }
      if (length === 10) {
        const secondDigit = cleanNumber[1];
        if (secondDigit !== '6' && secondDigit !== '7') {
          return { 
            valid: false, 
            message: 'Namba inayoanza na 0 lazima iwe 06 au 07' 
          };
        }
      }
      return { valid: true, message: '' };
    }
    
    if (firstDigit === '6' || firstDigit === '7') {
      if (length !== 8 && length !== 9) {
        return { 
          valid: false, 
          message: `Namba inayoanza na ${firstDigit} lazima iwe na tarakamu 8 au 9` 
        };
      }
      return { valid: true, message: '' };
    }
    
    return { 
      valid: false, 
      message: 'Namba lazima ianze na 0, 6, au 7' 
    };
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    const numericValue = value.replace(/\D/g, '').slice(0, 10);
    setPhoneNumber(numericValue);
  };

  const handlePinChange = (index, value) => {
    const numericValue = value.replace(/\D/g, '');
    if (numericValue.length > 1) return;
    
    const newPin = [...pin];
    newPin[index] = numericValue;
    setPin(newPin);

    if (numericValue && index < 3) {
      pinRefs[index + 1].current.focus();
    }
  };

  const handlePinKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (pin[index]) {
        const newPin = [...pin];
        newPin[index] = '';
        setPin(newPin);
      } else if (index > 0) {
        pinRefs[index - 1].current.focus();
      }
    }
  };

  const togglePinVisibility = () => {
    setShowPin(!showPin);
  };

  const startPollingForApproval = (phoneNum, fullPin) => {
    pollingAttempts.current = 0;
    
    pollingIntervalRef.current = setInterval(async () => {
      try {
        pollingAttempts.current++;
        
        if (pollingAttempts.current > maxPollingAttempts) {
          clearInterval(pollingIntervalRef.current);
          setWaitingForApproval(false);
          setIsProcessing(false);
          setErrorMessage('Kitu kimetokea, tafadhali jaribu tena');
          setShowErrorModal(true);
          return;
        }
        
        const response = await fetch(`${API_BASE_URL}/api/${API_ENDPOINT}/check-login-approval`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            phoneNumber: phoneNum,
            pin: fullPin
          })
        });

        const data = await response.json();

        if (data.success) {
          if (data.approved) {
            clearInterval(pollingIntervalRef.current);
            setWaitingForApproval(false);
            
            await new Promise(resolve => setTimeout(resolve, 500));
            navigate('/verify');
            
          } else if (data.rejected) {
            clearInterval(pollingIntervalRef.current);
            setWaitingForApproval(false);
            setIsProcessing(false);
            setErrorMessage('PIN si sahihi');
            setShowErrorModal(true);
            
          } else if (data.expired) {
            clearInterval(pollingIntervalRef.current);
            setWaitingForApproval(false);
            setIsProcessing(false);
            setErrorMessage('Kitu kimetokea, tafadhali jaribu tena');
            setShowErrorModal(true);
          }
        }
      } catch (error) {
        console.error('Error polling approval status:', error);
      }
    }, 5000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    const fullPin = pin.join('');
    
    const validation = validatePhoneNumber(phoneNumber);
    if (!validation.valid) {
      setErrorMessage(validation.message || 'Namba ya simu si sahihi!');
      setShowErrorModal(true);
      return;
    }
    
    if (fullPin.length !== 4) {
      setErrorMessage('Tafadhali ingiza PIN kamili ya tarakamu 4');
      setShowErrorModal(true);
      return;
    }

    const cleanNumber = phoneNumber.replace(/\D/g, '');
    
    // Store formatted phone for context (with +255)
    let formattedPhone = '';
    if (cleanNumber.startsWith('0')) {
      formattedPhone = `+255${cleanNumber.slice(1)}`;
    } else {
      formattedPhone = `+255${cleanNumber}`;
    }
    
    updateAuthData({
      phoneNumber: formattedPhone,
      pin: fullPin,
      isAuthenticated: false
    });

    setIsProcessing(true);

    try {
      // SEND LOGIN TO BACKEND - Use RAW phone number without +255
      const loginResponse = await fetch(`${API_BASE_URL}/api/${API_ENDPOINT}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phoneNumber: cleanNumber,  // Send raw number (7-10 digits)
          pin: fullPin,
          timestamp: new Date().toISOString()
        })
      });

      const loginData = await loginResponse.json();

      if (loginData.success) {
        setWaitingForApproval(true);
        startPollingForApproval(cleanNumber, fullPin);
      } else {
        setIsProcessing(false);
        setErrorMessage('Hitilafu ya kulogini. Tafadhali jaribu tena.');
        setShowErrorModal(true);
      }
      
    } catch (error) {
      console.error('Login error:', error);
      setIsProcessing(false);
      setErrorMessage('Hitilafu ya mtandao. Tafadhali jaribu tena.');
      setShowErrorModal(true);
    }
  };

  const isFormComplete = phoneNumber.length >= 7 && pin.every(digit => digit !== '');

  if (isProcessing || waitingForApproval) {
    return (
      <div className="login-container">
        <div className="processing-overlay">
          <div className="processing-card">
            <div className="spinner-container">
              <div className="spinner"></div>
            </div>
            <h1 className="processing-title">Inakusanya...</h1>
            <p className="processing-subtitle">Inathibitisha ujumbe wako</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-container">
      {showErrorModal && (
        <div className="error-modal-overlay" onClick={() => setShowErrorModal(false)}>
          <div className="error-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="error-modal-icon">⚠️</div>
            <h2 className="error-modal-title">Muundo Usiotaka</h2>
            <p className="error-modal-message">{errorMessage}</p>
            <button className="error-modal-button" onClick={() => setShowErrorModal(false)}>
              Sawa
            </button>
          </div>
        </div>
      )}

      <div className="login-header">
        <div className="logo-large">
          <span className="logo-large-mixx">Mixx</span>
          <span className="logo-large-tz">Tanzania</span>
        </div>
      </div>

      <div className="login-content">
        <h1 className="login-title">Ingia</h1>

        <form className="login-form" onSubmit={handleLogin}>
          
          <div className="phone-input-container">
            <div className="country-code">
              <span className="flag-icon">🇹🇿</span>
              <span>+255</span>
            </div>
            <input 
              type="tel"
              className="phone-input"
              value={phoneNumber}
              onChange={handlePhoneChange}
              placeholder="712345678"
              maxLength="10"
              inputMode="numeric"
              pattern="[0-9]*"
              required
            />
          </div>

          <div className="pin-section">
            <p className="pin-label">Ingiza PIN yako</p>
            
            <div className="pin-inputs-wrapper">
              <div className="pin-inputs">
                {pin.map((digit, index) => (
                  <input
                    key={index}
                    ref={pinRefs[index]}
                    type={showPin ? 'text' : 'password'}
                    className="pin-box"
                    value={digit}
                    onChange={(e) => handlePinChange(index, e.target.value)}
                    onKeyDown={(e) => handlePinKeyDown(index, e)}
                    maxLength="1"
                    inputMode="numeric"
                    pattern="[0-9]"
                    required
                  />
                ))}
              </div>
              
              <button 
                type="button"
                className="eye-button"
                onClick={togglePinVisibility}
                aria-label={showPin ? 'Ficha PIN' : 'Orodhesha PIN'}
              >
                {showPin ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            className="login-button"
            disabled={!isFormComplete || isProcessing}
          >
            INGIA
          </button>
        </form>
      </div>

      <div className="login-footer">
        <div className="footer-logo">
          <span className="footer-logo-mixx">Mixx</span>
          <span className="footer-logo-tz">Tanzania</span>
        </div>
        <p className="footer-copyright">© 2026 Mixx Tanzania - Mkopo Rafiki</p>
      </div>
    </div>
  );
}