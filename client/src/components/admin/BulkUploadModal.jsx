import React, { useState } from 'react';
import { X, Upload, FileText, Download, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import api from '../../services/api';

const BulkUploadModal = ({ onClose, onSuccess, showToast }) => {
  const [file, setFile] = useState(null);
  const [parsedLeads, setParsedLeads] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Handle CSV file selection and client-side parsing
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setError('');

    if (!selectedFile) return;

    if (!selectedFile.name.endsWith('.csv') && !selectedFile.name.endsWith('.txt')) {
      setError('Please select a valid .csv file.');
      return;
    }

    setFile(selectedFile);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target.result;
        const lines = text.split(/\r\n|\n/).filter((l) => l.trim() !== '');

        if (lines.length < 2) {
          setError('CSV file is empty or missing content rows.');
          setParsedLeads([]);
          return;
        }

        // Extract headers
        const headers = lines[0].split(',').map((h) => h.trim().replace(/^["']|["']$/g, ''));

        const rows = [];
        for (let i = 1; i < lines.length; i++) {
          // Regex for handling comma separation inside quotes
          const values = lines[i].match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || lines[i].split(',');
          if (!values || values.length === 0) continue;

          const rowObj = {};
          headers.forEach((h, idx) => {
            let val = values[idx] ? values[idx].trim().replace(/^["']|["']$/g, '') : '';
            rowObj[h] = val;
          });

          rows.push(rowObj);
        }

        setParsedLeads(rows);
      } catch (err) {
        setError('Error parsing CSV file. Please check format.');
      }
    };

    reader.readAsText(selectedFile);
  };

  const handleDownloadSample = () => {
    const sampleCsv = `Name,Email,Budget,Message,Status
"John Smith","john.smith@corp.com","$5,000 - $10,000","Interested in CRM implementation","New"
"Emily Davis","emily@techfirm.io","$10,000+","Requires enterprise software dev","Contacted"
"Michael Brown","michael@startup.org","Under $1,000","Budget inquiry for website","New"`;

    const blob = new Blob([sampleCsv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'leaddesk_sample_leads.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async () => {
    if (parsedLeads.length === 0) {
      setError('No parsed lead records available to import.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const response = await api.post('/leads/upload', { leads: parsedLeads });
      if (response.data && response.data.success) {
        showToast('success', `Successfully imported ${response.data.count} leads into the CRM database.`);
        onSuccess();
        onClose();
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to import bulk leads.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden relative text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Bulk Import Leads (CSV / Sheets)</h3>
              <p className="text-xs text-slate-500">Upload batch prospect files directly to pipeline</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Sample CSV Download Helper */}
          <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-100 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-indigo-600 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-indigo-950">Need a sample format?</p>
                <p className="text-[11px] text-indigo-700">Download formatted sample CSV file with Name, Email, Budget, Message, Status</p>
              </div>
            </div>
            <button
              onClick={handleDownloadSample}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-indigo-700 bg-white border border-indigo-200 hover:bg-indigo-50 transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5" /> Sample CSV
            </button>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* File Drag & Drop Input */}
          <div className="border-2 border-dashed border-slate-300 hover:border-indigo-500 rounded-2xl p-8 text-center bg-slate-50/50 transition-colors cursor-pointer relative">
            <input
              type="file"
              accept=".csv,.txt"
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            <Upload className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-900">
              {file ? file.name : 'Click or drop your .CSV file here'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Supports UTF-8 CSV exports from Excel, Google Sheets, or CRMs
            </p>
          </div>

          {/* Parsed Leads Preview Table */}
          {parsedLeads.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Leads Ready to Import ({parsedLeads.length})</span>
                <span className="text-emerald-600 flex items-center gap-1 font-semibold">
                  <CheckCircle2 className="w-4 h-4" /> CSV Parsed
                </span>
              </div>

              <div className="max-h-48 overflow-y-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold sticky top-0">
                    <tr>
                      <th className="py-2 px-3">#</th>
                      <th className="py-2 px-3">Name</th>
                      <th className="py-2 px-3">Email</th>
                      <th className="py-2 px-3">Budget</th>
                      <th className="py-2 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {parsedLeads.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="py-2 px-3 font-mono text-slate-400">{idx + 1}</td>
                        <td className="py-2 px-3 font-medium text-slate-900">
                          {row.name || row.Name || row['Full Name'] || '—'}
                        </td>
                        <td className="py-2 px-3">
                          {row.email || row.Email || row['Email Address'] || '—'}
                        </td>
                        <td className="py-2 px-3">
                          {row.budget || row.Budget || 'Not Sure Yet'}
                        </td>
                        <td className="py-2 px-3">
                          <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-100 text-[10px] font-semibold">
                            {row.status || row.Status || 'New'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={submitting || parsedLeads.length === 0}
            className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-sm flex items-center gap-2"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Importing Records...</span>
              </>
            ) : (
              <span>Import {parsedLeads.length} Leads</span>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default BulkUploadModal;
