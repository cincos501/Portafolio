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
    jobTitle: "Ingeniero en Sistemas",
    hero: {
        headline: "Construyo aplicaciones web escalables, eficientes y las entrego a tiempo.",
        subtext: "Experto en desarrollo Full Stack, tecnologías móviles y optimización de proyectos con enfoque en la eficiencia y la responsabilidad.",
    },
    keySkills: [
        { title: 'Desarrollo Full Stack', description: 'Dominio de C#, PHP, JavaScript/React, HTML y CSS/Tailwind para soluciones web y móviles.', Icon: ZapIcon },
        { title: 'Ingeniería de BBDD', description: 'Manejo de arquitecturas robustas y bases de datos: SQL (MySQL, Server, Oracle), Supabase y Firebase.', Icon: CodeIcon },
        { 
            title: 'Responsabilidad y Entrega', 
            description: 'Compromiso total con la calidad, la planificación y el cumplimiento riguroso de todos los plazos de entrega.', 
            Icon: CheckCircleIcon
        },
    ],
    about: {
        bioTitle: "Mi Historia y Visión Profesional",
        bioContent: [
            "Soy Rodrigo, un joven Ingeniero en Sistemas de 23 años, oriundo de Tarija, Bolivia. Mi motor es la creación de soluciones digitales eficientes y escalables.",
            "Soy un profesional responsable con un historial comprobado de entrega de proyectos a tiempo Estoy profundamente interesado en asumir nuevos desafíos profesionales y estoy abierto a nuevas experiencias que me permitan aplicar mis conocimientos de desarrollo Full Stack y BBDD.",
            "Además de mis habilidades técnicas, poseo un nivel de inglés alto lo cual me permite colaborar en entornos internacionales y acceder a la documentación más reciente del sector.",
        ],
        avatarUrl: 'https://placehold.co/300x300/1e1e40/ffffff?text=RODRIGO',
    },
    projects: [
        { 
            // 🏆 CAMBIO AQUÍ: Usamos un nombre más claro para la generación del slug
            title: 'Clini Book Appointment', 
            category: 'App de Citas Médicas', 
            image: 'https://placehold.co/600x400/281c5a/ffffff?text=CliniBook',
            description: 'Sistema de agendamiento y gestión de citas médicas online, mejorando la eficiencia de clínicas. Implementa notificaciones y recordatorios automatizados.',
            stack: 'React, Node.js, MySQL',
            demoUrl: 'https://demo.clinicbook.com',
            repoUrl: 'https://github.com/rodrigo/clinicbook-repo'
        },
        { 
            title: 'EduFlowAcademy', 
            category: 'Plataforma Educativa', 
            image: 'https://placehold.co/600x400/281c5a/ffffff?text=EduFlow',
            description: 'Plataforma completa para la gestión de cursos, alumnos y contenidos educativos, con módulos de evaluación y seguimiento de progreso.',
            stack: 'PHP Laravel, HTML, CSS/Tailwind, MySQL',
            demoUrl: 'https://demo.eduflow.com',
            repoUrl: 'https://github.com/rodrigo/eduflow-repo'
        },
        { 
            title: 'FitTrackPro', 
            category: 'Seguimiento Fitness', 
            image: 'https://placehold.co/600x400/281c5a/ffffff?text=FitTrack',
            description: 'Aplicación para seguimiento de rutinas de ejercicio, calorías y progreso físico. Enfocado en la interfaz móvil y sincronización en tiempo real.',
            stack: 'React Native, Firebase',
            demoUrl: 'https://demo.fittrackpro.com',
            repoUrl: 'https://github.com/rodrigo/fittrackpro-repo'
        },
        { 
            title: 'MobiPayWallet', 
            category: 'Billetera Móvil / FinTech', 
            image: 'https://placehold.co/600x400/281c5a/ffffff?text=MobiPay',
            description: 'Demostración de una billetera digital con funciones de transferencia, pago de servicios y historial de transacciones, enfocada en la seguridad.',
            stack: 'React, C#, SQL Server',
            demoUrl: 'https://demo.mobipaywallet.com',
            repoUrl: 'https://github.com/rodrigo/mobipaywallet-repo'
        },
        { 
            title: 'StockWisePharmacy', 
            category: 'Sistema de Inventario (Farmacia)', 
            image: 'https://placehold.co/600x400/281c5a/ffffff?text=StockWise',
            description: 'Sistema de inventario avanzado para farmacias, incluyendo gestión de caducidad, reportes de ventas y alertas de stock bajo. Es un sistema empresarial.',
            stack: 'C#, ASP.NET, SQL Server',
            demoUrl: 'https://demo.stockwise.com',
            repoUrl: 'https://github.com/rodrigo/stockwise-repo'
        },
        { 
            title: 'SynapseAnalyticsDashboard', 
            category: 'Dashboard de Análisis', 
            image: 'https://placehold.co/600x400/281c5a/ffffff?text=Synapse+Analytics',
            description: 'Panel de control interactivo para visualizar métricas de negocio con gráficos D3.js y filtros en tiempo real, ideal para la toma de decisiones.',
            stack: 'React, D3.js, API REST',
            demoUrl: 'https://demo.synapseanalytics.com',
            repoUrl: 'https://github.com/rodrigo/synapseanalytics-repo'
        },
        { 
            title: 'TastyOrderDelivery', 
            category: 'App de Pedidos y Delivery', 
            image: 'https://placehold.co/600x400/281c5a/ffffff?text=TastyOrder',
            description: 'Aplicación para pedir comida a domicilio, con interfaces separadas para cliente, restaurante y repartidor, todo sincronizado con Supabase.',
            stack: 'React/Next.js, Supabase',
            demoUrl: 'https://demo.tastyorder.com',
            repoUrl: 'https://github.com/rodrigo/tastyorder-repo'
        },
        { 
            title: 'veritasnewsportal',
            category: 'Portal de Noticias', 
            image: 'https://placehold.co/600x400/281c5a/ffffff?text=Veritas+News',
            description: 'Un portal de noticias rápido y moderno con sistema de administración de contenido (CMS) personalizado y publicación ágil de artículos.',
            stack: 'PHP, CMS Personalizado, MySQL',
            demoUrl: 'https://demo.veritasnews.com',
            repoUrl: 'https://github.com/rodrigo/veritasnews-repo'
        },
        { 
            title: 'VirtualShop', 
            category: 'Plataforma E-commerce', 
            image: 'https://placehold.co/600x400/281c5a/ffffff?text=VirtualShop',
            description: 'Una tienda online (e-commerce) completa con carrito de compras, checkout simulado y gestión de productos, utilizando Redux para el estado.',
            stack: 'React, Redux, API Externa',
            demoUrl: 'https://demo.virtualshop.com',
            repoUrl: 'https://github.com/rodrigo/virtualshop-repo'
        },
    ],
    contact: {
        email: "floresrodrigo905@gmail.com",
        phone: "+591 77872032",
        linkedinUrl: "https://linkedin.com/in/tu_perfil",
        ctaText: "¡Hablemos de tu próximo proyecto en Bolivia o en el exterior!",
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
                    <img
                        src={PERSONAL_DATA.about.avatarUrl}
                        alt="Foto de Perfil"
                        className="w-48 h-48 object-cover rounded-full mx-auto mb-4 border-8 border-purple-500 shadow-2xl"
                        onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                            const target = e.target as HTMLImageElement;
                            target.onerror = null;
                            target.src = 'https://placehold.co/300x300/1e1e40/ffffff?text=RODRIGO';
                        }}
                    />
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
const PortfolioSection: React.FC = () => (
    <section id="portfolio" className="py-20">
        <h2 className="text-4xl font-bold text-center text-white mb-12">Mis 9 Proyectos Destacados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PERSONAL_DATA.projects.map((item: {
  title: string;
  category: string;
  image: string;
  description: string;
  stack: string;
  demoUrl: string;
  repoUrl: string;
}, index: number) => {
                // Generamos el slug para el path: /portfolio/slug-del-proyecto
                // Limpiamos el título y lo convertimos a minúsculas para que coincida con App.tsx
                const projectSlug = item.title.toLowerCase().replace(/[^a-z0-9]/g, ''); 
                
                return (
                    <Link // 👈 USAMOS <Link> EN LUGAR DE <div>
                        key={index}
                        to={`/portfolio/${projectSlug}`} // 👈 RUTA COMPLETA DEFINIDA EN APP.TSX
                        className="relative overflow-hidden rounded-xl shadow-2xl group cursor-pointer transform hover:scale-[1.02] transition-transform duration-300 block"
                    >
                        {/* Imagen del proyecto */}
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-64 object-cover filter brightness-75 group-hover:brightness-100 transition-all duration-500"
                            onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                              const target = e.target as HTMLImageElement;
                              target.onerror = null;
                              target.src = item.image;
                            }}
                        />
                        {/* Overlay de información */}
                        <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-6 group-hover:bg-black/40 transition-colors">
                            <span className="inline-block text-sm font-semibold text-purple-300 bg-purple-900/50 px-2 py-1 rounded-full mb-2 self-start">{item.category}</span>
                            <h3 className="text-xl font-extrabold text-white">{item.title}</h3>
                            <p className="text-sm text-indigo-200 mt-1 opacity-100 transition-opacity">Ver detalles &rarr;</p> 
                        </div>
                    </Link>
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