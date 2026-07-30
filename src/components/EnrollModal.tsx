import React, { useState } from 'react';
import { X, Send, Phone, CheckCircle2, MessageSquare, GraduationCap } from 'lucide-react';
import { ACADEMY_INFO, COURSES } from '../data/academyData';

interface EnrollModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCourse?: string;
}

export const EnrollModal: React.FC<EnrollModalProps> = ({ isOpen, onClose, defaultCourse }) => {
  const [selectedCourse, setSelectedCourse] = useState(defaultCourse || 'Class 11th Mathematics');
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [targetYear, setTargetYear] = useState('2026-27 Batch');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !phone) return;

    const message = `Hello Neeraj Sharma Sir,\n\nI want to enroll in Neeraj Mathematics Academy.\n\n👤 Name: ${studentName}\n📞 Phone: ${phone}\n📚 Selected Batch: ${selectedCourse}\n🎯 Target Session: ${targetYear}`;
    const url = `https://wa.me/91${ACADEMY_INFO.phone}?text=${encodeURIComponent(message)}`;

    setSubmitted(true);
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 max-h-[90vh] overflow-y-auto">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Enrollment & Inquiry</h3>
            <p className="text-xs text-slate-500">Neeraj Mathematics Academy • Madhunagar, Agra</p>
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-slate-900">Inquiry Submitted!</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We have launched WhatsApp to send your enrollment request directly to Neeraj Sharma Sir. If WhatsApp didn't open, call us at <strong>{ACADEMY_INFO.displayPhone}</strong>.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md"
            >
              Done & Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Student Name <span className="text-blue-600">*</span>
              </label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter student full name"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Mobile Number <span className="text-blue-600">*</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter 10-digit mobile number"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 text-sm outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Select Course / Target Batch <span className="text-blue-600">*</span>
              </label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 text-sm outline-none"
              >
                {COURSES.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title} ({c.badge})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Target Academic Session
              </label>
              <select
                value={targetYear}
                onChange={(e) => setTargetYear(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 text-sm outline-none"
              >
                <option value="2026-27 Batch">2026 - 2027 Academic Session</option>
                <option value="Immediate Crash Course">Immediate Target Crash Course</option>
                <option value="Democlass Request">Free Demo Class Request</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Confirm & Send Enrollment Inquiry</span>
              </button>
            </div>

            <p className="text-[11px] text-slate-500 text-center">
              Or call Neeraj Sharma Sir directly at <a href={`tel:${ACADEMY_INFO.phone}`} className="font-bold text-blue-600">{ACADEMY_INFO.displayPhone}</a>
            </p>
          </form>
        )}

      </div>
    </div>
  );
};
