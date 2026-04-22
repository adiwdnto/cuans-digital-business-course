import React from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, User, BarChart3 } from 'lucide-react';
import { Course } from '../../types';

import { Link } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const formatPrice = (price: number) => {
    if (price === 0) return 'GRATIS';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm transition-shadow hover:shadow-xl group"
    >
      <Link to={`/course/${course.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={course.imageUrl}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-brand-blue text-xs font-bold rounded-full shadow-sm">
              {course.category}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-6">
        <Link to={`/course/${course.id}`}>
          <div className="flex items-center space-x-1 text-amber-400 mb-2">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-xs font-bold text-slate-600">{course.rating}</span>
          </div>

          <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-2 min-h-[3.5rem] hover:text-brand-blue transition-colors">
            {course.title}
          </h3>
        </Link>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-center text-slate-500 text-xs">
            <User className="w-4 h-4 mr-2" />
            <span>{course.instructor}</span>
          </div>
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center">
              <BarChart3 className="w-4 h-4 mr-2" />
              <span>{course.level}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
          <span className={course.price === 0 ? "text-emerald-600 font-bold" : "text-brand-blue font-bold"}>
            {formatPrice(course.price)}
          </span>
          <Link to={`/course/${course.id}`} className="text-xs font-bold text-brand-blue hover:underline">
            Daftar Sekarang
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
