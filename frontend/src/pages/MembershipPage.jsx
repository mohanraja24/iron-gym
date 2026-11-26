import React, { useState, useEffect } from 'react';
import { Check, X, ShieldCheck, HelpCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { mockMemberships } from '../data/mockData';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const MembershipPage = () => {
  const [plans, setPlans] = useState(mockMemberships);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const res = await API.get('/memberships');
        if (res.data && res.data.length > 0) {
          setPlans(res.data);
        }
      } catch (e) {
        // Fallback to mockMemberships
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const handlePlanAction = (plan) => {
    if (plan.onlinePaymentSupported) {
      if (!user) {
        toast('Please log in or register to activate your membership online.', { icon: '🔒' });
        navigate('/login?redirect=membership');
        return;
      }
      toast.success(`Selected ${plan.name}! Proceeding to enrollment.`);
      navigate(`/contact?plan=${encodeURIComponent(plan.name)}&type=online`);
    } else {
      navigate(`/contact?plan=${encodeURIComponent(plan.name)}&type=enquiry`);
    }
  };

  const featureMatrix = [
    { name: 'Gym Floor & Free Weights Access', starter: true, quarterly: true, halfYearly: true, yearly: true },
    { name: 'Cardio & Concept2 Telemetry Zone', starter: true, quarterly: true, halfYearly: true, yearly: true },
    { name: 'Locker & Shower Facilities', starter: true, quarterly: true, halfYearly: true, yearly: true },
    { name: 'Initial Fitness Assessment & Biometrics', starter: true, quarterly: true, halfYearly: true, yearly: true },
    { name: '1-on-1 Personal Coaching Sessions', starter: false, quarterly: '2 Sessions', halfYearly: '4 Sessions', yearly: '8 Sessions' },
    { name: 'Finnish Sauna & Steam Access', starter: false, quarterly: false, halfYearly: true, yearly: true },
    { name: 'In-House Supplement Store Discount', starter: false, quarterly: '10% Off', halfYearly: '15% Off', yearly: '20% Lifetime' },
    { name: 'Monthly DXA Body Composition Scans', starter: false, quarterly: false, halfYearly: true, yearly: true },
    { name: 'Complimentary Guest Passes', starter: false, quarterly: false, halfYearly: '2 / Month', yearly: '4 / Month' },
    { name: 'Official Iron District Duffel Bag & Shaker', starter: false, quarterly: false, halfYearly: false, yearly: true },
    { name: 'Membership Freeze Privileges', starter: false, quarterly: false, halfYearly: '15 Days', yearly: '45 Days' },
  ];

  return (
    <div className="bg-dark-bg text-iron-white min-h-screen">
      
      {/* Header Banner */}
      <section className="relative py-20 bg-dark-secondary border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-accent font-heading font-semibold uppercase tracking-widest text-sm block mb-2">
            No Contracts • No Gimmicks
          </span>
          <h1 className="text-5xl sm:text-6xl font-heading font-bold uppercase tracking-tight text-iron-white max-w-3xl mx-auto">
            MEMBERSHIP TIERS
          </h1>
          <p className="text-iron-muted text-base sm:text-lg max-w-2xl mx-auto mt-4">
            Invest in your strength. Clear, transparent plans designed for dedicated lifters, athletes, and anyone pursuing peak physical conditioning.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plans.map((plan) => (
              <div 
                key={plan._id}
                className={`relative bg-dark-card rounded-sm p-6 sm:p-8 flex flex-col justify-between border ${
                  plan.popular 
                    ? 'border-accent' 
                    : 'border-dark-border hover:border-iron-muted'
                } transition-all hover-lift`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-dark-bg text-[11px] font-heading font-extrabold uppercase px-3 py-0.5 rounded shadow">
                    Most Popular
                  </div>
                )}

                <div>
                  <h3 className="font-heading text-2xl font-bold uppercase text-iron-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-iron-muted mb-6 min-h-[40px]">
                    {plan.description}
                  </p>

                  <div className="mb-6 pb-6 border-b border-dark-border">
                    <span className="text-xs text-iron-dim uppercase font-semibold">Tier Investment</span>
                    <div className="flex items-baseline space-x-2 mt-1">
                      <span className="text-4xl font-heading font-bold text-iron-white">
                        ₹{plan.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-iron-muted">/ {plan.duration}</span>
                    </div>
                    {plan.originalPrice && plan.originalPrice > plan.price && (
                      <span className="text-xs text-iron-dim line-through block mt-1">
                        Regularly ₹{plan.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start space-x-2.5 text-xs text-iron-muted">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-[10px] text-iron-dim uppercase tracking-wider mb-2 text-center font-semibold">
                    {plan.onlinePaymentSupported ? '✓ Instant Online Activation' : '• Desk / Enquiry Registration'}
                  </div>
                  <button
                    onClick={() => handlePlanAction(plan)}
                    className={`w-full py-3.5 text-center text-xs font-heading font-bold uppercase tracking-wider rounded-sm transition-all ${
                      plan.popular
                        ? 'bg-accent hover:bg-accent-hover text-white'
                        : 'bg-dark-secondary hover:bg-accent/15 hover:text-accent text-iron-white border border-dark-border hover:border-accent'
                    }`}
                  >
                    {plan.onlinePaymentSupported ? 'Choose Plan' : 'Enquire at Desk'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Matrix */}
      <section className="py-20 bg-dark-secondary border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-heading font-semibold uppercase tracking-widest text-sm block mb-2">
              Deep Breakdown
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-iron-white">
              TIER COMPARISON MATRIX
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-dark-border text-xs font-heading uppercase tracking-wider text-iron-dim">
                  <th className="py-4 px-6 font-bold text-iron-white">Features & Privileges</th>
                  <th className="py-4 px-4 text-center">Monthly</th>
                  <th className="py-4 px-4 text-center">Quarterly</th>
                  <th className="py-4 px-4 text-center text-accent">Semi-Annual</th>
                  <th className="py-4 px-4 text-center">Yearly Elite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border text-sm">
                {featureMatrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-dark-card/50 transition-colors">
                    <td className="py-4 px-6 font-medium text-iron-white">{row.name}</td>
                    
                    <td className="py-4 px-4 text-center">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? <Check className="w-5 h-5 text-accent mx-auto" /> : <X className="w-5 h-5 text-iron-dim mx-auto" />
                      ) : (
                        <span className="text-xs text-iron-muted font-semibold">{row.starter}</span>
                      )}
                    </td>

                    <td className="py-4 px-4 text-center">
                      {typeof row.quarterly === 'boolean' ? (
                        row.quarterly ? <Check className="w-5 h-5 text-accent mx-auto" /> : <X className="w-5 h-5 text-iron-dim mx-auto" />
                      ) : (
                        <span className="text-xs text-iron-muted font-semibold">{row.quarterly}</span>
                      )}
                    </td>

                    <td className="py-4 px-4 text-center bg-dark-card/30">
                      {typeof row.halfYearly === 'boolean' ? (
                        row.halfYearly ? <Check className="w-5 h-5 text-accent mx-auto" /> : <X className="w-5 h-5 text-iron-dim mx-auto" />
                      ) : (
                        <span className="text-xs text-accent font-semibold">{row.halfYearly}</span>
                      )}
                    </td>

                    <td className="py-4 px-4 text-center">
                      {typeof row.yearly === 'boolean' ? (
                        row.yearly ? <Check className="w-5 h-5 text-accent mx-auto" /> : <X className="w-5 h-5 text-iron-dim mx-auto" />
                      ) : (
                        <span className="text-xs text-iron-white font-semibold">{row.yearly}</span>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold uppercase text-iron-white mb-2">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="text-sm text-iron-muted">Everything you need to know before stepping onto the platform.</p>
          </div>

          <div className="space-y-4">
            <div className="bg-dark-card border border-dark-border p-6 rounded-sm">
              <h3 className="font-heading text-lg font-bold uppercase text-iron-white mb-2">
                Can I freeze my membership if I travel or get injured?
              </h3>
              <p className="text-xs sm:text-sm text-iron-muted leading-relaxed">
                Yes! Semi-Annual plans include up to 15 days of freeze privileges, and Yearly Elite members can freeze their membership for up to 45 days with zero fees upon notifying the front desk.
              </p>
            </div>

            <div className="bg-dark-card border border-dark-border p-6 rounded-sm">
              <h3 className="font-heading text-lg font-bold uppercase text-iron-white mb-2">
                Are there any hidden admission or locker fees?
              </h3>
              <p className="text-xs sm:text-sm text-iron-muted leading-relaxed">
                Never. What you see is exactly what you pay. Standard daily lockers, hot rainfall showers, and drinking water stations are 100% complimentary across every plan.
              </p>
            </div>

            <div className="bg-dark-card border border-dark-border p-6 rounded-sm">
              <h3 className="font-heading text-lg font-bold uppercase text-iron-white mb-2">
                Do you offer a single day pass or trial workout?
              </h3>
              <p className="text-xs sm:text-sm text-iron-muted leading-relaxed">
                Yes, day passes are available at the front reception for ₹499. If you decide to join within 48 hours, the day pass fee is credited directly toward your membership.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default MembershipPage;

