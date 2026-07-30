import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STATS } from '../data/academyData';
import { GraduationCap, Trophy, Calendar, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const StatsCounter: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLHeadingElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      STATS.forEach((stat, index) => {
        const el = numberRefs.current[index];
        if (!el) return;

        const targetObj = { val: 0 };
        gsap.to(targetObj, {
          val: stat.value,
          duration: 2.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            if (el) {
              el.innerText = Math.floor(targetObj.val).toLocaleString() + stat.suffix;
            }
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const getIcon = (id: string) => {
    switch (id) {
      case 'students':
        return <GraduationCap className="w-6 h-6 text-blue-600" />;
      case 'selections':
        return <Trophy className="w-6 h-6 text-amber-500" />;
      case 'experience':
        return <Calendar className="w-6 h-6 text-emerald-600" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-indigo-600" />;
    }
  };

  return (
    <section ref={containerRef} className="relative z-10 -mt-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {STATS.map((stat, index) => (
          <div
            key={stat.id}
            className="academy-card p-6 flex flex-col items-center text-center space-y-3 group"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              {getIcon(stat.id)}
            </div>

            <div>
              <h3
                ref={(el) => (numberRefs.current[index] = el)}
                className="text-3xl sm:text-4xl font-black text-blue-600 stat-num tracking-tight"
              >
                0{stat.suffix}
              </h3>
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mt-1">{stat.label}</p>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed max-w-[200px]">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
