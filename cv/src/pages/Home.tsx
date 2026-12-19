import React from 'react';
import { Link } from 'react-router-dom'; // 👈 IMPORTADO para la navegación

// --- Íconos de Lucide ---
// (No cambian, se mantienen para la estructura)
const MenuIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>;
const ZapIcon = () => <svg className="w-8 h-8 mb-2 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const CodeIcon = () => <svg className="w-8 h-8 mb-2 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>;
const CheckCircleIcon = () => <svg className="w-8 h-8 mb-2 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const MailIcon = () => <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-1 10a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h12a2 2 0 012 2v11z" /></svg>;
const LinkedinIcon = () => <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.136-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>;
const PhoneIcon = () => <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>;

// --- DATOS CENTRALIZADOS DEL PORTAFOLIO ---
const PERSONAL_DATA = {
    name: "Rodrigo Flores",
    jobTitle: "Ingeniero en Sistemas · Full Stack",
    hero: {
        headline: "Construyo aplicaciones web y móviles completas: del frontend cuidado al backend, la base de datos y el despliegue.",
        subtext: "Ingeniero en Sistemas full stack con sistemas reales en producción: POS, CRM, ERP, reservas y paneles de datos. Rápidos, seguros y agradables de usar.",
    },
    keySkills: [
        { title: 'Desarrollo Full Stack', description: 'React, Next.js, Vue y Angular en el frontend; Laravel, C#/.NET, Django y Node en el backend; Flutter y React Native en móvil.', Icon: ZapIcon },
        { title: 'Ingeniería de BBDD', description: 'Diseño de bases de datos y arquitecturas robustas: MySQL, SQL Server, PostgreSQL, Supabase y Firebase.', Icon: CodeIcon },
        { 
            title: 'Calidad, IA y Entrega', 
            description: 'Desarrollo asistido por IA con agentes (Claude, Antigravity, Codex y Cursor), pruebas y entregas puntuales con código limpio.', 
            Icon: CheckCircleIcon
        },
    ],
    about: {
        bioTitle: "Mi Historia y Visión Profesional",
        bioContent: [
            "Soy Rodrigo, Ingeniero en Sistemas graduado de la Universidad Privada Domingo Sabio, oriundo de Tarija, Bolivia. Creo soluciones digitales eficientes, escalables y con muy buena experiencia de usuario.",
            "Trabajo full stack: frontend con React, Next.js, Vue y Angular; backend con Laravel, C#/.NET, Django y Node; móvil con Flutter y React Native; datos con MySQL, SQL Server, Supabase y Firebase.",
            "Integro IA en mi forma de construir software: trabajo con agentes de código como Claude Code, Google Antigravity (plan Pro), OpenAI Codex / ChatGPT y Cursor (plan de pago) para diseñar, probar y revisar más rápido. Hablo inglés a nivel alto y trabajo cómodo en equipos internacionales.",
        ],
        avatarUrl: '',
    },
    projects: [
        { title: 'BarberClub', category: 'Barberías · Citas y cobros', description: 'Agenda por barbero, reserva online sin login, seña con QR y recordatorios por WhatsApp.', stack: 'Next.js, TypeScript, Supabase, Tailwind', url: 'https://barberclub-sigma.vercel.app', from: '#b91c1c', to: '#1e3a8a' },
        { title: 'GastroMaster POS', category: 'Restaurantes · Comandero y cocina', description: 'Pedidos desde la mesa, pantalla de cocina (KDS) en tiempo real y caja con cobro QR.', stack: 'Next.js, TypeScript, Supabase, Tailwind', url: 'https://gastromaster-pos.vercel.app', from: '#ea580c', to: '#7c2d12' },
        { title: 'MediSync Clinic', category: 'Salud · Clínicas y consultorios', description: 'Agenda sin choques, ficha clínica y caja sincronizadas, con avisos a pacientes.', stack: 'Next.js, TypeScript, Supabase, Tailwind', url: 'https://medisync-clinic-azure.vercel.app', from: '#0891b2', to: '#164e63' },
        { title: 'FitFlow Club', category: 'Gimnasios · Socios y acceso', description: 'Control de socios y membresías: semáforo de acceso, renovación con QR y reportes.', stack: 'Next.js, TypeScript, Supabase, Tailwind', url: 'https://fitflow-club.vercel.app', from: '#65a30d', to: '#1a2e05' },
        { title: 'FixFlow Track', category: 'Talleres · Órdenes de trabajo', description: 'Recepción con fotos, tablero Kanban para el técnico y aviso al cliente cuando queda lista.', stack: 'Next.js, TypeScript, Supabase, Tailwind', url: 'https://fixflow-track.vercel.app', from: '#d97706', to: '#78350f' },
        { title: 'FarmaControl POS', category: 'Farmacias · Punto de venta', description: 'Punto de venta e inventario con lotes, vencimientos y alertas de stock bajo.', stack: 'Next.js, TypeScript, Supabase, Tailwind', url: 'https://farmacontrol-pos.vercel.app', from: '#059669', to: '#064e3b' },
        { title: 'Chatly CRM', category: 'Ventas · CRM para WhatsApp', description: 'Bandeja de conversaciones, pipeline, campañas, plantillas y agentes de IA para atender clientes por WhatsApp.', stack: 'Next.js, TypeScript, Prisma, PostgreSQL, Claude API', url: 'https://whatsapp-crm-one-opal.vercel.app', from: '#16a34a', to: '#052e16' },
        { title: 'CRM de Ventas', category: 'Ventas · Pipeline', description: 'Pipeline visual de oportunidades, clientes, tareas y avisos de seguimiento por WhatsApp.', stack: 'Next.js, TypeScript, Supabase, Tailwind', url: 'https://crm-mu-eight-24.vercel.app', from: '#ca8a04', to: '#1c1917' },
        { title: 'ERP Comercial', category: 'Pymes · Gestión comercial', description: 'Inventario con kardex, ventas, compras, cobros, gastos e impuestos para pymes.', stack: 'Next.js, TypeScript, Supabase, Tailwind', url: 'https://erp-ten-chi-66.vercel.app', from: '#4f46e5', to: '#1e1b4b' },
        { title: 'PMS Hotelero', category: 'Hotelería · Reservas', description: 'Reservas, calendario de habitaciones, housekeeping y cobros para hostales y hoteles.', stack: 'Next.js, TypeScript, Supabase, Tailwind', url: 'https://pms-gamma-henna.vercel.app', from: '#7c3aed', to: '#2e1065' },
        { title: 'Dulce Encanto', category: 'Pastelería · Pedidos por encargo', description: 'Catálogo, pedidos con anticipación, POS y generador de catálogos en PDF.', stack: 'Next.js, TypeScript, Supabase, Tailwind', url: 'https://baker-six-delta.vercel.app', from: '#db2777', to: '#500724' },
        { title: 'Flotas Tarija', category: 'Transporte · Pasajes de bus', description: 'Búsqueda de salidas interprovinciales por empresa, horario y precio.', stack: 'Next.js, TypeScript, Tailwind', url: 'https://flotas-pi.vercel.app', from: '#0ea5e9', to: '#0c4a6e' },
        { title: 'MiDentista', category: 'Odontología · Historias clínicas', description: 'Pacientes, ficha clínica, odontograma interactivo, consultas y adjuntos. App de escritorio (Tauri + Rust) con versión demo web.', stack: 'Next.js, TypeScript, Tauri, Rust, SQLite', url: 'https://odontologia-neon-nu.vercel.app', from: '#047857', to: '#022c22' },
        { title: 'Virtual Shopping', category: 'E-commerce · Multi-tienda', description: 'Plataforma multi-tenant de tiendas virtuales con catálogos públicos, pedidos y POS.', stack: 'React, TypeScript, Vite, Supabase', url: 'https://virtual-shopping-five.vercel.app', from: '#9333ea', to: '#3b0764' },
        { title: 'Hobituario', category: 'Memoriales digitales · SaaS', description: 'Memoriales web con velas y flores virtuales, línea de tiempo, mapas de ceremonias, código QR para lápidas y planes de pago por QR.', stack: 'Next.js, TypeScript, Supabase, Tailwind, PWA', url: 'https://hobituario.vercel.app/memorial/ernesto-villca', from: '#a16207', to: '#292524' },
        { title: 'Encanto', category: 'Regalos · Peluches con NFC', description: 'Peluches con chip NFC que abren una página personalizada con mensaje, fotos, video y canción.', stack: 'Next.js, TypeScript, Supabase', url: 'https://encanto-taupe.vercel.app', from: '#f43f5e', to: '#4c0519' },
        { title: 'Analytics BI', category: 'Datos · Business Intelligence', description: 'Plataforma de reportes y métricas de negocio con gráficos interactivos. Demo: admin@bi.com / admin123.', stack: 'React, TypeScript, Recharts, Tailwind', url: 'https://reportesbi-theta.vercel.app', from: '#0d9488', to: '#042f2e' },
        { title: 'Help Desk Tickets', category: 'Soporte · Sistema de tickets', description: 'Sistema de tickets de soporte con seguimiento por estado. Demo: support@helpdesk.com / admin123.', stack: 'React, TypeScript, Tailwind', url: 'https://tikets-nine.vercel.app', from: '#f59e0b', to: '#451a03' },
        { title: 'MobiPay Wallet', category: 'FinTech · Billetera móvil', description: 'Maqueta interactiva de billetera digital: transferencias, pago de servicios e historial.', stack: 'React, TypeScript, Tailwind', url: '/portfolio/mobipaywallet', from: '#14b8a6', to: '#134e4a' },
        { title: 'EduFlow Academy', category: 'Educación · Plataforma de cursos', description: 'Maqueta interactiva de gestión de cursos, alumnos y seguimiento de progreso.', stack: 'React, TypeScript, Tailwind', url: '/portfolio/eduflowacademy', from: '#3b82f6', to: '#172554' },
        { title: 'Synapse Analytics', category: 'Datos · Dashboard', description: 'Panel de métricas con gráficos interactivos y filtros.', stack: 'React, TypeScript, Recharts', url: '/portfolio/synapseanalyticsdashboard', from: '#8b5cf6', to: '#2e1065' },
        { title: 'Veritas News', category: 'Medios · Portal de noticias', description: 'Maqueta de portal de noticias con panel de publicación de artículos.', stack: 'React, TypeScript, Tailwind', url: '/portfolio/veritasnewsportal', from: '#64748b', to: '#0f172a' },
    ],
    contact: {
        email: "floresrodrigo905@gmail.com",
        phone: "+591 77872032",
        linkedinUrl: "https://www.linkedin.com/in/rodrigo-flores-53a04b387/",
        ctaText: "Hablemos de tu próximo proyecto, en Bolivia o en el exterior.",
    }
};

