import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ApproverOverview from './ApproverOverview';
import PendingApplications from './PendingApplications';
import AllApplications from './AllApplications';
import ActiveLoans from './ActiveLoans';
import OverdueLoans from './OverdueLoans';
import Reports from './Reports';
import Settings from './Settings';

const ApproverDashboard = () => {
  return (
    <Routes>
      <Route path="/" element={<ApproverOverview />} />
      <Route path="/pending" element={<PendingApplications />} />
      <Route path="/applications" element={<AllApplications />} />
      <Route path="/active-loans" element={<ActiveLoans />} />
      <Route path="/overdue" element={<OverdueLoans />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
};

export default ApproverDashboard;
