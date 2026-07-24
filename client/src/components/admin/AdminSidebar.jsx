import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Inbox, PhoneCall, Users, Settings, LogOut, ExternalLink } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminSidebar = ({ mobileOpen, setMobileOpen, activeTab, setActiveTab }) => {
  const { logout, admin } = useAuth();

  const isAdminRole = admin?.role === 'admin';

  const navItems = [
    { key: 'website', label: 'Website Inquiries', icon: Inbox },
    { key: 'calling', label: 'Outbound Calling & Assign', icon: PhoneCall },
    ...(isAdminRole ? [{ key: 'employees', label: 'Team Members', icon: Users }] : []),
    ...(isAdminRole ? [{ key: 'settings', label: 'Security Settings', icon: Settings }] : []),
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
        ></div>
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 transform lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="h-16 px-6 flex items-center border-b border-slate-200">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                <Layers className="w-4 h-4" />
              </div>
              <span className="text-base font-bold tracking-tight text-slate-900">
                LeadDesk <span className="text-xs text-indigo-600 font-semibold">CRM</span>
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="px-3 py-5 space-y-1">
            <div className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Workspace Pipelines
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setActiveTab(item.key);
                    setMobileOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* User Profile & Actions */}
        <div className="p-4 border-t border-slate-200 space-y-3">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 hover:text-slate-900 transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-indigo-600" /> Public Website
            </span>
            <span className="text-[10px] text-slate-500">View →</span>
          </Link>

          {/* User Info Card */}
          <div className="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="truncate">
              <p className="text-xs font-bold text-slate-900 truncate">{admin?.name || 'User'}</p>
              <p className="text-[10px] text-slate-500 truncate">{admin?.email || 'admin@leaddesk.com'}</p>
            </div>
            <span
              className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                isAdminRole
                  ? 'bg-purple-50 text-purple-700 border-purple-200'
                  : 'bg-indigo-50 text-indigo-700 border-indigo-200'
              }`}
            >
              {admin?.role || 'admin'}
            </span>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
