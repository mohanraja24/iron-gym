import React, { useState, useEffect } from 'react';
import { Mail, Phone, Clock, CheckCircle2, MessageSquare, Check, X } from 'lucide-react';
import API from '../../services/api';
import toast from 'react-hot-toast';

const AdminEnquiries = () => {
  const [enquiries, setEnquiries] = useState([
    {
      _id: 'enq-1',
      name: 'Rohan Mehra',
      email: 'rohan.m@gmail.com',
      phone: '+91 98111 22334',
      subject: 'Program Enquiry: Power & Strength Training',
      message: 'Looking for morning batch timings around 6:30 AM for powerlifting guidance. Also want to know barbell plate availability.',
      status: 'pending',
      createdAt: new Date().toISOString(),
    },
    {
      _id: 'enq-2',
      name: 'Priya Sundaram',
      email: 'priya.s@yahoo.com',
      phone: '+91 98222 33445',
      subject: 'Membership Enrollment: Semi-Annual Pro',
      message: 'Can I pay quarterly in installments for the Semi-Annual plan? Please let me know reception timings.',
      status: 'contacted',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      _id: 'enq-3',
      name: 'Aditya Oberoi',
      email: 'aditya.o@corp.com',
      phone: '+91 98333 44556',
      subject: 'Personal Coaching Request',
      message: 'Interested in 1-on-1 coaching with Coach Vikram for competitive powerlifting preparation.',
      status: 'completed',
      createdAt: new Date(Date.now() - 172800000).toISOString(),
    }
  ]);

  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const res = await API.get('/enquiries');
        if (res.data && res.data.length > 0) {
          setEnquiries(res.data);
        }
      } catch (err) {
        // Fallback preview
      }
    };
    fetchEnquiries();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await API.put(`/enquiries/${id}`, { status: newStatus });
    } catch (err) {
      // Local fallback
    }

    setEnquiries(
      enquiries.map((e) => (e._id === id ? { ...e, status: newStatus } : e))
    );
    toast.success(`Enquiry marked as ${newStatus.toUpperCase()}`);
  };

  const filteredEnquiries = activeTab === 'All'
    ? enquiries
    : enquiries.filter((e) => e.status === activeTab.toLowerCase());

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="border-b border-dark-border pb-6">
        <span className="text-accent font-heading font-semibold uppercase tracking-widest text-xs block mb-1">
          Lead Pipeline
        </span>
        <h1 className="text-3xl font-heading font-bold uppercase text-iron-white">
          MEMBER & PROGRAM ENQUIRIES
        </h1>
        <p className="text-xs text-iron-muted">
          Manage prospective gym memberships, facility tour inquiries, and coach bookings.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-dark-border">
        {['All', 'Pending', 'Contacted', 'Completed'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2 px-4 text-xs font-heading uppercase font-bold tracking-wider transition-colors border-b-2 ${
              activeTab === tab
                ? 'border-accent text-accent'
                : 'border-transparent text-iron-muted hover:text-iron-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Enquiries List */}
      <div className="space-y-4">
        {filteredEnquiries.map((enq) => {
          const statusStyles = {
            pending: 'bg-amber-950/40 text-amber-400 border-amber-800',
            contacted: 'bg-blue-950/40 text-blue-400 border-blue-800',
            completed: 'bg-emerald-950/40 text-emerald-400 border-emerald-800',
          };

          return (
            <div
              key={enq._id}
              className="bg-dark-card border border-dark-border p-6 rounded-sm space-y-4 hover:border-iron-muted transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-dark-border pb-3 gap-2">
                <div>
                  <h3 className="font-heading font-bold text-lg text-iron-white">
                    {enq.name}
                  </h3>
                  <span className="text-xs text-accent font-heading uppercase font-semibold">
                    {enq.subject}
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-heading font-bold uppercase border ${statusStyles[enq.status] || statusStyles.pending}`}>
                    {enq.status}
                  </span>
                  <span className="text-[11px] text-iron-dim">
                    {new Date(enq.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>

              {/* Contact info badges */}
              <div className="flex flex-wrap gap-4 text-xs">
                <a href={`tel:${enq.phone}`} className="flex items-center space-x-1.5 text-iron-muted hover:text-accent">
                  <Phone className="w-3.5 h-3.5 text-accent" />
                  <span>{enq.phone}</span>
                </a>
                <a href={`mailto:${enq.email}`} className="flex items-center space-x-1.5 text-iron-muted hover:text-accent">
                  <Mail className="w-3.5 h-3.5 text-accent" />
                  <span>{enq.email}</span>
                </a>
              </div>

              {/* Message */}
              <p className="text-xs text-iron-muted bg-dark-secondary p-4 rounded border border-dark-border leading-relaxed">
                "{enq.message}"
              </p>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-2 pt-2">
                {enq.status === 'pending' && (
                  <button
                    onClick={() => handleUpdateStatus(enq._id, 'contacted')}
                    className="px-4 py-1.5 bg-blue-900/40 text-blue-300 border border-blue-700 text-xs font-heading font-bold uppercase rounded hover:bg-blue-800/40 transition-colors"
                  >
                    Mark as Contacted
                  </button>
                )}
                {enq.status !== 'completed' && (
                  <button
                    onClick={() => handleUpdateStatus(enq._id, 'completed')}
                    className="px-4 py-1.5 bg-emerald-900/40 text-emerald-300 border border-emerald-700 text-xs font-heading font-bold uppercase rounded hover:bg-emerald-800/40 transition-colors"
                  >
                    Mark as Resolved / Enrolled
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};

export default AdminEnquiries;

