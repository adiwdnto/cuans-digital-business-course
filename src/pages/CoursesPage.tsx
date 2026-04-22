import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { COURSES } from '../data/courses';
import { CourseCard } from '../components/ui/CourseCard';
import { CourseCategory } from '../types';

export const CoursesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | 'All'>('All');
  const [selectedPriceType, setSelectedPriceType] = useState<'All' | 'Free' | 'Paid'>('All');

  const categories: (CourseCategory | 'All')[] = [
    'All',
    'Digital Marketing',
    'Influencer',
    'Streamer',
    'Business Analyst',
    'Data Scientist',
    'Startup',
    'Remote Work'
  ];

  const filteredCourses = useMemo(() => {
    return COURSES.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           course.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
      const matchesPrice = selectedPriceType === 'All' || 
                          (selectedPriceType === 'Free' ? course.price === 0 : course.price > 0);
      
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchTerm, selectedCategory, selectedPriceType]);

  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header content */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Eksplor Pengetahuan</h1>
          <p className="text-slate-600">Temukan kursus yang tepat untuk mengakselerasi karir Anda.</p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-10">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari kursus (contoh: SEO, Python...)"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center space-x-2 px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl">
                <SlidersHorizontal className="w-4 h-4 text-slate-500" />
                <select 
                  className="bg-transparent border-none focus:ring-0 text-sm font-medium text-slate-700"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as any)}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat === 'All' ? 'Semua Kategori' : cat}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-2 px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl">
                <Filter className="w-4 h-4 text-slate-500" />
                <select 
                  className="bg-transparent border-none focus:ring-0 text-sm font-medium text-slate-700"
                  value={selectedPriceType}
                  onChange={(e) => setSelectedPriceType(e.target.value as any)}
                >
                  <option value="All">Semua Tipe</option>
                  <option value="Free">Gratis</option>
                  <option value="Paid">Berbayar</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Course Count */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-bold text-slate-800">
            Menampilkan <span className="text-brand-blue">{filteredCourses.length}</span> Kursus
          </h2>
        </div>

        {/* Course Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredCourses.map((course) => (
                <motion.div
                  key={course.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <CourseCard course={course} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Tidak Ditemukan</h3>
            <p className="text-slate-500">Coba ubah kata kunci atau filter pencarian Anda.</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedPriceType('All');
              }}
              className="mt-6 text-brand-blue font-bold hover:underline"
            >
              Reset Semua Filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
