import React from 'react';
import { FoundationLogo, Menu, Search, ArrowRight, ChevronUp, Instagram, Youtube, Twitter, Linkedin, Star, Zap, Bot, User, TrendingUp, Target, Shield, BookOpen } from './Icons';
import { ViewState } from '../types';

interface StudentsPageProps {
  onNavigate: (view: ViewState) => void;
}

const StudentsPage: React.FC<StudentsPageProps> = ({ onNavigate }) => {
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
      {/* Navigation (Replicated for consistency) */}
      <header className="fixed top-0 left-0 right-0 bg-white z-50 h-[80px] flex items-center border-b border-gray-100/50 shadow-sm">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="cursor-pointer" onClick={() => handleNavClick(ViewState.LANDING, 'home')}>
            <FoundationLogo />
          </div>
          
          <nav className="hidden xl:flex items-center gap-10 text-[11px] font-bold tracking-[0.15em] uppercase text-gray-900">
            <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick(ViewState.LANDING, 'home'); }} className="hover:text-mcf-blue transition-colors relative group">Inicio</a>
            <a href="#" className="text-mcf-blue relative group">
              Programas
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-mcf-blue transition-all"></span>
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
                  Nuestros Programas
              </h1>
              <p className="text-xl md:text-2xl font-light text-gray-600 max-w-3xl leading-relaxed">
                  Tres ejes claros para atacar problemas reales: Seguridad, Educación y Cohesión. Diseñados para implementarse en cualquier sede social de Chile.
              </p>
           </div>
        </section>

        {/* 1. Seguridad */}
        <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto border-b border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                <div className="space-y-8">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-2">
                        <Shield className="w-8 h-8"/>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-medium leading-tight text-[#1A1A1A]">
                        🛡️ PILAR 1: "Barrio Alerta / Escudo Digital"
                    </h2>
                    <div className="space-y-6 text-gray-600 text-lg font-light leading-relaxed">
                        <p className="bg-blue-50 text-blue-800 py-1 px-3 rounded-full text-sm inline-block font-bold">Público: Adultos mayores, Dueñas de casa</p>
                        <p>
                            El crimen ha evolucionado y las estafas son cada vez más digitales. Los delincuentes usan IA para clonar voces y engañar a los abuelos. Nuestro programa enseña defensa personal digital.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex gap-3">
                                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs mt-1">1</div>
                                <span><strong>Detección de Fraude:</strong> Cómo identificar audios clonados, imágenes falsas y mensajes de phishing bancario.</span>
                            </li>
                            <li className="flex gap-3">
                                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs mt-1">2</div>
                                <span><strong>Blindaje de WhatsApp:</strong> Configuración práctica de la verificación en dos pasos para evitar el robo de cuentas.</span>
                            </li>
                            <li className="flex gap-3">
                                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs mt-1">3</div>
                                <span><strong>Protocolo "Santo y Seña":</strong> Creación de claves familiares secretas para verificar emergencias reales vs. estafas.</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]">
                     {/* Image: Elderly lady using phone */}
                     <img 
                        src="https://images.unsplash.com/photo-1516733968668-dbdce39c4651?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80" 
                        alt="Adultos mayores aprendiendo seguridad digital" 
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </section>

        {/* 2. Educación */}
        <section className="bg-[#1A1A1A] text-white py-24 px-6 md:px-12 border-b border-gray-800">
            <div className="max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1 relative rounded-2xl overflow-hidden shadow-2xl h-[400px]">
                        {/* Image: Students using technology (School Uniform look) */}
                        <img 
                            src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1744&q=80" 
                            alt="Estudiantes usando tecnología" 
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="order-1 lg:order-2 space-y-8">
                        <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center text-blue-400 mb-2">
                            <Zap className="w-8 h-8"/>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-medium leading-tight">
                            🎓 PILAR 2: "Semillero de Talentos"
                        </h2>
                        <div className="space-y-6 text-gray-300 text-lg font-light leading-relaxed">
                            <p className="bg-white/10 text-white py-1 px-3 rounded-full text-sm inline-block font-bold">Público: Niños y Adolescentes</p>
                            <p>
                                La Inteligencia Artificial no viene a reemplazar su inteligencia, viene a potenciarla. Convertimos a la IA en un tutor privado gratuito para cada niño del barrio.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs mt-1">1</div>
                                    <span><strong>Tutor Personalizado:</strong> Uso ético de ChatGPT para explicar materias difíciles, desde matemáticas hasta historia.</span>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs mt-1">2</div>
                                    <span><strong>Habilidades del Futuro:</strong> Edición básica, pensamiento lógico y cómo hacer las preguntas correctas (Prompt Engineering).</span>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs mt-1">3</div>
                                    <span><strong>Pensamiento Crítico:</strong> Aprender que la IA también se equivoca y cómo verificar información.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* 3. Cohesión */}
        <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                <div className="space-y-8">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-2">
                        <Target className="w-8 h-8"/>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-medium leading-tight text-[#1A1A1A]">
                        🤝 PILAR 3: "Conecta tu Barrio"
                    </h2>
                    <div className="space-y-6 text-gray-600 text-lg font-light leading-relaxed">
                        <p className="bg-purple-50 text-purple-800 py-1 px-3 rounded-full text-sm inline-block font-bold">Público: Emprendedores, Vecinos</p>
                        <p>
                            Un barrio conectado es un barrio seguro y próspero. Usamos la tecnología para potenciar la economía local y la ayuda mutua.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex gap-3">
                                <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs mt-1">1</div>
                                <span><strong>Pymes Digitales:</strong> Taller para almacenes y oficios. Creación de logos, redacción de avisos para redes sociales y organización de inventario simple.</span>
                            </li>
                            <li className="flex gap-3">
                                <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs mt-1">2</div>
                                <span><strong>Trueque de Habilidades:</strong> Plataformas simples (grupos organizados) para ofrecer servicios dentro de la comunidad (gasfitería, costura, clases).</span>
                            </li>
                            <li className="flex gap-3">
                                <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs mt-1">3</div>
                                <span><strong>Redes Vecinales:</strong> Uso responsable de grupos de WhatsApp para seguridad y convivencia.</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]">
                     {/* Image: Local Feria/Market scene */}
                     <img 
                        src="https://images.unsplash.com/photo-1528747045269-390fe33c19f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1932&q=80" 
                        alt="Vecinos colaborando en feria local" 
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </section>

        {/* Detailed Syllabus / Methodology */}
        <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-blue-50 rounded-3xl">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-medium mb-4">Ejemplo Práctico: Taller "Escudo Digital"</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">Nuestros talleres duran 90 minutos y son 100% prácticos. Así se ve una sesión típica:</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
                    <span className="text-blue-500 font-bold text-sm uppercase tracking-widest mb-2 block">Módulo 1 (30 min)</span>
                    <h3 className="text-xl font-bold mb-4 text-gray-900">Entendiendo al "Loro"</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Explicamos qué es la IA con analogías simples (un loro que repite). Mostramos en vivo cómo se puede clonar una voz o crear una imagen falsa para quitar el miedo y aumentar la alerta.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
                    <span className="text-blue-500 font-bold text-sm uppercase tracking-widest mb-2 block">Módulo 2 (30 min)</span>
                    <h3 className="text-xl font-bold mb-4 text-gray-900">Prevención Activa</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Analizamos casos reales de estafas en Chile. Enseñamos a detectar las señales de alerta y creamos en conjunto el "Santo y Seña" familiar para emergencias.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
                    <span className="text-blue-500 font-bold text-sm uppercase tracking-widest mb-2 block">Módulo 3 (30 min)</span>
                    <h3 className="text-xl font-bold mb-4 text-gray-900">Manos a la Obra</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Sacamos el celular. Los voluntarios ayudan uno a uno a los vecinos a configurar la verificación en 2 pasos de WhatsApp y bloquear números spam en vivo.</p>
                </div>
            </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 md:px-12 bg-[#0071CE] text-white text-center mt-12">
            <div className="max-w-3xl mx-auto space-y-8">
                <h2 className="text-4xl md:text-5xl font-medium">¿Listo para transformar tu comunidad?</h2>
                <p className="text-xl text-blue-100 font-light">
                    Súmate a los miles de vecinos que ya están aprendiendo a usar la tecnología a su favor.
                </p>
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <button onClick={() => onNavigate(ViewState.CONTACT)} className="bg-white text-[#0071CE] px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors">
                        Solicitar Programa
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

export default StudentsPage;