import React from 'react';
import { FoundationLogo, Menu, Search, ArrowRight, ChevronUp, Instagram, Youtube, Twitter, Linkedin, Users, Star, Zap, Target, MapPin, BookOpen } from './Icons';
import { ViewState } from '../types';

interface AboutPageProps {
  onNavigate: (view: ViewState) => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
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

  const team = [
    { name: "Directorio", role: "Liderazgo Estratégico" },
    { name: "Coordinadores", role: "Gestión Territorial" },
    { name: "Voluntarios", role: "Facilitadores en Terreno" },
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
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.PARTNERS); }} className="hover:text-mcf-blue transition-colors relative group">
              Empresas
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.TEACHERS); }} className="hover:text-mcf-blue transition-colors relative group">
              Voluntarios
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
            </a>
            <a href="#" className="text-mcf-blue relative group">
              Nosotros
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-mcf-blue transition-all"></span>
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
                  Quiénes Somos
              </h1>
              <p className="text-xl md:text-2xl font-light text-gray-600 max-w-3xl leading-relaxed">
                  "Tecnología que une, futuro que incluye."
              </p>
           </div>
        </section>

        {/* History / The Problem */}
        <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                    <h2 className="text-3xl md:text-4xl font-medium leading-tight">
                        La Brecha Invisible
                    </h2>
                    <div className="space-y-6 text-gray-600 text-lg font-light leading-relaxed">
                        <p>
                            En Chile, la digitalización avanza rápido, pero deja a muchos atrás. No es solo un problema de tener internet o un celular; es un problema de saber usarlo para mejorar la calidad de vida.
                        </p>
                        <p>
                            Vimos cómo nuestros adultos mayores eran vulnerables a estafas cada vez más sofisticadas. Vimos a dueñas de casa con emprendimientos increíbles que no sabían vender online. Vimos a estudiantes con talento que usaban la tecnología solo para redes sociales y no para crear.
                        </p>
                        <p>
                            Así nació <strong>Fundación Estoy Contigo</strong>: para convertir la tecnología en una herramienta de protección, educación y progreso comunitario.
                        </p>
                    </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]">
                     {/* Image: Diverse Chilean community context - Community work */}
                     <img 
                        src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80" 
                        alt="Equipo de trabajo colaborativo" 
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-gray-50 py-24 px-6 md:px-12">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                <div>
                    <h2 className="text-3xl font-medium mb-6">Nuestra Misión</h2>
                    <p className="text-lg text-gray-600 font-light leading-relaxed mb-8">
                        Democratizar el acceso a la Inteligencia Artificial en las comunidades vulnerables de Chile, proporcionando herramientas tecnológicas y educación práctica para fortalecer la seguridad barrial, potenciar la educación escolar y reconstruir el tejido social.
                    </p>
                    <div className="flex flex-col gap-4">
                        <div className="bg-white p-4 rounded-xl flex items-center gap-3 border border-gray-100 shadow-sm">
                            <Users className="text-blue-600 w-6 h-6" />
                            <span className="font-bold text-sm text-gray-800">Inclusión Radical: Hablamos "en humano".</span>
                        </div>
                         <div className="bg-white p-4 rounded-xl flex items-center gap-3 border border-gray-100 shadow-sm">
                            <Zap className="text-blue-600 w-6 h-6" />
                            <span className="font-bold text-sm text-gray-800">Seguridad Ante Todo: Proteger a la familia.</span>
                        </div>
                    </div>
                </div>
                <div>
                     <h2 className="text-3xl font-medium mb-6">Nuestra Visión</h2>
                     <p className="text-lg text-gray-600 font-light leading-relaxed mb-8">
                        Un Chile donde cada sede vecinal sea un nodo de innovación, donde la tecnología proteja a las familias y nivele las oportunidades, sin importar el código postal.
                     </p>
                     <div className="flex flex-col gap-4">
                        <div className="bg-white p-4 rounded-xl flex items-center gap-3 border border-gray-100 shadow-sm">
                            <Target className="text-gray-600 w-6 h-6" />
                            <span className="font-bold text-sm text-gray-800">Co-Construcción: Trabajamos CON la Junta de Vecinos.</span>
                        </div>
                         <div className="bg-white p-4 rounded-xl flex items-center gap-3 border border-gray-100 shadow-sm">
                            <Star className="text-gray-600 w-6 h-6" />
                            <span className="font-bold text-sm text-gray-800">Transparencia: Cuentas claras e impacto medible.</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Operational Model */}
        <section className="bg-[#1A1A1A] text-white py-24 px-6 md:px-12 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-1/2 h-full bg-[#0071CE] opacity-10 transform skew-x-12 translate-x-20"></div>
             <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                 <div className="order-2 lg:order-1">
                     <h2 className="text-4xl md:text-5xl font-medium mb-8">Modelo Operativo</h2>
                     <h3 className="text-xl text-blue-400 font-bold uppercase tracking-wider mb-6">Descentralizado y Territorial</h3>
                     <div className="space-y-6 text-gray-300 font-light text-lg leading-relaxed">
                        <p>
                            No gastamos en oficinas lujosas en barrios financieros. Nuestro modelo es eficiente y va directo al problema.
                        </p>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <div className="bg-blue-600/20 p-2 rounded-lg h-fit">
                                    <MapPin className="text-blue-400" />
                                </div>
                                <div>
                                    <strong className="block text-white text-lg">El Nodo</strong>
                                    <span className="text-gray-400">Operamos instalando laboratorios móviles o fijos directamente en Sedes Sociales y Juntas de Vecinos. La sede se transforma en el aula.</span>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="bg-blue-600/20 p-2 rounded-lg h-fit">
                                    <Target className="text-blue-400" />
                                </div>
                                <div>
                                    <strong className="block text-white text-lg">La Alianza</strong>
                                    <span className="text-gray-400">Firmamos convenios con Municipios (DIDECO) para el acceso al territorio y con Empresas para la donación de hardware (RSE).</span>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="bg-blue-600/20 p-2 rounded-lg h-fit">
                                    <BookOpen className="text-blue-400" />
                                </div>
                                <div>
                                    <strong className="block text-white text-lg">El Método</strong>
                                    <span className="text-gray-400">Talleres prácticos, cortos y al grano. Aprender haciendo, en tu mismo barrio y con tus vecinos.</span>
                                </div>
                            </li>
                        </ul>
                     </div>
                 </div>
                 <div className="order-1 lg:order-2 relative">
                    <div className="aspect-[4/3] bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
                         {/* Symbolic image of connection */}
                         <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-gray-800 to-gray-900">
                            <Users size={80} className="text-blue-500 mb-6" />
                            <h4 className="text-3xl font-bold text-white mb-2">Sede Social = Nodo Digital</h4>
                            <p className="text-gray-400 text-lg">Llevamos la tecnología a donde está la gente.</p>
                         </div>
                    </div>
                 </div>
             </div>
        </section>

        {/* Team Structure */}
        <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            <h2 className="text-4xl font-medium mb-16 text-center">Nuestro Equipo</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {team.map((member, i) => (
                    <div key={i} className="group text-center">
                        <div className="bg-gray-100 rounded-full w-48 h-48 mx-auto mb-6 flex items-center justify-center relative overflow-hidden group-hover:bg-blue-50 transition-colors border-4 border-white shadow-lg">
                             <Users size={64} className="text-gray-400 group-hover:text-blue-500 transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold mb-1 group-hover:text-blue-600 transition-colors">{member.name}</h3>
                        <p className="text-gray-500 font-medium">{member.role}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 md:px-12 bg-[#F3F4F6] text-center">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-medium mb-8 text-[#1A1A1A]">Sé parte del cambio</h2>
                <p className="text-xl text-gray-600 font-light mb-12 leading-relaxed">
                    Si eres un municipio, empresa o vecino interesado, hay un lugar para ti en nuestra misión.
                </p>
                <div className="flex flex-col md:flex-row gap-6 justify-center">
                    <button onClick={() => onNavigate(ViewState.CONTACT)} className="bg-[#0071CE] text-white px-10 py-5 rounded-full font-bold hover:bg-[#005bb5] transition-colors text-lg shadow-xl shadow-blue-900/10">
                        Contáctanos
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

export default AboutPage;