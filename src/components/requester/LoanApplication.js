import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { 
  DollarSign, 
  Calendar, 
  FileText, 
  User, 
  Building,
  Home,
  Car,
  GraduationCap,
  Briefcase,
  ArrowLeft
} from 'lucide-react';

const LoanApplication = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const loanAmount = watch('loanAmount');
  const loanPurpose = watch('loanPurpose');

  const loanPurposes = [
    { value: 'personal', label: 'Personal Loan', icon: User },
    { value: 'business', label: 'Business Loan', icon: Building },
    { value: 'home', label: 'Home Improvement', icon: Home },
    { value: 'vehicle', label: 'Vehicle Purchase', icon: Car },
    { value: 'education', label: 'Education', icon: GraduationCap },
    { value: 'debt_consolidation', label: 'Debt Consolidation', icon: Briefcase },
  ];

  const calculateMonthlyPayment = (amount, months) => {
    if (!amount || !months) return 0;
    const rate = 0.08 / 12; // 8% annual rate
    const payment = (amount * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
    return payment;
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Loan application submitted successfully!');
      navigate('/requester/applications');
    } catch (error) {
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const monthlyPayment = calculateMonthlyPayment(loanAmount, watch('repaymentPeriod'));

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <button
          onClick={() => navigate('/requester')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </button>
        <h1 className="text-3xl font-bold text-gray-900">New Loan Application</h1>
        <p className="text-gray-600 mt-2">Fill out the form below to apply for a loan</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Personal Information */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <User className="h-5 w-5 mr-2" />
            Personal Information
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="firstName" className="label">First Name</label>
              <input
                id="firstName"
                type="text"
                {...register('firstName', { required: 'First name is required' })}
                className="input"
                placeholder="Enter your first name"
              />
              {errors.firstName && (
                <p className="mt-1 text-sm text-danger-600">{errors.firstName.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="lastName" className="label">Last Name</label>
              <input
                id="lastName"
                type="text"
                {...register('lastName', { required: 'Last name is required' })}
                className="input"
                placeholder="Enter your last name"
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-danger-600">{errors.lastName.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="label">Email Address</label>
              <input
                id="email"
                type="email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                className="input"
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-danger-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="label">Phone Number</label>
              <input
                id="phone"
                type="tel"
                {...register('phone', { required: 'Phone number is required' })}
                className="input"
                placeholder="Enter your phone number"
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-danger-600">{errors.phone.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label htmlFor="address" className="label">Address</label>
              <textarea
                id="address"
                {...register('address', { required: 'Address is required' })}
                className="input"
                rows="3"
                placeholder="Enter your full address"
              />
              {errors.address && (
                <p className="mt-1 text-sm text-danger-600">{errors.address.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Employment Information */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Briefcase className="h-5 w-5 mr-2" />
            Employment Information
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="employer" className="label">Employer</label>
              <input
                id="employer"
                type="text"
                {...register('employer', { required: 'Employer is required' })}
                className="input"
                placeholder="Enter your employer name"
              />
              {errors.employer && (
                <p className="mt-1 text-sm text-danger-600">{errors.employer.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="jobTitle" className="label">Job Title</label>
              <input
                id="jobTitle"
                type="text"
                {...register('jobTitle', { required: 'Job title is required' })}
                className="input"
                placeholder="Enter your job title"
              />
              {errors.jobTitle && (
                <p className="mt-1 text-sm text-danger-600">{errors.jobTitle.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="monthlyIncome" className="label">Monthly Income</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="monthlyIncome"
                  type="number"
                  {...register('monthlyIncome', {
                    required: 'Monthly income is required',
                    min: { value: 1000, message: 'Minimum income is $1,000' }
                  })}
                  className="input pl-10"
                  placeholder="Enter your monthly income"
                />
              </div>
              {errors.monthlyIncome && (
                <p className="mt-1 text-sm text-danger-600">{errors.monthlyIncome.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="employmentLength" className="label">Employment Length (months)</label>
              <input
                id="employmentLength"
                type="number"
                {...register('employmentLength', {
                  required: 'Employment length is required',
                  min: { value: 6, message: 'Minimum 6 months employment required' }
                })}
                className="input"
                placeholder="Enter employment length"
              />
              {errors.employmentLength && (
                <p className="mt-1 text-sm text-danger-600">{errors.employmentLength.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Loan Details */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <DollarSign className="h-5 w-5 mr-2" />
            Loan Details
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="loanAmount" className="label">Loan Amount</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="loanAmount"
                  type="number"
                  {...register('loanAmount', {
                    required: 'Loan amount is required',
                    min: { value: 1000, message: 'Minimum loan amount is $1,000' },
                    max: { value: 100000, message: 'Maximum loan amount is $100,000' }
                  })}
                  className="input pl-10"
                  placeholder="Enter loan amount"
                />
              </div>
              {errors.loanAmount && (
                <p className="mt-1 text-sm text-danger-600">{errors.loanAmount.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="repaymentPeriod" className="label">Repayment Period (months)</label>
              <select
                id="repaymentPeriod"
                {...register('repaymentPeriod', { required: 'Repayment period is required' })}
                className="input"
              >
                <option value="">Select repayment period</option>
                <option value="12">12 months</option>
                <option value="24">24 months</option>
                <option value="36">36 months</option>
                <option value="48">48 months</option>
                <option value="60">60 months</option>
              </select>
              {errors.repaymentPeriod && (
                <p className="mt-1 text-sm text-danger-600">{errors.repaymentPeriod.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="label">Loan Purpose</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {loanPurposes.map((purpose) => {
                  const Icon = purpose.icon;
                  return (
                    <label
                      key={purpose.value}
                      className={`relative flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                        loanPurpose === purpose.value
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <input
                        type="radio"
                        value={purpose.value}
                        {...register('loanPurpose', { required: 'Loan purpose is required' })}
                        className="sr-only"
                      />
                      <Icon className="h-5 w-5 mr-3 text-gray-600" />
                      <span className="text-sm font-medium">{purpose.label}</span>
                    </label>
                  );
                })}
              </div>
              {errors.loanPurpose && (
                <p className="mt-1 text-sm text-danger-600">{errors.loanPurpose.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label htmlFor="loanDescription" className="label">Loan Description</label>
              <textarea
                id="loanDescription"
                {...register('loanDescription', { required: 'Loan description is required' })}
                className="input"
                rows="4"
                placeholder="Please provide a detailed description of how you plan to use the loan"
              />
              {errors.loanDescription && (
                <p className="mt-1 text-sm text-danger-600">{errors.loanDescription.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Payment Preview */}
        {loanAmount && watch('repaymentPeriod') && (
          <div className="card bg-primary-50 border-primary-200">
            <h3 className="text-lg font-semibold text-primary-900 mb-4">Payment Preview</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-primary-600">Loan Amount</p>
                <p className="text-xl font-bold text-primary-900">${parseInt(loanAmount).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-primary-600">Monthly Payment</p>
                <p className="text-xl font-bold text-primary-900">${monthlyPayment.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-primary-600">Total Interest</p>
                <p className="text-xl font-bold text-primary-900">
                  ${((monthlyPayment * watch('repaymentPeriod')) - loanAmount).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/requester')}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary"
          >
            {isSubmitting ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Submitting...
              </div>
            ) : (
              'Submit Application'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoanApplication;
