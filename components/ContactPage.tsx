import React, { useState } from 'react';
import { FoundationLogo, Menu, Search, ArrowRight, ChevronUp, Instagram, Youtube, Twitter, Linkedin, Send, MapPin, Target, Users } from './Icons';
import { ViewState } from '../types';

interface ContactPageProps {
  onNavigate: (view: ViewState) => void;
}

const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Consulta General',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      alert("¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.");
      setIsSubmitting(false);
      setFormData({ name: '', email: '', topic: 'Consulta General', message: '' });
    }, 1500);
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
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.TEACHERS); }} className="hover:text-mcf-blue transition-colors relative group">
              Voluntarios
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(ViewState.ABOUT); }} className="hover:text-mcf-blue transition-colors relative group">
              Nosotros
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mcf-blue transition-all group-hover:w-full"></span>
            </a>
            <a href="#" className="text-mcf-blue relative group">
              Contacto
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-mcf-blue transition-all"></span>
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
                  Contáctanos
              </h1>
              <p className="text-xl md:text-2xl font-light text-gray-600 max-w-3xl leading-relaxed">
                  ¿Tienes dudas o quieres colaborar? Estamos aquí para ayudarte.
              </p>
           </div>
        </section>

        {/* Contact Content */}
        <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                {/* Left Side: Info */}
                <div className="space-y-12">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-medium">Hablemos</h2>
                        <p className="text-lg text-gray-600 font-light leading-relaxed">
                            Ya seas un vecino que quiere traer el programa a su barrio, un alcalde interesado en una alianza, o un joven que quiere ser voluntario, queremos escucharte.
                        </p>
                        <p className="text-lg text-gray-600 font-light leading-relaxed">
                            Completa el formulario y un coordinador territorial se pondrá en contacto contigo a la brevedad.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <div className="flex gap-4">
                            <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-blue-600">
                                <Users size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1">Vecinos y Dirigentes</h3>
                                <p className="text-gray-500 font-light">¿Quieres que la fundación vaya a tu sede social?</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-blue-600">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1">Municipios (DIDECO)</h3>
                                <p className="text-gray-500 font-light">Convenios para implementar "Barrio Seguro" en tu comuna.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-blue-600">
                                <Target size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1">Empresas (RSE)</h3>
                                <p className="text-gray-500 font-light">Donación de equipamiento y alianzas estratégicas.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="bg-gray-50 p-8 md:p-10 rounded-3xl border border-gray-100">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-bold text-gray-700 uppercase tracking-wide">Nombre</label>
                                <input 
                                    type="text" 
                                    id="name" 
                                    name="name" 
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="Juan Pérez"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-bold text-gray-700 uppercase tracking-wide">Email</label>
                                <input 
                                    type="email" 
                                    id="email" 
                                    name="email" 
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="juan@ejemplo.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="topic" className="text-sm font-bold text-gray-700 uppercase tracking-wide">Asunto</label>
                            <div className="relative">
                                <select 
                                    id="topic" 
                                    name="topic" 
                                    value={formData.topic}
                                    onChange={handleChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none bg-white cursor-pointer"
                                >
                                    <option>Consulta General</option>
                                    <option>Solicitud Vecinal (Sede)</option>
                                    <option>Convenio Municipal</option>
                                    <option>Donación Empresa (RSE)</option>
                                    <option>Voluntariado</option>
                                </select>
                                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-500">
                                    <ChevronUp className="rotate-180" size={20} />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-bold text-gray-700 uppercase tracking-wide">Mensaje</label>
                            <textarea 
                                id="message" 
                                name="message" 
                                required
                                value={formData.message}
                                onChange={handleChange}
                                rows={5}
                                className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                                placeholder="Cuéntanos cómo podemos ayudarte..."
                            ></textarea>
                        </div>

                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="w-full bg-[#0071CE] text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition-colors shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                        >
                            {isSubmitting ? 'Enviando...' : (
                                <>
                                    Enviar Mensaje <Send size={18} />
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>

        {/* FAQ CTA */}
        <section className="bg-[#1A1A1A] text-white py-24 px-6 md:px-12 text-center">
             <div className="max-w-2xl mx-auto space-y-8">
                 <h2 className="text-3xl md:text-4xl font-medium">¿Preguntas Rápidas?</h2>
                 <p className="text-lg text-gray-400 font-light">
                     Revisa nuestra sección de preguntas frecuentes para saber más sobre los programas y requisitos.
                 </p>
                 <button 
                    onClick={() => onNavigate(ViewState.LANDING)}
                    className="bg-white text-[#1A1A1A] px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors"
                 >
                     Ver FAQ
                 </button>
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
                  <a href="#" className="text-white font-bold cursor-default">Contacto</a>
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

export default ContactPage;