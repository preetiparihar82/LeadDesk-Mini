import React from 'react';
import { Menu, RefreshCw, Upload } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminHeader = ({ onRefresh, loading, setMobileOpen, activeTab, onOpenUploadModal }) => {
  const { admin } = useAuth();
  const isAdmin = admin?.role === 'admin';

  const getTitle = () => {
    switch (activeTab) {
      case 'calling':
        return 'Outbound Calling & Range Assignments';
      case 'employees':
        return 'Team Members & Access Control';
      case 'settings':
        return 'Admin Security Settings';
      default:
        return 'Website Inquiries Pipeline';
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden"
          aria-label="Open Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base font-bold text-slate-900 tracking-tight">{getTitle()}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {isAdmin && (activeTab === 'website' || activeTab === 'calling') && (
          <button
            onClick={onOpenUploadModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-colors shadow-sm"
          >
            <Upload className="w-3.5 h-3.5" /> Import CSV Leads
          </button>
        )}

        <button
          onClick={onRefresh}
          disabled={loading}
          className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 hover:text-slate-900 transition-colors disabled:opacity-50"
          title="Refresh Data"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-indigo-600' : ''}`} />
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-600">
          <span className="font-semibold text-slate-900">{admin?.name}</span>
          <span className="text-slate-400">•</span>
          <span className="capitalize text-slate-500">{admin?.role}</span>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
