import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  FileText, 
  Users, 
  BarChart3, 
  Settings,
  CheckCircle,
  XCircle,
  AlertTriangle,
  DollarSign
} from 'lucide-react';

const ApproverSidebar = ({ onClose }) => {
  const menuItems = [
    {
      name: 'Dashboard',
      icon: Home,
      path: '/approver'
    },
    {
      name: 'Pending Applications',
      icon: FileText,
      path: '/approver/pending'
    },
    {
      name: 'All Applications',
      icon: Users,
      path: '/approver/applications'
    },
    {
      name: 'Active Loans',
      icon: CheckCircle,
      path: '/approver/active-loans'
    },
    {
      name: 'Overdue Loans',
      icon: AlertTriangle,
      path: '/approver/overdue'
    },
    {
      name: 'Reports',
      icon: BarChart3,
      path: '/approver/reports'
    },
    {
      name: 'Settings',
      icon: Settings,
      path: '/approver/settings'
    }
  ];

  const handleNavClick = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <nav className="flex-1 px-4 py-4 space-y-1">
      {menuItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={handleNavClick}
            className={({ isActive }) =>
              `group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive
                  ? 'bg-primary-100 text-primary-900'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
          >
            <Icon className="mr-3 h-5 w-5" />
            {item.name}
          </NavLink>
        );
      })}
    </nav>
  );
};

export default ApproverSidebar;
