import React, { useState } from 'react';
import { 
  DollarSign, 
  Calendar, 
  CheckCircle, 
  AlertTriangle,
  TrendingUp,
  CreditCard,
  Clock
} from 'lucide-react';

const ActiveLoans = () => {
  const [activeLoans, setActiveLoans] = useState([
    {
      id: 1,
      loanNumber: 'L002',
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
    }
  ]);

  const [paymentHistory] = useState([
    {
      id: 1,
      date: '2024-01-15',
      amount: 800,
      status: 'completed',
      paymentMethod: 'Bank Transfer'
    },
    {
      id: 2,
      date: '2024-12-15',
      amount: 800,
      status: 'completed',
      paymentMethod: 'Bank Transfer'
    },
    {
      id: 3,
      date: '2024-11-15',
      amount: 800,
      status: 'completed',
      paymentMethod: 'Bank Transfer'
    }
  ]);

  const calculateProgress = (paymentsMade, totalPayments) => {
    return (paymentsMade / totalPayments) * 100;
  };

  const getDaysUntilNextPayment = (nextPaymentDate) => {
    const today = new Date();
    const nextPayment = new Date(nextPaymentDate);
    const diffTime = nextPayment - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Active Loans</h1>
        <p className="text-gray-600 mt-2">Manage your current loans and payments</p>
      </div>

      {activeLoans.length === 0 ? (
        <div className="card text-center py-12">
          <CheckCircle className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No active loans</h3>
          <p className="mt-1 text-sm text-gray-500">
            You don't have any active loans at the moment.
          </p>
        </div>
      ) : (
        activeLoans.map((loan) => {
          const progress = calculateProgress(loan.paymentsMade, loan.totalPayments);
          const daysUntilPayment = getDaysUntilNextPayment(loan.nextPaymentDate);
          const isPaymentDue = daysUntilPayment <= 7;

          return (
            <div key={loan.id} className="space-y-6">
              {/* Loan Overview Card */}
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{loan.loanNumber}</h2>
                    <p className="text-gray-600">{loan.purpose}</p>
                  </div>
                  <span className="status-active">Active</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Original Amount</p>
                    <p className="text-2xl font-bold text-gray-900">${loan.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Remaining Balance</p>
                    <p className="text-2xl font-bold text-gray-900">${loan.remainingBalance.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Monthly Payment</p>
                    <p className="text-2xl font-bold text-gray-900">${loan.monthlyPayment}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Interest Rate</p>
                    <p className="text-2xl font-bold text-gray-900">{loan.interestRate}%</p>
                  </div>
                </div>

                {/* Payment Progress */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-gray-700">Payment Progress</p>
                    <p className="text-sm text-gray-500">
                      {loan.paymentsMade} of {loan.totalPayments} payments
                    </p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Next Payment Alert */}
                {isPaymentDue && (
                  <div className="bg-warning-50 border border-warning-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center">
                      <AlertTriangle className="h-5 w-5 text-warning-600 mr-3" />
                      <div>
                        <p className="font-medium text-warning-800">Payment Due Soon</p>
                        <p className="text-sm text-warning-600">
                          Your next payment of ${loan.monthlyPayment} is due in {daysUntilPayment} days
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <Calendar className="h-5 w-5 mr-2" />
                      Payment Schedule
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">Next Payment</p>
                          <p className="text-sm text-gray-500">
                            {new Date(loan.nextPaymentDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">${loan.monthlyPayment}</p>
                          <p className="text-sm text-gray-500">
                            {daysUntilPayment > 0 ? `${daysUntilPayment} days` : 'Due today'}
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">Remaining Payments</p>
                          <p className="text-sm text-gray-500">
                            {loan.totalPayments - loan.paymentsMade} payments left
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">
                            ${(loan.monthlyPayment * (loan.totalPayments - loan.paymentsMade)).toLocaleString()}
                          </p>
                          <p className="text-sm text-gray-500">Total remaining</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2" />
                      Loan Summary
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Disbursement Date:</span>
                        <span className="font-medium">
                          {new Date(loan.disbursementDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Loan Term:</span>
                        <span className="font-medium">{loan.totalPayments} months</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payments Made:</span>
                        <span className="font-medium">{loan.paymentsMade}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Progress:</span>
                        <span className="font-medium">{progress.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment History */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Payment History
                </h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Amount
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
                      {paymentHistory.map((payment) => (
                        <tr key={payment.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {new Date(payment.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            ${payment.amount}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {payment.paymentMethod}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="status-approved">Completed</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default ActiveLoans;
