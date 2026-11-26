import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-secondary border-t border-dark-border text-iron-muted pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand & Story */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-accent flex items-center justify-center rounded-sm text-dark-bg font-black">
                <Dumbbell className="w-5 h-5 text-dark-bg stroke-[2.5]" />
              </div>
              <span className="font-heading text-2xl font-bold tracking-wider text-iron-white">
                IRON<span className="text-accent">DISTRICT</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-iron-muted">
              Built through discipline. An elite strength sanctuary engineered for dedicated lifters, athletes, and anyone pursuing peak physical performance.
            </p>
            <div className="flex space-x-3 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded bg-dark-card border border-dark-border flex items-center justify-center text-iron-muted hover:text-accent hover:border-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded bg-dark-card border border-dark-border flex items-center justify-center text-iron-muted hover:text-accent hover:border-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded bg-dark-card border border-dark-border flex items-center justify-center text-iron-muted hover:text-accent hover:border-accent transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded bg-dark-card border border-dark-border flex items-center justify-center text-iron-muted hover:text-accent hover:border-accent transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-bold text-iron-white tracking-wider border-b border-dark-border pb-2 inline-block">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link to="/" className="hover:text-accent transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-accent transition-colors">Training Programs</Link>
              </li>
              <li>
                <Link to="/membership" className="hover:text-accent transition-colors">Membership Plans</Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-accent transition-colors">Supplements Store</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent transition-colors">Contact & Location</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Operating Hours */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-bold text-iron-white tracking-wider border-b border-dark-border pb-2 inline-block">
              Opening Hours
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-iron-white block">Monday – Saturday</span>
                  <span className="text-xs text-iron-dim">Morning: 05:30 AM – 12:00 PM</span>
                  <br />
                  <span className="text-xs text-iron-dim">Evening: 04:30 PM – 10:30 PM</span>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-iron-white block">Sunday</span>
                  <span className="text-xs text-iron-dim">06:00 AM – 01:00 PM (Recovery Session)</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: Gym Contact Info */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-bold text-iron-white tracking-wider border-b border-dark-border pb-2 inline-block">
              Headquarters
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span>Sector 14, Main Fitness Boulevard, Central City, 110001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-accent transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="mailto:support@irondistrict.com" className="hover:text-accent transition-colors">support@irondistrict.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-dark-border pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-iron-dim">
          <p>© {new Date().getFullYear()} IRON DISTRICT. All Rights Reserved. Engineered for performance.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="hover:text-iron-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-iron-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-iron-white cursor-pointer">Shipping & Refunds</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

