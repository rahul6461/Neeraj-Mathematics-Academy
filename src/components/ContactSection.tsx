import React, { useState } from 'react';
import { ACADEMY_INFO, FAQS } from '../data/academyData';
import { InquiryFormData } from '../types';
import { Phone, MapPin, Send, MessageSquare, CheckCircle2, ChevronDown, Clock, Mail, ExternalLink, Sparkles } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    phone: '',
    course: 'Class 11th Mathematics',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Construct WhatsApp message URL with student input
    const encodedText = encodeURIComponent(
      `Hello Neeraj Sharma Sir,\n\nI want to inquire about admissions at Neeraj Mathematics Academy.\n\n👤 Name: ${formData.name}\n📞 Phone: ${formData.phone}\n📚 Course Interested: ${formData.course}\n💬 Message: ${formData.message || 'Please share batch timing and fee structure.'}`
    );
    const targetWhatsappUrl = `https://wa.me/91${ACADEMY_INFO.phone}?text=${encodedText}`;

    // Set submitted state
    setSubmitted(true);

    // Open WhatsApp URL in new tab
    window.open(targetWhatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-white relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[11px] font-bold uppercase tracking-widest">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Connect with <span className="text-blue-600">Neeraj Mathematics Academy</span>
          </h2>
          <p className="text-slate-600 text-base">
            Visit our Madhunagar center in Agra, call us directly, or send an instant inquiry to reserve your slot in our upcoming batches.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Info & Map Card */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="academy-card p-6 space-y-6">
              <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                Institute Location & Info
              </h3>

              <div className="space-y-4 text-sm">
                
                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Contact Number</h4>
                    <a
                      href={`tel:${ACADEMY_INFO.phone}`}
                      className="text-base font-bold text-slate-900 hover:text-blue-600 transition-colors"
                    >
                      {ACADEMY_INFO.displayPhone}
                    </a>
                    <p className="text-xs text-slate-500 mt-0.5">Direct Line to {ACADEMY_INFO.director} & Admissions</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Academy Center</h4>
                    <p className="text-sm font-semibold text-slate-900">{ACADEMY_INFO.address}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Madhunagar, Agra, Uttar Pradesh</p>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Operating Hours</h4>
                    <p className="text-sm font-semibold text-slate-900">Mon - Sat: 7:00 AM - 8:00 PM</p>
                    <p className="text-xs text-slate-500 mt-0.5">Sunday Special Test Series & Doubt Sessions</p>
                  </div>
                </div>

              </div>

              {/* Direct WhatsApp Quick Button */}
              <div className="pt-2">
                <a
                  href={ACADEMY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Chat on WhatsApp Directly</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map Preview Card */}
            <div className="academy-card p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 px-1">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span>Shakti Nagar, Madhu Nagar Center</span>
                </span>
                <a
                  href={ACADEMY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline flex items-center gap-1"
                >
                  <span>Open Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="w-full h-48 rounded-xl overflow-hidden bg-slate-100 relative border border-slate-200">
                <iframe
                  title="Neeraj Mathematics Academy Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3550.214!2d78.0083!3d27.1432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDA4JzM1LjUiTiA3OMKwMDAnMjkuOSJF!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Admission Inquiry Form */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="academy-card p-6 sm:p-8 space-y-6">
              
              <div className="border-b border-slate-100 pb-4 flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">Admission Inquiry & Google Form</h3>
                  <p className="text-xs text-slate-500">Fill out this form to get instant callback and batch fee details.</p>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  Quick Response
                </span>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-in fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">Inquiry Sent Successfully!</h4>
                  <p className="text-xs text-slate-600 max-w-md mx-auto">
                    Thank you, <strong>{formData.name}</strong>! We have redirected your inquiry to Er. Neeraj Sir on WhatsApp. You can also directly call us at <strong>{ACADEMY_INFO.displayPhone}</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-white border border-emerald-300 text-emerald-800 text-xs font-bold rounded-xl shadow-sm hover:bg-emerald-100 transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Student Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Student Full Name <span className="text-blue-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm transition-all outline-none"
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Contact Mobile Number <span className="text-blue-600">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 9634436904"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm transition-all outline-none"
                    />
                  </div>

                  {/* Course Interested */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Select Batch / Course <span className="text-blue-600">*</span>
                    </label>
                    <select
                      value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm transition-all outline-none"
                    >
                      <option value="Class 11th Mathematics">Class 11th Mathematics (Foundation)</option>
                      <option value="Class 12th Mathematics">Class 12th Mathematics (Boards & Main)</option>
                      <option value="JEE Main & Advanced">JEE Main & Advanced Preparation</option>
                      <option value="UPSC NDA Defense Math">UPSC NDA Defense Mathematics</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Message / Questions (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your target exam year or specific questions..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm transition-all outline-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-600/20 hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry & Connect on WhatsApp</span>
                  </button>

                  <p className="text-[11px] text-slate-500 text-center pt-1">
                    🔒 Your contact information is 100% confidential and only used for academy admissions.
                  </p>

                </form>
              )}

            </div>

            {/* FAQs Accordion Section */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Frequently Asked Questions</span>
              </h4>

              <div className="space-y-3">
                {FAQS.map((faq, index) => (
                  <div key={index} className="academy-card overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full p-4 text-left font-bold text-sm text-slate-900 flex items-center justify-between gap-3 hover:text-blue-600 transition-colors"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform ${
                          openFaq === index ? 'rotate-180 text-blue-600' : ''
                        }`}
                      />
                    </button>
                    {openFaq === index && (
                      <div className="px-4 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/50">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
