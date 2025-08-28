# Loan System Web Frontend

A comprehensive, modern React-based loan management system with role-based access control, featuring intuitive interfaces for both loan requesters and approvers.

## 🚀 Features

### 🔐 Authentication & Security
- Secure login system with role-based access
- Protected routes for different user roles
- Session management with localStorage
- Form validation and error handling

### 👤 Loan Requester Features
- **Dashboard**: Overview of loan applications, outstanding balances, and recent activity
- **Loan Application Form**: Comprehensive form with real-time payment calculations
- **Applications Tracking**: View status of submitted applications
- **Active Loans**: Monitor current loans with payment schedules
- **Repayment History**: Track all payment transactions
- **Profile Management**: Update personal information and preferences

### 👨‍💼 Loan Approver Features
- **Dashboard**: Overview of pending applications and system statistics
- **Pending Applications**: Review and approve/reject loan applications
- **All Applications**: View and filter all applications
- **Active Loans**: Monitor active loan accounts
- **Overdue Loans**: Track and manage overdue payments
- **Reports & Analytics**: Generate comprehensive reports
- **Settings**: Manage system preferences and notifications

### 🎨 User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Clean, intuitive interface using Tailwind CSS
- **Real-time Updates**: Live status updates and notifications
- **Accessibility**: Keyboard navigation and screen reader support
- **Loading States**: Smooth loading animations and feedback

## 🛠️ Technology Stack

- **Frontend**: React 18.2.0
- **Routing**: React Router DOM 6.3.0
- **Styling**: Tailwind CSS 3.3.2
- **Forms**: React Hook Form 7.43.9
- **Icons**: Lucide React 0.263.1
- **Notifications**: React Hot Toast 2.4.0
- **Charts**: Recharts 2.7.2
- **Date Handling**: date-fns 2.30.0

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd loan-system-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔑 Demo Credentials

### Loan Requester
- **Email**: `requester@example.com`
- **Password**: `password123`

### Loan Approver
- **Email**: `approver@example.com`
- **Password**: `password123`

## 📱 Features Overview

### For Loan Requesters

#### Dashboard
- Overview of loan statistics
- Quick action buttons
- Recent activity feed
- Payment due alerts

#### Loan Application
- Multi-step form with validation
- Real-time payment calculations
- File upload support
- Progress indicators

#### Application Tracking
- Status updates (Pending, Approved, Rejected)
- Detailed application history
- Communication logs

#### Active Loans
- Payment schedules
- Progress tracking
- Payment history
- Next payment reminders

### For Loan Approvers

#### Dashboard
- System overview statistics
- Pending application alerts
- Quick action buttons
- Performance metrics

#### Application Review
- Detailed applicant information
- Credit score analysis
- Document review
- Approval/rejection workflow

#### Loan Management
- Active loan monitoring
- Overdue payment tracking
- Collection management
- Risk assessment

#### Reporting
- Customizable reports
- Export functionality
- Performance analytics
- Trend analysis

## 🏗️ Project Structure

```
src/
├── components/
│   ├── auth/
│   │   └── Login.js
│   ├── layout/
│   │   ├── Layout.js
│   │   ├── RequesterSidebar.js
│   │   └── ApproverSidebar.js
│   ├── requester/
│   │   ├── RequesterDashboard.js
│   │   ├── RequesterOverview.js
│   │   ├── LoanApplication.js
│   │   ├── ApplicationsList.js
│   │   ├── ActiveLoans.js
│   │   ├── RepaymentHistory.js
│   │   └── Profile.js
│   └── approver/
│       ├── ApproverDashboard.js
│       ├── ApproverOverview.js
│       ├── PendingApplications.js
│       ├── AllApplications.js
│       ├── ActiveLoans.js
│       ├── OverdueLoans.js
│       ├── Reports.js
│       └── Settings.js
├── contexts/
│   └── AuthContext.js
├── App.js
├── index.js
└── index.css
```

## 🎯 Key Features

### Role-Based Access Control
- Secure authentication system
- Role-specific dashboards
- Protected routes
- Session management

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interface
- Cross-browser compatibility

### Real-Time Features
- Live status updates
- Payment calculations
- Progress tracking
- Notification system

### Data Management
- Form validation
- Error handling
- Loading states
- Data persistence

## 🚀 Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm start
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Run tests**
   ```bash
   npm test
   ```

## 📊 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run test suite
- `npm run eject` - Eject from Create React App

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=your_api_url_here
REACT_APP_ENVIRONMENT=development
```

### Tailwind CSS
The project uses Tailwind CSS for styling. Configuration can be found in `tailwind.config.js`.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please contact the development team or create an issue in the repository.

## 🔮 Future Enhancements

- [ ] Real-time notifications
- [ ] Advanced reporting
- [ ] Mobile app version
- [ ] API integration
- [ ] Multi-language support
- [ ] Advanced analytics
- [ ] Document management
- [ ] Payment gateway integration

---

**Built with ❤️ using React and modern web technologies**

