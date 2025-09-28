import  { useState, useEffect } from 'react';
import { Activity, Target, User, Play, Pause, Plus, Flame, Droplets, Moon, Heart, TrendingUp, Award, Clock, MapPin, Camera } from 'lucide-react';

// Renombrado a App para cumplir con las convenciones de un solo archivo React
// Tipos para TypeScript
type Workout = {
  id: number;
  name: string;
  duration: number;
  calories: number;
  difficulty: string;
  image: string;
  exercises: any[];
};

type DailyStats = {
  steps: number;
  calories: number;
  water: number;
  sleep: number;
  workouts: number;
};



const App = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isWorkoutActive, setIsWorkoutActive] = useState<boolean>(false);
  const [workoutTime, setWorkoutTime] = useState<number>(0);
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [dailyStats, setDailyStats] = useState<DailyStats>({
    steps: 8547,
    calories: 342,
    water: 1.2, // Litros
    sleep: 7.5, // Horas
    workouts: 1
  });

  const workouts = [
    {
      id: 1,
      name: 'HIIT Cardio',
      duration: 30,
      calories: 350,
      difficulty: 'Alto',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&auto=format&fit=crop',
      exercises: [
        { name: 'Jumping Jacks', duration: 45, rest: 15 },
        { name: 'Burpees', duration: 30, rest: 20 },
        { name: 'High Knees', duration: 45, rest: 15 },
        { name: 'Mountain Climbers', duration: 30, rest: 20 }
      ]
    },
    {
      id: 2,
      name: 'Strength Training',
      duration: 45,
      calories: 280,
      difficulty: 'Medio',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&auto=format&fit=crop',
      exercises: [
        { name: 'Push-ups', reps: 12, sets: 3 },
        { name: 'Squats', reps: 15, sets: 3 },
        { name: 'Planks', duration: 60, sets: 3 },
        { name: 'Lunges', reps: 10, sets: 3 }
      ]
    },
    {
      id: 3,
      name: 'Yoga Flow',
      duration: 25,
      calories: 120,
      difficulty: 'Bajo',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&auto=format&fit=crop',
      exercises: [
        { name: 'Sun Salutation', duration: 180 },
        { name: 'Warrior Pose', duration: 120 },
        { name: 'Tree Pose', duration: 90 },
        { name: 'Savasana', duration: 300 }
      ]
    }
  ];

  const achievements = [
    { id: 1, title: '7 Días Activo', description: 'Ejercítate 7 días seguidos', progress: 85, completed: false, icon: '🔥' },
    { id: 2, title: '10K Pasos', description: 'Camina 10,000 pasos en un día', progress: 100, completed: true, icon: '👟' },
    { id: 3, title: 'Madrugador', description: 'Entrena antes de las 7 AM', progress: 60, completed: false, icon: '🌅' },
    { id: 4, title: 'Hidratado', description: 'Bebe 2L de agua diariamente', progress: 100, completed: true, icon: '💧' }
  ];

  const weeklyProgress = [
    { day: 'Lun', calories: 280, steps: 8500, active: true },
    { day: 'Mar', calories: 320, steps: 9200, active: true },
    { day: 'Mié', calories: 180, steps: 6800, active: false },
    { day: 'Jue', calories: 420, steps: 11000, active: true },
    { day: 'Vie', calories: 350, steps: 8900, active: true },
    { day: 'Sab', calories: 290, steps: 7500, active: true },
    { day: 'Dom', calories: 240, steps: 6200, active: false }
  ];

  // Timer effect for active workout
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isWorkoutActive) {
      interval = setInterval(() => {
        setWorkoutTime(prev => prev + 1);
      }, 1000);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isWorkoutActive]);

  // Utility function to format seconds into MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const BottomNavigation = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 max-w-md mx-auto shadow-2xl z-10 rounded-t-xl">
      <div className="flex justify-around items-center">
        {/* Dashboard Tab */}
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
            activeTab === 'dashboard' ? 'text-emerald-600 bg-emerald-50' : 'text-gray-600 hover:text-emerald-500'
          }`}
        >
          <Activity className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Dashboard</span>
        </button>
        
        {/* Workouts Tab */}
        <button
          onClick={() => setActiveTab('workouts')}
          className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
            activeTab === 'workouts' ? 'text-emerald-600 bg-emerald-50' : 'text-gray-600 hover:text-emerald-500'
          }`}
        >
          <Target className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Entrenar</span>
        </button>
        
        {/* Progress Tab */}
        <button
          onClick={() => setActiveTab('progress')}
          className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
            activeTab === 'progress' ? 'text-emerald-600 bg-emerald-50' : 'text-gray-600 hover:text-emerald-500'
          }`}
        >
          <TrendingUp className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Progreso</span>
        </button>
        
        {/* Profile Tab */}
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
            activeTab === 'profile' ? 'text-emerald-600 bg-emerald-50' : 'text-gray-600 hover:text-emerald-500'
          }`}
        >
          <User className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Perfil</span>
        </button>
      </div>
    </div>
  );

  const DashboardView = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-600 to-teal-600 px-6 pt-12 pb-8 text-white">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-emerald-100 text-sm">Buenos días,</p>
            <h1 className="text-3xl font-extrabold">Alex Rodriguez</h1>
          </div>
          <div className="w-12 h-12 bg-white/20 border-2 border-white rounded-full flex items-center justify-center">
            <User className="w-6 h-6" />
          </div>
        </div>

        {/* Daily Goal Progress */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Meta Diaria</h3>
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full font-bold">85%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3 mb-4">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 h-3 rounded-full" style={{width: '85%'}}></div>
          </div>
          <p className="text-emerald-100 text-sm">¡Excelente progreso! Solo faltan **15 min de actividad**</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Pasos */}
          <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Activity className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{dailyStats.steps.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Pasos</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{width: `${(dailyStats.steps / 10000) * 100}%`}}></div>
            </div>
          </div>

          {/* Calorías */}
          <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{dailyStats.calories}</p>
                <p className="text-sm text-gray-600">Calorías</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-orange-500 h-2 rounded-full" style={{width: `${(dailyStats.calories / 500) * 100}%`}}></div>
            </div>
          </div>

          {/* Agua */}
          <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                <Droplets className="w-5 h-5 text-cyan-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{dailyStats.water}L</p>
                <p className="text-sm text-gray-600">Agua</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-cyan-500 h-2 rounded-full" style={{width: `${(dailyStats.water / 2) * 100}%`}}></div>
            </div>
          </div>

          {/* Sueño */}
          <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                <Moon className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{dailyStats.sleep}h</p>
                <p className="text-sm text-gray-600">Sueño</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-indigo-500 h-2 rounded-full" style={{width: `${(dailyStats.sleep / 8) * 100}%`}}></div>
            </div>
          </div>
        </div>

        {/* Quick Actions - The missing section is here */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
          <div className="grid grid-cols-3 gap-4">
            {/* 1. Log Water */}
            <button
              onClick={() => setDailyStats({...dailyStats, water: dailyStats.water + 0.25})}
              className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white p-4 rounded-xl text-center shadow-md hover:shadow-lg transition-shadow"
            >
              <Plus className="w-6 h-6 mx-auto mb-2" />
              <p className="text-sm font-medium">Agua</p>
            </button>
            
            {/* 2. Log Heart Rate (Pulso) - Added onClick handler */}
            <button
              onClick={() => console.log('Simulating heart rate logging...') /* Placeholder action */}
              className="bg-gradient-to-br from-purple-500 to-pink-600 text-white p-4 rounded-xl text-center shadow-md hover:shadow-lg transition-shadow"
            >
              <Heart className="w-6 h-6 mx-auto mb-2" />
              <p className="text-sm font-medium">Pulso</p>
            </button>
            
            {/* 3. Start Workout (Entrenar) - Completed with user's provided snippet */}
            <button
              onClick={() => setActiveTab('workouts')}
              className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-4 rounded-xl text-center shadow-md hover:shadow-lg transition-shadow"
            >
              <Play className="w-6 h-6 mx-auto mb-2" />
              <p className="text-sm font-medium">Entrenar</p>
            </button>
          </div>
        </div>

        {/* Weekly Overview */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumen Semanal</h3>
          <div className="flex justify-between items-end mb-4" style={{height: '120px'}}>
            {weeklyProgress.map((day) => (
              <div key={day.day} className="flex flex-col items-center flex-1 mx-0.5">
                <div 
                  className={`w-6 rounded-t-lg mb-2 transform transition-all duration-300 ${day.active ? 'bg-emerald-500 shadow-lg shadow-emerald-200' : 'bg-gray-300'}`}
                  style={{height: `${(day.calories / 500) * 80}px`, minHeight: '10px'}}
                ></div>
                <p className={`text-xs font-medium ${day.active ? 'text-gray-900 font-bold' : 'text-gray-600'}`}>{day.day}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>0 cal</span>
            <span>500 cal</span>
          </div>
        </div>
      </div>
    </div>
  );

  const WorkoutsView = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-600 to-red-600 px-6 pt-12 pb-8 text-white">
        <h1 className="text-3xl font-extrabold mb-4">Entrenamientos</h1>
        <div className="flex justify-between space-x-4">
          <div className="text-center bg-white/10 p-3 rounded-xl flex-1">
            <p className="text-2xl font-bold">12</p>
            <p className="text-orange-100 text-sm">Esta semana</p>
          </div>
          <div className="text-center bg-white/10 p-3 rounded-xl flex-1">
            <p className="text-2xl font-bold">156</p>
            <p className="text-orange-100 text-sm">Este mes</p>
          </div>
          <div className="text-center bg-white/10 p-3 rounded-xl flex-1">
            <p className="text-2xl font-bold">2.3k</p>
            <p className="text-orange-100 text-sm">Calorías</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Active Workout */}
        {isWorkoutActive && selectedWorkout && (
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white mb-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">{selectedWorkout.name}</h3>
              <div className="flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full">
                <Clock className="w-4 h-4" />
                <span className="font-mono text-xl">{formatTime(workoutTime)}</span>
              </div>
            </div>
            
            <p className="text-sm text-emerald-100 mb-4">¡Sigue con el excelente trabajo!</p>

            <div className="flex space-x-4">
              <button
                onClick={() => setIsWorkoutActive(false)}
                className="flex-1 bg-white/20 px-6 py-3 rounded-xl font-medium hover:bg-white/30 transition-colors flex items-center justify-center space-x-2 shadow-md"
              >
                <Pause className="w-5 h-5" />
                <span>Pausar</span>
              </button>
              
              <button
                onClick={() => {
                  // Simulate logging workout completion
                  setDailyStats(prev => ({ ...prev, workouts: prev.workouts + 1, calories: prev.calories + 100 }));
                  setIsWorkoutActive(false);
                  setWorkoutTime(0);
                  setSelectedWorkout(null);
                }}
                className="flex-1 bg-red-500/80 px-6 py-3 rounded-xl font-medium hover:bg-red-600 transition-colors flex items-center justify-center shadow-md"
              >
                Terminar
              </button>
            </div>
          </div>
        )}

        {/* Workout Categories */}
        <div className="flex space-x-3 overflow-x-auto pb-2 mb-6 scrollbar-hide">
          {['Todos', 'HIIT', 'Fuerza', 'Yoga', 'Cardio', 'Estiramiento'].map(category => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-colors border ${
                category === 'Todos' 
                  ? 'bg-orange-500 text-white border-orange-600 shadow-md' 
                  : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Workout List */}
        <div className="space-y-4">
          {workouts.map(workout => (
            <div key={workout.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="relative">
                {/* Image using a fallback onerror for reliability */}
                <img
                  src={workout.image}
                  alt={workout.name}
                  className="w-full h-32 object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).onerror = null; (e.target as HTMLImageElement).src = "https://placehold.co/400x128/f0f0f0/6b7280?text=Ejercicio" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-white font-bold text-lg">{workout.name}</h3>
                  <div className="flex items-center space-x-4 text-white/80 text-sm mt-1">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{workout.duration} min</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Flame className="w-4 h-4" />
                      <span>{workout.calories} cal</span>
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      workout.difficulty === 'Alto' ? 'bg-red-500 text-white' :
                      workout.difficulty === 'Medio' ? 'bg-yellow-500 text-black' : 'bg-green-500 text-white'
                    }`}>
                      {workout.difficulty}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    {workout.exercises.length} ejercicios
                  </div>
                  <button
                    onClick={() => {
                      setSelectedWorkout(workout);
                      setIsWorkoutActive(true);
                      setWorkoutTime(0);
                    }}
                    disabled={isWorkoutActive}
                    className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-xl font-medium hover:from-orange-600 hover:to-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 shadow-lg shadow-orange-200"
                  >
                    <Play className="w-4 h-4" />
                    <span>Iniciar</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Workout */}
        <div className="mt-6">
          <button className="w-full bg-white border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:bg-gray-50 transition-colors shadow-inner">
            <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600 font-medium text-lg">Crear Rutina Personalizada</p>
            <p className="text-gray-500 text-sm">Diseña tu propio entrenamiento</p>
          </button>
        </div>
      </div>
    </div>
  );

  const ProgressView = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-indigo-600 px-6 pt-12 pb-8 text-white">
        <h1 className="text-3xl font-extrabold mb-6">Mi Progreso</h1>
        <div className="flex space-x-6">
          <div className="text-center">
            <p className="text-3xl font-bold">-5.2kg</p>
            <p className="text-purple-100 text-sm">Pérdida (Este mes)</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">18.5</p>
            <p className="text-purple-100 text-sm">BMI actual</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Achievements */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
            <Award className="w-5 h-5 text-yellow-500" /> <span>Logros Desbloqueados</span>
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {achievements.map(achievement => (
              <div key={achievement.id} className={`p-4 rounded-2xl border-2 transition-all shadow-md ${
                achievement.completed ? 'bg-emerald-50 border-emerald-400' : 'bg-white border-gray-200'
              }`}>
                <div className="text-3xl mb-2">{achievement.icon}</div>
                <h4 className={`font-bold mb-1 ${achievement.completed ? 'text-emerald-800' : 'text-gray-900'}`}>
                  {achievement.title}
                </h4>
                <p className="text-xs text-gray-600 mb-3 h-8 overflow-hidden">{achievement.description}</p>
                
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${achievement.completed ? 'bg-emerald-500' : 'bg-purple-500'}`}
                    style={{width: `${achievement.progress}%`}}
                  ></div>
                </div>
                <p className="text-xs text-gray-600 font-medium">{achievement.progress}% completado</p>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Stats */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Estadísticas Mensuales</h3>
          
          <div className="space-y-4">
            {/* Entrenamientos */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Activity className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Entrenamientos</p>
                  <p className="text-sm text-gray-600">24 sesiones completadas</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-blue-600">24</p>
            </div>

            {/* Calorías Quemadas */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Flame className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Calorías Quemadas</p>
                  <p className="text-sm text-gray-600">Promedio diario: 445 cal</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-orange-600">13.4k</p>
            </div>

            {/* Tiempo Activo */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Tiempo Activo</p>
                  <p className="text-sm text-gray-600">18 horas esta semana</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-green-600">72h</p>
            </div>
          </div>
        </div>

        {/* Body Measurements */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Medidas Corporales</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-2xl font-bold text-gray-900">72.5kg</p>
              <p className="text-sm text-gray-600">Peso Actual</p>
              <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center justify-center">
                <TrendingUp className="w-3 h-3 rotate-180 mr-0.5" /> -2.1kg esta semana
              </p>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-2xl font-bold text-gray-900">18.5%</p>
              <p className="text-sm text-gray-600">Grasa Corporal</p>
              <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center justify-center">
                <TrendingUp className="w-3 h-3 rotate-180 mr-0.5" /> -1.3% este mes
              </p>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-2xl font-bold text-gray-900">45.2kg</p>
              <p className="text-sm text-gray-600">Masa Muscular</p>
              <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center justify-center">
                <TrendingUp className="w-3 h-3 mr-0.5" /> +0.8kg este mes
              </p>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-2xl font-bold text-gray-900">85cm</p>
              <p className="text-sm text-gray-600">Cintura</p>
              <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center justify-center">
                <TrendingUp className="w-3 h-3 rotate-180 mr-0.5" /> -3cm este mes
              </p>
            </div>
          </div>
          
          <button
            onClick={() => console.log('Opening measurement update form...')}
            className="w-full mt-4 bg-purple-100 text-purple-700 py-3 rounded-xl font-medium hover:bg-purple-200 transition-colors shadow-md"
          >
            Actualizar Medidas
          </button>
        </div>
      </div>
    </div>
  );

  const ProfileView = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 px-6 pt-12 pb-8 text-white">
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative w-16 h-16 bg-white/30 border-2 border-white rounded-full flex items-center justify-center shadow-lg">
            <User className="w-8 h-8" />
            <button className="absolute bottom-0 right-0 p-1 bg-yellow-400 rounded-full border border-white hover:bg-yellow-500">
                <Camera className="w-3 h-3 text-indigo-900" />
            </button>
          </div>
          <div>
            <h1 className="text-3xl font-extrabold">Alex Rodriguez</h1>
            <p className="text-indigo-100">Miembro desde Enero 2024</p>
            <p className="text-indigo-100 text-sm font-semibold mt-1 bg-white/20 px-2 py-0.5 rounded-full inline-block">Nivel: Intermedio</p>
          </div>
        </div>
        
        <div className="flex justify-between space-x-6">
          <div className="text-center bg-white/10 p-3 rounded-xl flex-1">
            <p className="text-xl font-bold">156</p>
            <p className="text-indigo-100 text-sm">Entrenamientos</p>
          </div>
          <div className="text-center bg-white/10 p-3 rounded-xl flex-1">
            <p className="text-xl font-bold">23</p>
            <p className="text-indigo-100 text-sm">Logros</p>
          </div>
          <div className="text-center bg-white/10 p-3 rounded-xl flex-1">
            <p className="text-xl font-bold">12</p>
            <p className="text-indigo-100 text-sm">Racha días</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Personal Info */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Información Personal</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600">Edad</span>
              <span className="font-bold text-gray-900">28 años</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600">Altura</span>
              <span className="font-bold text-gray-900">175 cm</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-600">Peso objetivo</span>
              <span className="font-bold text-gray-900">70 kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Nivel de actividad</span>
              <span className="font-bold text-gray-900">Moderadamente activo</span>
            </div>
          </div>
          
          <button className="w-full mt-4 bg-indigo-100 text-indigo-700 py-3 rounded-xl font-medium hover:bg-indigo-200 transition-colors shadow-md">
            Editar Perfil
          </button>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Preferencias</h3>
          
          <div className="space-y-4">
            {/* Toggle components (simulated) */}
            {[
              { label: 'Recordatorios de entrenamiento', isActive: true },
              { label: 'Recordatorios de agua', isActive: true },
              { label: 'Modo oscuro', isActive: false },
              { label: 'Sincronizar con salud', isActive: true }
            ].map((pref, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-gray-600">{pref.label}</span>
                {/* Simple Toggle Switch */}
                <div className={`w-12 h-6 rounded-full relative p-0.5 transition-colors ${pref.isActive ? 'bg-indigo-600' : 'bg-gray-300'}`}>
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform duration-300 shadow-md ${pref.isActive ? 'translate-x-full' : 'translate-x-0'}`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <button className="w-full bg-white rounded-xl p-4 shadow-lg text-left hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Award className="w-6 h-6 text-yellow-500" />
                <div>
                  <p className="font-semibold text-gray-900">Mis Logros</p>
                  <p className="text-sm text-gray-600">Ver todos los logros desbloqueados</p>
                </div>
              </div>
              <span className="text-gray-400 font-bold text-lg">›</span>
            </div>
          </button>

          <button className="w-full bg-white rounded-xl p-4 shadow-lg text-left hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Camera className="w-6 h-6 text-blue-500" />
                <div>
                  <p className="font-semibold text-gray-900">Fotos de Progreso</p>
                  <p className="text-sm text-gray-600">Seguimiento visual de tu transformación</p>
                </div>
              </div>
              <span className="text-gray-400 font-bold text-lg">›</span>
            </div>
          </button>

          <button className="w-full bg-white rounded-xl p-4 shadow-lg text-left hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <MapPin className="w-6 h-6 text-green-500" />
                <div>
                  <p className="font-semibold text-gray-900">Encontrar Gimnasios</p>
                  <p className="text-sm text-gray-600">Ubicaciones cercanas a ti</p>
                </div>
              </div>
              <span className="text-gray-400 font-bold text-lg">›</span>
            </div>
          </button>
        </div>

        {/* Logout */}
        <button className="w-full mt-6 bg-red-50 border border-red-200 text-red-600 py-4 rounded-xl font-semibold hover:bg-red-100 transition-colors shadow-md">
          Cerrar Sesión
        </button>
      </div>
    </div>
  );

  const renderActiveView = () => {
    switch(activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'workouts':
        return <WorkoutsView />;
      case 'progress':
        return <ProgressView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="relative font-sans antialiased min-h-screen w-full bg-gray-50">
      {/* Wrapper to constrain max width como dispositivo móvil */}
      <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen w-full">
        {renderActiveView()}
      </div>
      <BottomNavigation />
    </div>
  );
};

export default App;
