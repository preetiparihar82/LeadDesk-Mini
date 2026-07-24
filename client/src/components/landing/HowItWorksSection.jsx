import React from 'react';
import { Send, Eye, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Send,
    title: 'Customer Submits Inquiry',
    description: 'Clients fill out the public inquiry form with their contact info, message, and budget range.',
  },
  {
    number: '02',
    icon: Eye,
    title: 'Admin / Team Reviews Lead',
    description: 'Incoming leads appear instantly in the secure workspace dashboard with full detail preview.',
  },
  {
    number: '03',
    icon: CheckCircle2,
    title: 'Pipeline Advancement',
    description: 'Update statuses from New to Contacted to Closed as negotiations progress to final decision.',
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
            3-Step Workflow
          </h2>
          <p className="text-3xl font-extrabold text-slate-900 tracking-tight">
            How LeadDesk Mini Works
          </p>
          <p className="text-slate-600 text-sm leading-relaxed">
            From initial visitor submission to closed deal in three straightforward steps.
          </p>
        </div>

        {/* Workflow Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-extrabold text-slate-300 font-mono">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {step.title}
                </h3>
                
                <p className="text-slate-600 text-xs leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HowItWorksSection;
