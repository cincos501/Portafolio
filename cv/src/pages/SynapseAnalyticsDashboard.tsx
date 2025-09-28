import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Eye, Download, Filter, Settings, UserCheck, UserX, Edit, MoreVertical, Activity, Target, Zap, X } from 'lucide-react';

const SynapseAnalytics = () => {
  // Declaración de ViewKey y uso en activeView
  type ViewKey = 'dashboard' | 'reports' | 'users' | 'real-time' | 'settings';
  const [activeView, setActiveView] = useState<ViewKey>('dashboard');
  const views: ViewKey[] = ['dashboard', 'reports', 'users', 'real-time', 'settings'];

  const [dateRange, setDateRange] = useState('30');
  const [reportConfig, setReportConfig] = useState({
    dateFrom: '2024-01-01',
    dateTo: '2024-06-30',
    metrics: [],
    format: 'pdf'
  });

  // Tipos para las keys de vistas
  const viewMap: Record<ViewKey, { icon: React.FC<{ className?: string }>; label: string }> = {
    dashboard: { icon: TrendingUp, label: 'Dashboard' },
    reports: { icon: Download, label: 'Reportes' },
    users: { icon: Users, label: 'Usuarios' },
    'real-time': { icon: Zap, label: 'Tiempo Real' },
    settings: { icon: Settings, label: 'Configuración' }
  };

  const [users, setUsers] = useState<{
    id: number;
    name: string;
    email: string;
    role: string;
    status: string;
    lastLogin: string;
    permissions: string[];
  }[]>([
    {
      id: 1,
      name: 'Ana García',
      email: 'ana.garcia@company.com',
      role: 'Admin',
      status: 'active',
      lastLogin: '2024-01-15 14:30',
      permissions: ['dashboard', 'reports', 'users', 'settings']
    },
    {
      id: 2,
      name: 'Carlos López',
      email: 'carlos.lopez@company.com',
      role: 'Analyst',
      status: 'active',
      lastLogin: '2024-01-15 09:15',
      permissions: ['dashboard', 'reports']
    },
    {
      id: 3,
      name: 'María Rodríguez',
      email: 'maria.rodriguez@company.com',
      role: 'Viewer',
      status: 'inactive',
      lastLogin: '2024-01-10 16:45',
      permissions: ['dashboard']
    },
    {
      id: 4,
      name: 'Pedro Martínez',
      email: 'pedro.martinez@company.com',
      role: 'Manager',
      status: 'active',
      lastLogin: '2024-01-15 11:22',
      permissions: ['dashboard', 'reports', 'users']
    }
  ]);
  
  const [] = useState<{
    id: number;
    name: string;
    email: string;
    role: string;
    status: string;
    lastLogin: string;
    permissions: string[];
  } | null>(null);

  // Datos simulados para gráficos
  const salesData = [
    { month: 'Ene', sales: 65000, orders: 1200, customers: 800 },
    { month: 'Feb', sales: 71000, orders: 1350, customers: 920 },
    { month: 'Mar', sales: 58000, orders: 1100, customers: 750 },
    { month: 'Abr', sales: 78000, orders: 1480, customers: 1020 },
    { month: 'May', sales: 82000, orders: 1560, customers: 1100 },
    { month: 'Jun', sales: 89000, orders: 1680, customers: 1250 }
  ];
  const revenueData = [
    { date: '01', revenue: 24000, profit: 12000 },
    { date: '08', revenue: 28000, profit: 14500 },
    { date: '15', revenue: 32000, profit: 16800 },
    { date: '22', revenue: 29000, profit: 15200 },
    { date: '29', revenue: 35000, profit: 18900 }
  ];
  const categoryData = [
    { name: 'Electrónicos', value: 35, color: '#8B5CF6' },
    { name: 'Ropa', value: 25, color: '#06B6D4' },
    { name: 'Hogar', value: 20, color: '#10B981' },
    { name: 'Deportes', value: 12, color: '#F59E0B' },
    { name: 'Otros', value: 8, color: '#EF4444' }
  ];
  const trafficData = [
    { source: 'Directo', visitors: 45000, percentage: 35 },
    { source: 'Google', visitors: 38000, percentage: 30 },
    { source: 'Social Media', visitors: 25000, percentage: 20 },
    { source: 'Email', visitors: 12000, percentage: 10 },
    { source: 'Referidos', visitors: 6000, percentage: 5 }
  ];
  const metricOptions = [
    { id: 'sales', label: 'Ventas', icon: DollarSign },
    { id: 'orders', label: 'Pedidos', icon: ShoppingCart },
    { id: 'customers', label: 'Clientes', icon: Users },
    { id: 'traffic', label: 'Tráfico Web', icon: Eye },
    { id: 'conversion', label: 'Conversión', icon: Target }
  ];

  // --- SUBCOMPONENTES DE UI ---

  // Navegación lateral
  const Navigation = () => (
    <div className="bg-gray-900 text-white p-4 h-full shadow-2xl">
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
          <Activity className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-extrabold text-white">Synapse</h1>
          <p className="text-xs text-gray-400">Analytics Suite</p>
        </div>
      </div>
            
      <nav className="space-y-2">
        {views.map((view) => {
          const Icon = viewMap[view].icon;
          return (
            <button
              key={view}
              onClick={() => setActiveView(view)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-medium ${
                activeView === view 
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-lg transform scale-[1.02]' 
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{viewMap[view].label}</span>
            </button>
          );
        })}
      </nav>
            
      <div className="mt-auto p-4 bg-gray-800 rounded-xl shadow-inner absolute bottom-4 w-[calc(100%-3rem)]">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 bg-violet-500 rounded-full flex items-center justify-center text-sm font-bold text-white">
            JD
          </div>
          <div>
            <p className="text-sm font-medium text-white">John Doe</p>
            <p className="text-xs text-gray-400">Admin</p>
          </div>
        </div>
        <button className="w-full text-left text-xs text-gray-400 hover:text-white transition-colors border-t border-gray-700 pt-2">
          Cerrar Sesión
        </button>
      </div>
    </div>
  );

  // KPICard tipado
  interface KPICardProps {
    title: string;
    value: number | string;
    change: string;
    icon: React.FC<{ className?: string }>;
    trend?: 'up' | 'down';
    prefix?: string;
    suffix?: string;
  }
  const KPICard: React.FC<KPICardProps> = ({ title, value, change, icon: Icon, trend = 'up', prefix = '', suffix = '' }) => (
    <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-violet-500 transition-all shadow-xl">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-xl shadow-md">
            <Icon className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className={`flex items-center space-x-1 text-sm font-semibold p-1.5 rounded-full ${
          trend === 'up' ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'
        }`}>
          {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span>{change}</span>
        </div>
      </div>
      <h3 className="text-gray-300 font-medium mb-1">{title}</h3>
      <div className="text-4xl font-extrabold text-white">
        {prefix}{value.toLocaleString()}{suffix}
      </div>
      <p className="text-gray-400 text-sm mt-1">vs período anterior</p>
    </div>
  );

  // --- VISTAS ---

  // Vista: Dashboard
  const Dashboard = () => (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-1">Dashboard Principal</h2>
          <p className="text-gray-400">Resumen de métricas clave de tu negocio</p>
        </div>
        <div className="flex items-center space-x-4">
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-xl focus:ring-2 focus:ring-violet-500"
          >
            <option value="7">Últimos 7 días</option>
            <option value="30">Últimos 30 días</option>
            <option value="90">Últimos 90 días</option>
            <option value="180">Últimos 180 días</option>
          </select>
          <button className="flex items-center space-x-2 bg-gradient-to-r from-violet-600 to-cyan-600 text-white px-4 py-2 rounded-xl hover:from-violet-700 hover:to-cyan-700 transition-all shadow-lg">
            <Download className="w-4 h-4" />
            <span>Exportar</span>
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Ingresos Totales"
          value={89432}
          change="+12.5%"
          icon={DollarSign}
          prefix="$"
          trend="up"
        />
        <KPICard 
          title="Nuevos Usuarios"
          value={2847}
          change="+8.2%"
          icon={Users}
          trend="up"
        />
        <KPICard 
          title="Pedidos"
          value={1238}
          change="-2.1%"
          icon={ShoppingCart}
          trend="down"
        />
        <KPICard 
          title="Tasa Conversión"
          value={3.24}
          change="+0.8%"
          icon={Target}
          suffix="%"
          trend="up"
        />
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Ventas Mensuales</h3>
            <button className="text-gray-400 hover:text-white">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <Tooltip 
                formatter={(value) => [`$${value.toLocaleString()}`, 'Ventas']}
                labelStyle={{ color: '#E5E7EB' }}
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '12px',
                  color: '#F3F4F6'
                }}
              />
              <Bar dataKey="sales" fill="url(#gradient1)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="gradient1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.4} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Ingresos vs Ganancia</h3>
            <button className="text-gray-400 hover:text-white">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '12px',
                  color: '#F3F4F6'
                }}
              />
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="revenue" stroke="#8B5CF6" fillOpacity={1} fill="url(#colorRevenue)" name="Ingresos" />
              <Area type="monotone" dataKey="profit" stroke="#06B6D4" fillOpacity={1} fill="url(#colorProfit)" name="Ganancia" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Distribución por Categoría</h3>
            <button className="text-gray-400 hover:text-white">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={(props) => {
                  // PieLabelRenderProps: { name?: string; percent?: number; ... }
                  const name = props.name ?? '';
                  const percent = typeof props.percent === 'number' ? props.percent : 0;
                  return `${name} (${(percent * 100).toFixed(0)}%)`;
                }}
                labelLine={false}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number, props: any) => [`${value}%`, props.payload.name]}
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '12px',
                  color: '#F3F4F6'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Fuentes de Tráfico</h3>
            <button className="text-gray-400 hover:text-white">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-4 pt-4">
            {trafficData.map((source, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3 w-1/3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: categoryData[index % categoryData.length].color }}></div>
                  <span className="text-gray-300 font-medium">{source.source}</span>
                </div>
                <div className="flex items-center space-x-4 w-2/3">
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="h-2 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${source.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-white font-bold w-12 text-right">
                    {source.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Vista: Reportes
  const ReportsView = () => {
    const [selectedMetrics, setSelectedMetrics] = useState(['sales', 'orders']);
    const [confirmationMessage, setConfirmationMessage] = useState('');

    const handleMetricToggle = (metricId: string) => {
      setSelectedMetrics(prev => 
        prev.includes(metricId)
          ? prev.filter(id => id !== metricId)
          : [...prev, metricId]
      );
    };

    const handleGenerateReport = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      // Reemplazo de alert() por mensaje interno de UI
      setConfirmationMessage('Reporte generado exitosamente. Se enviará a tu email en unos minutos.');
      setTimeout(() => setConfirmationMessage(''), 5000); // Ocultar después de 5 segundos
    };

    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white mb-1">Generador de Reportes</h2>
            <p className="text-gray-400">Crea reportes personalizados con las métricas que necesitas</p>
          </div>
        </div>
        
        {/* Banner de confirmación */}
        {confirmationMessage && (
            <div className="bg-green-800 text-white p-4 rounded-xl flex items-center justify-between shadow-xl border border-green-700">
                <span>{confirmationMessage}</span>
                <button onClick={() => setConfirmationMessage('')} className="ml-4 p-1 rounded-full hover:bg-green-700 transition-colors">
                    <X className="w-5 h-5" />
                </button>
            </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulario */}
          <div className="lg:col-span-2 bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl">
            <h3 className="text-xl font-semibold text-white mb-6">Configuración del Reporte</h3>
                        
            <form onSubmit={handleGenerateReport} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 font-medium mb-2">Fecha Inicio</label>
                  <input
                    type="date"
                    value={reportConfig.dateFrom}
                    onChange={(e) => setReportConfig({...reportConfig, dateFrom: e.target.value})}
                    className="w-full bg-gray-900 border border-gray-600 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-violet-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-medium mb-2">Fecha Fin</label>
                  <input
                    type="date"
                    value={reportConfig.dateTo}
                    onChange={(e) => setReportConfig({...reportConfig, dateTo: e.target.value})}
                    className="w-full bg-gray-900 border border-gray-600 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-violet-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-medium mb-4">Métricas a Incluir</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {metricOptions.map(metric => {
                    const Icon = metric.icon;
                    const isChecked = selectedMetrics.includes(metric.id);
                    return (
                      <label 
                        key={metric.id} 
                        className={`flex items-center space-x-3 p-4 rounded-xl cursor-pointer transition-all border ${
                            isChecked ? 'bg-violet-900/40 border-violet-500 shadow-md' : 'bg-gray-900 border-gray-700 hover:bg-gray-700'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleMetricToggle(metric.id)}
                          className="w-5 h-5 text-violet-600 bg-gray-900 border-gray-600 rounded focus:ring-violet-500 checked:bg-violet-600 checked:border-violet-600"
                        />
                        <Icon className={`w-5 h-5 ${isChecked ? 'text-violet-400' : 'text-gray-500'}`} />
                        <span className={`text-sm ${isChecked ? 'text-white font-medium' : 'text-gray-300'}`}>{metric.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-medium mb-2">Formato de Exportación</label>
                <select
                  value={reportConfig.format}
                  onChange={(e) => setReportConfig({...reportConfig, format: e.target.value})}
                  className="w-full bg-gray-900 border border-gray-600 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-violet-500 transition-colors"
                >
                  <option value="pdf">PDF</option>
                  <option value="excel">Excel (XLSX)</option>
                  <option value="csv">CSV</option>
                  <option value="json">JSON</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={selectedMetrics.length === 0 || !reportConfig.dateFrom || !reportConfig.dateTo}
                className="w-full bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold py-4 rounded-xl hover:from-violet-700 hover:to-cyan-700 transition-all transform hover:scale-[1.01] disabled:opacity-50 disabled:hover:scale-100"
              >
                Generar Reporte
              </button>
            </form>
          </div>

          {/* Vista previa / Resumen */}
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl lg:sticky lg:top-6 lg:h-fit">
            <h3 className="text-xl font-semibold text-white mb-6">Resumen de Configuración</h3>
                        
            <div className="space-y-4">
              <div className="p-4 bg-gray-900 rounded-lg border border-gray-700">
                <h4 className="text-gray-300 font-medium mb-1">Período Seleccionado</h4>
                <p className="text-white text-lg font-bold">
                  {reportConfig.dateFrom || 'N/A'} - {reportConfig.dateTo || 'N/A'}
                </p>
              </div>
                            
              <div className="p-4 bg-gray-900 rounded-lg border border-gray-700">
                <h4 className="text-gray-300 font-medium mb-2">Métricas Incluidas ({selectedMetrics.length})</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedMetrics.map(metricId => {
                    const metric = metricOptions.find(m => m.id === metricId);
                    if (!metric) return null;
                    const Icon = metric.icon;
                    return (
                      <span key={metricId} className="flex items-center space-x-1 bg-violet-600/20 text-violet-300 px-3 py-1 rounded-full text-sm font-medium">
                        <Icon className="w-4 h-4" />
                        <span>{metric.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
                            
              <div className="p-4 bg-gray-900 rounded-lg border border-gray-700">
                <h4 className="text-gray-300 font-medium mb-1">Formato</h4>
                <p className="text-white text-lg font-bold uppercase">{reportConfig.format}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reportes recientes */}
        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl">
          <h3 className="text-xl font-semibold text-white mb-6">Reportes Recientes</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-700 text-left">
                  <th className="text-gray-300 font-medium py-3 px-2">Nombre</th>
                  <th className="text-gray-300 font-medium py-3 px-2">Fecha Generación</th>
                  <th className="text-gray-300 font-medium py-3 px-2">Período</th>
                  <th className="text-gray-300 font-medium py-3 px-2">Formato</th>
                  <th className="text-gray-300 font-medium py-3 px-2">Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-700 hover:bg-gray-700 transition-colors">
                  <td className="py-4 text-white px-2">Reporte Ventas Q1</td>
                  <td className="py-4 text-gray-300 px-2">15 Ene 2024</td>
                  <td className="py-4 text-gray-300 px-2">01 Ene - 31 Mar</td>
                  <td className="py-4 text-gray-300 px-2">PDF</td>
                  <td className="py-4 px-2">
                    <button className="text-violet-400 hover:text-violet-300 text-sm font-medium">Descargar</button>
                  </td>
                </tr>
                <tr className="border-b border-gray-700 hover:bg-gray-700 transition-colors">
                  <td className="py-4 text-white px-2">Análisis Usuario Diciembre</td>
                  <td className="py-4 text-gray-300 px-2">02 Ene 2024</td>
                  <td className="py-4 text-gray-300 px-2">01 Dic - 31 Dic</td>
                  <td className="py-4 text-gray-300 px-2">Excel</td>
                  <td className="py-4 px-2">
                    <button className="text-violet-400 hover:text-violet-300 text-sm font-medium">Descargar</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // Vista: Usuarios
  const UsersView = () => {
    const [editingUser, setEditingUser] = useState<{
      id: number;
      name: string;
      email: string;
      role: string;
      status: string;
      lastLogin: string;
      permissions: string[];
    } | null>(null);

    const handleEditUser = (user: {
      id: number;
      name: string;
      email: string;
      role: string;
      status: string;
      lastLogin: string;
      permissions: string[];
    }) => {
      setEditingUser({ ...user }); // Clonar para edición
    };

    const handleSaveUser = () => {
      setUsers(users.map(u => u.id === editingUser!.id ? editingUser! : u));
      setEditingUser(null);
    };

    const handleToggleUserStatus = (userId: number) => {
      setUsers(users.map(u => 
        u.id === userId
          ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' }
          : u
      ));
    };

    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white mb-1">Gestión de Usuarios</h2>
            <p className="text-gray-400">Administra usuarios y permisos del sistema</p>
          </div>
          <button className="bg-gradient-to-r from-violet-600 to-cyan-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-violet-700 hover:to-cyan-700 transition-all shadow-lg">
            Agregar Nuevo Usuario
          </button>
        </div>

        {/* Resumen de Estado de Usuarios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl">
            <div className="flex items-center space-x-3">
              <UserCheck className="w-10 h-10 text-green-400 p-2 bg-green-900/30 rounded-lg" />
              <div>
                <h3 className="text-gray-300 font-semibold">Usuarios Activos</h3>
                <p className="text-3xl font-bold text-green-400">
                  {users.filter(u => u.status === 'active').length}
                </p>
              </div>
            </div>
          </div>
                    
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl">
            <div className="flex items-center space-x-3">
              <UserX className="w-10 h-10 text-red-400 p-2 bg-red-900/30 rounded-lg" />
              <div>
                <h3 className="text-gray-300 font-semibold">Usuarios Inactivos</h3>
                <p className="text-3xl font-bold text-red-400">
                  {users.filter(u => u.status === 'inactive').length}
                </p>
              </div>
            </div>
          </div>
                    
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-xl">
            <div className="flex items-center space-x-3">
              <Users className="w-10 h-10 text-violet-400 p-2 bg-violet-900/30 rounded-lg" />
              <div>
                <h3 className="text-gray-300 font-semibold">Total Usuarios</h3>
                <p className="text-3xl font-bold text-violet-400">{users.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabla de Usuarios */}
        <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden shadow-xl">
          <div className="p-6 border-b border-gray-700 bg-gray-900/50">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <h3 className="text-xl font-semibold text-white">Lista de Usuarios</h3>
              <div className="flex items-center space-x-4">
                <input
                  type="text"
                  placeholder="Buscar usuarios..."
                  className="bg-gray-900 border border-gray-600 text-white px-4 py-2 rounded-xl focus:ring-2 focus:ring-violet-500"
                />
                <select className="bg-gray-900 border border-gray-600 text-white px-4 py-2 rounded-xl">
                  <option>Todos los roles</option>
                  <option>Admin</option>
                  <option>Manager</option>
                  <option>Analyst</option>
                  <option>Viewer</option>
                </select>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-900">
                <tr>
                  <th className="text-left text-gray-300 font-medium py-4 px-6">Usuario</th>
                  <th className="text-left text-gray-300 font-medium py-4 px-6">Rol</th>
                  <th className="text-left text-gray-300 font-medium py-4 px-6">Estado</th>
                  <th className="text-left text-gray-300 font-medium py-4 px-6">Último Acceso</th>
                  <th className="text-left text-gray-300 font-medium py-4 px-6">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id} className="border-b border-gray-700 hover:bg-gray-700 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-white font-medium">{user.name}</p>
                          <p className="text-gray-400 text-sm">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.role === 'Admin' ? 'bg-red-900/50 text-red-300' :
                        user.role === 'Manager' ? 'bg-yellow-900/50 text-yellow-300' :
                        user.role === 'Analyst' ? 'bg-blue-900/50 text-blue-300' :
                        'bg-gray-700/50 text-gray-300'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => handleToggleUserStatus(user.id)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                          user.status === 'active' 
                            ? 'bg-green-900/50 text-green-300 hover:bg-green-800/70'
                            : 'bg-red-900/50 text-red-300 hover:bg-red-800/70'
                        }`}
                      >
                        {user.status === 'active' ? 'Activo' : 'Inactivo'}
                      </button>
                    </td>
                    <td className="py-4 px-6 text-gray-300 text-sm">{user.lastLogin}</td>
                    <td className="py-4 px-6 flex items-center space-x-3">
                      <button
                        onClick={() => handleEditUser(user)}
                        className="text-violet-400 hover:text-violet-300 p-2 rounded-full hover:bg-gray-700 transition-colors"
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-700 transition-colors" title="Más opciones">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal de edición (Completado) */}
        {editingUser && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-2xl p-6 w-full max-w-lg border border-gray-700 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-semibold text-white">Editar Usuario: {editingUser.name}</h3>
                  <button onClick={() => setEditingUser(null)} className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-700">
                      <X className="w-5 h-5" />
                  </button>
              </div>
                            
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-300 font-medium mb-2">Nombre</label>
                  <input
                    type="text"
                    value={editingUser?.name ?? ''}
                    onChange={(e) => editingUser && setEditingUser({ ...editingUser, name: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-600 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                                
                <div>
                  <label className="block text-gray-300 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={editingUser?.email ?? ''}
                    onChange={(e) => editingUser && setEditingUser({ ...editingUser, email: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-600 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                                
                <div>
                  <label className="block text-gray-300 font-medium mb-2">Rol</label>
                  <select
                    value={editingUser?.role ?? ''}
                    onChange={(e) => editingUser && setEditingUser({ ...editingUser, role: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-600 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-violet-500"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Manager">Manager</option>
                    <option value="Analyst">Analyst</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                </div>

                <div className="flex justify-end space-x-4 pt-4 border-t border-gray-700">
                    <button 
                        onClick={() => setEditingUser(null)}
                        className="px-6 py-3 border border-gray-600 text-gray-300 rounded-xl hover:bg-gray-700 transition-colors"
                    >
                        Cancelar
                    </button>
                    <button 
                        onClick={handleSaveUser}
                        className="px-6 py-3 bg-gradient-to-r from-violet-600 to-cyan-600 text-white rounded-xl font-semibold hover:from-violet-700 hover:to-cyan-700 transition-all shadow-md"
                    >
                        Guardar Cambios
                    </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Vista: Tiempo Real (Placeholder)
  const RealTimeView = () => (
    <div className="p-10 text-center bg-gray-800 h-[calc(100vh-80px)] flex flex-col items-center justify-center rounded-2xl m-6 border border-gray-700 shadow-xl">
        <Zap className="w-16 h-16 text-cyan-400 mb-6 animate-pulse" />
        <h2 className="text-4xl font-extrabold text-white mb-3">Synapse Live!</h2>
        <p className="text-gray-400 max-w-lg text-lg">
            Esta sección, en una implementación real, mostraría datos de tráfico, eventos y conversiones ocurriendo en el **instante actual**.
        </p>
        <div className="mt-8 space-y-2">
            <p className="text-violet-400 font-medium">Usuarios Activos: 14</p>
            <p className="text-violet-400 font-medium">Eventos por minuto: 68</p>
        </div>
    </div>
  );

  // Vista: Configuración (Placeholder)
  const SettingsView = () => (
    <div className="p-6 space-y-8">
        <h2 className="text-3xl font-bold text-white">Configuración del Sistema</h2>
        <p className="text-gray-400">Gestiona las preferencias generales, permisos y conexiones de datos de Synapse Analytics.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 space-y-4 shadow-xl">
                <div className="flex items-center space-x-3 text-white">
                    <UserCheck className="w-6 h-6 text-violet-400" />
                    <h3 className="text-xl font-semibold">Configuración de Cuenta</h3>
                </div>
                <p className="text-gray-400">Actualiza tu nombre, email, contraseña y preferencias de notificaciones.</p>
                <button className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors">Ir a Mi Perfil &rarr;</button>
            </div>
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 space-y-4 shadow-xl">
                <div className="flex items-center space-x-3 text-white">
                    <Filter className="w-6 h-6 text-violet-400" />
                    <h3 className="text-xl font-semibold">Fuentes de Datos</h3>
                </div>
                <p className="text-gray-400">Conecta, desconecta o audita las fuentes de datos externas utilizadas para los reportes.</p>
                <button className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors">Administrar Conexiones &rarr;</button>
            </div>
        </div>
    </div>
  );

  // --- RENDERIZADO PRINCIPAL ---

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'reports':
        return <ReportsView />;
      case 'users':
        return <UsersView />;
      case 'real-time':
        return <RealTimeView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-950 text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 flex-shrink-0 relative">
        <Navigation />
      </div>
      {/* Contenido Principal */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden pt-4 pb-12">
        {renderView()}
      </main>
    </div>
  );
};

export default SynapseAnalytics;
