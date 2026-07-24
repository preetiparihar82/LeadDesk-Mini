import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import api from '../../services/api';

const BUDGET_OPTIONS = [
  'Under $1,000',
  '$1,000 - $5,000',
  '$5,000 - $10,000',
  '$10,000+',
  'Not Sure Yet',
];

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successBanner, setSuccessBanner] = useState('');
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const errs = {};
    if (!formData.name || formData.name.trim().length < 2) {
      errs.name = 'Full name must be at least 2 characters long';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email address';
    }

    if (!formData.budget) {
      errs.budget = 'Please select a budget range';
    }

    if (!formData.message || formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccessBanner('');

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.post('/leads', formData);
      if (response.data && response.data.success) {
        setSuccessBanner('Thank you! Your inquiry has been submitted successfully. Our team will review your request soon.');
        // Reset form immediately for next submission
        setFormData({ name: '', email: '', budget: '', message: '' });
        setErrors({});

        // Auto-dismiss banner after 8 seconds
        setTimeout(() => {
          setSuccessBanner('');
        }, 8000);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to submit inquiry. Please try again.';
      setApiError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto">
      <div className="max-w-2xl mx-auto p-6 sm:p-10 rounded-2xl bg-white border border-slate-200 shadow-xl relative text-slate-900">
        
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Submit Your Inquiry</h3>
          <p className="text-slate-600 text-sm mt-1">
            Tell us about your project requirements and budget. Our team will review your inquiry within 24 hours.
          </p>
        </div>

        {/* Success Banner */}
        {successBanner && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start gap-3 animate-fade-in">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-emerald-900">Inquiry Submitted!</p>
              <p className="text-xs text-emerald-700 mt-0.5">{successBanner}</p>
            </div>
          </div>
        )}

        {/* Error Banner */}
        {apiError && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
            <span>{apiError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Full Name */}
          <div>
            <label htmlFor="name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Full Name <span className="text-indigo-600">*</span>
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              className={`w-full px-4 py-3 rounded-xl bg-slate-50 border ${
                errors.name ? 'border-rose-500' : 'border-slate-200 focus:border-indigo-600'
              } text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-colors`}
            />
            {errors.name && <p className="mt-1 text-xs text-rose-600 font-medium">{errors.name}</p>}
          </div>

          {/* Email Address */}
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Email Address <span className="text-indigo-600">*</span>
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className={`w-full px-4 py-3 rounded-xl bg-slate-50 border ${
                errors.email ? 'border-rose-500' : 'border-slate-200 focus:border-indigo-600'
              } text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-colors`}
            />
            {errors.email && <p className="mt-1 text-xs text-rose-600 font-medium">{errors.email}</p>}
          </div>

          {/* Budget Range Dropdown */}
          <div>
            <label htmlFor="budget" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Budget Range <span className="text-indigo-600">*</span>
            </label>
            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl bg-slate-50 border ${
                errors.budget ? 'border-rose-500' : 'border-slate-200 focus:border-indigo-600'
              } text-slate-900 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-colors`}
            >
              <option value="" disabled>Select estimated budget...</option>
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-white text-slate-900">
                  {opt}
                </option>
              ))}
            </select>
            {errors.budget && <p className="mt-1 text-xs text-rose-600 font-medium">{errors.budget}</p>}
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Project Details / Message <span className="text-indigo-600">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project requirements..."
              className={`w-full px-4 py-3 rounded-xl bg-slate-50 border ${
                errors.message ? 'border-rose-500' : 'border-slate-200 focus:border-indigo-600'
              } text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-colors resize-y`}
            ></textarea>
            {errors.message && <p className="mt-1 text-xs text-rose-600 font-medium">{errors.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 transition-all shadow-md flex items-center justify-center gap-2 active:scale-98"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Submitting Inquiry...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeadForm;
