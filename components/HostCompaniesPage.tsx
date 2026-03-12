import React from 'react';
import { FoundationLogo, Menu, Search, ArrowRight, ChevronUp, Instagram, Youtube, Twitter, Linkedin, MapPin, Shield, Users, Target, FileText, CheckCircle } from './Icons';
import { ViewState } from '../types';

interface HostCompaniesPageProps {
  onNavigate: (view: ViewState) => void;
}

const HostCompaniesPage: React.FC<HostCompaniesPageProps> = ({ onNavigate }) => {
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
            <a href="#" className="text-mcf-blue relative group">
              Municipios
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-mcf-blue transition-all"></span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.PARTNERS); }} className="hover:text-mcf-blue transition-colors relative group">
              Empresas
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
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
                  Municipios y Gestión Territorial
              </h1>
              <p className="text-xl md:text-2xl font-light text-gray-600 max-w-3xl leading-relaxed">
                  Llevamos la innovación a las sedes vecinales de su comuna sin costo inicial. Transformamos sus espacios en centros de seguridad y educación digital.
              </p>
           </div>
        </section>

        {/* The Pitch for DIDECO/Mayors */}
        <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            <div className="max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-medium mb-8 leading-tight">
                    ¿Por qué firmar un convenio con Fundación Estoy Contigo?
                </h2>
                <div className="space-y-6 text-gray-600 text-lg font-light leading-relaxed">
                    <p>
                        Alcalde/sa, Directores de DIDECO: Nuestros barrios viven una triple crisis: inseguridad, rezago educativo y soledad. Nosotros atacamos las tres con una herramienta: <strong>Inteligencia Artificial Práctica</strong>.
                    </p>
                    <p>
                        No venimos a vender servicios. Venimos a instalar capacidades. Al facilitarnos el acceso a las sedes sociales y ayudarnos con la convocatoria, nosotros desplegamos laboratorios móviles, voluntarios y metodología probada.
                    </p>
                </div>
            </div>
        </section>

        {/* Benefits Grid */}
        <section className="bg-white pb-24 px-6 md:px-12">
            <div className="max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
                        <Shield className="w-10 h-10 text-blue-600 mb-4" />
                        <h3 className="text-xl font-bold mb-3">Apoyo al Plan de Seguridad</h3>
                        <p className="text-gray-600 text-sm">Nuestro programa "Barrio Alerta" complementa las estrategias de seguridad comunal, educando a los vecinos para prevenir delitos digitales que Carabineros no puede patrullar.</p>
                    </div>
                    <div className="bg-green-50 p-8 rounded-2xl border border-green-100">
                        <Users className="w-10 h-10 text-green-600 mb-4" />
                        <h3 className="text-xl font-bold mb-3">Actividad para Adulto Mayor</h3>
                        <p className="text-gray-600 text-sm">Vitalizamos los Clubes de Adulto Mayor con talleres que realmente les sirven (WhatsApp, trámites online, videollamadas), reduciendo la soledad y el aislamiento.</p>
                    </div>
                    <div className="bg-purple-50 p-8 rounded-2xl border border-purple-100">
                        <Target className="w-10 h-10 text-purple-600 mb-4" />
                        <h3 className="text-xl font-bold mb-3">Fomento Productivo</h3>
                        <p className="text-gray-600 text-sm">Apoyamos a la OMIL y Fomento Productivo digitalizando a los microemprendedores del barrio, enseñándoles a vender más usando herramientas gratuitas de IA.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* How it Works / Pilot */}
        <section className="bg-[#F3F4F6] py-24 px-6 md:px-12">
            <div className="max-w-[1440px] mx-auto">
                <h2 className="text-4xl md:text-5xl font-medium mb-16 tracking-tight text-center">Pasos para el Convenio</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                     <div className="relative">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 mb-6 shadow-sm font-bold text-xl border border-gray-200">1</div>
                        <h3 className="text-lg font-bold mb-2">Reunión de Diagnóstico</h3>
                        <p className="text-gray-600 text-sm">Nos reunimos con DIDECO para identificar los barrios prioritarios.</p>
                     </div>
                     <div className="relative">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 mb-6 shadow-sm font-bold text-xl border border-gray-200">2</div>
                        <h3 className="text-lg font-bold mb-2">Piloto "Barrio Seguro"</h3>
                        <p className="text-gray-600 text-sm">Realizamos un primer taller demostrativo en una sede emblemática para validar el interés.</p>
                     </div>
                     <div className="relative">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 mb-6 shadow-sm font-bold text-xl border border-gray-200">3</div>
                        <h3 className="text-lg font-bold mb-2">Firma de Convenio</h3>
                        <p className="text-gray-600 text-sm">Formalizamos la alianza para el uso de espacios y apoyo logístico.</p>
                     </div>
                     <div className="relative">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 mb-6 shadow-sm font-bold text-xl border border-gray-200">4</div>
                        <h3 className="text-lg font-bold mb-2">Despliegue Territorial</h3>
                        <p className="text-gray-600 text-sm">Iniciamos el ciclo de talleres rotativos en las distintas unidades vecinales.</p>
                     </div>
                </div>
            </div>
        </section>

        {/* Requirements */}
        <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-white">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl font-medium mb-8">¿Qué necesita poner el Municipio?</h2>
                <ul className="text-left space-y-4 inline-block">
                    <li className="flex items-center gap-3">
                        <CheckCircle className="text-green-500 w-6 h-6 flex-shrink-0" />
                        <span className="text-lg text-gray-700">Disponibilidad de Sedes Sociales con electricidad básica.</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircle className="text-green-500 w-6 h-6 flex-shrink-0" />
                        <span className="text-lg text-gray-700">Apoyo en la difusión y convocatoria a través de Juntas de Vecinos.</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircle className="text-green-500 w-6 h-6 flex-shrink-0" />
                        <span className="text-lg text-gray-700">Coordinador municipal de enlace (contraparte técnica).</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircle className="text-green-500 w-6 h-6 flex-shrink-0" />
                        <span className="text-lg text-gray-700"><strong>NO se requiere traspaso de fondos municipales directos para el piloto.</strong></span>
                    </li>
                </ul>
            </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 md:px-12 bg-[#1A1A1A] text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[#0071CE] opacity-10 transform skew-x-12"></div>
            <div className="max-w-4xl mx-auto text-center relative z-10">
                <h2 className="text-4xl md:text-6xl font-medium mb-8">Llevemos el futuro a su comuna</h2>
                <p className="text-xl md:text-2xl text-gray-400 font-light mb-12 leading-relaxed">
                    Estamos agendando reuniones con municipalidades para el periodo 2025. Asegure su cupo para el piloto.
                </p>
                <div className="flex flex-col md:flex-row gap-6 justify-center">
                    <button onClick={() => onNavigate(ViewState.CONTACT)} className="bg-[#0071CE] text-white px-10 py-5 rounded-full font-bold hover:bg-[#005bb5] transition-colors text-lg">
                        Solicitar Reunión DIDECO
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

export default HostCompaniesPage;