import React, { useState, useEffect, useCallback } from 'react';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminHeader from '../components/admin/AdminHeader';
import DashboardStats from '../components/admin/DashboardStats';
import LeadsTable from '../components/admin/LeadsTable';
import LeadDetailModal from '../components/admin/LeadDetailModal';
import OutboundCallingTab from '../components/admin/OutboundCallingTab';
import EmployeeManager from '../components/admin/EmployeeManager';
import SettingsTab from '../components/admin/SettingsTab';
import BulkUploadModal from '../components/admin/BulkUploadModal';
import Toast from '../components/common/Toast';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const AdminDashboardPage = () => {
  const { admin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('website'); // 'website' | 'calling' | 'employees' | 'settings'

  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    contactedLeads: 0,
    closedLeads: 0,
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedLead, setSelectedLead] = useState(null);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  // Toast notification state
  const [toast, setToast] = useState({ type: 'success', message: '' });

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast({ type: 'success', message: '' });
    }, 4000);
  };

  const fetchWebsiteLeads = useCallback(async () => {
    try {
      setLoading(true);
      const params = { source: 'website' };
      if (searchQuery.trim()) {
        params.search = searchQuery.trim();
      }
      if (statusFilter !== 'All') {
        params.status = statusFilter;
      }

      const response = await api.get('/leads', { params });
      if (response.data && response.data.success) {
        setLeads(response.data.data || []);
        if (response.data.stats) {
          setStats(response.data.stats);
        }
      }
    } catch (err) {
      console.error('Error fetching website leads:', err);
      showToast('error', 'Failed to load website leads from database.');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, statusFilter]);

  useEffect(() => {
    if (activeTab === 'website') {
      const handler = setTimeout(() => {
        fetchWebsiteLeads();
      }, 250);
      return () => clearTimeout(handler);
    }
  }, [fetchWebsiteLeads, activeTab]);

  const handleUpdateStatus = async (leadId, newStatus) => {
    try {
      const response = await api.patch(`/leads/${leadId}/status`, { status: newStatus });
      if (response.data && response.data.success) {
        setLeads((prevLeads) =>
          prevLeads.map((l) => {
            const currentId = l.id || l._id;
            return currentId === leadId ? { ...l, status: newStatus } : l;
          })
        );

        if (selectedLead && (selectedLead.id || selectedLead._id) === leadId) {
          setSelectedLead((prev) => ({ ...prev, status: newStatus }));
        }

        showToast('success', `Lead status updated to "${newStatus}"`);
        fetchWebsiteLeads();
      }
    } catch (err) {
      console.error('Error updating status:', err);
      showToast('error', 'Failed to update lead status. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex text-slate-900 font-sans">
      
      {/* Admin Sidebar */}
      <AdminSidebar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        
        {/* Header */}
        <AdminHeader
          onRefresh={fetchWebsiteLeads}
          loading={loading}
          setMobileOpen={setMobileOpen}
          activeTab={activeTab}
          onOpenUploadModal={() => setUploadModalOpen(true)}
        />

        {/* Dashboard Content Container (Max width 1400px) */}
        <main className="flex-1 p-4 sm:p-8 space-y-8 max-w-[1400px] w-full mx-auto">
          
          {/* Website Inquiries Pipeline Tab */}
          {activeTab === 'website' && (
            <>
              {/* Dynamic Summary Cards */}
              <DashboardStats
                stats={stats}
                activeFilter={statusFilter}
                onFilterChange={(st) => setStatusFilter(st)}
              />

              {/* Leads Table & Search Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900 tracking-tight">
                    Website Organic Inquiries ({leads.length})
                  </h3>
                </div>

                <LeadsTable
                  leads={leads}
                  loading={loading}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  statusFilter={statusFilter}
                  onStatusFilterChange={setStatusFilter}
                  onSelectLead={(lead) => setSelectedLead(lead)}
                  onUpdateStatus={handleUpdateStatus}
                />
              </div>
            </>
          )}

          {/* Outbound Calling & Assignments Tab */}
          {activeTab === 'calling' && (
            <OutboundCallingTab
              currentAdmin={admin}
              showToast={showToast}
              onSelectLead={(lead) => setSelectedLead(lead)}
            />
          )}

          {/* Team Members & Access Control Tab */}
          {activeTab === 'employees' && admin?.role === 'admin' && (
            <EmployeeManager currentAdmin={admin} showToast={showToast} />
          )}

          {/* Security & Admin Settings Tab */}
          {activeTab === 'settings' && admin?.role === 'admin' && (
            <SettingsTab showToast={showToast} />
          )}

        </main>
      </div>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <LeadDetailModal
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onUpdateStatus={handleUpdateStatus}
        />
      )}

      {/* Bulk Upload CSV Modal */}
      {uploadModalOpen && (
        <BulkUploadModal
          onClose={() => setUploadModalOpen(false)}
          onSuccess={fetchWebsiteLeads}
          showToast={showToast}
        />
      )}

      {/* Toast Notification */}
      <Toast
        type={toast.type}
        message={toast.message}
        onClose={() => setToast({ type: 'success', message: '' })}
      />

    </div>
  );
};

export default AdminDashboardPage;
