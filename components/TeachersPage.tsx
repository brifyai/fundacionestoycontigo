import React from 'react';
import { FoundationLogo, Menu, Search, ArrowRight, ChevronUp, Instagram, Youtube, Twitter, Linkedin, DollarSign, Zap, User, Star, BookOpen, Users, Target, Shield } from './Icons';
import { ViewState } from '../types';

interface TeachersPageProps {
  onNavigate: (view: ViewState) => void;
}

const TeachersPage: React.FC<TeachersPageProps> = ({ onNavigate }) => {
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
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.HOST_COMPANIES); }} className="hover:text-mcf-blue transition-colors relative group">
              Municipios
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.PARTNERS); }} className="hover:text-mcf-blue transition-colors relative group">
              Empresas
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
            </a>
            <a href="#" className="text-mcf-blue relative group">
              Voluntarios
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-mcf-blue transition-all"></span>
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
                  Red de Voluntarios
              </h1>
              <p className="text-xl md:text-2xl font-light text-gray-600 max-w-3xl leading-relaxed">
                  Únete como facilitador y ayúdanos a cerrar la brecha digital en tu comunidad. Tú pones el tiempo, nosotros ponemos las herramientas.
              </p>
           </div>
        </section>

        {/* Intro Section */}
        <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                <div className="space-y-8">
                    <h2 className="text-3xl md:text-4xl font-medium leading-tight">
                        Empodera a tus vecinos con conocimientos para el futuro.
                    </h2>
                    <div className="space-y-6 text-gray-600 text-lg font-light leading-relaxed">
                        <p>
                            La Fundación Estoy Contigo funciona gracias a la energía de sus voluntarios. Buscamos personas comprometidas que quieran ejecutar los talleres en las sedes sociales.
                        </p>
                        <p>
                            No necesitas ser ingeniero ni programador. Solo necesitas manejar la tecnología básica (uso de smartphones, WhatsApp, navegación web) y, lo más importante: tener paciencia y vocación de servicio.
                        </p>
                    </div>
                    
                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                        <h4 className="font-bold text-blue-800 mb-3">¿A quién buscamos?</h4>
                        <ul className="space-y-2 text-gray-700">
                            <li className="flex items-center gap-2"><span className="text-blue-500">✓</span> Estudiantes universitarios o técnicos.</li>
                            <li className="flex items-center gap-2"><span className="text-blue-500">✓</span> Profesionales jóvenes con conciencia social.</li>
                            <li className="flex items-center gap-2"><span className="text-blue-500">✓</span> Profesores jubilados que quieran seguir enseñando.</li>
                        </ul>
                    </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px]">
                     {/* Image: Young volunteer helping older person - Intergenerational */}
                     <img 
                        src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1748&q=80" 
                        alt="Voluntario enseñando a adulto mayor" 
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </section>

        {/* Decalogue Section */}
        <section className="bg-[#1A1A1A] text-white py-24 px-6 md:px-12">
            <div className="max-w-[1440px] mx-auto">
                <h2 className="text-4xl md:text-5xl font-medium mb-16 tracking-tight text-center">Decálogo del Voluntario</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        { icon: <Users className="w-8 h-8"/>, title: "Hablamos en Chileno", desc: "No usamos términos 'tech' complicados. Traducimos la tecnología a lenguaje humano y cotidiano." },
                        { icon: <Star className="w-8 h-8"/>, title: "Paciencia Infinita", desc: "La paciencia es nuestra moneda. Explicamos 10 veces si es necesario, siempre con una sonrisa." },
                        { icon: <Target className="w-8 h-8"/>, title: "Respeto Local", desc: "Respeto total al dirigente vecinal y su sede. Somos invitados en su casa." },
                        { icon: <Zap className="w-8 h-8"/>, title: "Autonomía", desc: "No tocamos el celular del usuario; le enseñamos a hacerlo para que aprendan haciendo." },
                        { icon: <Shield className="w-8 h-8"/>, title: "Seguridad y Ética", desc: "Jamás pedimos claves bancarias ni datos sensibles durante los talleres. Protegemos la privacidad." },
                        { icon: <BookOpen className="w-8 h-8"/>, title: "Protocolo", desc: "Seguimos fielmente el Syllabus y los materiales educativos de la Fundación." }
                    ].map((item, i) => (
                        <div key={i} className="bg-white/10 border border-white/10 p-8 rounded-2xl hover:bg-white/20 transition-colors">
                            <div className="bg-mcf-blue/20 w-16 h-16 rounded-full flex items-center justify-center text-mcf-blue mb-6">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                            <p className="text-gray-400 font-light leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Process Section */}
        <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            <h2 className="text-4xl font-medium mb-12 text-center">Proceso de Selección</h2>
            <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gray-200 z-0"></div>
                
                {[
                    { step: "1", title: "Postulación", desc: "Completa el formulario web." },
                    { step: "2", title: "Capacitación", desc: "Taller virtual de 2 horas sobre nuestra metodología." },
                    { step: "3", title: "Asignación", desc: "Te conectamos con una sede cercana a tu comuna." },
                    { step: "4", title: "Acción", desc: "¡Realizas tu primer taller acompañado de un coordinador!" }
                ].map((item, i) => (
                    <div key={i} className="relative z-10 flex flex-col items-center text-center max-w-xs mx-auto">
                        <div className="w-24 h-24 rounded-full bg-white border-4 border-[#0071CE] text-[#0071CE] flex items-center justify-center text-3xl font-bold mb-6 shadow-lg">
                            {item.step}
                        </div>
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-gray-500">{item.desc}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 md:px-12 bg-[#0071CE] text-white text-center">
            <div className="max-w-3xl mx-auto space-y-8">
                <h2 className="text-4xl md:text-5xl font-medium">Únete al Equipo</h2>
                <p className="text-xl text-blue-100 font-light">
                    Recibirás certificado de voluntariado y experiencia real en terreno.
                </p>
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <button onClick={() => onNavigate(ViewState.CONTACT)} className="bg-white text-[#0071CE] px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors">
                        Postular como Voluntario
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

export default TeachersPage;