import React, { useState } from 'react';
import { mockMemberships } from '../../data/mockData';
import { CreditCard, Edit2, CheckCircle2, X } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminMemberships = () => {
  const [plans, setPlans] = useState(mockMemberships);
  const [editingPlan, setEditingPlan] = useState(null);
  const [editPrice, setEditPrice] = useState('');
  const [editOnline, setEditOnline] = useState(true);

  const startEdit = (plan) => {
    setEditingPlan(plan);
    setEditPrice(plan.price);
    setEditOnline(plan.onlinePaymentSupported ?? true);
  };

  const handleSavePlan = (e) => {
    e.preventDefault();
    setPlans(
      plans.map((p) =>
        p._id === editingPlan._id
          ? { ...p, price: Number(editPrice), onlinePaymentSupported: editOnline }
          : p
      )
    );
    toast.success(`Updated plan ${editingPlan.name}!`);
    setEditingPlan(null);
  };

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="border-b border-dark-border pb-6">
        <span className="text-accent font-heading font-semibold uppercase tracking-widest text-xs block mb-1">
          Membership Controls
        </span>
        <h1 className="text-3xl font-heading font-bold uppercase text-iron-white">
          GYM MEMBERSHIP TIERS & PRICING
        </h1>
        <p className="text-xs text-iron-muted">
          Configure membership plan pricing, online self-activation vs front-desk registration mode.
        </p>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {plans.map((plan) => (
          <div
            key={plan._id}
            className="bg-dark-card border border-dark-border p-6 rounded-sm space-y-4 hover:border-iron-muted transition-colors"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] text-accent uppercase font-heading font-bold">
                  {plan.duration}
                </span>
                <h3 className="font-heading text-xl font-bold uppercase text-iron-white">
                  {plan.name}
                </h3>
              </div>
              <button
                onClick={() => startEdit(plan)}
                className="p-1.5 text-iron-muted hover:text-accent bg-dark-secondary rounded border border-dark-border"
                title="Edit Plan"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-heading font-bold text-iron-white">
                ₹{plan.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-iron-dim">/ {plan.duration}</span>
            </div>

            <div className="text-xs">
              <span className="text-iron-dim block font-heading uppercase mb-1">Registration Channel:</span>
              <span className={`inline-block px-2.5 py-1 rounded text-[10px] font-heading font-bold uppercase border ${plan.onlinePaymentSupported
                  ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800'
                  : 'bg-amber-950/40 text-amber-400 border-amber-800'
                }`}>
                {plan.onlinePaymentSupported ? '✓ Online Self-Activation Enabled' : '• Front-Desk Registration Only'}
              </span>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-dark-border/60">
              {plan.features.slice(0, 3).map((f, i) => (
                <div key={i} className="flex items-center space-x-2 text-xs text-iron-muted">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                  <span className="truncate">{f}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* EDIT MODAL */}
      {editingPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-dark-card border border-dark-border rounded-sm max-w-md w-full p-6 relative">
            <button
              onClick={() => setEditingPlan(null)}
              className="absolute top-4 right-4 text-iron-muted hover:text-iron-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-heading text-xl font-bold uppercase text-iron-white mb-4">
              Edit {editingPlan.name}
            </h3>

            <form onSubmit={handleSavePlan} className="space-y-4">
              <div>
                <label className="block text-xs font-heading uppercase text-iron-muted mb-1">
                  Plan Price (₹ INR)
                </label>
                <input
                  type="number"
                  required
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                  className="w-full bg-dark-secondary border border-dark-border rounded px-3 py-2 text-sm text-iron-white focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="flex items-center space-x-2.5 cursor-pointer text-xs text-iron-white">
                  <input
                    type="checkbox"
                    checked={editOnline}
                    onChange={(e) => setEditOnline(e.target.checked)}
                    className="accent-accent w-4 h-4 rounded"
                  />
                  <span>Enable Instant Online Checkout</span>
                </label>
                <p className="text-[10px] text-iron-dim mt-1">
                  When enabled, prospective members can pay directly via Razorpay online. When disabled, users are prompted to visit the reception.
                </p>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-dark-border">
                <button
                  type="button"
                  onClick={() => setEditingPlan(null)}
                  className="px-4 py-2 border border-dark-border text-xs font-heading uppercase text-iron-muted rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-accent text-white text-xs font-heading font-bold uppercase rounded"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminMemberships;

