import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Lock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-12 pb-8 text-slate-600 text-xs">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-200">
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                <Layers className="w-4 h-4" />
              </div>
              <span className="text-base font-bold text-slate-900 tracking-tight">LeadDesk Mini</span>
            </div>
            <p className="text-slate-600 max-w-sm leading-relaxed text-xs">
              A lightweight, secure lead management workspace built for modern businesses. Capture every customer inquiry and organize your sales pipeline effortlessly.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Quick Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-indigo-600 transition-colors">Submit Inquiry</Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-indigo-600 transition-colors flex items-center gap-1">
                  <Lock className="w-3 h-3 text-indigo-600" /> Staff Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Security & Architecture</h4>
            <ul className="space-y-2 text-slate-600 text-xs">
              <li>• Role-Based Access Control (RBAC)</li>
              <li>• Bulk Lead Import (CSV / Excel)</li>
              <li>• Outbound Lead Range Assignment</li>
              <li>• HTTP-Only Secure Token Cookies</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} LeadDesk Mini. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Built for Digital Heroes Training Task
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
