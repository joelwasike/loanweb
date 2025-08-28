import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Users,
  Calendar,
  Download,
  Filter
} from 'lucide-react';

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('overview');
  const [dateRange, setDateRange] = useState('month');

  // Mock data for reports
  const reportData = {
    overview: {
      totalLoans: 45,
      totalDisbursed: 1250000,
      averageLoanAmount: 27778,
      approvalRate: 62.2,
      averageProcessingTime: 3.2
    },
    applications: {
      pending: 12,
      approved: 28,
      rejected: 5,
      total: 45
    },
    disbursements: {
      january: 250000,
      february: 300000,
      march: 280000,
      april: 320000
    }
  };

  const reportTypes = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'applications', name: 'Applications', icon: Users },
    { id: 'disbursements', name: 'Disbursements', icon: DollarSign },
    { id: 'performance', name: 'Performance', icon: TrendingUp }
  ];

  const generateReport = () => {
    // Mock report generation
    console.log('Generating report...');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-600 mt-2">Generate and view comprehensive loan reports</p>
      </div>

      {/* Report Controls */}
      <div className="card">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <select
                value={selectedReport}
                onChange={(e) => setSelectedReport(e.target.value)}
                className="input w-auto"
              >
                {reportTypes.map((type) => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="input w-auto"
              >
                <option value="week">Last Week</option>
                <option value="month">Last Month</option>
                <option value="quarter">Last Quarter</option>
                <option value="year">Last Year</option>
              </select>
            </div>
          </div>
          
          <button
            onClick={generateReport}
            className="btn btn-primary"
          >
            <Download className="h-4 w-4 mr-2" />
            Generate Report
          </button>
        </div>
      </div>

      {/* Report Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Navigation */}
        <div className="lg:col-span-1">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Report Types</h3>
            <div className="space-y-2">
              {reportTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedReport(type.id)}
                    className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                      selectedReport === type.id
                        ? 'bg-primary-100 text-primary-900 border border-primary-200'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {type.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Report Display */}
        <div className="lg:col-span-2">
          {selectedReport === 'overview' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Overview Report</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-600">
                      {reportData.overview.totalLoans}
                    </div>
                    <div className="text-sm text-gray-600">Total Loans</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-success-600">
                      ${(reportData.overview.totalDisbursed / 1000000).toFixed(1)}M
                    </div>
                    <div className="text-sm text-gray-600">Total Disbursed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-warning-600">
                      {reportData.overview.approvalRate}%
                    </div>
                    <div className="text-sm text-gray-600">Approval Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-info-600">
                      ${reportData.overview.averageLoanAmount.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Average Loan Amount</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">
                      {reportData.overview.averageProcessingTime} days
                    </div>
                    <div className="text-sm text-gray-600">Avg. Processing Time</div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Status</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Pending</span>
                    <div className="flex items-center">
                      <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                        <div 
                          className="bg-warning-500 h-2 rounded-full"
                          style={{ width: `${(reportData.applications.pending / reportData.applications.total) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{reportData.applications.pending}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Approved</span>
                    <div className="flex items-center">
                      <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                        <div 
                          className="bg-success-500 h-2 rounded-full"
                          style={{ width: `${(reportData.applications.approved / reportData.applications.total) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{reportData.applications.approved}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Rejected</span>
                    <div className="flex items-center">
                      <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                        <div 
                          className="bg-danger-500 h-2 rounded-full"
                          style={{ width: `${(reportData.applications.rejected / reportData.applications.total) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{reportData.applications.rejected}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedReport === 'applications' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Applications Report</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-warning-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-warning-600">{reportData.applications.pending}</div>
                    <div className="text-sm text-warning-700">Pending Applications</div>
                  </div>
                  <div className="bg-success-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-success-600">{reportData.applications.approved}</div>
                    <div className="text-sm text-success-700">Approved Applications</div>
                  </div>
                  <div className="bg-danger-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-danger-600">{reportData.applications.rejected}</div>
                    <div className="text-sm text-danger-700">Rejected Applications</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedReport === 'disbursements' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Disbursements Report</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-primary-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-primary-600">
                      ${(reportData.disbursements.january + reportData.disbursements.february + reportData.disbursements.march + reportData.disbursements.april).toLocaleString()}
                    </div>
                    <div className="text-sm text-primary-700">Total Disbursed (4 months)</div>
                  </div>
                  <div className="bg-info-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-info-600">
                      ${((reportData.disbursements.january + reportData.disbursements.february + reportData.disbursements.march + reportData.disbursements.april) / 4).toLocaleString()}
                    </div>
                    <div className="text-sm text-info-700">Average Monthly Disbursement</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">January</span>
                    <span className="text-sm text-gray-600">${reportData.disbursements.january.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">February</span>
                    <span className="text-sm text-gray-600">${reportData.disbursements.february.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">March</span>
                    <span className="text-sm text-gray-600">${reportData.disbursements.march.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">April</span>
                    <span className="text-sm text-gray-600">${reportData.disbursements.april.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedReport === 'performance' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Report</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{reportData.overview.approvalRate}%</div>
                    <div className="text-sm text-green-700">Approval Rate</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{reportData.overview.averageProcessingTime} days</div>
                    <div className="text-sm text-blue-700">Average Processing Time</div>
                  </div>
                </div>
                <div className="text-center text-gray-600">
                  Performance metrics and KPIs will be displayed here.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
