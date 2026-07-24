import React, { useState } from 'react';
import { X, Phone, MessageSquare, Save, AlertCircle, Loader2, User, Mail, DollarSign } from 'lucide-react';
import api from '../../services/api';

const CALL_STATUS_OPTIONS = [
  'Pending Call',
  'Call Answered',
  'Follow Up',
  'Closed Deal',
  'Not Interested',
];

const CallNotesModal = ({ lead, onClose, onSuccess, showToast }) => {
  if (!lead) return null;

  const leadId = lead.id || lead._id;
  const [callNotes, setCallNotes] = useState(lead.callNotes || '');
  const [callStatus, setCallStatus] = useState(lead.callStatus || 'Pending Call');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    setSubmitting(true);
    try {
      const res = await api.patch(`/leads/${leadId}/call-notes`, {
        callNotes,
        callStatus,
      });

      if (res.data && res.data.success) {
        showToast('success', 'Call notes & status saved successfully');
        onSuccess();
        onClose();
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save call notes.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden relative text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Log Call Notes & Outcome</h3>
              <p className="text-xs text-slate-500">Record sales feedback for {lead.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Prospect Details Banner */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 grid grid-cols-2 gap-3 text-xs">
          <div>
            <span className="text-slate-500 font-semibold block">Client Name</span>
            <span className="font-bold text-slate-900">{lead.name}</span>
          </div>
          <div>
            <span className="text-slate-500 font-semibold block">Email / Contact</span>
            <a href={`mailto:${lead.email}`} className="font-semibold text-indigo-600 truncate block">
              {lead.email}
            </a>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Call Status Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Call Status / Outcome
            </label>
            <select
              value={callStatus}
              onChange={(e) => setCallStatus(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-indigo-600 font-semibold"
            >
              {CALL_STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Call Notes Textarea */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center justify-between">
              <span>Sales Call Notes</span>
              <span className="text-[10px] text-slate-400 font-normal">Feedback, objections, next steps</span>
            </label>
            <textarea
              rows="4"
              value={callNotes}
              onChange={(e) => setCallNotes(e.target.value)}
              placeholder="e.g. Spoke with client. Discussed enterprise requirements. Client requested follow up on Monday..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-indigo-600 resize-y"
            ></textarea>
          </div>

          {/* Footer Actions */}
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
              {submitting ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : <Save className="w-4 h-4" />}
              <span>Save Call Feedback</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CallNotesModal;
