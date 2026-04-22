import React from 'react';
import { Rocket, Camera, Share2, Globe, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 text-white font-bold text-2xl mb-6">
              <Rocket className="w-8 h-8 text-brand-blue" />
              <span>Cuans</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Platform edukasi digital terbaik di Indonesia. Kami membantu Anda menguasai skill masa depan untuk membangun karir dan bisnis impian.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Menu Utama</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-brand-blue transition-colors">Home</Link></li>
              <li><Link to="/courses" className="hover:text-brand-blue transition-colors">Courses</Link></li>
              <li><Link to="/about" className="hover:text-brand-blue transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Kategori</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/courses" className="hover:text-brand-blue transition-colors">Digital Marketing</Link></li>
              <li><Link to="/courses" className="hover:text-brand-blue transition-colors">Startup</Link></li>
              <li><Link to="/courses" className="hover:text-brand-blue transition-colors">Data Science</Link></li>
              <li><Link to="/courses" className="hover:text-brand-blue transition-colors">Remote Work</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Hubungi Kami</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-blue transition-colors">
                <Camera className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-blue transition-colors">
                <Share2 className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-blue transition-colors">
                <Globe className="w-5 h-5 text-white" />
              </a>
            </div>
            <p className="text-xs">Email: support@cuans.id</p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Cuans Indonesia. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
