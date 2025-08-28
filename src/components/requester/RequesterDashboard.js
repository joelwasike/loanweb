import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { 
  DollarSign, 
  FileText, 
  Clock, 
  CheckCircle,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import RequesterOverview from './RequesterOverview';
import LoanApplication from './LoanApplication';
import ApplicationsList from './ApplicationsList';
import ActiveLoans from './ActiveLoans';
import RepaymentHistory from './RepaymentHistory';
import Profile from './Profile';

const RequesterDashboard = () => {
  const { user } = useAuth();

  // Mock data for demonstration
  const dashboardStats = {
    totalLoans: 3,
    activeLoans: 1,
    pendingApplications: 1,
    totalBorrowed: 25000,
    outstandingBalance: 8500,
    nextPayment: 1200,
    nextPaymentDate: '2024-02-15'
  };

  const recentActivity = [
    {
      id: 1,
      type: 'application',
      title: 'Loan application submitted',
      description: 'Personal loan for $15,000',
      date: '2024-01-20',
      status: 'pending'
    },
    {
      id: 2,
      type: 'payment',
      title: 'Payment received',
      description: '$1,200 payment for Loan #L001',
      date: '2024-01-15',
      status: 'completed'
    },
    {
      id: 3,
      type: 'loan',
      title: 'Loan approved',
      description: 'Business loan for $10,000',
      date: '2024-01-10',
      status: 'approved'
    }
  ];

  return (
    <Routes>
      <Route path="/" element={<RequesterOverview />} />
      <Route path="/apply" element={<LoanApplication />} />
      <Route path="/applications" element={<ApplicationsList />} />
      <Route path="/active-loans" element={<ActiveLoans />} />
      <Route path="/repayments" element={<RepaymentHistory />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
};

export default RequesterDashboard;
