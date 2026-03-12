import React from 'react';
import { Send, User, Bot, Menu, X, ArrowRight, Zap, TrendingUp, DollarSign, Search, ChevronRight, Star, Instagram, Youtube, Twitter, Linkedin, ChevronUp, MapPin, BookOpen, Users, Target, Shield, FileText, CheckCircle } from 'lucide-react';

export { Send, User, Bot, Menu, X, ArrowRight, Zap, TrendingUp, DollarSign, Search, ChevronRight, Star, Instagram, Youtube, Twitter, Linkedin, ChevronUp, MapPin, BookOpen, Users, Target, Shield, FileText, CheckCircle };

export const FoundationLogo = () => (
  <div className="flex items-center gap-2 text-black select-none">
    <div className="font-extrabold text-3xl tracking-tighter">AI</div>
    <div className="flex flex-col justify-center border-l-2 border-black pl-2 h-8">
      <span className="text-[10px] leading-none tracking-[0.2em] font-bold uppercase">Fundación</span>
      <span className="text-[10px] leading-none tracking-[0.2em] font-light uppercase mt-0.5">Estoy Contigo</span>
    </div>
  </div>
);

// Logo placeholders that mimic the real brand styles
export const LogoUWM = () => (
  <div className="font-bold text-2xl tracking-tighter text-[#00538C]">
    <span className="italic">UWM</span>
  </div>
);

export const LogoPerficient = () => (
  <div className="font-bold text-xl text-[#CE2029] uppercase tracking-wide">
    Perficient
  </div>
);

export const LogoInfosys = () => (
  <div className="font-medium text-xl text-[#007CC3]">
    Infosys
  </div>
);

export const LogoThoughtSpot = () => (
  <div className="flex items-center gap-1 font-bold text-xl text-gray-800">
    <div className="w-4 h-4 border-2 border-gray-800 rounded-sm transform rotate-45"></div>
    ThoughtSpot
  </div>
);

export const LogoAirLiquide = () => (
  <div className="font-bold text-xl text-[#E30613]">
    Air Liquide
  </div>
);