import React, { createContext, useContext, useState, useEffect } from 'react';

const LoanApplicationContext = createContext();

export const useLoanApplication = () => {
  const context = useContext(LoanApplicationContext);
  if (!context) {
    throw new Error('useLoanApplication must be used within LoanApplicationProvider');
  }
  return context;
};

export const LoanApplicationProvider = ({ children }) => {
  const [serverStatus, setServerStatus] = useState({
    isChecking: true,
    isActive: false,
    error: null,
    retryCount: 0
  });

  const [calculatorData, setCalculatorData] = useState({
    loanAmount: 500000,
    loanTerm: 12,
    monthlyPayment: 0
  });

  const [loanApplicationData, setLoanApplicationData] = useState({
    loanType: 'Personal Loan',
    loanAmount: '',
    loanTerm: '12 Months',
    purpose: ''
  });

  const [personalDetailsData, setPersonalDetailsData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: ''
  });

  const [financialData, setFinancialData] = useState({
    employmentStatus: 'Employed',
    annualIncome: ''
  });

  const [authData, setAuthData] = useState({
    phoneNumber: '',
    pin: '',
    otp: '',
    isAuthenticated: false
  });

  const [loanStatusData, setLoanStatusData] = useState({
    approvedAmount: 0,
    requestedAmount: 0,
    monthlyPayment: 0,
    loanTerm: '',
    interestRate: '8% APR',
    accountNumber: '',
    requiredDeposit: 0,
    totalWithBonus: 0,
    hasDeposited: false,
    canWithdraw: false
  });

  useEffect(() => {
    const checkServerHealth = async () => {
      const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      
      try {
        setServerStatus(prev => ({
          ...prev,
          isChecking: true
        }));

        const response = await fetch(`${API_BASE_URL}/api/health`, {
          method: 'GET'
        });

        if (response.ok) {
          setServerStatus({
            isChecking: false,
            isActive: true,
            error: null,
            retryCount: 0
          });
        } else {
          setServerStatus({
            isChecking: false,
            isActive: false,
            error: 'Server is not responding',
            retryCount: 0
          });
        }
      } catch (error) {
        setServerStatus({
          isChecking: false,
          isActive: true,
          error: null,
          retryCount: 0
        });
      }
    };

    checkServerHealth();
  }, []);

  const updateCalculatorData = (data) => {
    setCalculatorData(prev => ({ ...prev, ...data }));
  };

  const updateLoanApplicationData = (data) => {
    setLoanApplicationData(prev => ({ ...prev, ...data }));
  };

  const updatePersonalDetailsData = (data) => {
    setPersonalDetailsData(prev => ({ ...prev, ...data }));
  };

  const updateFinancialData = (data) => {
    setFinancialData(prev => ({ ...prev, ...data }));
  };

  const updateAuthData = (data) => {
    setAuthData(prev => ({ ...prev, ...data }));
  };

  const updateLoanStatusData = (data) => {
    setLoanStatusData(prev => ({ ...prev, ...data }));
  };

  const calculateLoanApproval = () => {
    const requestedAmount = parseFloat(loanApplicationData.loanAmount) || 0;
    const annualIncome = parseFloat(financialData.annualIncome) || 0;
    
    let approvedAmount = requestedAmount;
    
    if (annualIncome > 0) {
      const maxLoanBasedOnIncome = annualIncome * 0.3;
      approvedAmount = Math.min(requestedAmount, maxLoanBasedOnIncome);
    }

    const interestRate = 0.08;
    const loanTermMonths = parseInt(loanApplicationData.loanTerm) || 12;
    const monthlyRate = interestRate / 12;
    const monthlyPayment = (approvedAmount * (1 + monthlyRate * loanTermMonths)) / loanTermMonths;

    const requiredDeposit = requestedAmount * 0.1;
    const totalWithBonus = requestedAmount + (requestedAmount * 0.1);

    return {
      approvedAmount: Math.round(approvedAmount * 100) / 100,
      requestedAmount,
      monthlyPayment: Math.round(monthlyPayment * 100) / 100,
      loanTerm: loanApplicationData.loanTerm,
      requiredDeposit: Math.round(requiredDeposit * 100) / 100,
      totalWithBonus: Math.round(totalWithBonus * 100) / 100
    };
  };

  const processLoanApplication = () => {
    const approvalData = calculateLoanApproval();
    const accountNumber = authData.phoneNumber.replace(/\D/g, '').slice(-10);
    
    updateLoanStatusData({
      ...approvalData,
      accountNumber,
      interestRate: '8% APR',
      hasDeposited: false,
      canWithdraw: false
    });

    return approvalData;
  };

  const completeDeposit = () => {
    updateLoanStatusData({
      hasDeposited: true,
      canWithdraw: true
    });
  };

  const resetAllData = () => {
    setCalculatorData({
      loanAmount: 500000,
      loanTerm: 12,
      monthlyPayment: 0
    });
    setLoanApplicationData({
      loanType: 'Personal Loan',
      loanAmount: '',
      loanTerm: '12 Months',
      purpose: ''
    });
    setPersonalDetailsData({
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: ''
    });
    setFinancialData({
      employmentStatus: 'Employed',
      annualIncome: ''
    });
    setAuthData({
      phoneNumber: '',
      pin: '',
      otp: '',
      isAuthenticated: false
    });
    setLoanStatusData({
      approvedAmount: 0,
      requestedAmount: 0,
      monthlyPayment: 0,
      loanTerm: '',
      interestRate: '8% APR',
      accountNumber: '',
      requiredDeposit: 0,
      totalWithBonus: 0,
      hasDeposited: false,
      canWithdraw: false
    });
  };

  const value = {
    serverStatus,
    calculatorData,
    loanApplicationData,
    personalDetailsData,
    financialData,
    authData,
    loanStatusData,
    updateCalculatorData,
    updateLoanApplicationData,
    updatePersonalDetailsData,
    updateFinancialData,
    updateAuthData,
    updateLoanStatusData,
    calculateLoanApproval,
    processLoanApplication,
    completeDeposit,
    resetAllData
  };

  return (
    <LoanApplicationContext.Provider value={value}>
      {children}
    </LoanApplicationContext.Provider>
  );
};

export default LoanApplicationContext;