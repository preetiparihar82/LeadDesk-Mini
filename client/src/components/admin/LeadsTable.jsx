import React from 'react';
import { Search, Eye, Calendar, DollarSign, Inbox, ChevronDown } from 'lucide-react';

const STATUS_BADGES = {
  New: {
    bg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dot: 'bg-indigo-600',
  },
  Contacted: {
    bg: 'bg-amber-50 text-amber-700 border-amber-200',
    dot: 'bg-amber-600',
  },
  Closed: {
    bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-600',
  },
};

const LeadsTable = ({
  leads,
  loading,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onSelectLead,
  onUpdateStatus,
}) => {

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar: Search & Status Filter Tabs */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
        
        {/* Backend Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search leads by name or email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-900 bg-slate-200 px-1.5 py-0.5 rounded"
            >
              Clear
            </button>
          )}
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {['All', 'New', 'Contacted', 'Closed'].map((status) => (
            <button
              key={status}
              onClick={() => onStatusFilterChange(status)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                statusFilter === status
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        /* Loading Skeleton */
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-white border border-slate-200 animate-pulse"></div>
          ))}
        </div>
      ) : leads.length === 0 ? (
        /* Empty State */
        <div className="text-center py-16 px-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
            <Inbox className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Your pipeline is clear</h3>
          <p className="text-slate-600 text-sm max-w-sm mx-auto">
            {searchQuery || statusFilter !== 'All'
              ? 'No leads found matching your search criteria or status filter.'
              : 'New customer inquiries submitted via form or bulk CSV import will appear here automatically.'}
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden lg:block overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-4 px-6">Lead Details</th>
                  <th className="py-4 px-6">Budget</th>
                  <th className="py-4 px-6">Message Preview</th>
                  <th className="py-4 px-6">Submitted Date</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {leads.map((lead) => {
                  const leadId = lead.id || lead._id;
                  const statusStyle = STATUS_BADGES[lead.status] || STATUS_BADGES.New;
                  return (
                    <tr
                      key={leadId}
                      className="hover:bg-slate-50 transition-colors group cursor-pointer"
                      onClick={() => onSelectLead(lead)}
                    >
                      {/* Name & Email */}
                      <td className="py-4 px-6">
                        <div className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {lead.name}
                        </div>
                        <div className="text-xs text-slate-500">{lead.email}</div>
                      </td>

                      {/* Budget */}
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                          <DollarSign className="w-3 h-3 text-indigo-600" />
                          {lead.budget}
                        </span>
                      </td>

                      {/* Message Preview */}
                      <td className="py-4 px-6 max-w-xs truncate text-xs text-slate-600">
                        {lead.message}
                      </td>

                      {/* Submitted Date */}
                      <td className="py-4 px-6 whitespace-nowrap text-xs text-slate-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {formatDate(lead.createdAt)}
                        </div>
                      </td>

                      {/* Status Selector */}
                      <td className="py-4 px-6 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <div className="relative inline-block">
                          <select
                            value={lead.status}
                            onChange={(e) => onUpdateStatus(leadId, e.target.value)}
                            className={`appearance-none px-3 py-1.5 pr-8 rounded-lg text-xs font-bold border ${statusStyle.bg} focus:outline-none cursor-pointer transition-all`}
                          >
                            <option value="New" className="bg-white text-indigo-700">New</option>
                            <option value="Contacted" className="bg-white text-amber-700">Contacted</option>
                            <option value="Closed" className="bg-white text-emerald-700">Closed</option>
                          </select>
                          <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500" />
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => onSelectLead(lead)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Responsive Cards View */}
          <div className="grid grid-cols-1 gap-4 lg:hidden">
            {leads.map((lead) => {
              const leadId = lead.id || lead._id;
              const statusStyle = STATUS_BADGES[lead.status] || STATUS_BADGES.New;
              return (
                <div
                  key={leadId}
                  onClick={() => onSelectLead(lead)}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4 hover:border-indigo-300 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-base font-bold text-slate-900">{lead.name}</h4>
                      <p className="text-xs text-slate-500">{lead.email}</p>
                    </div>
                    <div onClick={(e) => e.stopPropagation()}>
                      <select
                        value={lead.status}
                        onChange={(e) => onUpdateStatus(leadId, e.target.value)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${statusStyle.bg} focus:outline-none`}
                      >
                        <option value="New" className="bg-white text-indigo-700">New</option>
                        <option value="Contacted" className="bg-white text-amber-700">Contacted</option>
                        <option value="Closed" className="bg-white text-emerald-700">Closed</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                      <DollarSign className="w-3 h-3 text-indigo-600" />
                      {lead.budget}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-500">{formatDate(lead.createdAt)}</span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    {lead.message}
                  </p>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => onSelectLead(lead)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                    >
                      <Eye className="w-3.5 h-3.5" /> Full Details →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default LeadsTable;
