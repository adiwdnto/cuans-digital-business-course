import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, ShieldCheck, Zap, Users, Globe } from 'lucide-react';
import { COURSES } from '../data/courses';
import { CourseCard } from '../components/ui/CourseCard';
import { Link } from 'react-router-dom';

export const Home = () => {
  const featuredCourses = COURSES.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-brand-light/50 rounded-l-[100px] hidden lg:block" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 text-center lg:text-left"
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-brand-light text-brand-blue text-sm font-semibold rounded-full mb-6">
                <Zap className="w-4 h-4" />
                <span>Edisi 2024 Telah Dibuka</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                Belajar Skill Digital Untuk Masa Depan <span className="text-brand-blue">Cuan</span> Anda
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0">
                Akses ratusan kursus berkualitas dari praktisi industri. Mulai dari Digital Marketing hingga Data Science, semua ada di sini.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link to="/courses" className="btn-primary flex items-center group">
                  Mulai Belajar 
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="btn-outline flex items-center">
                  <PlayCircle className="w-5 h-5 mr-2" />
                  Lihat Demo
                </button>
              </div>
              
              <div className="mt-12 flex items-center justify-center lg:justify-start space-x-8 text-slate-400">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-slate-900">10k+</span>
                  <span className="text-xs">Siswa Aktif</span>
                </div>
                <div className="w-px h-8 bg-slate-200" />
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-slate-900">50+</span>
                  <span className="text-xs">Mentor Ahli</span>
                </div>
                <div className="w-px h-8 bg-slate-200" />
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-slate-900">4.9/5</span>
                  <span className="text-xs">Rating Kursus</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1 relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&q=80&w=1200" 
                  alt="Belajar Digital di Rumah"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-blue/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-blue/20 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Kenapa Memilih Cuans?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Kami memberikan pengalaman belajar terbaik dengan kurikulum yang selaras dengan industri saat ini.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: <ShieldCheck className="w-8 h-8 text-brand-blue" />, 
                title: "Lisensi Resmi", 
                desc: "Sertifikat yang diakui oleh berbagai perusahaan ternama di Indonesia." 
              },
              { 
                icon: <Users className="w-8 h-8 text-brand-blue" />, 
                title: "Komunitas Aktif", 
                desc: "Bergabung dengan ribuan pelajar lainnya untuk networking dan diskusi." 
              },
              { 
                icon: <Globe className="w-8 h-8 text-brand-blue" />, 
                title: "Akses Selamanya", 
                desc: "Beli sekali, akses materi kapan saja tanpa biaya langganan tambahan." 
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm"
              >
                <div className="mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Kursus Terpopuler</h2>
              <p className="text-slate-600">Pilihan terbaik untuk memulai karir digital Anda.</p>
            </div>
            <Link to="/courses" className="text-brand-blue font-bold flex items-center hover:underline">
              Lihat Semua Kursus
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-blue rounded-[40px] px-8 py-16 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
            
            <h2 className="text-4xl font-bold mb-6">Siap Untuk Naik Level?</h2>
            <p className="text-brand-light/80 max-w-xl mx-auto mb-10">
              Jangan tunda masa depan Anda. Bergabunglah dengan ribuan siswa lainnya sekarang juga.
            </p>
            <Link to="/courses" className="inline-flex items-center px-8 py-4 bg-white text-brand-blue font-bold rounded-2xl transition-transform hover:scale-105">
              Daftar Sekarang
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
