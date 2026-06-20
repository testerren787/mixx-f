import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoanApplication } from '../LoanApplicationContext';
import './LoanCalculator.css';

export default function LoanCalculator() {
  const navigate = useNavigate();
  const { calculatorData, updateCalculatorData } = useLoanApplication();

  const [loanAmount, setLoanAmount] = useState(calculatorData.loanAmount || 500000);
  const [loanTerm, setLoanTerm] = useState(calculatorData.loanTerm || 12);

  const calculateMonthlyPayment = (amount, term) => {
    const interestRate = 0.08;
    const monthlyRate = interestRate / 12;
    return (amount * (1 + monthlyRate * term)) / term;
  };

  const monthlyPayment = calculateMonthlyPayment(loanAmount, loanTerm);

  const handleAmountChange = (e) => {
    setLoanAmount(Number(e.target.value));
  };

  const handleTermChange = (e) => {
    setLoanTerm(Number(e.target.value));
  };

  const handleApplyNow = () => {
    updateCalculatorData({
      loanAmount,
      loanTerm,
      monthlyPayment
    });
    navigate('/loan-application');
  };

  const handleBack = () => {
    navigate(-1);
  };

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
          <h1 className="title">Kikokotoo cha Mkopo</h1>
          <p className="subtitle">Jua kwa haraka kiwango cha malipo yako</p>

          <div className="calculator">
            <h2 className="calculator-title">Jinsi inavyofanya kazi:</h2>

            <div className="input-group">
              <div className="input-header">
                <label className="input-label">Kiasi cha Mkopo</label>
                <span className="input-value">
                  TZS {loanAmount.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                className="slider"
                min="500000"
                max="25000000"
                step="100000"
                value={loanAmount}
                onChange={handleAmountChange}
              />
              <div className="range-labels">
                <span>500k TZS</span>
                <span>25m TZS</span>
              </div>
            </div>

            <div className="input-group">
              <div className="input-header">
                <label className="input-label">Muda wa Mkopo</label>
                <span className="input-value">{loanTerm} Miezi</span>
              </div>
              <input
                type="range"
                className="slider"
                min="6"
                max="60"
                step="1"
                value={loanTerm}
                onChange={handleTermChange}
              />
              <div className="range-labels">
                <span>6 Miezi</span>
                <span>60 Miezi</span>
              </div>
            </div>

            <div className="payment-box">
              <span className="payment-label">Malipo ya Kila Mwezi</span>
              <span className="payment-amount">
                TZS {monthlyPayment.toLocaleString('en-US', {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 0
                })}
              </span>
            </div>
          </div>

          <button className="apply-btn" onClick={handleApplyNow}>
            OMBA SASA
          </button>

          <div className="features">
            <div className="feature">
              <div className="feature-icon">⚡</div>
              <div className="feature-title">Haraka</div>
              <div className="feature-subtitle">Idhini ndani ya dakika</div>
            </div>
            <div className="feature">
              <div className="feature-icon">💰</div>
              <div className="feature-title">Kiwango Cha Chini</div>
              <div className="feature-subtitle">Kiwango cha riba cha adimu</div>
            </div>
            <div className="feature">
              <div className="feature-icon">🔒</div>
              <div className="feature-title">Salama</div>
              <div className="feature-subtitle">Maelezo yako yamejikinga</div>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        © 2026 Mixx Tanzania - Mkopo Rafiki
      </footer>
    </div>
  );
}