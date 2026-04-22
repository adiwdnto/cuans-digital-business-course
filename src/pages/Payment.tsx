import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Wallet, Landmark, Phone, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { COURSES } from '../data/courses';

export const Payment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);
  
  const course = COURSES.find(c => c.id === id);

  if (!course) return null;

  const handlePayment = () => {
    if (!selectedMethod) return;
    
    setIsProcessing(true);
    // Simulate payment delay
    setTimeout(() => {
      setIsProcessing(false);
      setIsDone(true);
      setTimeout(() => {
        navigate('/courses');
      }, 3000);
    }, 2000);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (isDone) {
    return (
      <div className="pt-32 pb-20 flex flex-col items-center justify-center min-h-[80vh]">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Pembayaran Berhasil!</h2>
          <p className="text-slate-600 mb-8">Selamat, Anda sekarang memiliki akses penuh ke <strong>{course.title}</strong>.</p>
          <p className="text-sm text-slate-400 font-mono">Redirecting to courses...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-slate-500 hover:text-brand-blue mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Kembali
        </button>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Methods */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Pilih Metode Pembayaran</h1>
            
            <div className="space-y-4">
              {[
                { id: 'va', name: 'Virtual Account', icon: <Landmark className="w-6 h-6" />, desc: 'BCA, Mandiri, BNI, BRI' },
                { id: 'credit', name: 'Kartu Kredit / Debit', icon: <CreditCard className="w-6 h-6" />, desc: 'Visa, Mastercard, JCB' },
                { id: 'ewallet', name: 'E-Wallet', icon: <Wallet className="w-6 h-6" />, desc: 'GoPay, ShopeePay, OVO, Dana' },
                { id: 'qris', name: 'QRIS', icon: <Phone className="w-6 h-6" />, desc: 'Scan via aplikasi mobile banking' },
              ].map((method) => (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`w-full flex items-center p-6 rounded-2xl border-2 transition-all ${
                    selectedMethod === method.id 
                    ? 'border-brand-blue bg-brand-light/20 shadow-sm' 
                    : 'border-white bg-white hover:border-slate-200'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-6 ${
                    selectedMethod === method.id ? 'bg-brand-blue text-white' : 'bg-slate-50 text-slate-400'
                  }`}>
                    {method.icon}
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-slate-800">{method.name}</h3>
                    <p className="text-sm text-slate-500">{method.desc}</p>
                  </div>
                  <div className={`ml-auto w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedMethod === method.id ? 'border-brand-blue bg-brand-blue' : 'border-slate-200'
                  }`}>
                    {selectedMethod === method.id && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="lg:w-96">
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100 sticky top-32">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Ringkasan Pesanan</h2>
              
              <div className="flex gap-4 mb-8">
                <img src={course.imageUrl} alt={course.title} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-sm text-slate-800 line-clamp-1">{course.title}</h4>
                  <p className="text-xs text-slate-500">{course.instructor}</p>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-50 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Harga Kursus</span>
                  <span className="font-medium text-slate-800">{formatPrice(course.price)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Biaya Layanan</span>
                  <span className="font-medium text-slate-800">{formatPrice(2500)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-slate-50 pt-4">
                  <span className="text-slate-900">Total</span>
                  <span className="text-brand-blue">{formatPrice(course.price + 2500)}</span>
                </div>
              </div>

              <button 
                onClick={handlePayment}
                disabled={!selectedMethod || isProcessing}
                className="w-full btn-primary py-4 disabled:bg-slate-200 disabled:text-slate-400 transition-colors"
              >
                {isProcessing ? 'Memproses...' : 'Bayar Sekarang'}
              </button>

              <div className="mt-6 flex items-center justify-center text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 mr-2" />
                Pembayaran yang aman & terenskripsi
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
