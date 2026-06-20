import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLoanApplication } from '../LoanApplicationContext';
import './Status.css';

export default function Status() {
  const navigate = useNavigate();
  const { loanStatusData, completeDeposit } = useLoanApplication();
  
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const handleDeposit = () => {
    setShowDepositModal(true);
  };

  const handleCompleteDeposit = () => {
    completeDeposit();
    setShowDepositModal(false);
  };

  const handleWithdraw = () => {
    if (loanStatusData.canWithdraw) {
      setShowWithdrawModal(true);
    }
  };

  const handleLoanDetails = () => {
    setShowDetailsModal(true);
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="status-container">
      
      {/* Deposit Modal */}
      {showDepositModal && (
        <div className="modal-overlay" onClick={() => setShowDepositModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Agizo la Amana</h2>
              <button className="modal-close" onClick={() => setShowDepositModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>Kiasi cha Amana Kinachohitajika:</p>
              <div className="modal-amount">TZS {loanStatusData.requiredDeposit?.toLocaleString()}</div>
              <p>Eleza ujumbe huu kwa simu +255719282888</p>
              <p><strong>Majina:</strong> Salesio K.</p>
              <p><strong>Sababu:</strong> Agizo la Amana</p>
            </div>
            <div className="modal-footer">
              <button 
                className="btn btn-primary" 
                onClick={handleCompleteDeposit}
              >
                THIBITISHA AMANA
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Withdraw Modal */}
      {showWithdrawModal && (
        <div className="modal-overlay" onClick={() => setShowWithdrawModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Mchako wa Mkopo</h2>
              <button className="modal-close" onClick={() => setShowWithdrawModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>Kiasi cha Michako:</p>
              <div className="modal-amount">TZS {loanStatusData.approvedAmount?.toLocaleString()}</div>
              <p>Huyu akaunti itasimulia hapo karibuni.</p>
            </div>
            <div className="modal-footer">
              <button 
                className="btn btn-success"
                onClick={() => setShowWithdrawModal(false)}
              >
                SAWA
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && (
        <div className="modal-overlay" onClick={() => setShowDetailsModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Maelezo ya Mkopo</h2>
              <button className="modal-close" onClick={() => setShowDetailsModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <span>Kiasi Kilichoombwa:</span>
                <span><strong>TZS {loanStatusData.requestedAmount?.toLocaleString()}</strong></span>
              </div>
              <div className="detail-row">
                <span>Kiasi Kilichokubaliwa:</span>
                <span><strong>TZS {loanStatusData.approvedAmount?.toLocaleString()}</strong></span>
              </div>
              <div className="detail-row">
                <span>Muda wa Mkopo:</span>
                <span><strong>{loanStatusData.loanTerm}</strong></span>
              </div>
              <div className="detail-row">
                <span>Malipo ya Kila Mwezi:</span>
                <span><strong>TZS {loanStatusData.monthlyPayment?.toLocaleString()}</strong></span>
              </div>
              <div className="detail-row">
                <span>Kiwango cha Riba:</span>
                <span><strong>{loanStatusData.interestRate}</strong></span>
              </div>
              <div className="detail-row">
                <span>Namba ya Akaunti:</span>
                <span><strong>{loanStatusData.accountNumber}</strong></span>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="btn btn-secondary"
                onClick={() => setShowDetailsModal(false)}
              >
                FUNGA
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="status-content">
        <div className="success-card">
          <div className="success-icon-container">
            <span className="success-checkmark">✓</span>
          </div>
          
          <h1 className="congrats-title">
            🎉 Hongera!
          </h1>
          
          <p className="approval-message">Mkopo wako umekubaliwa</p>
          
          <div className="approved-amount">
            <span className="amount-label">Kiasi Kilichokubaliwa</span>
            <span className="amount-value">TZS {loanStatusData.approvedAmount?.toLocaleString()}</span>
          </div>

          <div className="loan-details-box">
            <div className="detail-item">
              <span className="detail-label">Malipo ya Kila Mwezi</span>
              <span className="detail-value">TZS {loanStatusData.monthlyPayment?.toLocaleString()}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Muda wa Mkopo</span>
              <span className="detail-value">{loanStatusData.loanTerm}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Kiwango cha Riba</span>
              <span className="detail-value">{loanStatusData.interestRate}</span>
            </div>
          </div>
        </div>

        <div className="action-buttons">
          <button 
            className="action-btn deposit-btn"
            onClick={handleDeposit}
            disabled={loanStatusData.hasDeposited}
          >
            <span className="btn-icon">💳</span>
            <span className="btn-text">
              {loanStatusData.hasDeposited ? 'AMANA IMETHIBITISHWA' : 'TUMA AMANA'}
            </span>
          </button>

          <button 
            className="action-btn withdraw-btn"
            onClick={handleWithdraw}
            disabled={!loanStatusData.canWithdraw}
          >
            <span className="btn-icon">💰</span>
            <span className="btn-text">
              {loanStatusData.canWithdraw ? 'CHUKUA PESA' : 'KUSUBIRI AMANA'}
            </span>
          </button>

          <button 
            className="action-btn details-btn"
            onClick={handleLoanDetails}
          >
            <span className="btn-icon">📋</span>
            <span className="btn-text">MAELEZO YA MKOPO</span>
          </button>
        </div>

        <div className="info-section">
          <div className="info-card">
            <h3 className="info-title">Habari ya Amana</h3>
            <p className="info-text">
              Eleza TZS {loanStatusData.requiredDeposit?.toLocaleString()} kwenye simu +255719282888 ili kuvunja mkopo wako.
            </p>
            <p className="info-highlight">
              Baada ya kuondoka, unaweza kuchota mkopo wako.
            </p>
          </div>

          <div className="info-card">
            <h3 className="info-title">Habari ya Michako</h3>
            <p className="info-text">
              Pesa zako zitakuja moja kwa moja katika akaunti yako baada ya kuondoka amana.
            </p>
            <p className="info-highlight">
              Muda wa kubadilisha: 1-2 saa za biashara
            </p>
          </div>
        </div>

        <div className="compliance-notice">
          <p className="notice-icon">⚠️</p>
          <p className="notice-text">
            Matukio haya yanasabiti na sheria za JAN za kisaasa. Tafadhali jua masharti kabla ya kuomba mkopo.
          </p>
        </div>

        <button 
          className="logout-btn"
          onClick={handleLogout}
        >
          TOKA
        </button>
      </div>
    </div>
  );
}