import React, { useState } from 'react';
import { 
  AlertTriangle, 
  DollarSign, 
  Calendar, 
  Phone,
  Mail,
  Search
} from 'lucide-react';

const OverdueLoans = () => {
  const [overdueLoans, setOverdueLoans] = useState([
    {
      id: 1,
      loanNumber: 'L005',
      borrowerName: 'Robert Brown',
      email: 'robert.brown@example.com',
      phone: '+1234567893',
      amount: 15000,
      overdueAmount: 1200,
      daysOverdue: 15,
      lastPaymentDate: '2024-01-01',
      nextPaymentDate: '2024-01-15',
      totalPayments: 36,
      paymentsMade: 8,
      interestRate: 9.0,
      purpose: 'Personal Loan'
    },
    {
      id: 2,
      loanNumber: 'L006',
      borrowerName: 'Lisa Davis',
      email: 'lisa.davis@example.com',
      phone: '+1234567894',
      amount: 8000,
      overdueAmount: 600,
      daysOverdue: 8,
      lastPaymentDate: '2024-01-08',
      nextPaymentDate: '2024-01-08',
      totalPayments: 24,
      paymentsMade: 4,
      interestRate: 8.5,
      purpose: 'Home Improvement'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredLoans = overdueLoans.filter(loan => {
    return loan.borrowerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           loan.loanNumber.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const totalOverdueAmount = overdueLoans.reduce((sum, loan) => sum + loan.overdueAmount, 0);
  const averageDaysOverdue = overdueLoans.reduce((sum, loan) => sum + loan.daysOverdue, 0) / overdueLoans.length;

  const getSeverityColor = (daysOverdue) => {
    if (daysOverdue > 30) return 'bg-danger-100 text-danger-800';
    if (daysOverdue > 15) return 'bg-warning-100 text-warning-800';
    return 'bg-info-100 text-info-800';
  };

  const getSeverityText = (daysOverdue) => {
    if (daysOverdue > 30) return 'Critical';
    if (daysOverdue > 15) return 'High';
    return 'Medium';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Overdue Loans</h1>
        <p className="text-gray-600 mt-2">Monitor and manage overdue loan payments</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-danger-100 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-danger-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Overdue Loans</p>
              <p className="text-2xl font-bold text-gray-900">{overdueLoans.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-warning-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-warning-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Overdue</p>
              <p className="text-2xl font-bold text-gray-900">${totalOverdueAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-info-100 rounded-lg">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg. Days Overdue</p>
              <p className="text-2xl font-bold text-gray-900">{averageDaysOverdue.toFixed(1)}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-primary-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg. Overdue Amount</p>
              <p className="text-2xl font-bold text-gray-900">
                ${(totalOverdueAmount / overdueLoans.length).toFixed(0)}
              </p>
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
              placeholder="Search overdue loans..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full md:w-64"
            />
          </div>
        </div>
      </div>

      {/* Overdue Loans List */}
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
                  Overdue Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Days Overdue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Payment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLoans.map((loan) => (
                <tr key={loan.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-danger-100 rounded-full flex items-center justify-center">
                        <AlertTriangle className="h-5 w-5 text-danger-600" />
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
                      {loan.email}
                    </div>
                    <div className="text-sm text-gray-500">
                      {loan.phone}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      ${loan.overdueAmount.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">
                      Original: ${loan.amount.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(loan.daysOverdue)}`}>
                      {loan.daysOverdue} days
                    </span>
                    <div className="text-xs text-gray-500 mt-1">
                      {getSeverityText(loan.daysOverdue)} Priority
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(loan.lastPaymentDate).toLocaleDateString()}
                    </div>
                    <div className="text-sm text-gray-500">
                      Due: {new Date(loan.nextPaymentDate).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button className="text-primary-600 hover:text-primary-900 flex items-center">
                        <Phone className="h-4 w-4 mr-1" />
                        Call
                      </button>
                      <button className="text-primary-600 hover:text-primary-900 flex items-center">
                        <Mail className="h-4 w-4 mr-1" />
                        Email
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredLoans.length === 0 && (
          <div className="text-center py-12">
            <AlertTriangle className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No overdue loans found</h3>
            <p className="mt-1 text-sm text-gray-500">
              All loans are up to date with payments.
            </p>
          </div>
        )}
      </div>

      {/* Collection Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Collection Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center">
              <Phone className="h-5 w-5 text-primary-600 mr-3" />
              <div>
                <p className="font-medium text-gray-900">Send Reminders</p>
                <p className="text-sm text-gray-500">Send automated payment reminders</p>
              </div>
            </div>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center">
              <Mail className="h-5 w-5 text-primary-600 mr-3" />
              <div>
                <p className="font-medium text-gray-900">Email Notifications</p>
                <p className="text-sm text-gray-500">Send email notifications to borrowers</p>
              </div>
            </div>
          </button>
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-warning-600 mr-3" />
              <div>
                <p className="font-medium text-gray-900">Escalate Cases</p>
                <p className="text-sm text-gray-500">Escalate to collection agency</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default OverdueLoans;
