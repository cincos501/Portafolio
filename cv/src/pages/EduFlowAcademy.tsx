import React, { useState } from 'react';
import { BookOpen, Play, User, Award, Search, Filter, Star, Clock, Users, ChevronRight, Download, CheckCircle, Lock, Video, FileText, Headphones, MessageCircle, TrendingUp, Calendar, Bell, Menu, X, Globe, DollarSign } from 'lucide-react';


// Tipos para TypeScript
type Lesson = {
  id: number;
  title: string;
  duration: string;
  type: string;
  completed: boolean;
  isLocked?: boolean;
};
type Course = {
  id: number;
  title: string;
  instructor: string;
  instructorImage: string;
  category: string;
  level: string;
  duration: string;
  students: number;
  rating: number;
  reviews: number;
  price: number;
  originalPrice: number;
  image: string;
  description: string;
  featured: boolean;
  bestseller: boolean;
  progress: number;
  lessons: Lesson[];
  skills: string[];
};

const EduFlowAcademy = () => {
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [enrolledCourses, setEnrolledCourses] = useState<number[]>([1, 3, 5]);

  // --- Mock Data ---
  const userProfile = {
    name: 'María García',
    email: 'maria.g@example.com',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    totalHours: 45,
    coursesCompleted: 7,
    certificates: 12,
    studyStreak: 7,
    lastActive: 'hace 2 horas',
  };

  const categories = [
    { id: 'all', name: 'Todos', icon: '📚', count: 156 },
    { id: 'programming', name: 'Programación', icon: '💻', count: 42 },
    { id: 'design', name: 'Diseño', icon: '🎨', count: 28 },
    { id: 'business', name: 'Negocios', icon: '📈', count: 35 },
    { id: 'marketing', name: 'Marketing', icon: '📢', count: 24 },
    { id: 'languages', name: 'Idiomas', icon: '🗣️', count: 18 },
    { id: 'science', name: 'Ciencias', icon: '🔬', count: 9 }
  ];

  const courses = [
    {
      id: 1,
      title: 'React.js Completo - De Principiante a Experto',
      instructor: 'Dr. Ana Martínez',
      instructorImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b829?w=400',
      category: 'programming',
      level: 'Intermedio',
      duration: '24 horas',
      students: 15420,
      rating: 4.9,
      reviews: 2847,
      price: 89.99,
      originalPrice: 199.99,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600',
      description: 'Aprende React.js desde cero hasta convertirte en un desarrollador profesional. Incluye proyectos reales y las mejores prácticas de la industria.',
      featured: true,
      bestseller: true,
      progress: 65,
      lessons: [
        { id: 1, title: 'Introducción a React', duration: '15:30', type: 'video', completed: true },
        { id: 2, title: 'JSX y Componentes', duration: '22:45', type: 'video', completed: true },
        { id: 3, title: 'Estado y Props', duration: '28:15', type: 'video', completed: true },
        { id: 4, title: 'Hooks en React (Clase Actual)', duration: '35:20', type: 'video', completed: false },
        { id: 5, title: 'Proyecto: Todo App', duration: '45:30', type: 'project', completed: false },
        { id: 6, title: 'Context API', duration: '20:15', type: 'video', completed: false }
      ],
      skills: ['React.js', 'JavaScript', 'HTML/CSS', 'Hooks', 'Context API']
    },
    {
      id: 2,
      title: 'Diseño UX/UI Profesional con Figma',
      instructor: 'Carlos Ruiz',
      instructorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      category: 'design',
      level: 'Principiante',
      duration: '18 horas',
      students: 8765,
      rating: 4.8,
      reviews: 1234,
      price: 79.99,
      originalPrice: 149.99,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600',
      description: 'Domina el diseño UX/UI desde fundamentos hasta proyectos profesionales usando Figma. Crea interfaces intuitivas y atractivas.',
      featured: false,
      bestseller: true,
      progress: 0,
      lessons: [
        { id: 1, title: 'Fundamentos de UX (Bloqueado)', duration: '25:15', type: 'video', completed: false, isLocked: true },
        { id: 2, title: 'Introducción a Figma', duration: '18:30', type: 'video', completed: false, isLocked: true },
        { id: 3, title: 'Wireframes y Prototipos', duration: '32:45', type: 'video', completed: false, isLocked: true }
      ],
      skills: ['UX Design', 'UI Design', 'Figma', 'Prototipado', 'Research']
    },
    {
      id: 3,
      title: 'Marketing Digital y Growth Hacking',
      instructor: 'María González',
      instructorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      category: 'marketing',
      level: 'Intermedio',
      duration: '20 horas',
      students: 12340,
      rating: 4.7,
      reviews: 1876,
      price: 69.99,
      originalPrice: 129.99,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600',
      description: 'Estrategias completas de marketing digital para hacer crecer tu negocio exponencialmente. Desde SEO hasta publicidad en redes.',
      featured: true,
      bestseller: false,
      progress: 25,
      lessons: [
        { id: 1, title: 'Fundamentos del Marketing Digital', duration: '30:00', type: 'video', completed: true },
        { id: 2, title: 'SEO y SEM (Clase Actual)', duration: '40:15', type: 'video', completed: false },
        { id: 3, title: 'Social Media Marketing', duration: '28:45', type: 'video', completed: false }
      ],
      skills: ['SEO', 'SEM', 'Social Media', 'Analytics', 'Growth Hacking']
    },
    {
      id: 4,
      title: 'Python para Data Science',
      instructor: 'Dr. Luis Fernández',
      instructorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      category: 'programming',
      level: 'Avanzado',
      duration: '35 horas',
      students: 6780,
      rating: 4.9,
      reviews: 945,
      price: 109.99,
      originalPrice: 249.99,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600',
      description: 'Aprende Python aplicado a ciencia de datos con proyectos reales y machine learning. Domina las librerías clave.',
      featured: false,
      bestseller: false,
      progress: 0,
      lessons: [
        { id: 1, title: 'Python Básico para Data Science', duration: '45:30', type: 'video', completed: false, isLocked: true },
        { id: 2, title: 'Pandas y NumPy', duration: '50:15', type: 'video', completed: false, isLocked: true }
      ],
      skills: ['Python', 'Pandas', 'NumPy', 'Machine Learning', 'Data Visualization']
    },
    {
      id: 5,
      title: 'Inglés Conversacional - Nivel Intermedio',
      instructor: 'Jennifer Smith',
      instructorImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
      category: 'languages',
      level: 'Intermedio',
      duration: '30 horas',
      students: 9876,
      rating: 4.8,
      reviews: 1654,
      price: 59.99,
      originalPrice: 99.99,
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600',
      description: 'Mejora tu inglés conversacional con clases interactivas y práctica real. Enfocado 100% en la fluidez.',
      featured: false,
      bestseller: true,
      progress: 40,
      lessons: [
        { id: 1, title: 'Conversaciones Cotidianas', duration: '25:00', type: 'audio', completed: true },
        { id: 2, title: 'Vocabulario de Negocios', duration: '30:15', type: 'audio', completed: true },
        { id: 3, title: 'Pronunciación Avanzada (Clase Actual)', duration: '20:30', type: 'audio', completed: false }
      ],
      skills: ['Speaking', 'Listening', 'Vocabulary', 'Grammar', 'Pronunciation']
    },
    {
        id: 6,
        title: 'Fundamentos de Contabilidad para No Financieros',
        instructor: 'C.P. Ricardo Pérez',
        instructorImage: 'https://images.unsplash.com/photo-1517486829587-f823a350436d?w=400',
        category: 'business',
        level: 'Principiante',
        duration: '15 horas',
        students: 5120,
        rating: 4.6,
        reviews: 780,
        price: 49.99,
        originalPrice: 79.99,
        image: 'https://images.unsplash.com/photo-1554224154-2646d3184a44?w=600',
        description: 'Entiende los conceptos básicos de contabilidad, balances y estados financieros sin ser un experto.',
        featured: false,
        bestseller: false,
        progress: 0,
        lessons: [
            { id: 1, title: 'El Balance General', duration: '35:00', type: 'video', completed: false, isLocked: true },
            { id: 2, title: 'Estado de Resultados', duration: '25:15', type: 'video', completed: false, isLocked: true }
        ],
        skills: ['Contabilidad', 'Finanzas', 'Balance', 'Gestión']
    }
  ];

  const certificates = [
    { id: 1, name: 'Desarrollo Frontend con React', date: 'Julio 2024', courseId: 1 },
    { id: 2, name: 'Estrategias de Growth Hacking', date: 'Junio 2024', courseId: 3 },
    { id: 3, name: 'Fundamentos de UX/UI', date: 'Mayo 2024', courseId: 2 },
  ];

  const achievements = [
    { id: 1, title: 'Primer Curso', description: 'Completa tu primer curso', icon: '🎯', earned: true },
    { id: 2, title: 'Estudiante Dedicado', description: '7 días consecutivos estudiando', icon: '🔥', earned: true },
    { id: 3, title: 'Experto React', description: 'Completa 3 cursos de React', icon: '⚛️', earned: false },
    { id: 4, title: 'Maratón de Aprendizaje', description: '10 horas de estudio en una semana', icon: '🏃‍♂️', earned: true },
    { id: 5, title: 'Maestro de Diseño', description: 'Completa 2 cursos de Diseño', icon: '📐', earned: false },
  ];

  // --- Utility Functions ---

  const selectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    // In a real application, you would navigate to the video player here.
  };

  const enrollCourse = (courseId: number) => {
    setEnrolledCourses(prev => [...prev, courseId]);
    const course = courses.find(c => c.id === courseId) || null;
    setSelectedCourse(course);
    setActiveView('course-detail');
  };

  const filteredCourses = courses.filter((course: Course) => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // --- UI Components ---

  const Header = () => (
    <header className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-700 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">
                  EduFlow
                </h1>
                <p className="text-xs text-gray-500 -mt-1">Academy</p>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => { setActiveView('dashboard'); setSelectedCourse(null); setSelectedLesson(null); }}
                className={`font-medium transition-colors ${
                  activeView === 'dashboard' ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Inicio
              </button>
              <button
                onClick={() => { setActiveView('courses'); setSelectedCourse(null); setSelectedLesson(null); }}
                className={`font-medium transition-colors ${
                  activeView === 'courses' ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Cursos
              </button>
              <button
                onClick={() => { setActiveView('my-learning'); setSelectedCourse(null); setSelectedLesson(null); }}
                className={`font-medium transition-colors ${
                  activeView === 'my-learning' ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Mi Aprendizaje
              </button>
              <button
                onClick={() => { setActiveView('profile'); setSelectedCourse(null); setSelectedLesson(null); }}
                className={`font-medium transition-colors ${
                  activeView === 'profile' ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Perfil
              </button>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar cursos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-60 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
              />
            </div>
            
            <button className="p-2 text-gray-600 hover:text-blue-600 relative rounded-full hover:bg-gray-100 transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                3
              </span>
            </button>
            
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer overflow-hidden">
                <img src={userProfile.image} alt="User Avatar" className="w-full h-full object-cover" />
            </div>
            
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-4">
            {['dashboard', 'courses', 'my-learning', 'profile'].map(view => (
                <button
                    key={view}
                    onClick={() => { setActiveView(view); setIsMenuOpen(false); }}
                    className="block w-full text-left font-medium text-gray-600 hover:text-blue-600 capitalize"
                >
                    {view.replace('-', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );

  type CourseCardProps = {
    course: Course;
    isEnrolled: boolean;
    onDetailClick: (course: Course) => void;
  };
  const CourseCard = ({ course, isEnrolled, onDetailClick }: CourseCardProps) => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-48 object-cover"
        />
        {(course.bestseller || course.featured) && (
          <div className="absolute top-3 left-3 flex space-x-2">
            {course.bestseller && <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold">BESTSELLER</span>}
            {course.featured && <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">DESTACADO</span>}
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-xs text-blue-600 font-medium bg-blue-100 px-2 py-1 rounded-full">
            {course.level}
          </span>
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3 text-gray-500" />
            <span className="text-xs text-gray-500">{course.duration}</span>
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">{course.title}</h3>
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
          <img src={course.instructorImage} alt={course.instructor} className="w-6 h-6 rounded-full object-cover" />
          <span>{course.instructor}</span>
        </div>

        <div className="flex items-center justify-between mt-4 border-t pt-4">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm font-semibold text-gray-800">{course.rating}</span>
            <span className="text-xs text-gray-500">({course.reviews})</span>
          </div>
          <div className="text-lg font-extrabold text-blue-600">
            ${course.price.toFixed(2)}
          </div>
        </div>

        <button
          onClick={() => onDetailClick(course)}
          className={`mt-4 w-full text-center py-2 rounded-xl font-semibold transition-colors ${
            isEnrolled 
              ? 'bg-blue-600 text-white hover:bg-blue-700' 
              : 'bg-green-500 text-white hover:bg-green-600'
          }`}
        >
          {isEnrolled ? 'Ver Curso' : 'Matricularme'}
        </button>

      </div>
    </div>
  );


  const DashboardView = () => {
    const myCoursesData = courses.filter(course => enrolledCourses.includes(course.id));
    
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-3xl p-8 text-white mb-8">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold mb-4">¡Bienvenido de vuelta, {userProfile.name.split(' ')[0]}!</h2>
            <p className="text-xl text-blue-100 mb-6">
              Continúa tu viaje de aprendizaje. Tienes {myCoursesData.length} cursos activos.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => setActiveView('my-learning')}
                className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-md"
              >
                Continuar Aprendiendo
              </button>
              <button
                onClick={() => setActiveView('courses')}
                className="bg-white/20 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition-colors shadow-md"
              >
                Explorar Cursos
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <StatCard icon={<BookOpen className="w-6 h-6 text-blue-600" />} color="blue" value={enrolledCourses.length} label="Cursos Activos" />
          <StatCard icon={<CheckCircle className="w-6 h-6 text-green-600" />} color="green" value={userProfile.coursesCompleted} label="Completados" />
          <StatCard icon={<Clock className="w-6 h-6 text-purple-600" />} color="purple" value={`${userProfile.totalHours}h`} label="Tiempo Total" />
          <StatCard icon={<Award className="w-6 h-6 text-yellow-600" />} color="yellow" value={userProfile.certificates} label="Certificados" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Continue Learning */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Continuar Aprendiendo</h3>
              <button
                onClick={() => setActiveView('my-learning')}
                className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
              >
                Ver todos <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
            
            <div className="space-y-6">
              {myCoursesData.length > 0 ? myCoursesData.map(course => (
                <div key={course.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-sm text-blue-600 font-medium bg-blue-100 px-2 py-1 rounded-full">{course.level}</span>
                        <span className="text-gray-300">•</span>
                        <span className="text-sm text-gray-600">{course.duration}</span>
                      </div>
                      
                      <h4 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{course.title}</h4>
                      <p className="text-gray-600 text-sm mb-4">Por {course.instructor}</p>
                      
                      {/* Progress */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Progreso</span>
                          <span className="text-sm font-medium text-blue-600">{course.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all"
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => {
                          setSelectedCourse(course);
                          setActiveView('course-detail');
                        }}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-700 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-800 transition-all shadow-md"
                      >
                        Continuar Curso
                      </button>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-8 bg-white rounded-xl shadow-lg">
                    <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-xl font-semibold text-gray-700">Aún no estás inscrito en ningún curso.</p>
                    <p className="text-gray-500 mt-2">Explora nuestra biblioteca para empezar tu viaje.</p>
                    <button
                        onClick={() => setActiveView('courses')}
                        className="mt-4 text-blue-600 hover:text-blue-800 font-medium flex items-center mx-auto"
                    >
                        Explorar Cursos
                    </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Study Streak */}
            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-6 rounded-2xl text-white shadow-xl">
              <h3 className="text-lg font-semibold mb-2 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" /> Racha de Estudio
              </h3>
              <p className="text-5xl font-extrabold mb-2">{userProfile.studyStreak} días</p>
              <p className="text-orange-100 text-sm">¡Sigue así! Estudia hoy para mantener tu racha.</p>
            </div>

            {/* Achievements */}
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-yellow-500" /> Logros Recientes
              </h3>
              <div className="space-y-4">
                {achievements.filter(a => a.earned).slice(0, 3).map(achievement => (
                  <div key={achievement.id} className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-yellow-50 rounded-full flex items-center justify-center border border-yellow-300">
                      <span className="text-lg">{achievement.icon}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{achievement.title}</p>
                      <p className="text-gray-600 text-xs">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Courses */}
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recomendado para Ti</h3>
              <div className="space-y-4">
                {courses.filter(c => !enrolledCourses.includes(c.id)).slice(0, 2).map(course => (
                  <div 
                    key={course.id} 
                    className="border border-gray-200 rounded-xl p-4 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all"
                    onClick={() => { setSelectedCourse(course); setActiveView('course-detail'); }}
                  >
                    <h4 className="font-bold text-gray-900 text-base mb-1 line-clamp-2">{course.title}</h4>
                    <p className="text-gray-600 text-xs mb-2">Por {course.instructor}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="text-xs text-gray-600">{course.rating}</span>
                      </div>
                      <span className="text-sm font-bold text-blue-600">${course.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  type StatCardProps = {
    icon: React.ReactNode;
    color: string;
    value: string | number;
    label: string;
  };
  const StatCard = ({ icon, color, value, label }: StatCardProps) => (
    <div className="bg-white p-6 rounded-2xl shadow-lg flex items-center space-x-4">
      <div className={`w-12 h-12 ${color === 'blue' ? 'bg-blue-100' : color === 'green' ? 'bg-green-100' : color === 'purple' ? 'bg-purple-100' : 'bg-yellow-100'} rounded-full flex items-center justify-center`}>
        {icon}
      </div>
      <div>
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        <p className="text-sm text-gray-600">{label}</p>
      </div>
    </div>
  );

  const CoursesView = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Explora Nuestros Cursos</h2>
        <p className="text-xl text-gray-600">Descubre nuevas habilidades con nuestros cursos de calidad mundial</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 space-y-4 md:space-y-0">
        <div className="flex overflow-x-auto space-x-4 pb-2">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all text-sm font-medium ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-700 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-blue-50 border border-gray-200'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
              <span className="text-sm opacity-75 hidden sm:inline">({category.count})</span>
            </button>
          ))}
        </div>
        
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <select className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 w-1/2 md:w-auto">
            <option>Más Popular</option>
            <option>Más Nuevo</option>
            <option>Mejor Calificado</option>
            <option>Precio: Menor a Mayor</option>
            <option>Precio: Mayor a Menor</option>
          </select>
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 w-1/2 md:w-auto justify-center">
            <Filter className="w-4 h-4" />
            <span className="font-medium">Filtros</span>
          </button>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredCourses.map(course => (
          <CourseCard
            key={course.id}
            course={course}
            isEnrolled={enrolledCourses.includes(course.id)}
            onDetailClick={(c) => { setSelectedCourse(c); setActiveView('course-detail'); }}
          />
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl shadow-xl mt-8">
          <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-2xl text-gray-700 font-bold">No se encontraron cursos</p>
          <p className="text-gray-500 mt-2">Intenta cambiar tu búsqueda o categoría seleccionada.</p>
        </div>
      )}
    </div>
  );

  const MyLearningView = () => {
    const myCoursesData = courses.filter(course => enrolledCourses.includes(course.id));

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Mi Aprendizaje Activo</h2>

        {/* Learning Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard icon={<BookOpen className="w-6 h-6 text-blue-600" />} color="blue" value={myCoursesData.length} label="Cursos En Curso" />
            <StatCard icon={<Clock className="w-6 h-6 text-purple-600" />} color="purple" value={`${userProfile.totalHours}h`} label="Horas Estudiadas" />
            <StatCard icon={<Award className="w-6 h-6 text-yellow-600" />} color="yellow" value={userProfile.certificates} label="Certificados Obtenidos" />
        </div>

        {/* Active Courses List */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6 border-b pb-4">Mis Cursos</h3>
            <div className="space-y-6">
                {myCoursesData.map(course => (
                    <div key={course.id} className="flex flex-col md:flex-row items-start md:items-center p-4 border border-gray-100 rounded-xl hover:bg-blue-50 transition-all cursor-pointer"
                        onClick={() => { setSelectedCourse(course); setActiveView('course-detail'); }}
                    >
                        <div className="md:w-1/4 w-full mb-3 md:mb-0">
                            <img src={course.image} alt={course.title} className="w-full h-24 object-cover rounded-xl" />
                        </div>
                        <div className="md:w-3/4 md:pl-6 flex justify-between items-center w-full">
                            <div>
                                <h4 className="text-lg font-bold text-gray-900 line-clamp-1">{course.title}</h4>
                                <p className="text-sm text-gray-600 mb-3">Progreso: <span className="font-semibold text-blue-600">{course.progress}%</span></p>
                                {/* Progress Bar */}
                                <div className="w-32 bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                                        style={{ width: `${course.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                            <button className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors flex items-center justify-center flex-shrink-0">
                                <Play className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        
        {/* Certificates Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6 border-b pb-4">Certificados</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map(cert => {
          const course = courses.find(c => c.id === cert.courseId);
          return (
            <div key={cert.id} className="border border-gray-200 p-4 rounded-xl shadow-sm bg-green-50">
              <div className="flex items-center space-x-3 mb-2">
                <Award className="w-6 h-6 text-green-600 fill-green-200" />
                <h4 className="font-bold text-green-700">{cert.name}</h4>
              </div>
              <p className="text-sm text-gray-600">Completado en: {cert.date}</p>
              <p className="text-xs text-gray-500 italic">Curso: {course ? course.title : 'N/A'}</p>
              <button className="mt-3 text-blue-600 hover:text-blue-800 flex items-center text-sm font-medium">
                Descargar <Download className="w-4 h-4 ml-1" />
              </button>
            </div>
          );
        })}
            </div>
        </div>

      </div>
    );
  };

  const CourseDetailView = () => {
    if (!selectedCourse) {
      return (
        <div className="text-center py-20">
          <h2 className="text-2xl font-semibold text-gray-700">Selecciona un curso para ver sus detalles.</h2>
          <button onClick={() => setActiveView('courses')} className="mt-4 text-blue-600 hover:text-blue-800">Ir a Cursos</button>
        </div>
      );
    }

    const isEnrolled = enrolledCourses.includes(selectedCourse.id);
  const LessonIcon = ({ type }: { type: string }) => {
    switch (type) {
      case 'video': return <Video className="w-5 h-5 text-blue-600" />;
      case 'project': return <FileText className="w-5 h-5 text-purple-600" />;
      case 'audio': return <Headphones className="w-5 h-5 text-green-600" />;
      default: return <BookOpen className="w-5 h-5 text-gray-600" />;
    }
  };
    
    // Determine the current lesson based on progress or mock data
    const currentLesson = selectedCourse.lessons.find(l => !l.completed) || selectedCourse.lessons[0];


    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => setActiveView(isEnrolled ? 'my-learning' : 'courses')}
          className="flex items-center text-gray-600 hover:text-blue-600 mb-6 font-medium"
        >
          <ChevronRight className="w-4 h-4 mr-1 transform rotate-180" /> Volver
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Header */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-3">{selectedCourse.title}</h1>
                <p className="text-gray-600 mb-4">{selectedCourse.description}</p>
                
                <div className="flex items-center space-x-6 text-sm text-gray-600 border-t pt-4">
                    <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span>{selectedCourse.rating} ({selectedCourse.reviews} reseñas)</span>
                    </div>
                    <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4 text-blue-500" />
                        <span>{selectedCourse.students.toLocaleString()} estudiantes</span>
                    </div>
                    <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-purple-500" />
                        <span>{selectedCourse.duration}</span>
                    </div>
                </div>

                <div className="flex items-center space-x-4 mt-6">
                    {isEnrolled ? (
                        <button 
                            className="flex items-center bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-md"
                        >
                            <CheckCircle className="w-5 h-5 mr-2" /> Matriculado
                        </button>
                    ) : (
                        <button 
                            onClick={() => enrollCourse(selectedCourse.id)}
                            className="flex items-center bg-gradient-to-r from-blue-600 to-purple-700 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-800 transition-all shadow-md"
                        >
                            <DollarSign className="w-5 h-5 mr-2" /> Comprar por ${selectedCourse.price.toFixed(2)}
                        </button>
                    )}
                    <button className="flex items-center text-blue-600 border border-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors">
                        <Download className="w-5 h-5 mr-2" /> Lista de Deseos
                    </button>
                </div>
            </div>

            {/* Curriculum / Lessons */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Contenido del Curso ({selectedCourse.lessons.length} Lecciones)</h3>
                <div className="space-y-3">
                    {selectedCourse.lessons.map(lesson => (
                        <div 
                            key={lesson.id} 
                            className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                                lesson.completed 
                                    ? 'bg-green-50 border-l-4 border-green-400 opacity-80'
                                    : (isEnrolled && !lesson.isLocked) 
                                        ? 'bg-blue-50 cursor-pointer hover:bg-blue-100 border-l-4 border-blue-400'
                                        : 'bg-gray-50 opacity-70 border-l-4 border-gray-300'
                            }`}
                            onClick={() => (isEnrolled && !lesson.isLocked) ? selectLesson(lesson) : null}
                        >
                            <div className="flex items-center space-x-4">
                                <LessonIcon type={lesson.type} />
                                <div>
                                    <p className={`font-medium ${lesson.completed ? 'text-green-700 line-through' : 'text-gray-900'}`}>
                                        {lesson.title}
                                    </p>
                                    <p className="text-xs text-gray-500">{lesson.duration}</p>
                                </div>
                            </div>
                            
                            {lesson.completed ? (
                                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                            ) : (isEnrolled && !lesson.isLocked) ? (
                                <Play className="w-5 h-5 text-blue-600 flex-shrink-0" />
                            ) : (
                                <Lock className="w-5 h-5 text-gray-500 flex-shrink-0" />
                            )}
                        </div>
                    ))}
                </div>
            </div>
          </div>

          {/* Sidebar - Instructor & Skills */}
          <div className="space-y-8">
            {/* Instructor Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
                <img 
                    src={selectedCourse.instructorImage} 
                    alt={selectedCourse.instructor} 
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-blue-100"
                />
                <h4 className="text-xl font-bold text-gray-900">{selectedCourse.instructor}</h4>
                <p className="text-sm text-gray-600 mb-4">Instructor Principal</p>
                <button className="text-blue-600 hover:text-blue-800 flex items-center justify-center mx-auto text-sm font-medium">
                    <MessageCircle className="w-4 h-4 mr-1" /> Contactar
                </button>
            </div>

            {/* Key Skills */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Lo que Aprenderás</h4>
                <div className="flex flex-wrap gap-2">
                    {selectedCourse.skills.map(skill => (
                        <span key={skill} className="bg-purple-100 text-purple-700 text-sm font-medium px-3 py-1 rounded-full">
                            {skill}
                        </span>
                    ))}
                </div>
            </div>

            {/* Current Lesson Player Preview (Simple) */}
            {isEnrolled && currentLesson && (
                <div className="bg-gray-800 rounded-2xl shadow-xl p-6 text-white">
                    <h4 className="text-lg font-bold mb-3">Clase Actual</h4>
                    <p className="text-sm text-blue-300 mb-4 flex items-center">
                        <Play className="w-4 h-4 mr-1" /> {currentLesson.title}
                    </p>
                    <div className="bg-black h-40 rounded-xl flex items-center justify-center text-center text-gray-400">
                        {selectedLesson ? (
                            <p className='text-sm p-4'>Simulación de Reproductor: {selectedLesson.title}</p>
                        ) : (
                            <p className='text-sm'>Video Placeholder. Haz clic para reproducir.</p>
                        )}
                    </div>
                </div>
            )}

          </div>
        </div>
      </div>
    );
  };

  const ProfileView = () => {
    const totalCourses = enrolledCourses.length;
    const totalHours = userProfile.totalHours;

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Mi Perfil</h2>

            <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8 border-t-8 border-blue-600">
                <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-6 sm:space-y-0 sm:space-x-8">
                    <img 
                        src={userProfile.image} 
                        alt={userProfile.name} 
                        className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg flex-shrink-0"
                    />
                    <div className="text-center sm:text-left">
                        <h3 className="text-3xl font-extrabold text-gray-900 mb-1">{userProfile.name}</h3>
                        <p className="text-lg text-blue-600 font-medium mb-3">Estudiante Premium</p>
                        <p className="text-gray-600 flex items-center justify-center sm:justify-start">
                            <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                            Última actividad: {userProfile.lastActive}
                        </p>
                        <button className="mt-4 bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-colors">
                            Editar Perfil
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <StatCard icon={<BookOpen className="w-5 h-5 text-blue-600" />} color="blue" value={totalCourses} label="Cursos Totales" />
                <StatCard icon={<CheckCircle className="w-5 h-5 text-green-600" />} color="green" value={userProfile.coursesCompleted} label="Completados" />
                <StatCard icon={<Clock className="w-5 h-5 text-purple-600" />} color="purple" value={`${totalHours}h`} label="Tiempo Total" />
                <StatCard icon={<TrendingUp className="w-5 h-5 text-orange-600" />} color="yellow" value={`${userProfile.studyStreak} Días`} label="Racha de Estudio" />
            </div>

            {/* Achievements and Settings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Achievements */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                        <Award className="w-6 h-6 mr-2 text-yellow-500" /> Mis Logros ({achievements.filter(a => a.earned).length})
                    </h3>
                    <div className="space-y-4">
                        {achievements.map(achievement => (
                            <div key={achievement.id} className="flex items-center justify-between p-3 rounded-xl border border-gray-100">
                                <div className="flex items-center space-x-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${achievement.earned ? 'bg-yellow-100' : 'bg-gray-100'}`}>
                                        <span className="text-lg">{achievement.icon}</span>
                                    </div>
                                    <div>
                                        <p className={`font-semibold text-sm ${achievement.earned ? 'text-gray-900' : 'text-gray-500'}`}>{achievement.title}</p>
                                        <p className="text-xs text-gray-600">{achievement.description}</p>
                                    </div>
                                </div>
                                {achievement.earned && <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Settings & Info */}
                <div className="bg-white rounded-2xl shadow-xl p-6 space-y-6">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                        <User className="w-6 h-6 mr-2 text-blue-500" /> Configuración
                    </h3>

                    <SettingItem icon={<Globe className="text-blue-600" />} title="Idioma" value="Español (Latam)" />
                    <SettingItem icon={<Bell className="text-purple-600" />} title="Notificaciones" value="Activas (Email, Push)" />
                    <SettingItem icon={<Lock className="text-red-600" />} title="Seguridad de la Cuenta" value="Último cambio hace 30 días" />
                    
                    <button className="w-full mt-4 bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 transition-colors">
                        Cerrar Sesión
                    </button>
                </div>
            </div>
        </div>
    );
  };

  type SettingItemProps = {
    icon: React.ReactElement<{ className?: string }>;
    title: string;
    value: string;
  };
  const SettingItem = ({ icon, title, value }: SettingItemProps) => (
    <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div className="flex items-center space-x-4">
            {React.cloneElement(icon, { className: 'w-5 h-5' })}
            <div>
                <p className="font-medium text-gray-900">{title}</p>
                <p className="text-sm text-gray-500">{value}</p>
            </div>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-400" />
    </div>
  );


  // --- Main Render Logic ---

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'courses':
        return <CoursesView />;
      case 'my-learning':
        return <MyLearningView />;
      case 'course-detail':
        return <CourseDetailView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <DashboardView />;
    }
  };

  return (
  <div className="min-h-screen w-full bg-gray-50 font-sans antialiased">
      <Header />
      <main className="pb-12">
        {renderView()}
      </main>
      <footer className="bg-white border-t border-gray-100 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} EduFlow Academy. Todos los derechos reservados. | Hecho con 🧠 y React.
          </div>
      </footer>
    </div>
  );
};

export default EduFlowAcademy;
