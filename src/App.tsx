import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsCounter } from './components/StatsCounter';
import { AboutSection } from './components/AboutSection';
import { CoursesSection } from './components/CoursesSection';
import { AchieversSection } from './components/AchieversSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { EnrollModal } from './components/EnrollModal';
import { CourseDetailModal } from './components/CourseDetailModal';
import { Course } from './types';

export default function App() {
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [enrollDefaultCourse, setEnrollDefaultCourse] = useState<string | undefined>(undefined);
  const [selectedCourseDetail, setSelectedCourseDetail] = useState<Course | null>(null);

  const handleOpenEnrollModal = (courseName?: string) => {
    setEnrollDefaultCourse(courseName);
    setEnrollModalOpen(true);
  };

  const handleSelectCourse = (course: Course) => {
    setSelectedCourseDetail(course);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-['Poppins',sans-serif] flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Navigation Bar */}
      <Navbar onOpenEnrollModal={handleOpenEnrollModal} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero onOpenEnrollModal={() => handleOpenEnrollModal()} />

        {/* 2. GSAP Animated Stats Counter */}
        <StatsCounter />

        {/* 3. About Section */}
        <AboutSection onOpenEnrollModal={() => handleOpenEnrollModal()} />

        {/* 4. Target Courses Section */}
        <CoursesSection
          onSelectCourse={handleSelectCourse}
          onOpenEnrollModal={handleOpenEnrollModal}
        />

        {/* 5. Proud Achievers Section */}
        <AchieversSection />

        {/* 6. Why Choose Us Section */}
        <WhyChooseUs onOpenEnrollModal={() => handleOpenEnrollModal()} />

        {/* 7. Student & Parent Testimonials */}
        <TestimonialsSection />

        {/* 8. Contact & Location Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppButton />

      {/* Modals */}
      <EnrollModal
        isOpen={enrollModalOpen}
        onClose={() => setEnrollModalOpen(false)}
        defaultCourse={enrollDefaultCourse}
      />

      <CourseDetailModal
        course={selectedCourseDetail}
        onClose={() => setSelectedCourseDetail(null)}
        onEnroll={(courseTitle) => {
          setSelectedCourseDetail(null);
          handleOpenEnrollModal(courseTitle);
        }}
      />
    </div>
  );
}
