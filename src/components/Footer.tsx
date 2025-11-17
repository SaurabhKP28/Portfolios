import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="flex items-center gap-2 text-white/80">
            <span>Made with</span>
            <Heart size={18} className="text-red-500 animate-pulse" fill="currentColor" />
            <span>by Saurabh</span>
          </div>

          <div className="text-white/60 text-sm">
            © {currentYear} Saurabh. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4 text-white/40 text-xs">
            <a href="#home" className="hover:text-white transition-colors duration-300">
              Home
            </a>
            <span>•</span>
            <a href="#about" className="hover:text-white transition-colors duration-300">
              About
            </a>
            <span>•</span>
            <a href="#projects" className="hover:text-white transition-colors duration-300">
              Projects
            </a>
            <span>•</span>
            <a href="#contact" className="hover:text-white transition-colors duration-300">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
