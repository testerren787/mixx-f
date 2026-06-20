import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoanApplication } from '../LoanApplicationContext';
import './LoanApplication.css';

export default function LoanApplication() {
  const navigate = useNavigate();
  const { loanApplicationData, updateLoanApplicationData } = useLoanApplication();

  const [formData, setFormData] = useState({
    loanType: loanApplicationData.loanType || 'Mkopo wa Kibinafsi',
    loanAmount: loanApplicationData.loanAmount || '',
    loanTerm: loanApplicationData.loanTerm || '12 Miezi',
    purpose: loanApplicationData.purpose || ''
  });

  const loanTypes = [
    'Mkopo wa Kibinafsi',
    'Mkopo wa Biashara',
    'Mkopo wa Nyumba',
    'Mkopo wa Gari',
    'Mkopo wa Elimu'
  ];

  const loanTerms = [
    '6 Miezi',
    '12 Miezi',
    '24 Miezi',
    '36 Miezi',
    '48 Miezi',
    '60 Miezi'
  ];

  const purposes = [
    'Biashara',
    'Elimu',
    'Huduma za Afya',
    'Matengenezo ya Nyumba',
    'Usafiri',
    'Digrii na Ujifunzaji',
    'Nyingine'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNext = () => {
    if (formData.loanAmount && formData.loanType && formData.loanTerm && formData.purpose) {
      updateLoanApplicationData(formData);
      navigate('/details');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  const isFormComplete = formData.loanAmount && formData.loanType && formData.loanTerm && formData.purpose;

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
          <p className="form-subtitle">Hatua ya 1 ya 3</p>

          <div className="progress-indicator">
            <div className="progress-dot active"></div>
            <div className="progress-dot"></div>
            <div className="progress-dot"></div>
          </div>

          <form>
            <div className="form-group">
              <label className="form-label">Aina ya Mkopo</label>
              <select 
                name="loanType"
                value={formData.loanType}
                onChange={handleChange}
                className="form-select"
              >
                {loanTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Kiasi cha Mkopo (TZS)</label>
              <input 
                type="number"
                name="loanAmount"
                value={formData.loanAmount}
                onChange={handleChange}
                placeholder="500,000"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Muda wa Mkopo</label>
              <select 
                name="loanTerm"
                value={formData.loanTerm}
                onChange={handleChange}
                className="form-select"
              >
                {loanTerms.map(term => (
                  <option key={term} value={term}>{term}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Madhumuni ya Mkopo</label>
              <select 
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                className="form-select"
              >
                <option value="">Chagua madhumuni</option>
                {purposes.map(purpose => (
                  <option key={purpose} value={purpose}>{purpose}</option>
                ))}
              </select>
            </div>

            <div className="button-container">
              <button 
                type="button"
                className="previous-btn"
                onClick={handleBack}
              >
                RUDI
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