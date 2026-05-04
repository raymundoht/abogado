import React, { useState, useEffect } from 'react';
import logo from './assets/logo-despacho.png';
import abogadoFoto from './assets/foto de abogado.PNG';
import {
    Scale,
    Users,
    Gavel,
    ShieldCheck,
    CheckCircle,
    Phone,
    Mail,
    MapPin,
    Menu,
    X,
    Info,
    ChevronRight,
    GraduationCap,
    Briefcase,
    Home,
    Lock,
    HeartHandshake
} from 'lucide-react';

const App = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Manejar el cambio de estilo del navbar al hacer scroll
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Lógica del cursor personalizado
    useEffect(() => {
        const cursor = document.getElementById('custom-cursor');
        if (!cursor) return;

        const moveCursor = (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
        };

        const handleMouseOver = (e) => {
            if (e.target.closest('a') || e.target.closest('button')) {
                cursor.classList.add('cursor-active');
            }
        };

        const handleMouseOut = (e) => {
            if (e.target.closest('a') || e.target.closest('button')) {
                cursor.classList.remove('cursor-active');
            }
        };

        window.addEventListener('mousemove', moveCursor);
        document.addEventListener('mouseover', handleMouseOver);
        document.addEventListener('mouseout', handleMouseOut);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            document.removeEventListener('mouseover', handleMouseOver);
            document.removeEventListener('mouseout', handleMouseOut);
        };
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navLinks = [
        { name: 'Inicio', href: '#inicio' },
        { name: 'Quiénes Somos', href: '#nosotros' },
        { name: 'Especialidad', href: '#especialidad' },
        { name: 'Servicios', href: '#servicios' },
    ];

    return (
        <div className="min-h-screen bg-white text-gray-800 font-sans selection:bg-[#b5a489] selection:text-white">

            {/* Estilos Globales Personalizados */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap');
        
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
        
        .hero-section {
          background: linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.9)), url('https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80');
          background-size: cover;
          background-position: center;
        }

        .gold-gradient-text {
          background: linear-gradient(to right, #d4af37, #b5a489);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>

            {/* Navegación */}
            <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="h-10 sm:h-12 w-auto">
                            <img src={logo} alt="HA Despacho Legal" className="h-full w-auto object-contain" />
                        </div>
                        <div className="leading-tight text-white">
                            <span className="block font-bold text-lg tracking-widest uppercase">Despacho Legal</span>
                            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#b5a489]">Éxito y Seguridad</span>
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-[11px] uppercase tracking-[0.2em] font-medium text-white hover:text-[#b5a489] transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contacto"
                            className="bg-[#b5a489] text-white px-6 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-opacity-90 transition-all shadow-md"
                        >
                            Contacto
                        </a>
                    </div>

                    {/* Mobile Toggle */}
                    <button onClick={toggleMenu} className="lg:hidden text-white focus:outline-none">
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                {isMenuOpen && (
                    <div className="lg:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-t border-white/10 p-8 space-y-6 flex flex-col items-center animate-in fade-in slide-in-from-top-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="text-sm uppercase tracking-widest text-white hover:text-[#b5a489]"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contacto"
                            onClick={() => setIsMenuOpen(false)}
                            className="bg-[#b5a489] text-white px-10 py-3 rounded-full text-sm font-bold uppercase"
                        >
                            Contacto
                        </a>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <header id="inicio" className="relative min-h-screen hero-section flex items-center text-white rounded-br-[100px] md:rounded-br-[200px] overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center pt-20">
                    <div className="space-y-8 relative z-10">
                        <div className="inline-block px-4 py-1 border border-[#b5a489]/50 rounded-full text-[10px] uppercase tracking-[0.3em] text-[#b5a489] font-bold mb-2">
                            Desde 2017 en Chihuahua
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                            Justicia con <br />
                            <span className="text-[#b5a489] font-serif italic text-4xl md:text-6xl">Experiencia Judicial</span>
                        </h1>
                        <p className="text-gray-300 max-w-lg leading-relaxed text-lg italic border-l-2 border-[#b5a489]/30 pl-6">
                            "Representando con lealtad y bondad a personas y empresas, brindando seguridad en cada etapa del proceso."
                        </p>
                        <div className="flex flex-col sm:flex-row gap-5">
                            <a href="#nosotros" className="bg-[#b5a489] text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs text-center hover:scale-105 transition-all shadow-xl">
                                Conocer Trayectoria
                            </a>
                            <a href="tel:6143429682" className="border border-white/30 backdrop-blur-sm px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs text-center hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                                <Phone size={14} /> Asesoría Inmediata
                            </a>
                        </div>
                    </div>
                    <div className="hidden md:flex justify-center relative">
                        <div className="absolute -inset-10 border border-[#b5a489]/20 rounded-full animate-pulse"></div>
                        <Scale size={320} className="text-[#b5a489] opacity-15 rotate-12" strokeWidth={1} />
                    </div>
                </div>
            </header>

            {/* Quiénes Somos */}
            <section id="nosotros" className="py-28 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="relative group">
                            <div className="bg-gray-100 rounded-[40px] aspect-[4/5] overflow-hidden shadow-2xl relative">
                                <img
                                    src={abogadoFoto}
                                    alt="Dr. Hugo Acosta Hernández"
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                            </div>
                            <div className="absolute -bottom-8 -right-8 bg-[#b5a489] p-10 text-white rounded-3xl shadow-2xl max-w-[260px] transform group-hover:translate-x-2 transition-transform">
                                <p className="text-5xl font-bold font-serif mb-1 italic">18</p>
                                <p className="text-[10px] uppercase tracking-[0.2em] font-bold leading-tight opacity-90">
                                    Años de carrera en el Tribunal Superior de Justicia
                                </p>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div>
                                <h2 className="text-[#b5a489] uppercase tracking-[0.4em] text-xs font-black mb-4">Liderazgo & Ética</h2>
                                <h3 className="text-4xl md:text-5xl font-bold leading-tight mb-6">Dr. Hugo Acosta Hernández</h3>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    Fundado en 2017, HA Despacho Legal nace bajo la dirección de un jurista con una visión interna única. Tras laborar por 18 años en el Poder Judicial, el Dr. Acosta escaló desde escribiente hasta el grado de Juez Oral en Chihuahua.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                                {[
                                    { icon: GraduationCap, text: 'Doctorado en Derecho' },
                                    { icon: Gavel, text: 'Ex Juez Oral (Chihuahua)' },
                                    { icon: HeartHandshake, text: 'Lealtad y Bondad' },
                                    { icon: ShieldCheck, text: 'Éxito Procesal' }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4 group">
                                        <div className="w-10 h-10 bg-[#b5a489]/10 rounded-full flex items-center justify-center text-[#b5a489] group-hover:bg-[#b5a489] group-hover:text-white transition-colors">
                                            <item.icon size={18} />
                                        </div>
                                        <span className="font-semibold text-gray-700">{item.text}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-gray-50 p-8 rounded-3xl border-l-8 border-[#b5a489] italic shadow-inner">
                                <p className="text-gray-500 text-lg">
                                    "HA Despacho Legal se compromete a brindar un servicio rápido y eficaz que haga que el proceso sea lo más ágil y exitoso posible."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Especialidades */}
            <section id="especialidad" className="py-28 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-[#b5a489] uppercase tracking-[0.4em] text-xs font-black mb-4">Portafolio Legal</h2>
                        <h3 className="text-4xl font-bold mb-6">Áreas de Especialización</h3>
                        <p className="text-gray-500">Expertos en la tramitación de juicios de amparo y litigio estratégico en Chihuahua.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
                        {/* Familiar */}
                        <div className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 flex flex-col">
                            <div className="w-16 h-16 bg-[#b5a489]/10 text-[#b5a489] rounded-2xl flex items-center justify-center mb-8">
                                <Users size={32} />
                            </div>
                            <h4 className="text-2xl font-bold mb-6">Derecho Familiar</h4>
                            <ul className="space-y-4 flex-grow">
                                {['Divorcio y Pensión', 'Alimentos Retroactivos', 'Paternidad y Adopción', 'Guarda y Custodia', 'Herencias e Intestados'].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-gray-500 group">
                                        <ChevronRight size={16} className="text-[#b5a489] mt-0.5 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Penal */}
                        <div className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 flex flex-col relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-[#b5a489] text-white px-6 py-1 text-[9px] uppercase font-bold tracking-widest rounded-bl-2xl">
                                Fuero Común y Federal
                            </div>
                            <div className="w-16 h-16 bg-[#b5a489]/10 text-[#b5a489] rounded-2xl flex items-center justify-center mb-8">
                                <Gavel size={32} />
                            </div>
                            <h4 className="text-2xl font-bold mb-6">Derecho Penal</h4>
                            <ul className="space-y-4 flex-grow">
                                {['Fraude y Extorsión', 'Robo y Despojo', 'Homicidio y Lesiones', 'Delitos de Peculado', 'Violencia Familiar'].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-gray-500">
                                        <ChevronRight size={16} className="text-[#b5a489] mt-0.5 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Amparo */}
                        <div className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 flex flex-col">
                            <div className="w-16 h-16 bg-[#b5a489]/10 text-[#b5a489] rounded-2xl flex items-center justify-center mb-8">
                                <ShieldCheck size={32} />
                            </div>
                            <h4 className="text-2xl font-bold mb-6">Juicio de Amparo</h4>
                            <ul className="space-y-4 flex-grow text-sm text-gray-500">
                                <li className="font-bold text-gray-700 pb-2">Protección Contra:</li>
                                {['Orden de Aprehensión', 'Orden de Embargo', 'Sentencias Penales', 'Sentencias Familiares', 'Recursos de Revisión'].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <ChevronRight size={16} className="text-[#b5a489] mt-0.5 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Servicios / Proceso */}
            <section id="servicios" className="py-28 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-24">

                        {/* Columna Penal */}
                        <div>
                            <div className="flex items-center gap-4 mb-12">
                                <div className="w-12 h-1 bg-[#b5a489]"></div>
                                <h4 className="text-3xl font-bold font-serif italic">Materia Penal</h4>
                            </div>

                            <div className="space-y-12 relative border-l border-gray-100 ml-5">
                                {[
                                    {
                                        title: 'Investigación Inicial',
                                        desc: 'Desde la denuncia hasta la vinculación. Presentación de pruebas y defensa técnica en audiencias de imputación.'
                                    },
                                    {
                                        title: 'Audiencia Intermedia',
                                        desc: 'Depuración estratégica de pruebas que se desahogarán en el juicio oral.'
                                    },
                                    {
                                        title: 'Juicio Oral',
                                        desc: 'Desahogo de pruebas ante el Juez y dictado de sentencia definitiva.'
                                    }
                                ].map((step, idx) => (
                                    <div key={idx} className="relative pl-10 group">
                                        <div className="absolute left-[-21px] top-0 w-10 h-10 bg-white border-2 border-[#b5a489] text-[#b5a489] rounded-full flex items-center justify-center font-bold text-lg group-hover:bg-[#b5a489] group-hover:text-white transition-all shadow-md">
                                            {idx + 1}
                                        </div>
                                        <h5 className="font-bold text-xl mb-3 text-gray-800">{step.title}</h5>
                                        <p className="text-gray-500 leading-relaxed text-sm">
                                            {step.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-12 p-6 bg-gray-50 rounded-2xl text-xs text-gray-400 border border-dashed border-gray-200">
                                * Brindamos recursos de apelación, revocación y juicio de amparo federal en cada etapa si es necesario.
                            </p>
                        </div>

                        {/* Columna Familiar */}
                        <div className="space-y-10">
                            <div className="flex items-center gap-4 mb-2">
                                <div className="w-12 h-1 bg-[#b5a489]"></div>
                                <h4 className="text-3xl font-bold font-serif italic">Materia Familiar</h4>
                            </div>

                            <div className="bg-[#111111] p-10 rounded-[40px] shadow-2xl relative overflow-hidden">
                                <div className="relative z-10">
                                    <div className="flex items-center gap-3 text-[#b5a489] mb-6">
                                        <Info size={24} />
                                        <span className="font-bold uppercase tracking-[0.2em] text-xs">Medidas Provisionales</span>
                                    </div>
                                    <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                                        Solicitamos protección inmediata al presentar o contestar la demanda para garantizar su bienestar y el de su familia:
                                    </p>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {[
                                            { icon: Phone, text: 'Pensión Prov.' },
                                            { icon: Home, text: 'Estancia Familiar' },
                                            { icon: Lock, text: 'Embargo de Bienes' },
                                            { icon: GraduationCap, text: 'Colegiaturas/Ropa' }
                                        ].map((item, idx) => (
                                            <div key={idx} className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center gap-4 group hover:bg-white/10 transition-all">
                                                <item.icon size={20} className="text-[#b5a489]" />
                                                <span className="text-sm font-bold text-white uppercase tracking-wider">{item.text}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                {/* Decoración fondo */}
                                <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-[#b5a489]/5 rounded-full blur-3xl"></div>
                            </div>

                            <div className="p-8 border-2 border-gray-100 rounded-3xl">
                                <h5 className="font-bold mb-4 flex items-center gap-2">
                                    <CheckCircle size={18} className="text-[#b5a489]" />
                                    Proceso Judicial Familiar
                                </h5>
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    Llevamos su caso a través de la audiencia preliminar y el juicio donde se determinan prestaciones finales como repartición de bienes e indemnizaciones.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Footer / Contacto */}
            <footer id="contacto" className="bg-[#0a0a0a] text-white pt-32 pb-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-16 mb-24">

                        {/* Branding */}
                        <div className="space-y-10">
                            <div className="flex items-center gap-4">
                                <div className="h-14 w-auto bg-white/5 rounded-xl p-2">
                                    <img src={logo} alt="HA Despacho Legal" className="h-full w-auto object-contain" />
                                </div>
                                <div>
                                    <span className="block font-bold text-2xl tracking-[0.2em] uppercase">Despacho Legal</span>
                                    <span className="block text-xs uppercase tracking-[0.3em] text-[#b5a489]">Justicia en Chihuahua</span>
                                </div>
                            </div>
                            <p className="text-gray-500 text-base leading-relaxed max-w-xs">
                                La experiencia de un ex Juez Oral a su servicio para garantizar que el proceso sea ágil y exitoso.
                            </p>
                            <div className="flex gap-6">
                                <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#b5a489] hover:text-white transition-all">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                                </a>
                                <a href="https://wa.me/526143429682" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#b5a489] hover:text-white transition-all">
                                    <Phone size={20} />
                                </a>
                            </div>
                        </div>

                        {/* Ubicación */}
                        <div className="space-y-10">
                            <h5 className="text-[#b5a489] font-black uppercase text-xs tracking-[0.4em]">Ubicación</h5>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <MapPin className="text-[#b5a489] shrink-0" size={24} />
                                    <p className="text-gray-400 text-lg leading-relaxed">
                                        Calle García Valdez 1307, <br />
                                        Colonia San Felipe, <br />
                                        Chihuahua, Mx.
                                    </p>
                                </div>
                                <a href="https://maps.app.goo.gl/FoTioXBSTN5BLmyGA" target="_blank" rel="noopener noreferrer" className="block h-48 w-full bg-white/5 rounded-3xl overflow-hidden grayscale opacity-80 relative border border-white/10 group cursor-pointer hover:opacity-100 hover:grayscale-0 transition-all duration-500">
                                    <iframe
                                        src="https://maps.google.com/maps?q=Calle%20Garc%C3%ADa%20Valdez%201307,%20San%20Felipe,%20Chihuahua&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen=""
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="pointer-events-none"
                                    ></iframe>
                                    <div className="absolute inset-0 flex items-center justify-center text-[10px] uppercase font-bold tracking-widest text-white bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                                        Abrir en Google Maps
                                    </div>
                                </a>
                            </div>
                        </div>

                        {/* Contacto Directo */}
                        <div className="space-y-10">
                            <h5 className="text-[#b5a489] font-black uppercase text-xs tracking-[0.4em]">Contacto Directo</h5>
                            <div className="space-y-6">
                                <a href="tel:6143429682" className="flex items-center gap-5 group">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-[#b5a489] group-hover:text-white transition-all">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <span className="block text-xs uppercase text-gray-500 mb-1">Celular</span>
                                        <span className="block text-xl font-bold group-hover:text-[#b5a489] transition-colors">614 342 9682</span>
                                    </div>
                                </a>
                                <a href="tel:6144142214" className="flex items-center gap-5 group">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-[#b5a489] group-hover:text-white transition-all">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <span className="block text-xs uppercase text-gray-500 mb-1">Oficina</span>
                                        <span className="block text-xl font-bold group-hover:text-[#b5a489] transition-colors">614 414 2214</span>
                                    </div>
                                </a>
                                <a href="mailto:hugo_acosta@hotmail.com" className="flex items-center gap-5 group">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-[#b5a489] group-hover:text-white transition-all">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <span className="block text-xs uppercase text-gray-500 mb-1">Email</span>
                                        <span className="block text-sm font-bold break-all group-hover:text-[#b5a489] transition-colors">hugo_acosta@hotmail.com</span>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-[10px] text-gray-600 uppercase tracking-[0.3em] font-bold">
                            &copy; 2024 HA Despacho Legal. Todos los derechos reservados.
                        </p>
                        <div className="flex gap-8 text-[10px] text-gray-600 uppercase tracking-widest font-bold">
                            <a href="#" className="hover:text-white">Aviso de Privacidad</a>
                            <a href="#" className="hover:text-white">Términos</a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Custom Cursor Element */}
            <div id="custom-cursor"></div>
        </div>
    );
};

export default App;