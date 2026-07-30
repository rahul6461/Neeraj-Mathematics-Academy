import React from 'react';
import { ACADEMY_INFO } from '../data/academyData';
import { GraduationCap, MapPin, Phone, MessageSquare, Heart, ChevronRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white tracking-tighter">
                NEERAJ <span className="text-blue-400">MATHEMATICS ACADEMY</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Agra's premier mathematics academy dedicated to Class 11th, Class 12th, JEE Main & Advanced, and UPSC NDA Defense exam preparation.
            </p>
            <div className="text-xs text-slate-400 space-y-1">
              <p><strong className="text-slate-200">Faculty:</strong> {ACADEMY_INFO.director} ({ACADEMY_INFO.directorQualification}, 15+ Yrs Exp)</p>
              <p><strong className="text-slate-200">Focus:</strong> 100% Concept Clarity & Speed</p>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {['Home', 'About Us', 'Courses', 'Achievers', 'Why Choose Us', 'Testimonials', 'Contact Us'].map((item) => {
                const linkMap: Record<string, string> = {
                  'Home': '#hero',
                  'About Us': '#about',
                  'Courses': '#courses',
                  'Achievers': '#achievers',
                  'Why Choose Us': '#why-us',
                  'Testimonials': '#testimonials',
                  'Contact Us': '#contact',
                };
                return (
                  <li key={item}>
                    <a href={linkMap[item]} className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                      <ChevronRight className="w-3 h-3 text-blue-500" />
                      <span>{item}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 3: Programs */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Target Batches</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#courses" className="hover:text-blue-400 transition-colors">Class 11th Mathematics Foundation</a></li>
              <li><a href="#courses" className="hover:text-blue-400 transition-colors">Class 12th Boards & Entrance Batch</a></li>
              <li><a href="#courses" className="hover:text-blue-400 transition-colors">JEE Main & Advanced Special Batch</a></li>
              <li><a href="#courses" className="hover:text-blue-400 transition-colors">UPSC NDA Defense Math Target</a></li>
              <li><a href="#courses" className="hover:text-blue-400 transition-colors">Sunday Test Series & Doubt Session</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact Details</h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{ACADEMY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`tel:${ACADEMY_INFO.phone}`} className="hover:text-white font-semibold">{ACADEMY_INFO.displayPhone}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={ACADEMY_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400">
                  WhatsApp: {ACADEMY_INFO.phone}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Neeraj Mathematics Academy, Agra. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Built for Student Excellence in Mathematics</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
