import React from 'react';
import { Course } from '../types';
import { X, CheckCircle2, Clock, Users, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
  onEnroll: (courseTitle: string) => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({ course, onClose, onEnroll }) => {
  if (!course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 max-h-[90vh] overflow-y-auto space-y-6">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title & Subtitle */}
        <div className="space-y-2 border-b border-slate-100 pb-4 pr-8">
          <div className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
            {course.badge}
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900">{course.title}</h3>
          <p className="text-xs font-medium text-slate-500">{course.subtitle}</p>
        </div>

        {/* Course Description */}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {course.description}
        </p>

        {/* Batch Info Grid */}
        <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700">
          <div>
            <span className="font-bold text-slate-900 block">Duration & Program:</span>
            <span>{course.duration}</span>
          </div>
          <div>
            <span className="font-bold text-slate-900 block">Batch Timings:</span>
            <span>{course.batchTiming}</span>
          </div>
          <div>
            <span className="font-bold text-slate-900 block">Target Audience:</span>
            <span>{course.targetAudience}</span>
          </div>
          <div>
            <span className="font-bold text-slate-900 block">Location:</span>
            <span>Madhunagar, Agra</span>
          </div>
        </div>

        {/* Syllabus Highlights */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span>Key Curriculum & Syllabus Modules</span>
          </h4>
          <div className="grid sm:grid-cols-2 gap-2">
            {course.syllabusHighlights.map((topic, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-blue-50/50 border border-blue-100 text-xs text-slate-800 flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>{topic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="space-y-2">
          <h4 className="text-sm font-bold text-slate-900">What’s Included in this Batch:</h4>
          <div className="space-y-1.5">
            {course.features.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
          >
            Close Window
          </button>
          <button
            onClick={() => {
              onClose();
              onEnroll(course.title);
            }}
            className="w-full sm:w-auto px-6 py-3 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-600/20 flex items-center justify-center gap-2"
          >
            <span>Enroll in {course.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
