export type CourseCategory = 
  | 'Digital Marketing'
  | 'Influencer'
  | 'Streamer'
  | 'Business Analyst'
  | 'Data Scientist'
  | 'Startup'
  | 'Remote Work';

export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: CourseCategory;
  price: number; // 0 for free
  imageUrl: string;
  instructor: string;
  duration: string;
  level: 'Pemula' | 'Menengah' | 'Ahli';
  rating: number;
  students?: number;
  syllabus?: string[];
}
