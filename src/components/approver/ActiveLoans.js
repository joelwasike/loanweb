import React, { useState } from 'react';
import { 
  DollarSign, 
  Calendar, 
  CheckCircle, 
  TrendingUp,
  Users,
  Filter,
  Search
} from 'lucide-react';

const ActiveLoans = () => {
  const [activeLoans, setActiveLoans] = useState([
    {
      id: 1,
      loanNumber: 'L002',
      borrowerName: 'Jane Smith',
      amount: 10000,
      remainingBalance: 8500,
      monthlyPayment: 800,
      nextPaymentDate: '2024-02-15',
      totalPayments: 36,
      paymentsMade: 3,
      interestRate: 8.5,
      purpose: 'Business Loan',
      status: 'active',
      disbursementDate: '2024-01-20'
    },
    {
      id: 2,
      loanNumber: 'L004',
      borrowerName: 'Sarah Wilson',
      amount: 20000,
      remainingBalance: 18000,
      monthlyPayment: 1200,
      nextPaymentDate: '2024-02-20',
      totalPayments: 48,
      paymentsMade: 2,
      interestRate: 7.5,
      purpose: 'Home Improvement',
      status: 'active',
      disbursementDate: '2024-01-25'
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLoans = activeLoans.filter(loan => {
    const matchesSearch = loan.borrowerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         loan.loanNumber.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const totalDisbursed = activeLoans.reduce((sum, loan) => sum + loan.amount, 0);
  const totalOutstanding = activeLoans.reduce((sum, loan) => sum + loan.remainingBalance, 0);
  const totalMonthlyPayments = activeLoans.reduce((sum, loan) => sum + loan.monthlyPayment, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Active Loans</h1>
        <p className="text-gray-600 mt-2">Monitor and manage active loan accounts</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-primary-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Disbursed</p>
              <p className="text-2xl font-bold text-gray-900">${totalDisbursed.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-warning-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-warning-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Outstanding Balance</p>
              <p className="text-2xl font-bold text-gray-900">${totalOutstanding.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-success-100 rounded-lg">
              <Users className="h-6 w-6 text-success-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Loans</p>
              <p className="text-2xl font-bold text-gray-900">{activeLoans.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-info-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Monthly Payments</p>
              <p className="text-2xl font-bold text-gray-900">${totalMonthlyPayments.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search loans..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full md:w-64"
            />
          </div>
        </div>
      </div>

      {/* Loans List */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Loan Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Borrower
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Progress
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Next Payment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLoans.map((loan) => {
                const progress = (loan.paymentsMade / loan.totalPayments) * 100;
                const daysUntilPayment = Math.ceil((new Date(loan.nextPaymentDate) - new Date()) / (1000 * 60 * 60 * 24));
                
                return (
                  <tr key={loan.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-success-100 rounded-full flex items-center justify-center">
                          <CheckCircle className="h-5 w-5 text-success-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {loan.loanNumber}
                          </div>
                          <div className="text-sm text-gray-500">
                            {loan.purpose}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {loan.borrowerName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {loan.interestRate}% APR
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        ${loan.amount.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">
                        Remaining: ${loan.remainingBalance.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-500">
                          {progress.toFixed(1)}%
                        </span>
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        {loan.paymentsMade}/{loan.totalPayments} payments
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        ${loan.monthlyPayment}
                      </div>
                      <div className="text-sm text-gray-500">
                        {daysUntilPayment > 0 ? `${daysUntilPayment} days` : 'Due today'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-primary-600 hover:text-primary-900">
                        View Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredLoans.length === 0 && (
          <div className="text-center py-12">
            <CheckCircle className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No active loans found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Try adjusting your search criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActiveLoans;
