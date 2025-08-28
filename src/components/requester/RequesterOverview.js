import React from 'react';
import { Link } from 'react-router-dom';
import { 
  DollarSign, 
  FileText, 
  Clock, 
  CheckCircle,
  TrendingUp,
  AlertCircle,
  Plus,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const RequesterOverview = () => {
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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-warning-500" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-success-500" />;
      case 'approved':
        return <CheckCircle className="h-4 w-4 text-success-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'completed':
        return 'status-approved';
      case 'approved':
        return 'status-approved';
      default:
        return 'status-pending';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold">Welcome back, {user?.name}!</h1>
        <p className="text-primary-100 mt-1">Here's what's happening with your loans today.</p>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-4">
        <Link
          to="/requester/apply"
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Loan Application
        </Link>
        <Link
          to="/requester/applications"
          className="flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
        >
          <FileText className="h-4 w-4 mr-2" />
          View Applications
        </Link>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-primary-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Outstanding Balance</p>
              <p className="text-2xl font-bold text-gray-900">${dashboardStats.outstandingBalance.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-success-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-success-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Loans</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardStats.activeLoans}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-warning-100 rounded-lg">
              <Clock className="h-6 w-6 text-warning-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Applications</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardStats.pendingApplications}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-info-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Borrowed</p>
              <p className="text-2xl font-bold text-gray-900">${dashboardStats.totalBorrowed.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Next Payment Alert */}
      {dashboardStats.nextPayment > 0 && (
        <div className="card bg-warning-50 border-warning-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-warning-600 mr-3" />
              <div>
                <p className="font-medium text-warning-800">Next Payment Due</p>
                <p className="text-sm text-warning-600">
                  ${dashboardStats.nextPayment.toLocaleString()} due on {new Date(dashboardStats.nextPaymentDate).toLocaleDateString()}
                </p>
              </div>
            </div>
            <Link
              to="/requester/active-loans"
              className="btn btn-warning"
            >
              View Details
            </Link>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          <Link
            to="/requester/applications"
            className="text-sm text-primary-600 hover:text-primary-700 flex items-center"
          >
            View all
            <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
        
        <div className="space-y-4">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50">
              <div className="flex-shrink-0 mt-1">
                {getStatusIcon(activity.status)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                <p className="text-sm text-gray-500">{activity.description}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(activity.date).toLocaleDateString()}
                </p>
              </div>
              <span className={`${getStatusColor(activity.status)}`}>
                {activity.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RequesterOverview;
