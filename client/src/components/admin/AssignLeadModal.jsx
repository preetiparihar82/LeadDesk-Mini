import React, { useState } from 'react';
import { X, UserCheck, Layers, AlertCircle, Loader2 } from 'lucide-react';
import api from '../../services/api';

const AssignLeadModal = ({ employees, selectedLead, onClose, onSuccess, showToast }) => {
  const [mode, setMode] = useState(selectedLead ? 'single' : 'range'); // 'single' | 'range'
  const [employeeId, setEmployeeId] = useState('');
  const [startId, setStartId] = useState('');
  const [endId, setEndId] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!employeeId) {
      setError('Please select an employee to assign leads to.');
      return;
    }

    const payload = { employeeId };

    if (mode === 'single') {
      if (!selectedLead) {
        setError('No lead selected for assignment.');
        return;
      }
      payload.leadIds = [selectedLead.id || selectedLead._id];
    } else {
      if (!startId || !endId) {
        setError('Please specify both Start Lead ID and End Lead ID range.');
        return;
      }
      payload.startId = parseInt(startId, 10);
      payload.endId = parseInt(endId, 10);
    }

    setSubmitting(true);
    try {
      const res = await api.patch('/leads/assign', payload);
      if (res.data && res.data.success) {
        showToast('success', res.data.message);
        onSuccess();
        onClose();
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to assign leads.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden relative text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Assign Outbound Leads</h3>
              <p className="text-xs text-slate-500">Allocate calling targets to sales staff</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Mode Switcher */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setMode('range')}
              className={`py-2 rounded-lg transition-all ${
                mode === 'range' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ID Range Allocation
            </button>
            <button
              type="button"
              onClick={() => setMode('single')}
              className={`py-2 rounded-lg transition-all ${
                mode === 'single' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Selected Lead Only
            </button>
          </div>

          {/* Select Employee */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Select Assignee (Employee) <span className="text-indigo-600">*</span>
            </label>
            <select
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-indigo-600"
              required
            >
              <option value="" disabled>Select team member...</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({emp.email}) — {emp.role}
                </option>
              ))}
            </select>
          </div>

          {/* Range Allocation Inputs */}
          {mode === 'range' ? (
            <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1">
                  Start Lead ID
                </label>
                <input
                  type="number"
                  value={startId}
                  onChange={(e) => setStartId(e.target.value)}
                  placeholder="e.g. 1"
                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-900 text-xs font-mono focus:outline-none focus:border-indigo-600"
                  required
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1">
                  End Lead ID
                </label>
                <input
                  type="number"
                  value={endId}
                  onChange={(e) => setEndId(e.target.value)}
                  placeholder="e.g. 50"
                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-900 text-xs font-mono focus:outline-none focus:border-indigo-600"
                  required
                />
              </div>
            </div>
          ) : (
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
              <span className="font-semibold text-slate-700 block">Target Prospect:</span>
              <p className="font-bold text-slate-900">{selectedLead?.name || 'Selected Prospect'}</p>
              <p className="text-slate-500 font-mono">ID: #{selectedLead?.id || selectedLead?._id}</p>
            </div>
          )}

          {/* Actions */}
          <div className="pt-2 flex justify-end gap-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : 'Confirm Assignment'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AssignLeadModal;
