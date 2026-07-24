import React, { useState, useEffect, useCallback } from 'react';
import { PhoneCall, UserCheck, Search, MessageSquare, Eye, Plus, Calendar, DollarSign, ChevronDown, CheckCircle2 } from 'lucide-react';
import api from '../../services/api';
import AssignLeadModal from './AssignLeadModal';
import CallNotesModal from './CallNotesModal';

const CALL_STATUS_BADGES = {
  'Pending Call': 'bg-slate-100 text-slate-700 border-slate-200',
  'Call Answered': 'bg-blue-50 text-blue-700 border-blue-200',
  'Follow Up': 'bg-amber-50 text-amber-700 border-amber-200',
  'Closed Deal': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Not Interested': 'bg-rose-50 text-rose-700 border-rose-200',
};

const OutboundCallingTab = ({ currentAdmin, showToast, onSelectLead }) => {
  const isAdmin = currentAdmin?.role === 'admin';

  const [leads, setLeads] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [callStatusFilter, setCallStatusFilter] = useState('All');

  // Modals
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedLeadForAssign, setSelectedLeadForAssign] = useState(null);
  const [notesModalLead, setNotesModalLead] = useState(null);

  const fetchOutboundLeads = useCallback(async () => {
    try {
      setLoading(true);
      const params = { source: 'imported' };
      if (searchQuery.trim()) {
        params.search = searchQuery.trim();
      }
      if (callStatusFilter !== 'All') {
        params.callStatus = callStatusFilter;
      }

      const res = await api.get('/leads', { params });
      if (res.data && res.data.success) {
        setLeads(res.data.data || []);
      }
    } catch (err) {
      console.error('Error fetching outbound leads:', err);
      showToast('error', 'Failed to load outbound calling leads.');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, callStatusFilter]);

  const fetchEmployees = async () => {
    if (!isAdmin) return;
    try {
      const res = await api.get('/employees');
      if (res.data && res.data.success) {
        setEmployees(res.data.data || []);
      }
    } catch (err) {
      console.error('Error fetching employees:', err);
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchOutboundLeads();
    }, 250);
    return () => clearTimeout(handler);
  }, [fetchOutboundLeads]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleUpdateCallStatus = async (leadId, newCallStatus) => {
    try {
      const res = await api.patch(`/leads/${leadId}/call-notes`, { callStatus: newCallStatus });
      if (res.data && res.data.success) {
        showToast('success', `Call status set to "${newCallStatus}"`);
        fetchOutboundLeads();
      }
    } catch (err) {
      showToast('error', 'Failed to update call status');
    }
  };

  return (
    <div className="space-y-6 max-w-[1400px]">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Outbound Calling & Sales Assignments
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isAdmin
              ? 'Imported calling prospects, range assignments, and employee calling progress'
              : 'Your assigned outbound calling prospects and client notes'}
          </p>
        </div>

        {isAdmin && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedLeadForAssign(null);
                setAssignModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-sm active:scale-95"
            >
              <UserCheck className="w-4 h-4" /> Assign Lead Range
            </button>
          </div>
        )}
      </div>

      {/* Controls: Search & Call Status Filters */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search prospect by name or email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 transition-colors"
          />
        </div>

        {/* Call Status Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {['All', 'Pending Call', 'Call Answered', 'Follow Up', 'Closed Deal', 'Not Interested'].map((status) => (
            <button
              key={status}
              onClick={() => setCallStatusFilter(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                callStatusFilter === status
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Calling Leads Table */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-white border border-slate-200 animate-pulse"></div>
          ))}
        </div>
      ) : leads.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
            <PhoneCall className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No calling leads assigned</h3>
          <p className="text-slate-500 text-xs max-w-sm mx-auto">
            {isAdmin
              ? 'No imported CSV calling leads found. Click "Import CSV Leads" to upload batch prospect lists.'
              : 'You do not have any assigned outbound calling prospects. Contact your Administrator.'}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-6">ID</th>
                <th className="py-3.5 px-6">Prospect Name</th>
                <th className="py-3.5 px-6">Assigned Employee</th>
                <th className="py-3.5 px-6">Call Outcome</th>
                <th className="py-3.5 px-6">Call Notes</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {leads.map((lead) => {
                const leadId = lead.id || lead._id;
                const statusBadgeStyle = CALL_STATUS_BADGES[lead.callStatus] || CALL_STATUS_BADGES['Pending Call'];

                return (
                  <tr key={leadId} className="hover:bg-slate-50 transition-colors">
                    
                    {/* ID */}
                    <td className="py-4 px-6 text-xs font-mono font-bold text-slate-500">
                      #{leadId}
                    </td>

                    {/* Name & Contact */}
                    <td className="py-4 px-6">
                      <div className="font-semibold text-slate-900">{lead.name}</div>
                      <div className="text-xs text-slate-500">{lead.email}</div>
                    </td>

                    {/* Assigned Employee */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      {lead.assignedToName ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-semibold">
                          <UserCheck className="w-3.5 h-3.5" />
                          {lead.assignedToName}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400 italic">Unassigned</span>
                      )}
                    </td>

                    {/* Call Outcome Dropdown */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <select
                        value={lead.callStatus || 'Pending Call'}
                        onChange={(e) => handleUpdateCallStatus(leadId, e.target.value)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${statusBadgeStyle} focus:outline-none cursor-pointer`}
                      >
                        <option value="Pending Call">Pending Call</option>
                        <option value="Call Answered">Call Answered</option>
                        <option value="Follow Up">Follow Up</option>
                        <option value="Closed Deal">Closed Deal</option>
                        <option value="Not Interested">Not Interested</option>
                      </select>
                    </td>

                    {/* Call Notes Preview */}
                    <td className="py-4 px-6 max-w-xs truncate text-xs text-slate-600">
                      {lead.callNotes || <span className="text-slate-400 italic">No notes logged yet</span>}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right whitespace-nowrap space-x-2">
                      <button
                        onClick={() => setNotesModalLead(lead)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" /> Log Notes
                      </button>

                      {isAdmin && (
                        <button
                          onClick={() => {
                            setSelectedLeadForAssign(lead);
                            setAssignModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors"
                        >
                          Reassign
                        </button>
                      )}
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Assign Modal */}
      {assignModalOpen && (
        <AssignLeadModal
          employees={employees}
          selectedLead={selectedLeadForAssign}
          onClose={() => setAssignModalOpen(false)}
          onSuccess={fetchOutboundLeads}
          showToast={showToast}
        />
      )}

      {/* Log Call Notes Modal */}
      {notesModalLead && (
        <CallNotesModal
          lead={notesModalLead}
          onClose={() => setNotesModalLead(null)}
          onSuccess={fetchOutboundLeads}
          showToast={showToast}
        />
      )}

    </div>
  );
};

export default OutboundCallingTab;
