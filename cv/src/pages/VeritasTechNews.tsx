import { useState } from 'react';
import { Search, User, Share, Heart, MessageCircle, Bookmark, TrendingUp, Clock, Eye, ArrowRight, Bell, ThumbsUp, Send, Globe } from 'lucide-react';

// Tipos para artículo y comentario
interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  authorImage: string;
  publishDate: string;
  readTime: string;
  image: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  tags: string[];
  trending: boolean;
  featured: boolean;
}
interface Comment {
  id: number;
  text: string;
  author: string;
  authorImage: string;
  timestamp: string;
  likes: number;
}

const VeritasTechNews = () => {
  const [activeView, setActiveView] = useState('feed');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');

  const categories = [
    { id: 'all', name: 'Todas', icon: '📰', color: 'text-blue-600' },
    { id: 'tech', name: 'Tecnología', icon: '💻', color: 'text-purple-600' },
    { id: 'ai', name: 'Inteligencia Artificial', icon: '🤖', color: 'text-green-600' },
    { id: 'startups', name: 'Startups', icon: '🚀', color: 'text-orange-600' },
    { id: 'crypto', name: 'Criptomonedas', icon: '₿', color: 'text-yellow-600' },
    { id: 'mobile', name: 'Móviles', icon: '📱', color: 'text-pink-600' },
    { id: 'gaming', name: 'Gaming', icon: '🎮', color: 'text-indigo-600' }
  ];

  const articles = [
    {
      id: 1,
      title: 'OpenAI Lanza GPT-5: La Próxima Revolución en Inteligencia Artificial',
      excerpt: 'El nuevo modelo promete capacidades sin precedentes en razonamiento complejo y creatividad, marcando un nuevo hito en la evolución de la IA.',
      content: `OpenAI ha anunciado oficialmente el lanzamiento de GPT-5, su modelo de inteligencia artificial más avanzado hasta la fecha. Esta nueva versión promete revolucionar el campo de la IA con capacidades mejoradas de razonamiento, creatividad y comprensión contextual.

      ## Características Principales

      GPT-5 incluye varias mejoras significativas sobre su predecesor:

      - **Razonamiento Multimodal**: Capacidad mejorada para procesar texto, imágenes, audio y video simultáneamente
      - **Memoria Extendida**: Puede mantener contexto a lo largo de conversaciones mucho más largas
      - **Precisión Matemática**: Mejoras sustanciales en cálculos y resolución de problemas lógicos
      - **Creatividad Avanzada**: Generación de contenido creativo más sofisticado y original

      ## Impacto en la Industria

      Los expertos predicen que GPT-5 tendrá un impacto transformador en múltiples sectores, desde la educación hasta la medicina. Las primeras pruebas muestran una precisión del 98% en tareas complejas de razonamiento, comparado con el 85% de GPT-4.

      "Este es un momento definitorio para la inteligencia artificial", comentó Sam Altman, CEO de OpenAI. "GPT-5 no solo es más inteligente, sino que también es más útil y seguro que cualquier modelo anterior".

      ## Disponibilidad

      GPT-5 estará disponible inicialmente para usuarios de ChatGPT Plus y desarrolladores a través de la API, con planes de expansión a más usuarios en los próximos meses.`,
      category: 'ai',
      author: 'Dr. Sarah Chen',
      authorImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b829?w=400',
      publishDate: '2024-01-15',
      readTime: '5 min',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
      likes: 1247,
      comments: 89,
      shares: 234,
      views: 12450,
      tags: ['OpenAI', 'GPT-5', 'Inteligencia Artificial', 'Machine Learning'],
      trending: true,
      featured: true
    },
    {
      id: 2,
      title: 'Tesla Presenta su Nuevo Robot Humanoide Optimus Gen 2',
      excerpt: 'Elon Musk revela la segunda generación del robot Optimus con mejoras significativas en movilidad y destreza manual.',
      content: `Tesla ha presentado oficialmente la segunda generación de su robot humanoide Optimus, mostrando avances impresionantes en robótica y automatización...`,
      category: 'tech',
      author: 'Mark Rodriguez',
      authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      publishDate: '2024-01-14',
      readTime: '4 min',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
      likes: 892,
      comments: 156,
      shares: 178,
      views: 8934,
      tags: ['Tesla', 'Robot', 'Automatización', 'Elon Musk'],
      trending: true,
      featured: false
    },
    {
      id: 3,
      title: 'Apple Vision Pro: Primeras Impresiones del Futuro de la Realidad Mixta',
      excerpt: 'Nuestro análisis completo del revolucionario headset de Apple que promete cambiar la forma en que interactuamos con la tecnología.',
      content: `Después de una semana usando el Apple Vision Pro, podemos confirmar que estamos ante un dispositivo verdaderamente revolucionario...`,
      category: 'tech',
      author: 'Jessica Wong',
      authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      publishDate: '2024-01-13',
      readTime: '8 min',
      image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc696?w=800',
      likes: 1567,
      comments: 203,
      shares: 445,
      views: 15678,
      tags: ['Apple', 'Vision Pro', 'Realidad Mixta', 'VR', 'AR'],
      trending: false,
      featured: true
    },
    {
      id: 4,
      title: 'Bitcoin Alcanza Nuevo Máximo Histórico de $75,000',
      excerpt: 'La criptomoneda líder marca un nuevo récord impulsada por la adopción institucional y las expectativas regulatorias.',
      content: `Bitcoin ha alcanzado un nuevo máximo histórico al superar los $75,000, consolidando su posición como reserva de valor digital...`,
      category: 'crypto',
      author: 'Alex Thompson',
      authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      publishDate: '2024-01-12',
      readTime: '3 min',
      image: 'https://images.unsplash.com/photo-1518544866505-d9ba78abd2c8?w=800',
      likes: 743,
      comments: 94,
      shares: 167,
      views: 6789,
      tags: ['Bitcoin', 'Cryptocurrency', 'Blockchain', 'DeFi'],
      trending: true,
      featured: false
    },
    {
      id: 5,
      title: 'Google Anuncia Gemini Ultra: El Competidor Directo de GPT-4',
      excerpt: 'El gigante tecnológico presenta su modelo de IA más avanzado, prometiendo superar a la competencia en múltiples benchmarks.',
      content: `Google ha lanzado Gemini Ultra, su respuesta directa a GPT-4 de OpenAI, marcando una nueva fase en la guerra de la inteligencia artificial...`,
      category: 'ai',
      author: 'Dr. Michael Park',
      authorImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
      publishDate: '2024-01-11',
      readTime: '6 min',
      image: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=800',
      likes: 1123,
      comments: 167,
      shares: 289,
      views: 11234,
      tags: ['Google', 'Gemini', 'AI', 'Machine Learning'],
      trending: false,
      featured: false
    },
    {
      id: 6,
      title: 'La Startup NeuroLink Recibe $500M en Financiación Serie B',
      excerpt: 'La empresa de interfaces cerebro-computadora logra una ronda de inversión récord para acelerar sus ensayos clínicos.',
      content: `NeuroLink ha cerrado una ronda de financiación Serie B de $500 millones, liderada por grandes fondos de venture capital...`,
      category: 'startups',
      author: 'Emma Davis',
      authorImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
      publishDate: '2024-01-10',
      readTime: '4 min',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800',
      likes: 567,
      comments: 78,
      shares: 123,
      views: 4567,
      tags: ['Startup', 'NeuroLink', 'Funding', 'BCI'],
      trending: false,
      featured: false
    }
  ].map(a => ({ ...a, featured: a.featured ?? false, trending: a.trending ?? false }));

  const trendingTopics = [
    { tag: 'GPT-5', count: '2.3K' },
    { tag: 'Apple Vision Pro', count: '1.8K' },
    { tag: 'Bitcoin', count: '1.5K' },
    { tag: 'Tesla Optimus', count: '1.2K' },
    { tag: 'Google Gemini', count: '980' },
    { tag: 'NeuroLink', count: '750' }
  ];

  const featuredArticle = articles.find(article => article.featured) || articles[0];
  
  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const addComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now(),
        text: newComment,
        author: 'Usuario Actual',
        authorImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400',
        timestamp: new Date().toLocaleString(),
        likes: 0
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  const Header = () => (
    <header className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                  Veritas
                </h1>
                <p className="text-xs text-gray-500 -mt-1">Tech News</p>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => setActiveView('feed')}
                className={`font-medium transition-colors ${
                  activeView === 'feed' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Inicio
              </button>
              <button className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Trending
              </button>
              <button className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Newsletters
              </button>
              <button className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Podcasts
              </button>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar noticias..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-80 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <button className="p-2 text-gray-600 hover:text-blue-600 relative">
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </button>
            
            <button className="p-2 text-gray-600 hover:text-blue-600">
              <Bookmark className="w-6 h-6" />
            </button>
            
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center cursor-pointer">
              <User className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );

  const FeedView = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Featured Article */}
          <div className="mb-12">
            <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl">
              <div className="aspect-w-16 aspect-h-9 relative h-96">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    DESTACADO
                  </span>
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="flex items-center space-x-4 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium bg-white/20 backdrop-blur-sm`}>
                    {categories.find(c => c.id === featuredArticle.category)?.name}
                  </span>
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{featuredArticle.readTime} lectura</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Eye className="w-4 h-4" />
                    <span>{featuredArticle.views.toLocaleString()} vistas</span>
                  </div>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                  {featuredArticle.title}
                </h2>
                <p className="text-lg text-gray-200 mb-6 line-clamp-2">
                  {featuredArticle.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={featuredArticle.authorImage}
                      alt={featuredArticle.author}
                      className="w-10 h-10 rounded-full border-2 border-white/30"
                    />
                    <div>
                      <p className="font-medium">{featuredArticle.author}</p>
                      <p className="text-sm text-gray-300">{featuredArticle.publishDate}</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => {
                      setSelectedArticle(featuredArticle);
                      setActiveView('article');
                    }}
                    className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2"
                  >
                    <span>Leer Completo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Categories Filter */}
          <div className="flex overflow-x-auto space-x-4 mb-8 pb-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-blue-50 border border-gray-200'
                }`}
              >
                <span>{category.icon}</span>
                <span className="font-medium">{category.name}</span>
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="space-y-8">
            {filteredArticles.slice(1).map(article => (
              <article key={article.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <div className="relative h-48 md:h-full">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                      {article.trending && (
                        <div className="absolute top-3 left-3">
                          <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                            <TrendingUp className="w-3 h-3" />
                            <span>TRENDING</span>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="md:w-2/3 p-6">
                    <div className="flex items-center space-x-4 mb-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        categories.find(c => c.id === article.category)?.color || 'text-gray-600'
                      } bg-gray-100`}>
                        {categories.find(c => c.id === article.category)?.name}
                      </span>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600 cursor-pointer line-clamp-2"
                        onClick={() => {
                          setSelectedArticle(article);
                          setActiveView('article');
                        }}>
                      {article.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={article.authorImage}
                          alt={article.author}
                          className="w-8 h-8 rounded-full"
                        />
                        <div className="text-sm">
                          <p className="font-medium text-gray-900">{article.author}</p>
                          <p className="text-gray-500">{article.publishDate}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span>{article.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-4 h-4" />
                          <span>{article.comments}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Share className="w-4 h-4" />
                          <span>{article.shares}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-8">
            {/* Trending Topics */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                <span>Tendencias</span>
              </h3>
              <div className="space-y-4">
                {trendingTopics.map((topic, index) => (
                  <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                      <span className="font-medium text-gray-900">{topic.tag}</span>
                    </div>
                    <span className="text-sm text-gray-500">{topic.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-3">Newsletter Semanal</h3>
              <p className="text-blue-100 mb-4">
                Recibe las noticias tech más importantes directo en tu email
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-400"
                />
                <button className="w-full bg-white text-blue-600 font-semibold py-3 rounded-lg hover:bg-gray-100 transition-colors">
                  Suscribirme
                </button>
              </div>
            </div>

            {/* Popular Articles */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Más Leídos</h3>
              <div className="space-y-4">
                {articles.slice(0, 3).map((article, index) => (
                  <div key={article.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                       onClick={() => {
                         setSelectedArticle(article);
                         setActiveView('article');
                       }}>
                    <span className="text-2xl font-bold text-blue-600">0{index + 1}</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 line-clamp-2 text-sm mb-1">
                        {article.title}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <span>{article.readTime}</span>
                        <span>•</span>
                        <span>{article.views.toLocaleString()} vistas</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ArticleView = () => {
    if (!selectedArticle) return null;

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => setActiveView('feed')}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-8 font-medium"
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          <span>Volver a noticias</span>
        </button>

        <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="relative">
            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              className="w-full h-64 md:h-96 object-cover"
            />
            <div className="absolute top-6 left-6">
              <span className={`px-3 py-1 rounded-full text-sm font-medium text-white bg-black/50 backdrop-blur-sm`}>
                {categories.find(c => c.id === selectedArticle.category)?.name}
              </span>
            </div>
          </div>

          <div className="p-8 md:p-12">
            {/* Title and Meta */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                {selectedArticle.title}
              </h1>
              
              <div className="flex flex-wrap items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <img
                    src={selectedArticle.authorImage}
                    alt={selectedArticle.author}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{selectedArticle.author}</p>
                    <p className="text-gray-600 text-sm">{selectedArticle.publishDate}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{selectedArticle.readTime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{selectedArticle.views.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between py-4 border-t border-b border-gray-200">
                <div className="flex items-center space-x-6">
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                    <span>{selectedArticle.likes}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span>{selectedArticle.comments}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors">
                    <Share className="w-5 h-5" />
                    <span>Compartir</span>
                  </button>
                </div>
                <button className="text-gray-600 hover:text-yellow-500 transition-colors">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none mb-8">
              <div className="text-gray-800 leading-relaxed whitespace-pre-line">
                {selectedArticle.content}
              </div>
            </div>

            {/* Tags */}
            <div className="mb-8">
              <h4 className="font-semibold text-gray-900 mb-3">Tags:</h4>
              <div className="flex flex-wrap gap-2">
                {selectedArticle.tags.map((tag: string) => (
                  <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 cursor-pointer">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Comments Section */}
            <div className="border-t border-gray-200 pt-8">
              <h4 className="text-2xl font-bold text-gray-900 mb-6">
                Comentarios ({comments.length + selectedArticle.comments})
              </h4>
              
              {/* Add Comment */}
              <div className="mb-8">
                <div className="flex space-x-4">
                  <img
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400"
                    alt="Tu avatar"
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Escribe tu comentario..."
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="flex justify-end mt-3">
                      <button
                        onClick={addComment}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                      >
                        <Send className="w-4 h-4" />
                        <span>Comentar</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comments List */}
              <div className="space-y-6">
                {comments.map((comment: Comment) => (
                  <div key={comment.id} className="flex space-x-4">
                    <img
                      src={comment.authorImage}
                      alt={comment.author}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1 bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-semibold text-gray-900">{comment.author}</h5>
                        <span className="text-sm text-gray-500">{comment.timestamp}</span>
                      </div>
                      <p className="text-gray-700 mb-3">{comment.text}</p>
                      <div className="flex items-center space-x-4">
                        <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-500 text-sm">
                          <ThumbsUp className="w-4 h-4" />
                          <span>{comment.likes}</span>
                        </button>
                        <button className="text-gray-500 hover:text-blue-500 text-sm">
                          Responder
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Simulated existing comments */}
                <div className="flex space-x-4">
                  <img
                    src="https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=400"
                    alt="Usuario"
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1 bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-gray-900">Carlos Mendoza</h5>
                      <span className="text-sm text-gray-500">hace 2 horas</span>
                    </div>
                    <p className="text-gray-700 mb-3">Excelente artículo! GPT-5 realmente marca un antes y después en el mundo de la IA. ¿Alguien sabe cuándo estará disponible para el público general?</p>
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-500 text-sm">
                        <ThumbsUp className="w-4 h-4" />
                        <span>12</span>
                      </button>
                      <button className="text-gray-500 hover:text-blue-500 text-sm">
                        Responder
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <img
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b829?w=400"
                    alt="Usuario"
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1 bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-gray-900">Ana García</h5>
                      <span className="text-sm text-gray-500">hace 4 horas</span>
                    </div>
                    <p className="text-gray-700 mb-3">Me pregunto cómo esto afectará el mercado laboral. La velocidad de estos avances es impresionante.</p>
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-500 text-sm">
                        <ThumbsUp className="w-4 h-4" />
                        <span>8</span>
                      </button>
                      <button className="text-gray-500 hover:text-blue-500 text-sm">
                        Responder
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Related Articles */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Artículos Relacionados</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles
              .filter((a: Article) => a.id !== selectedArticle.id && a.category === selectedArticle.category)
              .slice(0, 2)
              .map(article => (
                <div key={article.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all cursor-pointer"
                     onClick={() => setSelectedArticle(article)}>
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      categories.find(c => c.id === article.category)?.color || 'text-gray-600'
                    } bg-gray-100`}>
                      {categories.find(c => c.id === article.category)?.name}
                    </span>
                    <h4 className="text-lg font-bold text-gray-900 mt-3 mb-2 line-clamp-2">
                      {article.title}
                    </h4>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{article.readTime}</span>
                      <span>{article.views.toLocaleString()} vistas</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    );
  };

  const renderActiveView = () => {
    switch(activeView) {
      case 'feed':
        return <FeedView />;
      case 'article':
        return <ArticleView />;
      default:
        return <FeedView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {renderActiveView()}
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold">Veritas Tech News</h3>
              </div>
              <p className="text-gray-400 text-sm">
                Tu fuente confiable de noticias tecnológicas y análisis profundo del sector.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Categorías</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Inteligencia Artificial</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Startups</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Criptomonedas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gaming</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nosotros</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Equipo</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Síguenos</h4>
              <div className="flex space-x-4">
                <button className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <span className="text-xs">f</span>
                </button>
                <button className="w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center hover:bg-sky-600 transition-colors">
                  <span className="text-xs">t</span>
                </button>
                <button className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors">
                  <span className="text-xs">in</span>
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Veritas Tech News. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VeritasTechNews;