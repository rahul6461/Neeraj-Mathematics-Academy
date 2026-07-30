import React from 'react';
import { Award, UserCheck, Sparkles, Target, Compass, CheckCircle2, Phone } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

interface AboutSectionProps {
  onOpenEnrollModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenEnrollModal }) => {
  return (
    <section id="about" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Background glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur-xl opacity-20"></div>

              {/* Main Card Container */}
              <div className="relative academy-card p-8 space-y-6">
                
                {/* Profile Badge Header */}
                <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
                  <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-lg shadow-blue-600/30">
                    NS
                  </div>
                  <div>
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Director & Lead Mentor</span>
                    <h3 className="text-xl font-extrabold text-slate-900">{ACADEMY_INFO.director}</h3>
                    <p className="text-xs font-medium text-slate-500">{ACADEMY_INFO.directorQualification} | 15+ Yrs Teaching Excellence</p>
                  </div>
                </div>

                {/* Key Highlights Cards */}
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 flex items-start gap-3">
                    <Award className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">15+ Years Track Record</h4>
                      <p className="text-xs text-slate-600">Specialized in transforming average math students into top percentile rankers.</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100 flex items-start gap-3">
                    <Target className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Concept-First Pedagogy</h4>
                      <p className="text-xs text-slate-600">No rote learning. Clear derivations, logical breakdown, and speed tricks.</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100 flex items-start gap-3">
                    <Compass className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Personal Mentorship</h4>
                      <p className="text-xs text-slate-600">Every student receives individual progress monitoring & weekly doubt clearance.</p>
                    </div>
                  </div>
                </div>

                {/* Location Badge */}
                <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">📍 Madhunagar, Agra</span>
                  <a href={`tel:${ACADEMY_INFO.phone}`} className="text-blue-600 font-bold hover:underline">
                    📞 {ACADEMY_INFO.displayPhone}
                  </a>
                </div>

              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[11px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>About Neeraj Mathematics Academy</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Empowering Agra's Students with <span className="text-blue-600">Deep Conceptual Mastery</span>
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              Founded with the single mission of providing uncompromised quality in senior secondary and competitive mathematics, <strong>Neeraj Mathematics Academy</strong> has emerged as Madhunagar’s premier coaching institution for Class 11th, 12th, JEE Main & Advanced, and UPSC NDA Defense entrance exams.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              Under the expert mentorship of <strong>{ACADEMY_INFO.director}</strong> ({ACADEMY_INFO.directorQualification}, 15+ Years Teaching Experience), students transition from basic arithmetic and formula memorization to master high-level analytical problem solving. We believe that when core concepts are crystal clear, competitive speed and board accuracy naturally follow.
            </p>

            {/* Core Pillars Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {[
                { title: 'Zero-Doubt Policy', desc: 'Dedicated time allocated after every lecture for individual question resolution.' },
                { title: 'NCERT to Advanced Progression', desc: 'Gradual escalation from fundamental board theory to JEE Advanced difficulty.' },
                { title: 'Rigorous Test Series', desc: 'Topic-wise weekly speed tests with detailed score analytics & error logs.' },
                { title: 'Disciplined Small Batches', desc: 'Controlled seat limits so every student gets personal attention and feedback.' },
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-sm space-y-1">
                  <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-500 pl-6 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenEnrollModal}
                className="px-6 py-3.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-600/20 transition-all cursor-pointer"
              >
                Join Today's Batch
              </button>
              <a
                href={ACADEMY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-all"
              >
                Request Free Demo Class
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
