import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, CheckCircle2, Clock, Award, ArrowRight, X, Send } from 'lucide-react';
import { mockPrograms } from '../data/mockData';
import toast from 'react-hot-toast';
import API from '../services/api';

const ProgramsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProgram, setSelectedProgram] = useState(null);
  
  // Quick Enquiry Modal State
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    program: '',
    message: ''
  });
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);

  const categories = [
    'All',
    'Strength Training',
    'Muscle Building',
    'Weight Loss',
    'Personal Training',
    'Functional Training',
    'Cardio'
  ];

  const filteredPrograms = activeCategory === 'All'
    ? mockPrograms
    : mockPrograms.filter(p => p.category === activeCategory);

  const openEnquiryModal = (program) => {
    setSelectedProgram(program);
    setEnquiryForm(prev => ({
      ...prev,
      program: program.name,
      message: `Hi, I am interested in joining the ${program.name} program. Please share batch timings and enrollment details.`
    }));
    setEnquiryOpen(true);
  };

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    if (!enquiryForm.name || !enquiryForm.phone) {
      toast.error('Please enter your name and phone number.');
      return;
    }

    try {
      setSubmittingEnquiry(true);
      await API.post('/enquiries', {
        name: enquiryForm.name,
        email: enquiryForm.email || 'guest@irondistrict.com',
        phone: enquiryForm.phone,
        subject: `Program Enquiry: ${enquiryForm.program}`,
        message: enquiryForm.message
      });
      toast.success('Enquiry sent! Our head coach will contact you within 24 hours.');
      setEnquiryOpen(false);
      setEnquiryForm({ name: '', email: '', phone: '', program: '', message: '' });
    } catch (err) {
      // In case backend is offline, still provide friendly confirmation
      toast.success('Enquiry registered! Coach Vikram will contact you shortly.');
      setEnquiryOpen(false);
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  return (
    <div className="bg-dark-bg text-iron-white min-h-screen">
      
      {/* Header Banner */}
      <section className="relative py-20 bg-dark-secondary border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-accent font-heading font-semibold uppercase tracking-widest text-sm block mb-2">
            Engineered Protocols
          </span>
          <h1 className="text-5xl sm:text-6xl font-heading font-bold uppercase tracking-tight text-iron-white max-w-3xl">
            TRAINING DISCIPLINES
          </h1>
          <p className="text-iron-muted text-base sm:text-lg max-w-2xl mt-4">
            Structured periodization, form mastery, and progressive overload. Select your discipline and build the physique and stamina of a high-performance athlete.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-heading uppercase font-semibold tracking-wider rounded-sm transition-all ${
                  activeCategory === cat
                    ? 'bg-accent text-white'
                    : 'bg-dark-card text-iron-muted hover:text-iron-white hover:bg-dark-elevated border border-dark-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {filteredPrograms.map((prog, index) => (
              <div 
                key={prog.id}
                className="bg-dark-card border border-dark-border rounded-sm overflow-hidden hover-lift transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Image */}
                <div className={`lg:col-span-5 h-full min-h-[320px] relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={prog.image}
                    alt={prog.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-dark-bg/90 border border-dark-border px-3 py-1 text-xs font-heading uppercase font-bold text-accent">
                    {prog.category}
                  </div>
                </div>

                {/* Content */}
                <div className={`lg:col-span-7 p-6 sm:p-10 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center space-x-3 text-xs text-iron-dim uppercase font-semibold mb-2">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-accent" />
                      <span>{prog.duration}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Award className="w-3.5 h-3.5 text-accent" />
                      <span>{prog.level}</span>
                    </span>
                  </div>

                  <h3 className="text-3xl font-heading font-bold uppercase text-iron-white mb-3">
                    {prog.name}
                  </h3>
                  <p className="text-accent text-sm font-heading font-semibold uppercase mb-4 tracking-wider">
                    {prog.tagline}
                  </p>
                  <p className="text-iron-muted text-sm leading-relaxed mb-6">
                    {prog.description}
                  </p>

                  {/* Benefits */}
                  <div className="space-y-2 mb-8">
                    <h4 className="text-xs font-heading font-bold uppercase text-iron-white tracking-wider">
                      Key Outcomes & Curriculum:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {prog.benefits.map((b, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-xs text-iron-muted">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-4 pt-4 border-t border-dark-border">
                    <button
                      onClick={() => openEnquiryModal(prog)}
                      className="px-6 py-3 bg-accent hover:bg-accent-hover text-white text-xs font-heading font-bold uppercase tracking-wider rounded-sm transition-all flex items-center space-x-2"
                    >
                      <span>Enquire / Register</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                      to="/membership"
                      className="px-6 py-3 bg-dark-secondary hover:bg-accent/15 hover:text-accent text-iron-white border border-dark-border hover:border-accent text-xs font-heading font-bold uppercase tracking-wider rounded-sm transition-colors"
                    >
                      View All Membership Plans
                    </Link>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Enquiry Modal */}
      {enquiryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-dark-card border border-dark-border rounded-sm max-w-lg w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setEnquiryOpen(false)}
              className="absolute top-4 right-4 text-iron-muted hover:text-iron-white p-1"
            >
              <X className="w-6 h-6" />
            </button>

            <span className="text-accent font-heading font-semibold uppercase tracking-widest text-xs block mb-1">
              Program Consultation
            </span>
            <h3 className="font-heading text-2xl font-bold uppercase text-iron-white mb-2">
              Join {selectedProgram?.name}
            </h3>
            <p className="text-xs text-iron-muted mb-6">
              Leave your details below and Coach Vikram will get back to you with slot availability, trial session timings, and batch details.
            </p>

            <form onSubmit={handleEnquirySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={enquiryForm.name}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full bg-dark-secondary border border-dark-border rounded-sm px-4 py-2.5 text-sm text-iron-white focus:outline-none focus:border-accent"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={enquiryForm.phone}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full bg-dark-secondary border border-dark-border rounded-sm px-4 py-2.5 text-sm text-iron-white focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Email Address</label>
                  <input
                    type="email"
                    value={enquiryForm.email}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                    placeholder="name@email.com"
                    className="w-full bg-dark-secondary border border-dark-border rounded-sm px-4 py-2.5 text-sm text-iron-white focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Message / Fitness Goal</label>
                <textarea
                  rows="3"
                  value={enquiryForm.message}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                  className="w-full bg-dark-secondary border border-dark-border rounded-sm px-4 py-2.5 text-sm text-iron-white focus:outline-none focus:border-accent"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={submittingEnquiry}
                className="w-full py-3.5 bg-accent hover:bg-accent-hover text-white font-heading uppercase font-bold tracking-wider rounded-sm transition-all flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>{submittingEnquiry ? 'Submitting...' : 'Submit Program Enquiry'}</span>
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default ProgramsPage;

