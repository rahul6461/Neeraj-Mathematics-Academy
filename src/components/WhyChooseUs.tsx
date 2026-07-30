import React from 'react';
import { WHY_CHOOSE_US, ACADEMY_INFO } from '../data/academyData';
import { UserCheck, Users, CheckSquare, Compass, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface WhyChooseUsProps {
  onOpenEnrollModal: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenEnrollModal }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck':
        return <UserCheck className="w-6 h-6 text-blue-600" />;
      case 'Users':
        return <Users className="w-6 h-6 text-indigo-600" />;
      case 'CheckSquare':
        return <CheckSquare className="w-6 h-6 text-emerald-600" />;
      case 'Compass':
        return <Compass className="w-6 h-6 text-amber-500" />;
      default:
        return <Sparkles className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="why-us" className="py-20 bg-white relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[11px] font-bold uppercase tracking-widest">
            Why Choose Neeraj Mathematics Academy
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            The Pillars of Our <span className="text-blue-600">Consistent Success</span>
          </h2>
          <p className="text-slate-600 text-base">
            We don't just teach formulas; we build mathematical thinking, speed, and exam confidence through a proven 4-pillar methodology.
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.id}
              className="academy-card p-6 flex flex-col justify-between h-full group hover:-translate-y-1.5 transition-all"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {getIcon(item.icon)}
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-blue-600">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>100% Quality Guaranteed</span>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Comparison Box */}
        <div className="mt-12 academy-card p-8 bg-slate-900 text-white border-none shadow-xl">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-7 space-y-4">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/30">
                Student Growth Ecosystem
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Everything you need to master Mathematics under one roof in Madhunagar
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                From daily practice problems (DPPs) to step-by-step board answer writing and JEE time-saving short tricks, we provide a complete ecosystem for academic triumph.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Topic-wise Printed DPP Sheets</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Sunday Mock Test Series</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Formula Revision Booklets</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Parent-Teacher Regular Reports</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 text-center md:text-right">
              <button
                onClick={onOpenEnrollModal}
                className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl shadow-lg transition-all cursor-pointer"
              >
                <span>Reserve Your Batch Seat</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
