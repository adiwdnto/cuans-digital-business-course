import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, User, BarChart3, Users, CheckCircle2, ArrowLeft, ShieldCheck, Zap } from 'lucide-react';
import { COURSES } from '../data/courses';

export const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = COURSES.find(c => c.id === id);

  if (!course) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Kursus tidak ditemukan</h2>
        <Link to="/courses" className="text-brand-blue hover:underline mt-4 inline-block">Kembali ke semua kursus</Link>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    if (price === 0) return 'GRATIS';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleEnroll = () => {
    if (course.price > 0) {
      navigate(`/payment/${course.id}`);
    } else {
      // For free course, just show a simple alert or mock enrollment
      alert('Selamat! Anda telah terdaftar di kursus ' + course.title);
      navigate('/courses');
    }
  };

  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-slate-500 hover:text-brand-blue mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Kembali
        </button>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100"
            >
              <span className="px-3 py-1 bg-brand-light text-brand-blue text-xs font-bold rounded-full mb-4 inline-block">
                {course.category}
              </span>
              <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">{course.title}</h1>
              
              <div className="flex flex-wrap gap-6 mb-8 text-sm text-slate-500">
                <div className="flex items-center">
                  <Star className="w-5 h-5 text-amber-400 mr-2 fill-current" />
                  <span className="font-bold text-slate-700">{course.rating}</span>
                  <span className="ml-1">Rating</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-5 h-5 text-brand-blue mr-2" />
                  <span className="font-bold text-slate-700">{course.students?.toLocaleString('id-ID')}</span>
                  <span className="ml-1">Siswa Terdaftar</span>
                </div>
                <div className="flex items-center">
                  <BarChart3 className="w-5 h-5 text-brand-blue mr-2" />
                  <span className="font-bold text-slate-700">{course.level}</span>
                </div>
              </div>

              <div className="aspect-video rounded-2xl overflow-hidden mb-10">
                <img 
                  src={course.imageUrl} 
                  alt={course.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Tentang Kursus</h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {course.longDescription || course.description}
                </p>

                <h2 className="text-2xl font-bold text-slate-900 mb-6">Kurikulum Pembelajaran</h2>
                <div className="space-y-4">
                  {course.syllabus?.map((item, index) => (
                    <div key={index} className="flex items-start p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="w-8 h-8 rounded-full bg-brand-blue text-white flex items-center justify-center font-bold text-sm shrink-0 mr-4">
                        {index + 1}
                      </div>
                      <span className="font-medium text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar / CTA */}
          <div className="lg:w-96">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100 sticky top-32"
            >
              <div className="mb-8">
                <span className="text-sm text-slate-500 block mb-2">Harga Kursus</span>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-slate-900">{formatPrice(course.price)}</span>
                </div>
              </div>

              <button 
                onClick={handleEnroll}
                className="w-full btn-primary py-4 mb-6 text-lg"
              >
                {course.price === 0 ? 'Daftar Sekarang' : 'Beli Sekarang'}
              </button>

              <div className="space-y-4 mb-8">
                <div className="flex items-center text-sm text-slate-600">
                  <Clock className="w-5 h-5 mr-3 text-brand-blue" />
                  <span>Total durasi: {course.duration}</span>
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <Zap className="w-5 h-5 mr-3 text-brand-blue" />
                  <span>Akses selamanya</span>
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <ShieldCheck className="w-5 h-5 mr-3 text-brand-blue" />
                  <span>Sertifikat penyelesaian</span>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-50 text-center">
                <p className="text-sm text-slate-500 mb-2">Punya pertanyaan?</p>
                <a href="#" className="font-bold text-brand-blue hover:underline">Hubungi Mentor</a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
