import React, { useState } from 'react';
import { 
  DollarSign, 
  Calendar, 
  CheckCircle, 
  Clock,
  TrendingUp,
  Filter
} from 'lucide-react';

const RepaymentHistory = () => {
  const [repayments, setRepayments] = useState([
    {
      id: 1,
      loanNumber: 'L002',
      date: '2024-01-15',
      amount: 800,
      status: 'completed',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-001234',
      description: 'Monthly payment for Business Loan'
    },
    {
      id: 2,
      loanNumber: 'L002',
      date: '2024-12-15',
      amount: 800,
      status: 'completed',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-001233',
      description: 'Monthly payment for Business Loan'
    },
    {
      id: 3,
      loanNumber: 'L002',
      date: '2024-11-15',
      amount: 800,
      status: 'completed',
      paymentMethod: 'Bank Transfer',
      reference: 'TXN-001232',
      description: 'Monthly payment for Business Loan'
    },
    {
      id: 4,
      loanNumber: 'L001',
      date: '2024-10-15',
      amount: 1200,
      status: 'completed',
      paymentMethod: 'Credit Card',
      reference: 'TXN-001231',
      description: 'Monthly payment for Personal Loan'
    },
    {
      id: 5,
      loanNumber: 'L001',
      date: '2024-09-15',
      amount: 1200,
      status: 'completed',
      paymentMethod: 'Credit Card',
      reference: 'TXN-001230',
      description: 'Monthly payment for Personal Loan'
    }
  ]);

  const [filter, setFilter] = useState('all');

  const filteredRepayments = filter === 'all' 
    ? repayments 
    : repayments.filter(repayment => repayment.status === filter);

  const totalPaid = repayments.reduce((sum, repayment) => sum + repayment.amount, 0);
  const completedPayments = repayments.filter(repayment => repayment.status === 'completed').length;
  const averagePayment = totalPaid / repayments.length;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-success-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-warning-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'status-approved';
      case 'pending':
        return 'status-pending';
      default:
        return 'status-pending';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Repayment History</h1>
        <p className="text-gray-600 mt-2">Track all your loan payments and transactions</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-success-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-success-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Paid</p>
              <p className="text-2xl font-bold text-gray-900">${totalPaid.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-primary-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Payments Made</p>
              <p className="text-2xl font-bold text-gray-900">{completedPayments}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-info-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Payment</p>
              <p className="text-2xl font-bold text-gray-900">${averagePayment.toFixed(0)}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-warning-100 rounded-lg">
              <Calendar className="h-6 w-6 text-warning-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Transactions</p>
              <p className="text-2xl font-bold text-gray-900">{repayments.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Payment History</h2>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="input w-auto"
            >
              <option value="all">All Payments</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Transaction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Loan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Method
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRepayments.map((repayment) => (
                <tr key={repayment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        {getStatusIcon(repayment.status)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {repayment.reference}
                        </div>
                        <div className="text-sm text-gray-500">
                          {repayment.description}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{repayment.loanNumber}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      ${repayment.amount.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(repayment.date).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {repayment.paymentMethod}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`${getStatusColor(repayment.status)}`}>
                      {repayment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredRepayments.length === 0 && (
          <div className="text-center py-12">
            <DollarSign className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No payments found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {filter === 'all' 
                ? 'You haven\'t made any payments yet.'
                : `No ${filter} payments found.`
              }
            </p>
          </div>
        )}
      </div>

      {/* Payment Methods Summary */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Bank Transfer</h4>
            <p className="text-2xl font-bold text-gray-900">
              ${repayments.filter(r => r.paymentMethod === 'Bank Transfer').reduce((sum, r) => sum + r.amount, 0).toLocaleString()}
            </p>
            <p className="text-sm text-gray-500">
              {repayments.filter(r => r.paymentMethod === 'Bank Transfer').length} payments
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Credit Card</h4>
            <p className="text-2xl font-bold text-gray-900">
              ${repayments.filter(r => r.paymentMethod === 'Credit Card').reduce((sum, r) => sum + r.amount, 0).toLocaleString()}
            </p>
            <p className="text-sm text-gray-500">
              {repayments.filter(r => r.paymentMethod === 'Credit Card').length} payments
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Total</h4>
            <p className="text-2xl font-bold text-gray-900">${totalPaid.toLocaleString()}</p>
            <p className="text-sm text-gray-500">{repayments.length} payments</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RepaymentHistory;
