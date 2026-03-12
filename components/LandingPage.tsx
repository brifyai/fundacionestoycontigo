import React from 'react';
import { FoundationLogo, Menu, Search, ArrowRight, ChevronUp, Star, Instagram, Youtube, Twitter, Linkedin, Users, Zap, Target, MapPin, Shield, FileText } from './Icons';
import { ViewState } from '../types';

interface LandingPageProps {
  onNavigate: (view: ViewState) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubscribe = () => {
    alert("¡Gracias por suscribirte a nuestro boletín!");
  };

  const handleNotImplemented = (feature: string) => {
    alert(`${feature} estará disponible próximamente.`);
  };

  return (
    <div id="home" className="bg-white text-[#1A1A1A] font-sans overflow-x-hidden animate-in fade-in duration-500">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 bg-white z-50 h-[80px] flex items-center border-b border-gray-100/50 shadow-sm transition-all duration-300">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="cursor-pointer" onClick={() => scrollToSection('home')}>
            <FoundationLogo />
          </div>
          
          <nav className="hidden xl:flex items-center gap-10 text-[11px] font-bold tracking-[0.15em] uppercase text-gray-900">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="bg-black text-white px-5 py-2.5 rounded-full transition-transform hover:scale-105">Inicio</a>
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
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.ABOUT); }} className="hover:text-mcf-blue transition-colors relative group">
              Nosotros
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="hover:text-mcf-blue transition-colors relative group">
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
        {/* Hero Section */}
        <section className="py-12 md:py-20 px-6 md:px-12 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-[#0071CE] rounded-[2rem] transform rotate-3 scale-[1.02] opacity-10 transition-transform group-hover:rotate-2"></div>
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl h-[400px] md:h-[550px]">
                {/* Image: Chilean neighborhood/community meeting */}
                <img 
                  src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=1687&q=80" 
                  alt="Comunidad reunida aprendiendo" 
                  className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
            
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-medium leading-[1.1] tracking-tight text-[#1A1A1A]">
                Tecnología que une,<br/> futuro que incluye.
              </h1>
              <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-lg font-light">
                La brecha digital hoy es una brecha de seguridad y oportunidades. Transformamos sedes sociales en puentes hacia el futuro.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => onNavigate(ViewState.PARTNERS)}
                  className="bg-[#0071CE] hover:bg-[#005bb5] text-white px-8 py-4 rounded-full font-semibold transition-all hover:shadow-lg inline-flex items-center gap-3 group"
                >
                  Súmate como Socio <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => onNavigate(ViewState.CONTACT)}
                  className="bg-transparent border border-gray-300 hover:bg-gray-50 text-[#1A1A1A] px-8 py-4 rounded-full font-semibold transition-all"
                >
                  Solicitar para mi Comuna
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-gray-900 text-white py-16 px-6">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-800">
                <div className="p-4">
                    <span className="block text-5xl font-bold text-[#0071CE] mb-2">+50</span>
                    <span className="text-gray-400 uppercase tracking-widest text-sm">Sedes Vecinales Activadas</span>
                </div>
                <div className="p-4">
                    <span className="block text-5xl font-bold text-[#0071CE] mb-2">+1.200</span>
                    <span className="text-gray-400 uppercase tracking-widest text-sm">Adultos Mayores Capacitados</span>
                </div>
                <div className="p-4">
                    <span className="block text-5xl font-bold text-[#0071CE] mb-2">100%</span>
                    <span className="text-gray-400 uppercase tracking-widest text-sm">Gratuidad para Vecinos</span>
                </div>
            </div>
        </section>

        {/* 3 Pillars Section */}
        <section id="pilares" className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-4">
              <h2 className="text-4xl md:text-6xl font-medium leading-[1.1] tracking-tight">Nuestros 3 Pilares</h2>
              <p className="mt-6 text-gray-500 text-lg font-light">
                No enseñamos tecnología por moda. Nuestra oferta de valor se divide en tres ejes claros para atacar problemas reales en los barrios de Chile.
              </p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-8 rounded-3xl hover:bg-blue-50 transition-colors group cursor-pointer border border-gray-100 shadow-sm" onClick={() => onNavigate(ViewState.STUDENTS)}>
                    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform shadow-sm">
                        <Shield className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-900">Seguridad</h3>
                    <p className="text-gray-600 font-light mb-4">"Barrio Alerta / Escudo Digital".</p>
                    <p className="text-sm text-gray-500">Protegemos a la comunidad de estafas telefónicas, clonación de voz con IA y blindamos el WhatsApp familiar.</p>
                </div>
                
                <div className="bg-gray-50 p-8 rounded-3xl hover:bg-green-50 transition-colors group cursor-pointer border border-gray-100 shadow-sm" onClick={() => onNavigate(ViewState.STUDENTS)}>
                    <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform shadow-sm">
                        <Zap size={28} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-900">Educación</h3>
                    <p className="text-gray-600 font-light mb-4">"Semillero de Talentos".</p>
                    <p className="text-sm text-gray-500">Transformamos la IA en un tutor personal para escolares, ayudando a nivelar la cancha educativa sin costo.</p>
                </div>

                <div className="bg-gray-50 p-8 rounded-3xl hover:bg-purple-50 transition-colors group cursor-pointer border border-gray-100 shadow-sm" onClick={() => onNavigate(ViewState.STUDENTS)}>
                    <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform shadow-sm">
                        <Users size={28} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-900">Cohesión</h3>
                    <p className="text-gray-600 font-light mb-4">"Conecta tu Barrio".</p>
                    <p className="text-sm text-gray-500">Digitalización exprés de Pymes de barrio y creación de redes de ayuda mutua vecinal.</p>
                </div>
            </div>
          </div>
        </section>

        {/* Marquee Banner */}
        <div className="bg-[#6B9AC4] overflow-hidden py-4 md:py-6 whitespace-nowrap relative transform -skew-y-1">
          <div className="animate-marquee inline-block">
            {[1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="text-2xl md:text-5xl font-medium text-white mx-4 tracking-tight">
                Tecnología que une, futuro que incluye <span className="mx-4 opacity-50">+</span>
              </span>
            ))}
          </div>
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marquee 20s linear infinite;
            }
          `}</style>
        </div>

        {/* Blog / News Section */}
        <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            <h2 className="text-4xl md:text-5xl font-medium mb-16 tracking-tight text-center">Novedades y Consejos</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="group cursor-pointer">
                    <div className="overflow-hidden rounded-2xl mb-6 h-64 relative">
                         {/* Image: Chilean Grandma */}
                        <img src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" alt="Ciberseguridad Adulto Mayor" />
                        <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">ALERTA</div>
                    </div>
                    <div className="space-y-3">
                        <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Seguridad</p>
                        <h3 className="text-2xl font-bold group-hover:text-[#0071CE] transition-colors">3 Estafas con IA que ya están en Chile</h3>
                        <p className="text-gray-600 font-light">Conoce el "Cuento del Tío 2.0" y cómo la clonación de voz está afectando a familias en todo el país.</p>
                        <span className="inline-flex items-center text-[#0071CE] font-bold text-sm mt-2">Leer más <ArrowRight size={14} className="ml-1" /></span>
                    </div>
                </div>

                <div className="group cursor-pointer">
                    <div className="overflow-hidden rounded-2xl mb-6 h-64 relative">
                        {/* Image: Mom and kid studying */}
                        <img src="https://images.unsplash.com/photo-1587554801471-37976a256db0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" alt="Educación" />
                        <div className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">EDUCACIÓN</div>
                    </div>
                    <div className="space-y-3">
                        <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Familia</p>
                        <h3 className="text-2xl font-bold group-hover:text-[#0071CE] transition-colors">Cómo usar ChatGPT para ayudar a tu hijo con la tarea</h3>
                        <p className="text-gray-600 font-light">Guía práctica para padres: convierte la IA en un tutor de matemáticas y no en una máquina de hacer trampa.</p>
                        <span className="inline-flex items-center text-[#0071CE] font-bold text-sm mt-2">Leer más <ArrowRight size={14} className="ml-1" /></span>
                    </div>
                </div>

                <div className="group cursor-pointer">
                    <div className="overflow-hidden rounded-2xl mb-6 h-64 relative">
                        {/* Image: Chilean Fruit Market / Feria */}
                        <img src="https://images.unsplash.com/photo-1525909002-1b05e0c869d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" alt="Pymes" />
                        <div className="absolute top-4 left-4 bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full">EMPRENDIMIENTO</div>
                    </div>
                    <div className="space-y-3">
                        <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Pymes</p>
                        <h3 className="text-2xl font-bold group-hover:text-[#0071CE] transition-colors">Digitaliza tu pyme de barrio en 2 horas</h3>
                        <p className="text-gray-600 font-light">Herramientas gratuitas para crear logos, redactar posts de Instagram y organizar tu inventario con el celular.</p>
                        <span className="inline-flex items-center text-[#0071CE] font-bold text-sm mt-2">Leer más <ArrowRight size={14} className="ml-1" /></span>
                    </div>
                </div>
            </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-gray-50">
          <h2 className="text-4xl md:text-5xl font-medium mb-20 tracking-tight text-center">Preguntas Frecuentes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { id: '01', title: '¿Es gratis?', desc: 'Sí, 100%. Gracias a nuestros socios y alianzas estratégicas con empresas y municipios, todos nuestros programas son gratuitos para la comunidad.' },
              { id: '02', title: '¿Regalan PCs?', desc: 'No regalamos equipos individuales. Instalamos capacidades comunitarias compartidas (laboratorios) en las sedes sociales para que todos los vecinos puedan usarlos.' },
              { id: '03', title: '¿Necesito saber computación?', desc: 'No, nuestros cursos parten desde cero absoluto. Hablamos en "chileno", no en "tech". La paciencia es nuestra principal virtud.' }
            ].map((step, i) => (
              <div key={i} className="flex flex-col gap-6 group">
                <div className="text-8xl font-light font-outline-2 tracking-tighter transition-all duration-500 group-hover:text-gray-200 text-[#0071CE]/10" style={{ WebkitTextStroke: '1px #0071CE', color: 'transparent' }}>
                    {step.id}
                </div>
                <div className="space-y-4 -mt-8">
                   <h3 className="font-bold text-2xl leading-tight text-gray-900">{step.title}</h3>
                   <p className="text-base text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quote Section - Styled like the original */}
        <section className="py-12 px-6">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl p-10 md:p-16 relative border border-gray-100 shadow-xl">
                 {/* Blue quote icon decoration */}
                 <div className="absolute -top-6 left-10 md:left-16 bg-[#0071CE] w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-xl shadow-lg">
                    <span className="text-white text-4xl font-serif">"</span>
                 </div>
                 
                 <div className="mt-4 md:mt-0">
                    <p className="text-xl md:text-3xl font-medium leading-relaxed text-[#1A1A1A] mb-8">
                        El futuro no puede depender del código postal. No enseñamos IA por moda; la enseñamos para que una emprendedora venda más, para que un estudiante sueñe más alto y para que un abuelo se sienta seguro al contestar el teléfono.
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="h-0.5 w-8 bg-gray-400"></div>
                        <p className="text-gray-900 font-bold uppercase tracking-wider text-sm">Manifiesto Fundación Estoy Contigo</p>
                    </div>
                 </div>
            </div>
        </section>

        {/* Testimonials (STUDENTS) */}
        <section id="testimonials" className="bg-[#FAFAFA] py-24 px-6 md:px-12">
          <div className="max-w-[1440px] mx-auto">
            <div className="text-center mb-20">
              <div className="flex justify-center gap-1 text-[#FDB913] mb-6">
                 {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" strokeWidth={0} size={24} />)}
              </div>
              <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-[#1A1A1A]">
                Impacto <span className="text-[#FDB913] relative inline-block">
                    Real
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#FDB913] opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                        <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                    </svg>
                </span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Sra. Marta (La Pintana)", text: "Yo le tenía miedo al WhatsApp, pensaba que me iban a robar la pensión. Ahora sé bloquear los números raros y hablar con mi nieta.", color: "bg-white" },
                { name: "Juan (Emprendedor)", text: "Con la IA pude hacer el logo de mi panadería y escribir mejores avisos para Facebook. Vendí más este mes que en todo el año pasado.", color: "bg-blue-50" },
                { name: "Camila (Estudiante)", text: "El profe me explicó cómo usar ChatGPT para estudiar historia, no para copiar. Ahora entiendo mejor la materia y me saco mejores notas.", color: "bg-white" },
                { name: "Don Pedro (Dirigente)", text: "Lo mejor fue ver la sede llena de nuevo. Hace tiempo no nos juntábamos a aprender algo nuevo todos los vecinos.", color: "bg-white" }
              ].map((t, i) => (
                <div key={i} className={`${t.color} p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}>
                   <h4 className="font-bold mb-3 text-lg">{t.name}</h4>
                   <div className="flex gap-0.5 text-[#FDB913] mb-4">
                     {[1,2,3,4,5].map(s => <Star key={s} fill="currentColor" strokeWidth={0} size={14} />)}
                   </div>
                   <p className="text-sm text-gray-600 leading-relaxed font-medium">"{t.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Footer with Background Image style (CONTACT) */}
        <section id="contact" className="relative bg-[#002B49] text-white overflow-hidden">
          <div className="absolute inset-0 z-0">
             {/* Chilean landscape/city abstract background - Santiago Andes View */}
             <img src="https://images.unsplash.com/photo-1533036499878-831e53c489c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80" className="w-full h-full object-cover opacity-20 mix-blend-overlay" alt="Santiago de Chile y Cordillera" />
             <div className="absolute inset-0 bg-gradient-to-r from-[#002B49] via-[#002B49]/90 to-transparent"></div>
          </div>
          
          <div className="relative z-10 py-24 px-6 md:px-12 max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-medium leading-[1.1] mb-6 tracking-tight">
                ¿Hacemos un piloto en su comuna?
              </h2>
              <p className="text-2xl font-light text-blue-200 mb-12">
                No venimos a vender, venimos a restaurar la comunidad.
              </p>
              <div className="space-y-6 text-base text-gray-300 max-w-xl font-light leading-relaxed">
                <p>Nuestros barrios viven una triple crisis: inseguridad, rezago educativo y soledad. Fundación Estoy Contigo ataca las tres con una herramienta: Inteligencia Artificial.</p>
                <p>Ofrecemos el piloto "Barrio Seguro" para validar el modelo en su territorio. Contacte con nuestro equipo de coordinación territorial hoy mismo.</p>
              </div>
            </div>
            
            <div className="flex flex-col gap-6 items-start md:items-end">
              <div className="bg-white/5 backdrop-blur-md p-8 md:p-10 rounded-3xl border border-white/10 max-w-md w-full shadow-2xl">
                <p className="mb-8 text-sm md:text-base leading-relaxed font-light text-gray-200">
                    Mantente conectado con nosotros en redes sociales o únete a nuestra lista de correo para saber cuándo llegaremos a tu barrio.
                </p>
                <button 
                    onClick={handleSubscribe}
                    className="bg-[#8BB8E8] text-[#1A1A1A] w-full py-4 rounded-full font-bold hover:bg-[#7aa2cc] transition-colors flex justify-center items-center gap-2 text-sm uppercase tracking-wide"
                >
                  Suscribirse al Boletín <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#111111] text-white py-20 px-6 border-t border-gray-800">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between gap-16">
           <div className="space-y-8 max-w-xs">
              <div className="bg-white inline-block p-3 rounded cursor-pointer" onClick={() => scrollToSection('home')}>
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
                  <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="hover:text-white transition-colors">Inicio</a>
                  <a href="#about" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.ABOUT); }} className="hover:text-white transition-colors">Nosotros</a>
                  <a href="#about" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.ABOUT); }} className="hover:text-white transition-colors">Equipo</a>
              </div>
              <div className="flex flex-col gap-4">
                  <a href="#apply" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.STUDENTS); }} className="hover:text-white transition-colors">Programas</a>
                  <a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }} className="hover:text-white transition-colors">Impacto</a>
              </div>
              <div className="flex flex-col gap-4">
                  <a href="#" onClick={(e) => { e.preventDefault(); handleNotImplemented('Blog'); }} className="hover:text-white transition-colors">Blog</a>
                  <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="hover:text-white transition-colors">Boletín</a>
              </div>
              <div className="flex flex-col gap-4">
                  <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="hover:text-white transition-colors">Contacto</a>
                  <a href="#" onClick={(e) => { e.preventDefault(); handleNotImplemented('Política de Privacidad'); }} className="hover:text-white transition-colors">Privacidad</a>
              </div>
           </div>
        </div>
        
        <div className="max-w-[1440px] mx-auto mt-20 pt-8 border-t border-gray-800 text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
           <p>© 2025 Fundación Estoy Contigo. Tecnología que une, futuro que incluye.</p>
           <div className="flex gap-6">
             <a href="#apply" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.TEACHERS); }} className="hover:text-white transition-colors">Red de Voluntarios</a>
           </div>
        </div>
      </footer>

      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-8 right-8 bg-[#0071CE] text-white p-3 rounded-full shadow-2xl hover:bg-blue-600 transition-colors z-40 hover:-translate-y-1">
        <ChevronUp size={24} />
      </button>
    </div>
  );
};

export default LandingPage;