import React from 'react';
import { ArrowRight, ShieldCheck, Award, Star, CheckCircle2, PhoneCall, Sparkles } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

interface HeroProps {
  onOpenEnrollModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEnrollModal }) => {
  return (
    <section id="hero" className="relative overflow-hidden bg-slate-900 text-white pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Background Subtle Math Grid & Glow Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-15"></div>
      
      {/* Glowing Gradient Orbs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Premium Coaching • {ACADEMY_INFO.estYear}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white hero-editorial-title">
              Build Strong <br className="hidden sm:inline" />
              Mathematics Foundation <br className="hidden sm:inline" />
              for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-indigo-300">JEE & NDA</span>
            </h1>

            {/* Subheading */}
            <p className="text-slate-300 text-base sm:text-lg font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Result-driven coaching with 15+ years of expert guidance in Agra's leading mathematics hub. Special offline batches for Class 11th, 12th, JEE, and NDA Defense.
            </p>

            {/* Key Value Points Grid */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2 pb-2 text-sm text-slate-300 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span>15+ Years Experienced Faculty</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Small Batches & Individual Attention</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Weekly Test Series & Problem Sheets</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Madhunagar, Agra Location</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onOpenEnrollModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all cursor-pointer"
              >
                <span>Enroll Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl hover:text-white transition-all"
              >
                <PhoneCall className="w-4 h-4 text-blue-400" />
                <span>Contact Us</span>
              </a>
            </div>

            {/* Quick Trust Highlights */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="font-semibold text-slate-200">4.9/5 Rating</span> by Students & Parents
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-300">100% Conceptual Clarity</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Card / Visual Element */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Ring */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-30"></div>

              {/* Main Card */}
              <div className="relative rounded-2xl bg-slate-800/90 border border-slate-700 p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
                
                {/* Header Badge */}
                <div className="flex justify-between items-center border-b border-slate-700 pb-4">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Course Offerings</span>
                    <h3 className="text-lg font-bold text-white">Target Batches 2026-27</h3>
                  </div>
                  <span className="px-2.5 py-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                    Limited Seats
                  </span>
                </div>

                {/* Course Quick List */}
                <div className="space-y-3">
                  {[
                    { title: 'Class 11th Mathematics', tag: 'CBSE & Boards', color: 'border-blue-500/30 bg-blue-500/10 text-blue-200' },
                    { title: 'Class 12th Mathematics', tag: 'Board Excellence', color: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-200' },
                    { title: 'JEE Main & Advanced', tag: 'Engineering', color: 'border-amber-500/30 bg-amber-500/10 text-amber-200' },
                    { title: 'UPSC NDA Defense', tag: '300 Marks Math', color: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200' },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-700/60 flex items-center justify-between hover:border-blue-500/50 transition-colors"
                    >
                      <span className="font-medium text-sm text-slate-200">{item.title}</span>
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-md border ${item.color}`}>
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Faculty Highlight Strip */}
                <div className="p-4 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-lg shrink-0">
                    NS
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-blue-300">Guided by {ACADEMY_INFO.director}</h4>
                    <p className="text-xs text-slate-300">15+ Years Experienced ({ACADEMY_INFO.directorQualification}) Math Mentor in Agra</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
