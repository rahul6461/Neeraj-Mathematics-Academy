export interface Course {
  id: string;
  title: string;
  subtitle: string;
  targetAudience: string;
  duration: string;
  features: string[];
  batchTiming: string;
  badge: string;
  description: string;
  iconName: string;
  syllabusHighlights: string[];
}

export interface Achiever {
  id: string;
  name: string;
  achievement: string;
  exam: string;
  year: string;
  image: string;
  quote?: string;
  score: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  course: string;
  content: string;
  rating: number;
  image: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface InquiryFormData {
  name: string;
  phone: string;
  course: string;
  message: string;
}
