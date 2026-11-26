import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, ShieldCheck, Target, Zap, ArrowRight, Award } from 'lucide-react';
import { mockTrainers, mockFacilities } from '../data/mockData';

const AboutPage = () => {
  return (
    <div className="bg-dark-bg text-iron-white">
      
      {/* Header Banner */}
      <section className="relative py-20 bg-dark-secondary border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-accent font-heading font-semibold uppercase tracking-widest text-sm block mb-2">
            The Iron District Heritage
          </span>
          <h1 className="text-5xl sm:text-6xl font-heading font-bold uppercase tracking-tight text-iron-white max-w-3xl">
            FORGED IN RESISTANCE. <br />
            <span className="text-accent">DEDICATED TO REAL PROGRESS.</span>
          </h1>
          <p className="text-iron-muted text-base sm:text-lg max-w-2xl mt-4">
            We built Iron District to counter the soft, commercial gym culture. Here, effort is respected, discipline is standard, and results speak louder than marketing.
          </p>
        </div>
      </section>

      {/* Story & Philosophy */}
      <section className="py-20 border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-accent font-heading font-semibold uppercase tracking-widest text-xs">
                Our Origin
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-iron-white">
                THE STORY BEHIND IRON DISTRICT
              </h2>
              <p className="text-iron-muted leading-relaxed">
                Founded by veteran strength athletes in 2021, Iron District began with a simple frustration: finding a facility with competition-grade barbells, heavy dumbbells, and an environment where serious training wasn't frowned upon.
              </p>
              <p className="text-iron-muted leading-relaxed">
                What began as a private powerlifting enclave evolved into a multi-discipline strength and performance center spanning over 15,000 square feet. We bridged the gap between raw old-school iron and modern exercise science.
              </p>
              <div className="border-l-2 border-accent pl-4 py-1 italic text-sm text-iron-white">
                "We don't count reps until it starts hurting. That's when real transformation begins."
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] rounded-sm overflow-hidden border border-dark-border">
                <img
                  src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80"
                  alt="Lifting Barbell"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] rounded-sm overflow-hidden border border-dark-border mt-8">
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80"
                  alt="Gym Interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-dark-secondary border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-dark-card border border-dark-border p-8 rounded-sm hover-lift cursor-default transition-all duration-300">
              <div className="w-12 h-12 bg-accent/15 border border-accent/40 rounded flex items-center justify-center text-accent mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase text-iron-white mb-3">Our Mission</h3>
              <p className="text-sm text-iron-muted leading-relaxed">
                To empower athletes, lifters, and everyday individuals to break mental and physical plateaus through science-backed coaching and authentic nutrition.
              </p>
            </div>

            <div className="bg-dark-card border border-dark-border p-8 rounded-sm hover-lift cursor-default transition-all duration-300">
              <div className="w-12 h-12 bg-accent/15 border border-accent/40 rounded flex items-center justify-center text-accent mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase text-iron-white mb-3">Our Vision</h3>
              <p className="text-sm text-iron-muted leading-relaxed">
                To build India's premier strength network where honest effort, authentic sports nutrition, and uncompromising standards lead the fitness revolution.
              </p>
            </div>

            <div className="bg-dark-card border border-dark-border p-8 rounded-sm hover-lift cursor-default transition-all duration-300">
              <div className="w-12 h-12 bg-accent/15 border border-accent/40 rounded flex items-center justify-center text-accent mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase text-iron-white mb-3">Our Standard</h3>
              <p className="text-sm text-iron-muted leading-relaxed">
                Zero counterfeit supplements. Zero predatory sales tactics. Equipment that never breaks down. We respect our members' sweat and investment.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Certified Master Coaches */}
      <section className="py-20 border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-heading font-semibold uppercase tracking-widest text-sm block mb-2">
              Expertise & Leadership
            </span>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold uppercase tracking-tight text-iron-white mb-4">
              MASTER COACHING STAFF
            </h2>
            <p className="text-iron-muted text-base">
              Our trainers do not merely count repetitions. They are accredited sports science graduates and decorated athletes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockTrainers.map((trainer) => (
              <div 
                key={trainer.id}
                className="bg-dark-card border border-dark-border rounded-sm overflow-hidden hover-lift transition-all"
              >
                <div className="aspect-[4/3] bg-dark-secondary overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-accent font-heading uppercase text-xs tracking-wider block font-semibold mb-1">
                    {trainer.title}
                  </span>
                  <h3 className="font-heading text-2xl font-bold uppercase text-iron-white mb-2">
                    {trainer.name}
                  </h3>
                  <div className="text-xs text-iron-muted space-y-1 mb-4">
                    <p className="text-iron-white font-medium">{trainer.credentials}</p>
                    <p>{trainer.experience}</p>
                    <p className="text-accent/90">{trainer.specialties}</p>
                  </div>
                  <p className="text-xs text-iron-muted leading-relaxed border-t border-dark-border/60 pt-3">
                    {trainer.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Gallery */}
      <section className="py-20 bg-dark-secondary border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-heading font-semibold uppercase tracking-widest text-sm block mb-2">
              Inside The District
            </span>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold uppercase tracking-tight text-iron-white mb-4">
              THE FACILITY GALLERY
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockFacilities.map((fac, idx) => (
              <div 
                key={idx} 
                className="group relative aspect-[4/3] rounded-sm overflow-hidden border border-dark-border bg-dark-card shadow-md hover-lift transition-all duration-300"
              >
                <img
                  src={fac.image}
                  alt={fac.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Permanent subtle dark bottom preview */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-5 transition-opacity duration-300 group-hover:opacity-0">
                  <span className="text-[10px] text-accent font-heading font-bold uppercase tracking-widest block mb-0.5">
                    Zone 0{idx + 1}
                  </span>
                  <h4 className="font-heading text-base sm:text-lg font-bold uppercase text-white drop-shadow-sm truncate">
                    {fac.title}
                  </h4>
                </div>

                {/* Rich interactive hover card overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/30 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-[2px] p-6 flex flex-col justify-end">
                  <span className="text-[10px] text-accent font-heading font-bold uppercase tracking-widest mb-1">
                    Zone 0{idx + 1}
                  </span>
                  <h4 className="font-heading text-lg sm:text-xl font-bold uppercase text-white mb-2 group-hover:text-accent transition-colors drop-shadow-sm">
                    {fac.title}
                  </h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {fac.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-heading font-bold uppercase text-iron-white mb-6">
            READY TO COMMIT TO EXCELLENCE?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/membership"
              className="px-8 py-3.5 bg-accent hover:bg-accent-hover text-white font-heading uppercase font-bold tracking-wider rounded-sm transition-all"
            >
              Explore Memberships
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 bg-dark-card hover:bg-accent/15 hover:text-accent text-iron-white border border-dark-border hover:border-accent font-heading uppercase font-bold tracking-wider rounded-sm transition-all"
            >
              Schedule Facility Tour
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;

