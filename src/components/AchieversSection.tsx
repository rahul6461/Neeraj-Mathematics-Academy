import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACHIEVERS } from '../data/academyData';
import { Trophy, Star, Award, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const AchieversSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="achievers" ref={sectionRef} className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold uppercase tracking-widest">
            <Trophy className="w-3.5 h-3.5 text-amber-600" />
            <span>Our Proud Achievers</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Consistent Top Ranks in <span className="text-blue-600">JEE, NDA & Boards</span>
          </h2>
          <p className="text-slate-600 text-base">
            Meet our shining stars who turned hard work and Neeraj Sharma Sir’s guidance into remarkable selections and top percentiles.
          </p>
        </div>

        {/* Achievers Grid - Equal Height Cards with GSAP Fade-up */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {ACHIEVERS.map((student, index) => (
            <div
              key={student.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="academy-card p-6 flex flex-col justify-between h-full group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="space-y-4">
                
                {/* Student Photo with Badge */}
                <div className="relative mx-auto w-28 h-28 rounded-2xl overflow-hidden border-2 border-blue-500/30 p-1 bg-white shadow-md">
                  <img
                    src={student.image}
                    alt={student.name}
                    className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute top-1 right-1 bg-amber-500 text-white p-1 rounded-lg shadow-sm">
                    <Trophy className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Name & Exam Tag */}
                <div className="text-center space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">{student.name}</h3>
                  <div className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                    {student.exam} ({student.year})
                  </div>
                </div>

                {/* Achievement Highlight Box */}
                <div className="p-3 rounded-xl bg-slate-900 text-white text-center space-y-0.5">
                  <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider">{student.achievement}</p>
                  <p className="text-xs text-slate-300">{student.score}</p>
                </div>

                {/* Student Quote */}
                {student.quote && (
                  <p className="text-xs text-slate-600 italic text-center leading-relaxed pt-1">
                    "{student.quote}"
                  </p>
                )}

              </div>

              {/* Verified Badge */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-emerald-600">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Academy Student</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
