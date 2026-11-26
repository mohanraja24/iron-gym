import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Dumbbell, 
  Flame, 
  Award, 
  ShieldCheck, 
  Users, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight,
  TrendingUp,
  Sparkles,
  Image as ImageIcon
} from 'lucide-react';
import ProductCard from '../components/shop/ProductCard';
import { 
  mockPrograms, 
  mockMemberships, 
  mockProducts, 
  mockFacilities,
  HERO_BACKGROUNDS,
  HERO_SHOWCASES 
} from '../data/mockData';
import API from '../services/api';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState(mockProducts.slice(0, 4));
  const [memberships, setMemberships] = useState(mockMemberships);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [activeShowcase, setActiveShowcase] = useState(HERO_SHOWCASES[0]);

  // Fetch live products from backend if available, fallback to mock data
  useEffect(() => {
    const fetchLiveProducts = async () => {
      try {
        setLoadingProducts(true);
        const res = await API.get('/products?limit=4');
        if (res.data && res.data.products && res.data.products.length > 0) {
          setFeaturedProducts(res.data.products);
        }
      } catch (err) {
        // Gracefully use verified mock data
      } finally {
        setLoadingProducts(false);
      }
    };
    fetchLiveProducts();
  }, []);

  return (
    <div className="bg-dark-bg text-iron-white">
      
      {/* 1. HERO SECTION (MODERN LUXURY EDITORIAL ARCHITECTURE) */}
      <section className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden border-b border-dark-border bg-dark-bg">
        
        {/* Dynamic Colored Radiance Halo */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* Soft Accent Radiance */}
          <div className="absolute -top-36 right-0 w-[650px] h-[650px] bg-accent/10 blur-[160px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[450px] bg-accent/5 blur-[140px] rounded-full"></div>
        </div>

        {/* Main 2-Column Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 w-full my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column (Bold Typography & Editorial Direction) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Status Pill Badge */}
              <div className="inline-flex items-center space-x-2.5 bg-dark-card/90 border border-dark-border px-3.5 py-1.5 rounded-full shadow-sm backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-accent animate-ping"></span>
                <span className="text-[11px] font-heading uppercase tracking-widest text-iron-white font-bold">
                  Central City Elite Facility • 15,000 Sq. Ft.
                </span>
              </div>

              {/* Editorial Power Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-black tracking-tight uppercase leading-[0.98] sm:leading-[0.95] text-iron-white">
                BUILT THROUGH <br />
                <span className="text-accent relative inline-block">
                  DISCIPLINE.
                  <span className="absolute -bottom-1 left-0 w-full h-1 bg-accent/40 rounded-full"></span>
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-sm sm:text-lg text-iron-muted font-normal max-w-xl leading-relaxed font-sans">
                Train harder. Move stronger. Become better. Your fitness journey starts here with calibrated Olympic steel, master coaches, and laboratory-tested sports nutrition.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <Link
                  to="/membership"
                  className="w-full sm:w-auto px-7 py-3.5 sm:px-8 sm:py-4 bg-accent hover:bg-accent-hover text-white font-heading text-sm font-bold uppercase tracking-wider rounded-sm transition-all flex items-center justify-center space-x-2 group"
                >
                  <span>Explore Membership</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/programs"
                  className="w-full sm:w-auto px-7 py-3.5 sm:px-8 sm:py-4 bg-dark-card hover:bg-accent/15 hover:text-accent text-iron-white border border-dark-border hover:border-accent font-heading text-sm font-bold uppercase tracking-wider rounded-sm transition-all flex items-center justify-center space-x-2"
                >
                  <span>Explore Programs</span>
                </Link>
              </div>

              {/* Athlete Trust & Credibility Badge */}
              <div className="pt-6 border-t border-dark-border/60 flex flex-wrap items-center gap-6 sm:gap-8">
                <div className="flex items-center space-x-3">
                  <div className="flex -space-x-2.5 overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                      alt="Athlete"
                      className="inline-block h-9 w-9 rounded-full ring-2 ring-dark-bg object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                      alt="Athlete"
                      className="inline-block h-9 w-9 rounded-full ring-2 ring-dark-bg object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
                      alt="Athlete"
                      className="inline-block h-9 w-9 rounded-full ring-2 ring-dark-bg object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center space-x-1 text-amber-400">
                      {'★'.repeat(5)}
                      <span className="text-xs font-bold text-iron-white ml-1">4.9 / 5.0</span>
                    </div>
                    <span className="text-[11px] text-iron-dim uppercase font-semibold tracking-wider">
                      1,400+ Active Members
                    </span>
                  </div>
                </div>

                <div className="hidden sm:block h-8 w-[1px] bg-dark-border"></div>

                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded bg-accent/15 flex items-center justify-center text-accent">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-heading font-bold text-iron-white uppercase block">
                      Master Certified
                    </span>
                    <span className="text-[10px] text-iron-dim">CSCS & Olympic Specialists</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column (Interactive Luxury Showcase Visual Card) */}
            <div className="lg:col-span-5 relative">
              
              {/* Outer Ambient Glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-accent/30 via-accent/10 to-blue-500/20 rounded-xl blur-2xl opacity-60"></div>

              {/* Main Showcase Frame */}
              <div className="relative bg-dark-card border border-dark-border rounded-xl overflow-hidden shadow-2xl">
                
                {/* Visual Image with Smooth Transitions */}
                <div className="aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5] relative overflow-hidden bg-dark-secondary">
                  <img
                    key={activeShowcase.id}
                    src={activeShowcase.url}
                    alt={activeShowcase.title}
                    className="w-full h-full object-cover object-center filter contrast-110 brightness-95 animate-fadeIn transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-dark-card/25 to-transparent"></div>

                  {/* Top Floating Badge */}
                  <div className="absolute top-4 left-4 bg-dark-bg/85 backdrop-blur-md border border-dark-border px-3 py-1.5 rounded flex items-center space-x-2 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                    <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-iron-white">
                      {activeShowcase.badge}
                    </span>
                  </div>

                  {/* Bottom Image Overlay Description */}
                  <div className="absolute bottom-4 left-4 right-4 bg-dark-bg/90 backdrop-blur-md border border-dark-border p-3.5 rounded shadow-xl">
                    <span className="text-[10px] text-accent font-heading uppercase font-bold tracking-wider block">
                      {activeShowcase.label}
                    </span>
                    <h3 className="text-sm font-heading font-bold uppercase text-iron-white truncate">
                      {activeShowcase.title}
                    </h3>
                    <p className="text-[11px] text-iron-muted truncate mt-0.5">
                      {activeShowcase.subtitle}
                    </p>
                  </div>
                </div>

                {/* Showcase Interactive Switcher Tabs */}
                <div className="p-2.5 bg-dark-secondary/80 border-t border-dark-border grid grid-cols-4 gap-1.5">
                  {HERO_SHOWCASES.map((item) => {
                    const isSelected = activeShowcase.id === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveShowcase(item)}
                        className={`py-2 px-1 rounded text-center transition-all ${
                          isSelected
                            ? 'bg-accent text-white shadow font-bold'
                            : 'bg-dark-card hover:bg-dark-elevated text-iron-dim hover:text-iron-white border border-dark-border/50'
                        }`}
                        title={item.title}
                      >
                        <span className="text-[10px] font-heading uppercase block truncate">
                          {item.label.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>

              </div>

            </div>

          </div>
        </div>

        {/* 4-Stat Metric Luxury Ribbon */}
        <div className="relative z-10 border-t border-dark-border/60 bg-dark-secondary/70 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-dark-border/50 text-center">
              
              <div className="py-2 sm:py-0">
                <span className="font-heading text-2xl sm:text-3xl font-extrabold text-iron-white block">
                  15,000+
                </span>
                <span className="text-[11px] text-iron-dim uppercase tracking-wider font-semibold">
                  Sq. Ft. Sanctuary
                </span>
              </div>

              <div className="py-2 sm:py-0">
                <span className="font-heading text-2xl sm:text-3xl font-extrabold text-accent block">
                  50+
                </span>
                <span className="text-[11px] text-iron-dim uppercase tracking-wider font-semibold">
                  Eleiko & Hammer Strength
                </span>
              </div>

              <div className="py-2 sm:py-0">
                <span className="font-heading text-2xl sm:text-3xl font-extrabold text-iron-white block">
                  10+
                </span>
                <span className="text-[11px] text-iron-dim uppercase tracking-wider font-semibold">
                  Master Strength Coaches
                </span>
              </div>

              <div className="py-2 sm:py-0">
                <span className="font-heading text-2xl sm:text-3xl font-extrabold text-accent block">
                  100%
                </span>
                <span className="text-[11px] text-iron-dim uppercase tracking-wider font-semibold">
                  Lab-Tested Sports Nutrition
                </span>
              </div>

            </div>
          </div>
        </div>

      </section>

      {/* 2. ABOUT SUMMARY SECTION */}
      <section className="py-24 bg-dark-secondary border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left Image Collage */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-sm overflow-hidden border border-dark-border relative">
                <img
                  src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=80"
                  alt="Iron District Training Facility"
                  className="w-full h-full object-cover"
                />

                {/* Floating Facility Badge */}
                <div className="absolute top-4 left-4 bg-dark-bg/90 backdrop-blur-md border border-dark-border px-3 py-1.5 rounded flex items-center space-x-2 shadow-lg z-10">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                  <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-iron-white">
                    15,000 Sq. Ft. Facility
                  </span>
                </div>

                {/* Floating Bottom Info Card */}
                <div className="absolute bottom-4 left-4 bg-dark-bg/95 backdrop-blur-md border border-dark-border p-3 rounded shadow-xl max-w-[260px] z-10">
                  <span className="text-[10px] text-accent font-heading uppercase font-bold tracking-wider block">
                    Strength Sanctuary
                  </span>
                  <p className="text-xs font-heading font-bold uppercase text-iron-white mt-0.5 leading-snug">
                    Competition Calibrated Dumbbells & Olympic Steel
                  </p>
                </div>
              </div>

              <div className="hidden sm:block absolute -bottom-6 -right-6 w-1/2 aspect-video rounded-sm overflow-hidden border-2 border-accent shadow-2xl z-20">
                <img
                  src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80"
                  alt="Lifting Platform"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Text */}
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 text-accent font-heading font-semibold uppercase tracking-widest text-sm">
                <Dumbbell className="w-4 h-4" />
                <span>Our Philosophy</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-heading font-bold uppercase tracking-tight text-iron-white">
                NO GIMMICKS. NO SHORTCUTS. <br />
                <span className="text-accent">JUST RELENTLESS EFFORT.</span>
              </h2>
              <p className="text-iron-muted leading-relaxed text-base font-normal">
                Founded with a singular mission: to provide an unapologetic training sanctuary stripped of fluff and commercial compromises. Iron District is built for individuals who take their strength, physique, and health seriously.
              </p>
              <p className="text-iron-muted leading-relaxed text-base font-normal">
                From Olympic calibrated plates and competition racks to cutting-edge cardio telemetry and clean, third-party tested nutrition, everything here is engineered to fuel peak human output.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-iron-white">Competition Powerlifting Spec</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-iron-white">CSCS Certified Coaches</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-iron-white">Finnish Sauna Recovery</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-iron-white">Direct Authentic Nutrition</span>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-dark-card hover:bg-accent/15 hover:text-accent text-iron-white border border-dark-border hover:border-accent font-heading uppercase font-semibold text-sm tracking-wider rounded-sm transition-all"
                >
                  <span>Learn About Us</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. TRAINING PROGRAMS SECTION */}
      <section className="py-24 bg-dark-bg border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-accent font-heading font-semibold uppercase tracking-widest text-sm block mb-2">
                Disciplined Architecture
              </span>
              <h2 className="text-4xl sm:text-5xl font-heading font-bold uppercase tracking-tight text-iron-white">
                TRAINING PROGRAMS
              </h2>
            </div>
            <Link
              to="/programs"
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-sm font-heading uppercase font-bold text-accent hover:text-accent-hover tracking-wider"
            >
              <span>View All 6 Disciplines</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockPrograms.map((prog) => (
              <div 
                key={prog.id}
                className="group bg-dark-card border border-dark-border rounded-sm overflow-hidden hover-lift transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-dark-secondary">
                    <img
                      src={prog.image}
                      alt={prog.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-dark-bg/90 backdrop-blur-sm border border-dark-border px-2.5 py-1 text-[11px] font-heading font-semibold uppercase tracking-wider text-accent">
                      {prog.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-2xl font-bold uppercase text-iron-white group-hover:text-accent transition-colors mb-2">
                      {prog.name}
                    </h3>
                    <p className="text-sm text-iron-muted leading-relaxed line-clamp-2 mb-4">
                      {prog.description}
                    </p>
                    <div className="flex items-center text-xs text-iron-dim space-x-4 border-t border-dark-border/60 pt-3">
                      <span>{prog.duration}</span>
                      <span>•</span>
                      <span>{prog.level}</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    to="/programs"
                    className="w-full inline-flex items-center justify-center space-x-2 py-2.5 bg-dark-secondary hover:bg-accent/15 hover:text-accent text-iron-white border border-dark-border hover:border-accent text-xs font-heading font-semibold uppercase tracking-wider rounded-sm transition-colors"
                  >
                    <span>View Details & Register</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section className="py-24 bg-dark-secondary border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-heading font-semibold uppercase tracking-widest text-sm block mb-2">
              The Iron Advantage
            </span>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold uppercase tracking-tight text-iron-white mb-4">
              WHY TRAIN AT IRON DISTRICT
            </h2>
            <p className="text-iron-muted text-base">
              We eliminated everything that makes ordinary commercial gyms frustrating: no overcrowded floor space, no broken machines, no sales pressure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-dark-card border border-dark-border p-8 rounded-sm hover-lift">
              <div className="w-12 h-12 bg-accent/15 border border-accent/40 rounded flex items-center justify-center text-accent mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase text-iron-white mb-3">
                Certified Master Coaches
              </h3>
              <p className="text-sm text-iron-muted leading-relaxed">
                Coaches holding CSCS and national weightlifting certifications with years of competitive coaching experience.
              </p>
            </div>

            <div className="bg-dark-card border border-dark-border p-8 rounded-sm hover-lift">
              <div className="w-12 h-12 bg-accent/15 border border-accent/40 rounded flex items-center justify-center text-accent mb-6">
                <Dumbbell className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase text-iron-white mb-3">
                Calibrated World-Class Iron
              </h3>
              <p className="text-sm text-iron-muted leading-relaxed">
                Eleiko barbells, calibrated steel discs, heavy dumbbells up to 70kg, and custom biomechanically sound machines.
              </p>
            </div>

            <div className="bg-dark-card border border-dark-border p-8 rounded-sm hover-lift">
              <div className="w-12 h-12 bg-accent/15 border border-accent/40 rounded flex items-center justify-center text-accent mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold uppercase text-iron-white mb-3">
                Scientific Progression
              </h3>
              <p className="text-sm text-iron-muted leading-relaxed">
                Custom periodized templates and biometric DXA body scanning to ensure measurable, consistent athletic progress.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 5. FACILITIES SHOWCASE */}
      <section className="py-24 bg-dark-bg border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-heading font-semibold uppercase tracking-widest text-sm block mb-2">
              Facility Tour
            </span>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold uppercase tracking-tight text-iron-white mb-4">
              ENGINEERED TRAINING ZONES
            </h2>
            <p className="text-iron-muted text-base">
              Every square foot is thoughtfully laid out for optimal workflow, safety, and uninterrupted lifting focus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockFacilities.map((fac, idx) => (
              <div 
                key={idx}
                className="group relative aspect-[4/3] rounded-sm overflow-hidden border border-dark-border bg-dark-card shadow-md hover-lift"
              >
                <img
                  src={fac.image}
                  alt={fac.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-5 sm:p-6">
                  <h3 className="font-heading text-lg sm:text-xl font-bold uppercase text-white mb-1.5 group-hover:text-accent transition-colors drop-shadow-sm">
                    {fac.title}
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2">
                    {fac.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. MEMBERSHIP PREVIEW */}
      <section className="py-24 bg-dark-secondary border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-heading font-semibold uppercase tracking-widest text-sm block mb-2">
              Transparent Investment
            </span>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold uppercase tracking-tight text-iron-white mb-4">
              MEMBERSHIP PLANS
            </h2>
            <p className="text-iron-muted text-base">
              Straightforward pricing without hidden registration fees or lock-in traps. Choose the commitment level that matches your drive.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {memberships.map((plan) => (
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
                  <p className="text-xs text-iron-muted mb-6 min-h-[32px]">
                    {plan.description}
                  </p>

                  <div className="mb-6 pb-6 border-b border-dark-border">
                    <span className="text-xs text-iron-dim uppercase font-semibold">Starts At</span>
                    <div className="flex items-baseline space-x-2 mt-1">
                      <span className="text-3xl font-heading font-bold text-iron-white">
                        ₹{plan.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-iron-muted">/ {plan.duration}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.slice(0, 4).map((feat, i) => (
                      <li key={i} className="flex items-start space-x-2.5 text-xs text-iron-muted">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/membership"
                  className={`w-full py-3 text-center text-xs font-heading font-bold uppercase tracking-wider rounded-sm transition-all ${
                    plan.popular
                      ? 'bg-accent hover:bg-accent-hover text-white'
                      : 'bg-dark-secondary hover:bg-dark-elevated text-iron-white border border-dark-border'
                  }`}
                >
                  Join / Enquire
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. FEATURED SUPPLEMENTS & GEAR STORE */}
      <section className="py-24 bg-dark-bg border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-accent font-heading font-semibold uppercase tracking-widest text-sm block mb-2">
                Pure Sports Nutrition
              </span>
              <h2 className="text-4xl sm:text-5xl font-heading font-bold uppercase tracking-tight text-iron-white">
                FEATURED SUPPLEMENTS & GEAR
              </h2>
            </div>
            <Link
              to="/shop"
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-sm font-heading uppercase font-bold text-accent hover:text-accent-hover tracking-wider"
            >
              <span>Explore Full Store</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

        </div>
      </section>

      {/* 8. ATHLETE TESTIMONIALS (Sample content clearly marked as per instructions) */}
      <section className="py-24 bg-dark-secondary border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-heading font-semibold uppercase tracking-widest text-sm block mb-2">
              Athlete Experiences
            </span>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold uppercase tracking-tight text-iron-white mb-4">
              MEMBER VOICES
            </h2>
            <p className="text-xs text-iron-dim uppercase tracking-wider font-semibold">
              *Sample member feedback until real customer testimonials are published
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-dark-card border border-dark-border p-8 rounded-sm">
              <p className="text-sm text-iron-muted leading-relaxed italic mb-6">
                "The atmosphere here is electric. No waiting 20 minutes for a squat rack, and the coaches actually know powerlifting mechanics inside out. Added 35kg to my total in 6 months."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-dark-secondary border border-dark-border flex items-center justify-center font-heading font-bold text-accent">
                  RD
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-iron-white uppercase">Rohan D.</h4>
                  <span className="text-xs text-iron-dim">Competitive Powerlifter (Member 14 mos)</span>
                </div>
              </div>
            </div>

            <div className="bg-dark-card border border-accent/40 p-8 rounded-sm">
              <p className="text-sm text-iron-muted leading-relaxed italic mb-6">
                "Finding 100% genuine whey isolate without filler junk has always been a pain. Getting it directly at the front desk or delivered to my door knowing it's authentic is a gamechanger."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-heading font-bold">
                  SK
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-iron-white uppercase">Siddharth K.</h4>
                  <span className="text-xs text-iron-dim">Physique Athlete (Member 8 mos)</span>
                </div>
              </div>
            </div>

            <div className="bg-dark-card border border-dark-border p-8 rounded-sm">
              <p className="text-sm text-iron-muted leading-relaxed italic mb-6">
                "The metabolic conditioning and functional turf sessions pushed my cardiovascular endurance to a level I never thought possible. Coach Vikram keeps everyone accountable."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-dark-secondary border border-dark-border flex items-center justify-center font-heading font-bold text-accent">
                  MN
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-iron-white uppercase">Meera N.</h4>
                  <span className="text-xs text-iron-dim">Functional Athlete (Member 11 mos)</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 9. FINAL CALL TO ACTION */}
      <section className="relative py-28 overflow-hidden bg-dark-bg">
        <div className="absolute inset-0 bg-accent/5"></div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl sm:text-7xl font-heading font-extrabold uppercase tracking-tight text-iron-white mb-6">
            YOUR NEXT LEVEL <span className="text-accent">STARTS HERE.</span>
          </h2>
          <p className="text-lg text-iron-muted max-w-xl mx-auto mb-10 font-normal">
            Stop waiting for the perfect day. Step through the doors of Iron District and experience how serious training changes everything.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/membership"
              className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-hover text-white font-heading text-lg font-bold uppercase tracking-wider rounded-sm transition-all"
            >
              Join Now
            </Link>
            <Link
              to="/shop"
              className="w-full sm:w-auto px-8 py-4 bg-dark-card hover:bg-accent/15 hover:text-accent text-iron-white border border-dark-border hover:border-accent font-heading text-lg font-bold uppercase tracking-wider rounded-sm transition-all"
            >
              Explore Store
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;

