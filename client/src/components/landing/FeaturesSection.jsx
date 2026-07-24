import React from 'react';
import { Inbox, Filter, ShieldCheck, Search } from 'lucide-react';

const features = [
  {
    icon: Inbox,
    title: 'Capture Leads',
    description: 'Collect important customer inquiries, contact details, and project budgets seamlessly in one place.',
  },
  {
    icon: Filter,
    title: 'Organize Opportunities',
    description: 'Keep track of lead progression across custom statuses: New, Contacted, and Closed.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Role Access',
    description: 'Protect business pipeline data with JWT tokens, 20-min security expiry, and RBAC permissions.',
  },
  {
    icon: Search,
    title: 'Simple Lead Management',
    description: 'Search by client name or email, view complete submission notes, and adjust statuses in real-time.',
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-16 bg-white border-y border-slate-200 relative">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
            Core Capabilities
          </h2>
          <p className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Everything You Need To Convert Inquiries Into Deals
          </p>
          <p className="text-slate-600 text-sm leading-relaxed">
            LeadDesk Mini gives your team a clean, responsive workspace.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
