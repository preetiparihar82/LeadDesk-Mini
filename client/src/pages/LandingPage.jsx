import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import HeroSection from '../components/landing/HeroSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import LeadForm from '../components/landing/LeadForm';

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />

        {/* Embedded Lead Capture Section */}
        <section id="inquiry-form" className="py-20 bg-slate-50 border-t border-slate-200 relative">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <h2 className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Ready to Connect?</h2>
              <p className="text-3xl font-extrabold text-slate-900 tracking-tight">Let's Discuss Your Project</p>
              <p className="text-slate-600 text-sm">
                Fill out the quick form below and our team will get back to you promptly.
              </p>
            </div>

            <LeadForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
