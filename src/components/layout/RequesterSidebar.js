import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  FileText, 
  Clock, 
  User, 
  DollarSign,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';

const RequesterSidebar = ({ onClose }) => {
  const menuItems = [
    {
      name: 'Dashboard',
      icon: Home,
      path: '/requester'
    },
    {
      name: 'New Application',
      icon: FileText,
      path: '/requester/apply'
    },
    {
      name: 'My Applications',
      icon: Clock,
      path: '/requester/applications'
    },
    {
      name: 'Active Loans',
      icon: CheckCircle,
      path: '/requester/active-loans'
    },
    {
      name: 'Repayment History',
      icon: DollarSign,
      path: '/requester/repayments'
    },
    {
      name: 'Profile',
      icon: User,
      path: '/requester/profile'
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

export default RequesterSidebar;