// --- Componentes de Secciones (Funcionalidad de scroll por anclaje) ---
const HomeSection: React.FC = () => (
    // ... Contenido de HomeSection (sin cambios) ...
    <>
        {/* Sección Hero */}
        <section id="home" className="text-center py-20 lg:py-32">
            <p className="text-xl text-purple-300 font-semibold mb-3">{PERSONAL_DATA.jobTitle}</p>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white">
                {PERSONAL_DATA.name.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Flores</span>
            </h1>
            <h2 className="mt-6 text-xl lg:text-2xl text-indigo-200 max-w-3xl mx-auto">{PERSONAL_DATA.hero.headline}</h2>
            <p className="mt-4 text-md text-indigo-300 max-w-xl mx-auto">{PERSONAL_DATA.hero.subtext}</p>
            {/* El botón apunta a la sección portafolio */}
            <a href="#portfolio" className="mt-10 inline-block bg-white text-indigo-700 font-bold py-3 px-8 rounded-full shadow-xl hover:bg-indigo-100 transform hover:scale-105 transition-all duration-300">
                Ver Proyectos
            </a>
        </section>

        {/* Sección de Habilidades Clave */}
        <section className="py-20">
            <h2 className="text-4xl font-bold text-center text-white mb-12">Habilidades Clave ({PERSONAL_DATA.jobTitle})</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {PERSONAL_DATA.keySkills.map((skill: { title: string; description: string; Icon: React.FC }, index: number) => (
                    <div key={index} className="bg-indigo-900/50 p-8 rounded-xl text-center text-white border-b-4 border-purple-500 shadow-2xl hover:bg-indigo-800/60 transition-colors">
                        <skill.Icon />
                        <h3 className="text-2xl font-bold mb-2">{skill.title}</h3>
                        <p className="text-indigo-300">{skill.description}</p>
                    </div>
                ))}
            </div>
        </section>
    </>
);

const AboutSection: React.FC = () => (
    // ... Contenido de AboutSection (sin cambios) ...
    <section id="about" className="py-20 text-white">
        <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Sobre {PERSONAL_DATA.name.split(' ')[0]}</h2>
            <p className="text-lg text-indigo-200 mb-12">Mi camino en la tecnología y desarrollo.</p>

            <div className="flex flex-col lg:flex-row items-center justify-center gap-12 text-left">
                {/* Avatar */}
                <div className="shrink-0">
                    <div className="w-48 h-48 rounded-full mx-auto mb-4 border-8 border-purple-500 shadow-2xl bg-gradient-to-br from-purple-600 to-indigo-800 flex items-center justify-center text-6xl font-extrabold text-white">RF</div>
                    <h3 className="text-2xl font-bold text-center mt-4">{PERSONAL_DATA.name}</h3>
                </div>

                {/* Bio Content */}
                <div className="lg:w-2/3 space-y-6">
                    <h3 className="text-3xl font-bold text-purple-400">{PERSONAL_DATA.about.bioTitle}</h3>
                    {PERSONAL_DATA.about.bioContent.map((paragraph: string, index: number) => (
                        <p key={index} className="text-indigo-200 leading-relaxed text-lg bg-indigo-900/40 p-4 rounded-lg border-l-4 border-indigo-500">
                            {paragraph}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

const ContactSection: React.FC = () => {
    // ... Contenido de ContactSection (sin cambios) ...
    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Formulario de contacto simulado enviado.");
    };
    
    const whatsappLink = `https://wa.me/${PERSONAL_DATA.contact.phone.replace(/[^0-9]/g, '')}`;

    return (
        <section id="contact" className="py-20">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl font-bold text-center text-white mb-4">Conectemos</h2>
                <p className="text-xl text-center text-purple-300 mb-12">{PERSONAL_DATA.contact.ctaText}</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Columna de Información Directa */}
                    <div className="bg-indigo-900/50 p-8 rounded-xl space-y-6 border border-indigo-700 shadow-2xl">
                        <h3 className="text-2xl font-bold text-white mb-4 border-b border-indigo-700 pb-2">Información de Contacto</h3>
                        
                        <p className="flex items-center text-lg text-indigo-200">
                            <MailIcon />
                            <span className="font-semibold text-white">Email:</span>
                            <a href={`mailto:${PERSONAL_DATA.contact.email}`} className="ml-2 hover:text-purple-400 transition-colors">{PERSONAL_DATA.contact.email}</a>
                        </p>
                        
                        <p className="flex items-center text-lg text-indigo-200">
                            <PhoneIcon />
                            <span className="font-semibold text-white">WhatsApp:</span>
                            <a 
                                href={whatsappLink} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="ml-2 hover:text-purple-400 transition-colors"
                            >
                                {PERSONAL_DATA.contact.phone}
                            </a>
                        </p>
                        
                        <p className="flex items-center text-lg text-indigo-200">
                            <LinkedinIcon />
                            <span className="font-semibold text-white">LinkedIn:</span>
                            <a href={PERSONAL_DATA.contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="ml-2 hover:text-purple-400 transition-colors">
                                {PERSONAL_DATA.contact.linkedinUrl.includes('tu_perfil') ? 'Añadir Perfil' : 'Ver Perfil'}
                            </a>
                        </p>
                    </div>

                    {/* Columna de Formulario */}
                    <form onSubmit={handleFormSubmit} className="bg-indigo-900/50 p-8 rounded-xl space-y-4 border border-indigo-700 shadow-2xl">
                        <h3 className="text-2xl font-bold text-white mb-4 border-b border-indigo-700 pb-2">Envíame un Mensaje Rápido</h3>
                        <input type="text" placeholder="Tu Nombre" required className="w-full bg-indigo-800 text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 border border-transparent focus:border-purple-500"/>
                        <input type="email" placeholder="Tu Email" required className="w-full bg-indigo-800 text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 border border-transparent focus:border-purple-500"/>
                        <textarea placeholder="Tu consulta o proyecto..." rows={4} required className="w-full bg-indigo-800 text-white p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 border border-transparent focus:border-purple-500"></textarea>
                        <button type="submit" className="w-full bg-purple-600 text-white font-bold py-3 rounded-md hover:bg-purple-700 transition-colors transform hover:scale-[1.01]">
                            Enviar Mensaje
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};


// ----------------------------------------------------------------------
// 🏆 SECCIÓN PORTAFOLIO MODIFICADA: Ahora usa <Link> de React Router 🏆
// ----------------------------------------------------------------------
const CardInner: React.FC<{ item: { title: string; category: string; description: string; stack: string; from: string; to: string }; external: boolean }> = ({ item, external }) => (
    <>
        <div className="h-40 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${item.from}, ${item.to})` }}>
            <span className="text-5xl font-extrabold text-white/90 tracking-tight select-none">{item.title.split(' ').map((w: string) => w[0]).join('').slice(0, 3)}</span>
        </div>
        <div className="bg-indigo-950/80 p-6 flex flex-col gap-2 flex-1">
            <span className="inline-block text-xs font-semibold text-purple-300 bg-purple-900/50 px-2 py-1 rounded-full self-start">{item.category}</span>
            <h3 className="text-xl font-extrabold text-white">{item.title}</h3>
            <p className="text-sm text-indigo-200">{item.description}</p>
            <p className="text-xs text-indigo-400 mt-1">{item.stack}</p>
            <p className="text-sm font-semibold text-purple-300 mt-auto pt-2">{external ? 'Abrir demo en vivo \u2197' : 'Ver maqueta \u2192'}</p>
        </div>
    </>
);

const PortfolioSection: React.FC = () => (
    <section id="portfolio" className="py-20">
        <h2 className="text-4xl font-bold text-center text-white mb-4">Mis {PERSONAL_DATA.projects.length} Proyectos Destacados</h2>
        <p className="text-center text-indigo-300 mb-12 max-w-2xl mx-auto">Demos en vivo con datos de ejemplo: entra con los botones de acceso demo de cada login y explora.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PERSONAL_DATA.projects.map((item: { title: string; category: string; description: string; stack: string; url: string; from: string; to: string }) => {
                const external = item.url.startsWith('http');
                const cls = 'flex flex-col overflow-hidden rounded-xl shadow-2xl border border-indigo-800 transform hover:scale-[1.02] transition-transform duration-300';
                return external ? (
                    <a key={item.title} href={item.url} target="_blank" rel="noopener noreferrer" className={cls}><CardInner item={item} external /></a>
                ) : (
                    <Link key={item.title} to={item.url} className={cls}><CardInner item={item} external={false} /></Link>
                );
            })}
        </div>
    </section>
);


// --- Componente Principal de la Aplicación ---
export default function Home() {
    // Componente reutilizable para los enlaces de navegación (Header)
    // Sigue usando anclas (<a>) para el scroll dentro de la página Home.
    type NavLinkProps = { children: React.ReactNode; href: string };
    const NavLink: React.FC<NavLinkProps> = ({ children, href }) => (
        <a href={href} className={`px-3 py-2 rounded-lg font-medium transition-colors transform hover:scale-105 text-indigo-300 hover:bg-indigo-700 hover:text-white`}>
            {children}
        </a>
    );
    
    return (
        <div className="bg-indigo-900 min-h-screen w-full font-sans" style={{ background: 'radial-gradient(circle at top, #281c5a, #1a1a3b)'}}>
            {/* Header (usa enlaces de anclaje) */}
            <header className="sticky top-0 bg-indigo-900/90 backdrop-blur-md z-10 shadow-lg border-b border-indigo-800">
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex-shrink-0">
                           <a href="#home" className="text-3xl font-extrabold text-white cursor-pointer">
                                {PERSONAL_DATA.name}
                            </a>
                        </div>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-2">
                                <NavLink href="#home">Home</NavLink>
                                <NavLink href="#about">Nosotros</NavLink>
                                <NavLink href="#portfolio">Portafolio</NavLink>
                                <NavLink href="#contact">Contacto</NavLink>
                            </div>
                        </div>
                        <div className="md:hidden">
                            <button className="text-indigo-200 hover:text-white p-2 rounded-md hover:bg-indigo-700 transition-colors"><MenuIcon/></button>
                        </div>
                    </div>
                </nav>
            </header>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Todas las secciones se renderizan para un scroll continuo */}
                <HomeSection /> 
                <AboutSection />
                <PortfolioSection /> 
                <ContactSection />
            </main>
            <footer className="bg-indigo-900/70 mt-12 py-6 text-center text-indigo-400 border-t border-indigo-800">
                <p>&copy; {new Date().getFullYear()} {PERSONAL_DATA.name}. Ingeniero en Sistemas.</p>
            </footer>
        </div>
    );
}