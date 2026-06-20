import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoanApplication } from '../LoanApplicationContext';
import './Summary.css';

export default function Summary() {
  const navigate = useNavigate();
  
  const { 
    loanApplicationData,
    personalDetailsData,
    financialData,
    updateFinancialData,
    processLoanApplication 
  } = useLoanApplication();
  
  const [formData, setFormData] = useState({
    employmentStatus: financialData.employmentStatus || 'Ajira',
    annualIncome: financialData.annualIncome || ''
  });

  const [showSuccess, setShowSuccess] = useState(false);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (showSuccess) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            navigate('/login');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [showSuccess, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateFinancialData(formData);
    processLoanApplication();
    setShowSuccess(true);
  };

  const handlePrevious = () => {
    updateFinancialData(formData);
    navigate(-1);
  };

  const handleBack = () => {
    navigate('/');
  };

  if (showSuccess) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f3f4f6',
        padding: '20px'
      }}>
        <div style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#1f2937',
          color: 'white',
          padding: '12px 24px',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          zIndex: 1000
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0 }}>
            <circle cx="10" cy="10" r="9" fill="#10b981" stroke="#10b981" strokeWidth="2"/>
            <path d="M6 10l2.5 2.5L14 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={{ fontSize: '14px', fontWeight: '500' }}>
            🎉 Ombi limekamatia!
          </span>
        </div>

        <div style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: '48px 40px',
          maxWidth: '500px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            margin: '0 auto 24px',
            backgroundColor: '#10b981',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(16, 185, 129, 0.3)'
          }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path 
                d="M14 24l8 8 12-16" 
                stroke="white" 
                strokeWidth="4" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <h1 style={{
            fontSize: '28px',
            fontWeight: '700',
            color: '#10b981',
            marginBottom: '16px',
            letterSpacing: '-0.5px'
          }}>
            Ombi Limeonyeshwa
          </h1>

          <p style={{
            fontSize: '16px',
            color: '#6b7280',
            lineHeight: '1.6',
            marginBottom: '12px'
          }}>
            Ombi lako la mkopo limeonyeshwa. Tafadhali subiri idhini.
          </p>

          <p style={{
            fontSize: '16px',
            color: '#6b7280',
            lineHeight: '1.6',
            marginBottom: '32px'
          }}>
            Utapokea ujumbe wa uthibitisho. Sasa, jaza fomu ya kuingia.
          </p>

          <div style={{
            backgroundColor: '#f3f4f6',
            padding: '20px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px'
          }}>
            <div style={{
              width: '20px',
              height: '20px',
              border: '3px solid #e5e7eb',
              borderTop: '3px solid #3b82f6',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
            
            <span style={{
              fontSize: '15px',
              color: '#3b82f6',
              fontWeight: '500'
            }}>
              Inarudisha kwa kuingia katika {countdown}s...
            </span>
          </div>

          <button
            onClick={() => navigate('/login')}
            style={{
              marginTop: '24px',
              padding: '12px 24px',
              backgroundColor: 'white',
              border: '2px solid #e5e7eb',
              borderRadius: '8px',
              color: '#6b7280',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = '#3b82f6';
              e.target.style.color = '#3b82f6';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = '#e5e7eb';
              e.target.style.color = '#6b7280';
            }}
          >
            Ingia Sasa
          </button>
        </div>

        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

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
          
          <h1 className="form-title">Ombi la Mkopo</h1>
          <p className="form-subtitle">Hatua ya 3 ya 3</p>

          <div className="progress-indicator">
            <div className="progress-dot active"></div>
            <div className="progress-dot active"></div>
            <div className="progress-dot active"></div>
          </div>

          <form onSubmit={handleSubmit}>
            
            <div className="form-group">
              <label className="form-label">Hali ya Ajira</label>
              <select 
                name="employmentStatus"
                value={formData.employmentStatus}
                onChange={handleChange}
                className="form-select"
              >
                <option value="Ajira">Ajira</option>
                <option value="Ajira Mwenyewe">Ajira Mwenyewe</option>
                <option value="Bila Ajira">Bila Ajira</option>
                <option value="Kutokupiga Kazi">Kutokupiga Kazi</option>
                <option value="Mwanafunzi">Mwanafunzi</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Mapato ya Kila Mwaka (TZS)</label>
              <input 
                type="number"
                name="annualIncome"
                value={formData.annualIncome}
                onChange={handleChange}
                placeholder="5,000,000"
                className="form-input"
                required
              />
            </div>

            <div className="summary-section">
              <h3 className="summary-title">Muhtasari wa Ombi</h3>
              
              <div className="summary-item">
                <span className="summary-label">Kiasi cha Mkopo:</span>
                <span className="summary-value">
                  TZS {loanApplicationData.loanAmount ? Number(loanApplicationData.loanAmount).toLocaleString() : '0'}
                </span>
              </div>

              <div className="summary-item">
                <span className="summary-label">Muda wa Mkopo:</span>
                <span className="summary-value">
                  {loanApplicationData.loanTerm || 'N/A'}
                </span>
              </div>

              <div className="summary-item">
                <span className="summary-label">Madhumuni:</span>
                <span className="summary-value">
                  {loanApplicationData.purpose || 'N/A'}
                </span>
              </div>

              <div className="summary-item">
                <span className="summary-label">Mnaombi:</span>
                <span className="summary-value">
                  {personalDetailsData.firstName && personalDetailsData.lastName 
                    ? `${personalDetailsData.firstName} ${personalDetailsData.lastName}`
                    : 'N/A'}
                </span>
              </div>
            </div>

            <div className="button-container">
              <button 
                type="button" 
                className="previous-btn"
                onClick={handlePrevious}
              >
                NYUMA
              </button>
              <button type="submit" className="submit-btn">
                TUMA OMBI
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