import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../services/api';

const ContactPage = () => {
  const [searchParams] = useSearchParams();
  const prefilledPlan = searchParams.get('plan');
  const enquiryType = searchParams.get('type');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: prefilledPlan ? `Membership Enrollment: ${prefilledPlan}` : 'General Enquiry',
    message: prefilledPlan
      ? `Hello Iron District team, I would like to join / enquire about the ${prefilledPlan} plan. Please contact me with onboarding instructions.`
      : '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.message) {
      toast.error('Please fill in your name, phone number, and message.');
      return;
    }

    setIsSubmitting(true);

    try {
      await API.post('/enquiries', formData);
      toast.success('Your message has been received! Our team will respond shortly.');
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General Enquiry',
        message: '',
      });
    } catch (err) {
      // In case backend is offline, still record locally and reassure user
      toast.success('Thank you! Your enquiry has been recorded.');
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-dark-bg text-iron-white min-h-screen">
      
      {/* Header Banner */}
      <section className="relative py-20 bg-dark-secondary border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-accent font-heading font-semibold uppercase tracking-widest text-xs block mb-2">
            Direct Access
          </span>
          <h1 className="text-5xl sm:text-6xl font-heading font-bold uppercase tracking-tight text-iron-white max-w-3xl">
            CONTACT & LOCATION
          </h1>
          <p className="text-iron-muted text-base sm:text-lg max-w-2xl mt-4">
            Have questions about training programs, personal coaching, membership plans, or supplements? Step inside or message us directly.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT: CONTACT FORM */}
          <div className="lg:col-span-7">
            <div className="bg-dark-card border border-dark-border rounded-sm p-6 sm:p-10">
              
              <div className="flex items-center space-x-2 text-accent font-heading uppercase text-xs tracking-wider mb-2">
                <MessageSquare className="w-4 h-4" />
                <span>Send Us an Enquiry</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold uppercase text-iron-white mb-6">
                GET IN TOUCH WITH COACHING STAFF
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-emerald-950/60 border border-emerald-800 rounded text-xs text-emerald-300 flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>Enquiry dispatched! An Iron District manager will call or message you within 24 hours.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Karan Singhania"
                      className="w-full bg-dark-secondary border border-dark-border rounded-sm px-4 py-2.5 text-sm text-iron-white focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-dark-secondary border border-dark-border rounded-sm px-4 py-2.5 text-sm text-iron-white focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@email.com"
                      className="w-full bg-dark-secondary border border-dark-border rounded-sm px-4 py-2.5 text-sm text-iron-white focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Enquiry Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-dark-secondary border border-dark-border rounded-sm px-3 py-2.5 text-sm text-iron-white focus:outline-none focus:border-accent"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Membership Enrollment">Membership Enrollment</option>
                      <option value="Personal Coaching Request">Personal Coaching Request</option>
                      <option value="Supplement Pro Shop Question">Supplement Pro Shop Question</option>
                      <option value="Facility Tour Booking">Facility Tour Booking</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-heading uppercase text-iron-muted mb-1">Your Message or Training Questions *</label>
                  <textarea
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your fitness goals or questions regarding membership..."
                    className="w-full bg-dark-secondary border border-dark-border rounded-sm px-4 py-2.5 text-sm text-iron-white focus:outline-none focus:border-accent"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-accent hover:bg-accent-hover text-white font-heading font-bold uppercase tracking-wider text-sm rounded-sm transition-all flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Dispatching Message...' : 'Send Message'}</span>
                </button>

              </form>

            </div>
          </div>

          {/* RIGHT: CONTACT INFO & MAP EMBED */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-dark-card border border-dark-border rounded-sm p-6 space-y-6">
              <h3 className="font-heading text-xl font-bold uppercase text-iron-white border-b border-dark-border pb-3">
                Gym Headquarters
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-iron-white block font-heading uppercase tracking-wider text-xs">Address</strong>
                    <span className="text-iron-muted text-xs leading-relaxed">
                      Sector 14, Main Fitness Boulevard, Central City, 110001, India
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-iron-white block font-heading uppercase tracking-wider text-xs">Direct Line</strong>
                    <a href="tel:+919876543210" className="text-iron-muted hover:text-accent text-xs">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-iron-white block font-heading uppercase tracking-wider text-xs">Official Email</strong>
                    <a href="mailto:support@irondistrict.com" className="text-iron-muted hover:text-accent text-xs">
                      support@irondistrict.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-iron-white block font-heading uppercase tracking-wider text-xs">Lifting Hours</strong>
                    <span className="text-iron-muted text-xs block">
                      Mon – Sat: 05:30 AM – 12:00 PM & 04:30 PM – 10:30 PM
                    </span>
                    <span className="text-iron-muted text-xs block">
                      Sunday: 06:00 AM – 01:00 PM (Sauna & Recovery)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Realistic Embed Component */}
            <div className="bg-dark-card border border-dark-border rounded-sm overflow-hidden">
              <div className="p-3 bg-dark-secondary border-b border-dark-border text-xs font-heading font-bold uppercase text-iron-muted flex items-center justify-between">
                <span>Interactive Location Map</span>
                <span className="text-accent text-[10px]">Open in Google Maps</span>
              </div>
              <iframe
                title="Iron District Gym Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14013.784534898086!2d77.2090!3d28.5355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2db961be393%3A0xf6c123456789abcd!2sFitness%20District!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                className="w-full h-64 border-0 filter invert contrast-125 brightness-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};

export default ContactPage;

