import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import LeadForm from '../components/landing/LeadForm';

const ContactPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header />

      <main className="flex-1 py-12 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
              Get In Touch
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Submit Your Project Inquiry</h1>
            <p className="text-slate-600 text-sm">
              Whether you need software development, consulting, or custom design, submit your details below to kickstart the conversation.
            </p>
          </div>

          <LeadForm />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
