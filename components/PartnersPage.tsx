import React from 'react';
import { FoundationLogo, Menu, Search, ArrowRight, ChevronUp, Instagram, Youtube, Twitter, Linkedin, Zap, TrendingUp, Bot, Star, Target, Users, Shield } from './Icons';
import { ViewState } from '../types';

interface PartnersPageProps {
  onNavigate: (view: ViewState) => void;
}

const PartnersPage: React.FC<PartnersPageProps> = ({ onNavigate }) => {
  const handleNavClick = (view: ViewState, hash?: string) => {
    onNavigate(view);
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleNotImplemented = (feature: string) => {
    alert(`${feature} estará disponible próximamente.`);
  };

  // Mock data for partners
  const partners = [
    { name: "Microsoft Chile", color: "#00A4EF" },
    { name: "Google Chile", color: "#4285F4" },
    { name: "Banco Estado", color: "#0530ad" },
    { name: "Falabella", color: "#76B900" },
    { name: "Entel", color: "#0068B5" },
    { name: "Copec", color: "#E30613" },
    { name: "Cencosud", color: "#007DB8" },
    { name: "WOM", color: "#5F259F" },
  ];

  return (
    <div className="bg-white text-[#1A1A1A] font-sans overflow-x-hidden animate-in fade-in duration-500">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 bg-white z-50 h-[80px] flex items-center border-b border-gray-100/50 shadow-sm">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="cursor-pointer" onClick={() => handleNavClick(ViewState.LANDING, 'home')}>
            <FoundationLogo />
          </div>
          
          <nav className="hidden xl:flex items-center gap-10 text-[11px] font-bold tracking-[0.15em] uppercase text-gray-900">
            <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick(ViewState.LANDING, 'home'); }} className="hover:text-mcf-blue transition-colors relative group">Inicio</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.STUDENTS); }} className="hover:text-mcf-blue transition-colors relative group">
              Programas
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.HOST_COMPANIES); }} className="hover:text-mcf-blue transition-colors relative group">
              Municipios
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
            </a>
            <a href="#" className="text-mcf-blue relative group">
              Empresas
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-mcf-blue transition-all"></span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.TEACHERS); }} className="hover:text-mcf-blue transition-colors relative group">
              Voluntarios
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.ABOUT); }} className="hover:text-mcf-blue transition-colors relative group">
              Nosotros
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.CONTACT); }} className="hover:text-mcf-blue transition-colors relative group">
              Contacto
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
            </a>
            
            <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
               <Search onClick={() => handleNotImplemented('Búsqueda')} className="w-4 h-4 cursor-pointer hover:text-mcf-blue transition-colors" />
            </div>
          </nav>

          <button onClick={() => handleNotImplemented('Menú Móvil')} className="xl:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <main className="pt-[80px]">
        {/* Page Hero */}
        <section className="bg-gray-50 py-20 px-6 md:px-12 border-b border-gray-200">
           <div className="max-w-[1440px] mx-auto">
              <h1 className="text-5xl md:text-7xl font-medium tracking-tight text-[#1A1A1A] mb-8">
                  Empresas y RSE
              </h1>
              <p className="text-xl md:text-2xl font-light text-gray-600 max-w-3xl leading-relaxed">
                  Convierta sus laptops en desuso en oportunidades de futuro. Únase a nuestra red de impacto social.
              </p>
           </div>
        </section>

        {/* Intro Section */}
        <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                    <h2 className="text-3xl md:text-4xl font-medium leading-tight">
                        La mejor inversión es el capital humano de Chile.
                    </h2>
                    <div className="space-y-6 text-gray-600 text-lg font-light leading-relaxed">
                        <p>
                            Las empresas renuevan su parque tecnológico constantemente. Para ustedes es hardware antiguo; para una sede social, es la puerta de entrada al mundo digital.
                        </p>
                        <p>
                            En Fundación Estoy Contigo gestionamos la logística, el borrado seguro de datos y la instalación de estos equipos en comunidades vulnerables, entregando certificados de donación y reportes de impacto tangibles para sus memorias de RSE.
                        </p>
                    </div>
                </div>
                <div className="bg-gray-100 rounded-2xl p-12 flex items-center justify-center h-[350px]">
                   <div className="text-center space-y-4">
                       <span className="text-6xl font-bold text-mcf-blue block">+500</span>
                       <span className="text-xl text-gray-600 font-medium uppercase tracking-widest">Equipos Recuperados</span>
                   </div>
                </div>
            </div>
        </section>

        {/* Partners Grid */}
        <section className="bg-white pb-24 px-6 md:px-12">
            <div className="max-w-[1440px] mx-auto">
                <h3 className="text-center text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-16">Empresas que ya confiaron</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-12 items-center justify-items-center">
                    {partners.map((partner, i) => (
                        <div key={i} className="w-full flex items-center justify-center p-6 h-32 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-105 border border-transparent hover:border-gray-100 hover:shadow-lg rounded-xl">
                            <span className="text-xl font-bold font-sans tracking-tight" style={{ color: 'inherit' }}>{partner.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* How Partners Contribute */}
        <section className="bg-[#1A1A1A] text-white py-24 px-6 md:px-12">
            <div className="max-w-[1440px] mx-auto">
                <h2 className="text-4xl md:text-5xl font-medium mb-16 tracking-tight text-center">Formas de Colaborar</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                     <div className="bg-white/10 border border-white/10 p-10 rounded-3xl hover:bg-white/15 transition-colors">
                        <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 mb-6">
                            <Zap size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Donación de Hardware</h3>
                        <p className="text-gray-400 font-light leading-relaxed">Entréguenos sus notebooks, tablets o proyectores dados de baja. Nosotros nos encargamos del reacondicionamiento y distribución.</p>
                     </div>
                     <div className="bg-white/10 border border-white/10 p-10 rounded-3xl hover:bg-white/15 transition-colors">
                        <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400 mb-6">
                            <Users size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Voluntariado Corporativo</h3>
                        <p className="text-gray-400 font-light leading-relaxed">Organice jornadas donde sus colaboradores sean los mentores digitales por un día. Una experiencia de teambuilding con propósito real.</p>
                     </div>
                     <div className="bg-white/10 border border-white/10 p-10 rounded-3xl hover:bg-white/15 transition-colors">
                        <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 mb-6">
                            <Star size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Apadrina una Sede</h3>
                        <p className="text-gray-400 font-light leading-relaxed">Financie la habilitación completa de un "Nodo Digital" en un barrio vulnerable. Incluye placa de reconocimiento: "Espacio habilitado por [Su Empresa]".</p>
                     </div>
                </div>
            </div>
        </section>

        {/* Benefits for Company */}
        <section className="py-24 px-6 md:px-12 bg-gray-50">
            <div className="max-w-[1440px] mx-auto">
                <h2 className="text-4xl font-medium mb-12 text-center">Beneficios para su Empresa</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex gap-4 items-start">
                        <div className="bg-green-100 p-2 rounded-full text-green-600 mt-1"><Shield size={20}/></div>
                        <div>
                            <h4 className="font-bold text-lg">Certificado de Donación</h4>
                            <p className="text-gray-600">Documentación tributaria válida para beneficios fiscales por donaciones culturales o sociales.</p>
                        </div>
                    </div>
                    <div className="flex gap-4 items-start">
                        <div className="bg-blue-100 p-2 rounded-full text-blue-600 mt-1"><Target size={20}/></div>
                        <div>
                            <h4 className="font-bold text-lg">Reporte de Impacto</h4>
                            <p className="text-gray-600">Entregamos un informe semestral con fotos, testimonios y métricas de uso de los equipos donados.</p>
                        </div>
                    </div>
                    <div className="flex gap-4 items-start">
                        <div className="bg-purple-100 p-2 rounded-full text-purple-600 mt-1"><TrendingUp size={20}/></div>
                        <div>
                            <h4 className="font-bold text-lg">Reputación Corporativa</h4>
                            <p className="text-gray-600">Asociación de marca con tecnología, educación y superación de la pobreza.</p>
                        </div>
                    </div>
                    <div className="flex gap-4 items-start">
                        <div className="bg-yellow-100 p-2 rounded-full text-yellow-600 mt-1"><Zap size={20}/></div>
                        <div>
                            <h4 className="font-bold text-lg">Economía Circular</h4>
                            <p className="text-gray-600">Extensión de la vida útil de sus activos tecnológicos, reduciendo la basura electrónica.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 md:px-12 bg-[#F3F4F6] text-center">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-medium mb-8 text-[#1A1A1A]">Hablemos de Impacto</h2>
                <p className="text-xl text-gray-600 font-light mb-12 leading-relaxed">
                    Ayúdenos a bridge la brecha digital. Contacte a nuestro equipo de Alianzas Corporativas hoy mismo.
                </p>
                <div className="flex flex-col md:flex-row gap-6 justify-center">
                    <button onClick={() => onNavigate(ViewState.CONTACT)} className="bg-[#0071CE] text-white px-10 py-5 rounded-full font-bold hover:bg-[#005bb5] transition-colors text-lg shadow-xl shadow-blue-900/10">
                        Contactar Equipo RSE
                    </button>
                </div>
            </div>
        </section>

      </main>

      {/* Footer (Replicated) */}
      <footer className="bg-[#111111] text-white py-20 px-6 border-t border-gray-800">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between gap-16">
           <div className="space-y-8 max-w-xs">
              <div className="bg-white inline-block p-3 rounded cursor-pointer" onClick={() => handleNavClick(ViewState.LANDING, 'home')}>
                <FoundationLogo />
              </div>
              <div className="flex gap-6">
                <Instagram size={24} className="text-gray-400 hover:text-white cursor-pointer transition-colors" onClick={() => handleNotImplemented('Instagram')} />
                <Youtube size={24} className="text-gray-400 hover:text-white cursor-pointer transition-colors" onClick={() => handleNotImplemented('Youtube')} />
                <Twitter size={24} className="text-gray-400 hover:text-white cursor-pointer transition-colors" onClick={() => handleNotImplemented('Twitter')} />
                <Linkedin size={24} className="text-gray-400 hover:text-white cursor-pointer transition-colors" onClick={() => handleNotImplemented('LinkedIn')} />
              </div>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-6 text-sm text-gray-400 font-medium">
              <div className="flex flex-col gap-4">
                  <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick(ViewState.LANDING, 'home'); }} className="hover:text-white transition-colors">Inicio</a>
                  <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.ABOUT); }} className="hover:text-white transition-colors">Nosotros</a>
                  <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.ABOUT); }} className="hover:text-white transition-colors">Equipo</a>
              </div>
              <div className="flex flex-col gap-4">
                  <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.STUDENTS); }} className="hover:text-white transition-colors">Programas</a>
                  <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick(ViewState.LANDING, 'testimonials'); }} className="hover:text-white transition-colors">Impacto</a>
              </div>
              <div className="flex flex-col gap-4">
                  <a href="#" className="hover:text-white transition-colors">Blog</a>
                  <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.CONTACT); }} className="hover:text-white transition-colors">Boletín</a>
              </div>
              <div className="flex flex-col gap-4">
                  <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.CONTACT); }} className="hover:text-white transition-colors">Contacto</a>
                  <a href="#" className="hover:text-white transition-colors">Privacidad</a>
              </div>
           </div>
        </div>
        
        <div className="max-w-[1440px] mx-auto mt-20 pt-8 border-t border-gray-800 text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
           <p>© 2025 Fundación Estoy Contigo. Tecnología que une, futuro que incluye.</p>
           <div className="flex gap-6">
             <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.TEACHERS); }} className="hover:text-white transition-colors">Red de Voluntarios</a>
           </div>
        </div>
      </footer>
      
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-8 right-8 bg-[#0071CE] text-white p-3 rounded-full shadow-2xl hover:bg-blue-600 transition-colors z-40 hover:-translate-y-1">
        <ChevronUp size={24} />
      </button>
    </div>
  );
};

export default PartnersPage;