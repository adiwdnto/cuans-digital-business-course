import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart, Award, CheckCircle2 } from 'lucide-react';

export const AboutUs = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="flex-1">
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">Misi Kami: Demokratisasi <span className="text-brand-blue">Edukasi Digital</span></h1>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Cuans lahir dari sebuah keresahan akan mahalnya biaya belajar digital skill di era modern. Kami percaya bahwa setiap anak muda Indonesia berhak memiliki kesempatan yang sama untuk sukses di dunia digital.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Didirikan pada tahun 2022, kami telah membantu lebih dari 10.000 siswa beralih karir dan membangun bisnis mereka sendiri dari nol.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-6 bg-brand-light rounded-2xl">
                <h4 className="text-3xl font-bold text-brand-blue mb-1">2022</h4>
                <p className="text-sm font-semibold text-slate-700">Tahun Berdiri</p>
              </div>
              <div className="p-6 bg-emerald-50 rounded-2xl">
                <h4 className="text-3xl font-bold text-emerald-600 mb-1">10k+</h4>
                <p className="text-sm font-semibold text-slate-700">Lulusan Sukses</p>
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="rounded-[40px] overflow-hidden shadow-2xl skew-y-2">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
                alt="Tim Cuans"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-brand-blue rounded-full flex items-center justify-center text-white text-center p-4 shadow-xl -rotate-12">
              <span className="text-sm font-bold">Trusted by Industry</span>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="py-20 border-t border-slate-100">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Nilai-Nilai Kami</h2>
            <p className="text-slate-600">Apa yang mendasari setiap langkah yang kami ambil.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                icon: <Target className="w-10 h-10 text-brand-blue" />, 
                title: "Inklusivitas", 
                desc: "Siapa pun, di mana pun, dapat mulai belajar tanpa batasan latar belakang pendidikan." 
              },
              { 
                icon: <Heart className="w-10 h-10 text-rose-500" />, 
                title: "Kualitas Utama", 
                desc: "Setiap materi disusun dengan teliti bersama para praktisi terbaik di bidangnya." 
              },
              { 
                icon: <Award className="w-10 h-10 text-amber-500" />, 
                title: "Hasil Nyata", 
                desc: "Kami tidak hanya mengajar teori, tapi fokus pada implementasi yang menghasilkan cuan." 
              }
            ].map((value, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6 transition-colors group-hover:bg-brand-light">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="py-20 bg-slate-900 rounded-[50px] px-8 lg:px-16 text-white text-center">
          <h2 className="text-3xl font-bold mb-6">Bersama Mentor Terbaik</h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-12">Belajar langsung dari mereka yang telah sukses membangun karir di perusahaan teknologi global.</p>
          
          <div className="flex flex-wrap justify-center gap-12">
            {[
              "Google", "Amazon", "Gojek", "Traveloka", "Shopee", "Meta"
            ].map((company) => (
              <div key={company} className="flex items-center space-x-2 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                <span className="text-xl font-bold tracking-widest uppercase">{company}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
