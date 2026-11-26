import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Dumbbell, Lock, Mail, User, Phone, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      return;
    }

    setIsSubmitting(true);
    const result = await register({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    });
    setIsSubmitting(false);

    if (result.success) {
      navigate('/');
    }
  };

  return (
    <div className="bg-dark-bg text-iron-white min-h-[90vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-dark-card border border-dark-border rounded-sm p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center">
          <div className="w-12 h-12 bg-accent flex items-center justify-center rounded-sm mx-auto mb-3 text-dark-bg font-black">
            <Dumbbell className="w-6 h-6 text-dark-bg stroke-[2.5]" />
          </div>
          <h2 className="text-3xl font-heading font-bold uppercase tracking-tight text-iron-white">
            JOIN <span className="text-accent">IRON DISTRICT</span>
          </h2>
          <p className="text-xs text-iron-muted mt-1 uppercase font-heading tracking-wider">
            Create your account for seamless store checkout & member tracking
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-xs font-heading uppercase text-iron-muted mb-1">
              Full Name *
            </label>
            <div className="relative">
              <input
                type="text"
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Rohan Sharma"
                className="w-full bg-dark-secondary border border-dark-border rounded-sm py-2.5 pl-10 pr-4 text-sm text-iron-white placeholder-iron-dim focus:outline-none focus:border-accent"
              />
              <User className="w-4 h-4 text-iron-dim absolute left-3.5 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-heading uppercase text-iron-muted mb-1">
              Email Address *
            </label>
            <div className="relative">
              <input
                type="email"
                required
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="rohan@email.com"
                className="w-full bg-dark-secondary border border-dark-border rounded-sm py-2.5 pl-10 pr-4 text-sm text-iron-white placeholder-iron-dim focus:outline-none focus:border-accent"
              />
              <Mail className="w-4 h-4 text-iron-dim absolute left-3.5 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-heading uppercase text-iron-muted mb-1">
              Phone Number *
            </label>
            <div className="relative">
              <input
                type="tel"
                required
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full bg-dark-secondary border border-dark-border rounded-sm py-2.5 pl-10 pr-4 text-sm text-iron-white placeholder-iron-dim focus:outline-none focus:border-accent"
              />
              <Phone className="w-4 h-4 text-iron-dim absolute left-3.5 top-3" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-heading uppercase text-iron-muted mb-1">
                Password *
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min 6 chars"
                  className="w-full bg-dark-secondary border border-dark-border rounded-sm py-2.5 pl-9 pr-3 text-sm text-iron-white placeholder-iron-dim focus:outline-none focus:border-accent"
                />
                <Lock className="w-3.5 h-3.5 text-iron-dim absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-heading uppercase text-iron-muted mb-1">
                Confirm *
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat pass"
                  className="w-full bg-dark-secondary border border-dark-border rounded-sm py-2.5 pl-9 pr-3 text-sm text-iron-white placeholder-iron-dim focus:outline-none focus:border-accent"
                />
                <Lock className="w-3.5 h-3.5 text-iron-dim absolute left-3 top-3" />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-accent hover:bg-accent-hover text-white font-heading font-bold uppercase tracking-wider text-sm rounded-sm transition-all flex items-center justify-center space-x-2 mt-2"
          >
            <span>{isSubmitting ? 'Creating Profile...' : 'Complete Registration'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center pt-2 border-t border-dark-border text-xs text-iron-muted">
          <span>Already registered with Iron District? </span>
          <Link to="/login" className="text-accent font-semibold hover:underline">
            Sign In Here
          </Link>
        </div>

      </div>
    </div>
  );
};

export default RegisterPage;

