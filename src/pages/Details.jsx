import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoanApplication } from '../LoanApplicationContext';
import './Details.css';

export default function Details() {
  const navigate = useNavigate();
  const { personalDetailsData, updatePersonalDetailsData } = useLoanApplication();

  const [formData, setFormData] = useState({
    firstName: personalDetailsData.firstName || '',
    lastName: personalDetailsData.lastName || '',
    email: personalDetailsData.email || '',
    phoneNumber: personalDetailsData.phoneNumber || ''
  });

  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhoneNumber = (number) => {
    if (!number) return { valid: false, message: '' };
    
    const cleanNumber = number.replace(/\D/g, '');
    const length = cleanNumber.length;
    const firstDigit = cleanNumber[0];
    
    // If starts with 0, must be 9 or 10 digits
    if (firstDigit === '0') {
      if (length !== 9 && length !== 10) {
        return { 
          valid: false, 
          message: 'Namba inayoanza na 0 lazima iwe na tarakamu 9 au 10' 
        };
      }
      // If 10 digits starting with 0, check if it's 07 or 06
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
    
    // If starts with 6 or 7, must be 8 or 9 digits
    if (firstDigit === '6' || firstDigit === '7') {
      if (length !== 8 && length !== 9) {
        return { 
          valid: false, 
          message: `Namba inayoanza na ${firstDigit} lazima iwe na tarakamu 8 au 9` 
        };
      }
      return { valid: true, message: '' };
    }
    
    // Any other first digit is invalid
    return { 
      valid: false, 
      message: 'Namba lazima ianze na 0, 6, au 7' 
    };
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'phoneNumber') {
      // Only allow numbers for phone field
      const numericValue = value.replace(/\D/g, '').slice(0, 10);
      setFormData(prev => ({
        ...prev,
        [name]: numericValue
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    setErrors(prev => ({
      ...prev,
      [name]: ''
    }));
  };

  const handleNext = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Jina la kwanza halijatakikana';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Jina la mwisho halijatakikana';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Anwani ya barua pepe halijatakikana';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Anwani ya barua pepe si sahihi';
    }
    if (!formData.phoneNumber) {
      newErrors.phoneNumber = 'Namba ya simu halijatakikana';
    } else {
      const phoneValidation = validatePhoneNumber(formData.phoneNumber);
      if (!phoneValidation.valid) {
        newErrors.phoneNumber = phoneValidation.message;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Format phone number with country code
    const cleanNumber = formData.phoneNumber.replace(/\D/g, '');
    let formattedPhone = '';
    
    if (cleanNumber.startsWith('0')) {
      // Remove leading 0 and add +255
      formattedPhone = `+255${cleanNumber.slice(1)}`;
    } else {
      // Just add +255
      formattedPhone = `+255${cleanNumber}`;
    }

    updatePersonalDetailsData({
      ...formData,
      phoneNumber: formattedPhone
    });
    navigate('/summary');
  };

  const handlePrevious = () => {
    updatePersonalDetailsData(formData);
    navigate('/loan-application');
  };

  const handleBack = () => {
    navigate('/');
  };

  const isFormComplete = formData.firstName && formData.lastName && formData.email && formData.phoneNumber;

  return (
    <div className="app-container">
      <header className="header">
        <button className="back-btn" onClick={handleBack}>
          ← Rudi
        </button>
        <div className="logo">
          <span className="logo-mixx">Mixx</span>
          <span className="logo-tz">Tanzania</span>
        </div>
        <button className="menu-btn" aria-label="Menyu">
          <div className="menu-line"></div>
          <div className="menu-line"></div>
          <div className="menu-line"></div>
        </button>
      </header>

      <main className="main-content">
        <div className="container">
          <h1 className="form-title">Maelezo ya Kibinafsi</h1>
          <p className="form-subtitle">Hatua ya 2 ya 3</p>

          <div className="progress-indicator">
            <div className="progress-dot active"></div>
            <div className="progress-dot active"></div>
            <div className="progress-dot"></div>
          </div>

          <form>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Jina la Kwanza</label>
                <input 
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Jina"
                  className={`form-input ${errors.firstName ? 'error' : ''}`}
                  required
                />
                {errors.firstName && <span className="error-message show">{errors.firstName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Jina la Mwisho</label>
                <input 
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Jina"
                  className={`form-input ${errors.lastName ? 'error' : ''}`}
                  required
                />
                {errors.lastName && <span className="error-message show">{errors.lastName}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Anwani ya Barua Pepe</label>
              <input 
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="kwa mfano@gmail.com"
                className={`form-input ${errors.email ? 'error' : ''}`}
                required
              />
              {errors.email && <span className="error-message show">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Namba ya Simu</label>
              <div className="phone-input-wrapper">
                <div className="country-code-display">
                  <span className="flag-icon">🇹🇿</span>
                  <span className="code-text">+255</span>
                </div>
                <input 
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="712345678"
                  className={`form-input phone-input-field ${errors.phoneNumber ? 'error' : ''}`}
                  maxLength="10"
                  inputMode="numeric"
                  required
                />
              </div>
              {errors.phoneNumber && <span className="error-message show">{errors.phoneNumber}</span>}
            </div>

            <div className="button-container">
              <button 
                type="button"
                className="previous-btn"
                onClick={handlePrevious}
              >
                NYUMA
              </button>
              <button 
                type="button"
                className="next-btn"
                onClick={handleNext}
                disabled={!isFormComplete}
              >
                INGIA
              </button>
            </div>
          </form>
        </div>
      </main>

      <footer className="footer">
        © 2026 Mixx Tanzania
      </footer>
    </div>
  );
}