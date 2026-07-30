import React from 'react';
import { COURSES } from '../data/academyData';
import { Course } from '../types';
import { BookOpen, Award, Zap, ShieldCheck, CheckCircle2, ChevronRight, Clock, Users, ArrowRight } from 'lucide-react';

interface CoursesSectionProps {
  onSelectCourse: (course: Course) => void;
  onOpenEnrollModal: (courseTitle?: string) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onSelectCourse, onOpenEnrollModal }) => {
  const getCourseIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen':
        return <BookOpen className="w-6 h-6 text-blue-600" />;
      case 'Award':
        return <Award className="w-6 h-6 text-indigo-600" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-amber-500" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-emerald-600" />;
      default:
        return <BookOpen className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="courses" className="py-20 bg-white relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[11px] font-bold uppercase tracking-widest">
            Target Academic Programs
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Specialized Mathematics Batches for <span className="text-blue-600">Boards, JEE & NDA</span>
          </h2>
          <p className="text-slate-600 text-base">
            Structured curriculum, exhaustive problem practice sheets, and personal mentorship designed to maximize performance in school exams and competitive entrance tests.
          </p>
        </div>

        {/* Courses Grid - Equal Height Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {COURSES.map((course) => (
            <div
              key={course.id}
              className="academy-card p-6 flex flex-col justify-between h-full group hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Card Header & Content */}
              <div className="space-y-4">
                
                {/* Badge & Icon */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {getCourseIcon(course.iconName)}
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                    {course.badge}
                  </span>
                </div>

                {/* Course Title */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    {course.subtitle}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {course.description}
                </p>

                {/* Quick Info */}
                <div className="pt-2 border-t border-slate-100 text-xs space-y-1.5 text-slate-500">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Duration: <strong className="text-slate-700">{course.duration}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Batches: <strong className="text-slate-700">{course.batchTiming}</strong></span>
                  </div>
                </div>

                {/* Key Features Bullet Points */}
                <div className="space-y-1.5 pt-2">
                  {course.features.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Card Footer Actions */}
              <div className="pt-6 mt-6 border-t border-slate-100 space-y-2">
                <button
                  onClick={() => onSelectCourse(course)}
                  className="w-full py-2.5 px-3 text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>View Syllabus & Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onOpenEnrollModal(course.title)}
                  className="w-full py-2.5 px-3 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                >
                  <span>Enroll in {course.title.split(' ')[0]} Batch</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-blue-950 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-white">Need guidance choosing the right batch?</h3>
            <p className="text-sm text-slate-300">Talk directly with Neeraj Sharma Sir for career counseling and course selection.</p>
          </div>
          <button
            onClick={() => onOpenEnrollModal('Free Counseling')}
            className="px-6 py-3 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl shadow-md transition-colors shrink-0 cursor-pointer"
          >
            Book Free Counseling
          </button>
        </div>

      </div>
    </section>
  );
};
