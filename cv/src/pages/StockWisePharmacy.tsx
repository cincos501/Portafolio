import  { useState } from 'react';
import { Search, Plus, AlertTriangle, Package, TrendingUp, Users, Calendar, Filter, Edit, Trash2, Eye, Download, Bell } from 'lucide-react';

const StockWisePharmacy = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Ibuprofeno 600mg',
      batch: 'IBU2024001',
      expiryDate: '2025-03-15',
      supplier: 'Laboratorios ABC',
      costPrice: 0.45,
      sellPrice: 1.20,
      stock: 150,
      minStock: 50,
      category: 'Analgésicos'
    },
    {
      id: 2,
      name: 'Amoxicilina 500mg',
      batch: 'AMX2024002',
      expiryDate: '2025-06-20',
      supplier: 'Farmacéutica XYZ',
      costPrice: 0.80,
      sellPrice: 2.10,
      stock: 75,
      minStock: 100,
      category: 'Antibióticos'
    },
    {
      id: 3,
      name: 'Paracetamol 500mg',
      batch: 'PAR2024003',
      expiryDate: '2025-12-31',
      supplier: 'MediCorp',
      costPrice: 0.25,
      sellPrice: 0.75,
      stock: 25,
      minStock: 200,
      category: 'Analgésicos'
    },
    {
      id: 4,
      name: 'Omeprazol 20mg',
      batch: 'OME2024004',
      expiryDate: '2025-09-10',
      supplier: 'Laboratorios ABC',
      costPrice: 0.60,
      sellPrice: 1.85,
      stock: 45,
      minStock: 80,
      category: 'Gastroprotectores'
    }
  ]);
  
  const [newProduct, setNewProduct] = useState({
    name: '',
    batch: '',
    expiryDate: '',
    supplier: '',
    costPrice: '',
    sellPrice: '',
    stock: '',
    minStock: '',
    category: ''
  });

  const [notifications] = useState([
    { id: 1, message: 'Paracetamol 500mg tiene stock crítico', type: 'warning' },
    { id: 2, message: 'Omeprazol 20mg próximo a vencer', type: 'danger' },
    { id: 3, message: 'Nueva orden recibida de Laboratorios ABC', type: 'info' }
  ]);

  const suppliers = ['Laboratorios ABC', 'Farmacéutica XYZ', 'MediCorp', 'BioFarm', 'PharmaTech'];
  const categories = ['Analgésicos', 'Antibióticos', 'Gastroprotectores', 'Cardiovasculares', 'Respiratorios'];

  const getKPIs = () => {
    const totalProducts = products.length;
    const criticalStock = products.filter(p => p.stock <= p.minStock).length;
    const totalValue = products.reduce((sum, p) => sum + (p.stock * p.sellPrice), 0);
    const lowStockPercentage = ((criticalStock / totalProducts) * 100).toFixed(1);
    
    return {
      totalProducts,
      criticalStock,
      totalValue: totalValue.toFixed(2),
      lowStockPercentage
    };
  };

  const handleAddProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const product = {
      id: Date.now(),
      ...newProduct,
      costPrice: parseFloat(newProduct.costPrice),
      sellPrice: parseFloat(newProduct.sellPrice),
      stock: parseInt(newProduct.stock),
      minStock: parseInt(newProduct.minStock)
    };
    
    setProducts([...products, product]);
    setNewProduct({
      name: '',
      batch: '',
      expiryDate: '',
      supplier: '',
      costPrice: '',
      sellPrice: '',
      stock: '',
      minStock: '',
      category: ''
    });
    setActiveView('dashboard');
  };

  const Navigation = () => (
    <div className="bg-slate-800 text-white p-4 h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Package className="w-8 h-8 text-blue-400" />
          <h1 className="text-xl font-bold">StockWise Pharmacy</h1>
        </div>
        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-gray-300 hover:text-white">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {notifications.length}
            </span>
          </button>
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold">JD</span>
          </div>
        </div>
      </div>
      
      <nav className="space-y-2">
        <button
          onClick={() => setActiveView('dashboard')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            activeView === 'dashboard' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-300 hover:bg-slate-700'
          }`}
        >
          <TrendingUp className="w-5 h-5" />
          <span>Dashboard</span>
        </button>
        
        <button
          onClick={() => setActiveView('products')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            activeView === 'products' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-300 hover:bg-slate-700'
          }`}
        >
          <Package className="w-5 h-5" />
          <span>Inventario</span>
        </button>
        
        <button
          onClick={() => setActiveView('add-product')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            activeView === 'add-product' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-300 hover:bg-slate-700'
          }`}
        >
          <Plus className="w-5 h-5" />
          <span>Agregar Producto</span>
        </button>
        
        <button
          onClick={() => setActiveView('critical-stock')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            activeView === 'critical-stock' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-300 hover:bg-slate-700'
          }`}
        >
          <AlertTriangle className="w-5 h-5" />
          <span>Stock Crítico</span>
        </button>

        <button
          onClick={() => setActiveView('suppliers')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            activeView === 'suppliers' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-300 hover:bg-slate-700'
          }`}
        >
          <Users className="w-5 h-5" />
          <span>Proveedores</span>
        </button>

        <button
          onClick={() => setActiveView('reports')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
            activeView === 'reports' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-300 hover:bg-slate-700'
          }`}
        >
          <Download className="w-5 h-5" />
          <span>Reportes</span>
        </button>
      </nav>
    </div>
  );

  const Dashboard = () => {
    const kpis = getKPIs();
    
    return (
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
          <div className="text-sm text-gray-500">
            Última actualización: {new Date().toLocaleString()}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500 transform hover:scale-[1.02] transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Productos</p>
                <p className="text-3xl font-bold text-gray-800">{kpis.totalProducts}</p>
              </div>
              <Package className="w-12 h-12 text-blue-500 opacity-30" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-red-500 transform hover:scale-[1.02] transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Stock Crítico</p>
                <p className="text-3xl font-bold text-gray-800">{kpis.criticalStock}</p>
              </div>
              <AlertTriangle className="w-12 h-12 text-red-500 opacity-30" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500 transform hover:scale-[1.02] transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Valor Total</p>
                <p className="text-3xl font-bold text-gray-800">${kpis.totalValue}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-green-500 opacity-30" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-yellow-500 transform hover:scale-[1.02] transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">% Stock Bajo</p>
                <p className="text-3xl font-bold text-gray-800">{kpis.lowStockPercentage}%</p>
              </div>
              <AlertTriangle className="w-12 h-12 text-yellow-500 opacity-30" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Productos Recientes</h3>
            <div className="space-y-3">
              {products.slice(0, 5).map(product => (
                <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100 hover:bg-gray-100 transition-colors">
                  <div>
                    <p className="font-medium text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-500">Stock: {product.stock}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    product.stock <= product.minStock 
                      ? 'bg-red-100 text-red-800 ring-1 ring-red-300' 
                      : 'bg-green-100 text-green-800 ring-1 ring-green-300'
                  }`}>
                    {product.stock <= product.minStock ? 'CRÍTICO' : 'OK'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Notificaciones</h3>
            <div className="space-y-3">
              {notifications.map(notification => (
                <div key={notification.id} className={`p-3 rounded-lg border-l-4 ${
                  notification.type === 'warning' ? 'bg-yellow-50 border-yellow-400' :
                  notification.type === 'danger' ? 'bg-red-50 border-red-400' :
                  'bg-blue-50 border-blue-400'
                }`}>
                  <p className="text-sm text-gray-700">{notification.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ProductsInventory = () => (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 sm:mb-0">Inventario de Productos</h2>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Buscar productos..."
              className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150"
            />
          </div>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-150 shadow-md">
            <Filter className="w-4 h-4" />
            <span>Filtrar</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Producto</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lote</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Caducidad</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-blue-50/50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{product.name}</div>
                    <div className="text-xs text-gray-500">{product.category}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.batch}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                    product.stock <= product.minStock
                      ? 'bg-red-100 text-red-800'
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {product.stock}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">${product.sellPrice}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.expiryDate}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2 flex items-center">
                  <button className="p-1 text-blue-600 hover:text-blue-800 rounded-full hover:bg-blue-100 transition">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-green-600 hover:text-green-800 rounded-full hover:bg-green-100 transition">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-red-600 hover:text-red-800 rounded-full hover:bg-red-100 transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const AddProduct = () => (
    <div className="p-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Agregar Nuevo Producto</h2>
        
        <form onSubmit={handleAddProduct} className="bg-white p-8 rounded-xl shadow-lg space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nombre del Producto</label>
              <input
                type="text"
                required
                value={newProduct.name}
                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 transition duration-150"
                placeholder="Ej: Ibuprofeno 600mg"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Número de Lote</label>
              <input
                type="text"
                required
                value={newProduct.batch}
                onChange={(e) => setNewProduct({...newProduct, batch: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 transition duration-150"
                placeholder="Ej: IBU2024001"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fecha de Caducidad</label>
              <input
                type="date"
                required
                value={newProduct.expiryDate}
                onChange={(e) => setNewProduct({...newProduct, expiryDate: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 transition duration-150"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Proveedor</label>
              <select
                required
                value={newProduct.supplier}
                onChange={(e) => setNewProduct({...newProduct, supplier: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 transition duration-150 bg-white"
              >
                <option value="">Seleccionar proveedor</option>
                {suppliers.map(supplier => (
                  <option key={supplier} value={supplier}>{supplier}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Precio de Costo ($)</label>
              <input
                type="number"
                step="0.01"
                required
                value={newProduct.costPrice}
                onChange={(e) => setNewProduct({...newProduct, costPrice: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 transition duration-150"
                placeholder="0.00"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Precio de Venta ($)</label>
              <input
                type="number"
                step="0.01"
                required
                value={newProduct.sellPrice}
                onChange={(e) => setNewProduct({...newProduct, sellPrice: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 transition duration-150"
                placeholder="0.00"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Stock Inicial</label>
              <input
                type="number"
                required
                value={newProduct.stock}
                onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 transition duration-150"
                placeholder="0"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Stock Mínimo</label>
              <input
                type="number"
                required
                value={newProduct.minStock}
                onChange={(e) => setNewProduct({...newProduct, minStock: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 transition duration-150"
                placeholder="0"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Categoría</label>
            <select
              required
              value={newProduct.category}
              onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500/50 transition duration-150 bg-white"
            >
              <option value="">Seleccionar categoría</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div className="pt-4 flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => setActiveView('dashboard')}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition duration-150"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-150 shadow-md"
            >
              Agregar Producto
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const CriticalStock = () => {
    const criticalProducts = products.filter(p => p.stock <= p.minStock);
    
    return (
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Stock Crítico</h2>
          <div className="flex items-center space-x-2 text-red-600 bg-red-100 px-4 py-2 rounded-lg font-medium">
            <AlertTriangle className="w-5 h-5" />
            <span>{criticalProducts.length} productos críticos</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-red-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-red-700 uppercase tracking-wider">Producto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-red-700 uppercase tracking-wider">Stock Actual</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-red-700 uppercase tracking-wider">Stock Mínimo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-red-700 uppercase tracking-wider">Diferencia</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-red-700 uppercase tracking-wider">Proveedor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-red-700 uppercase tracking-wider">Acción</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {criticalProducts.map(product => (
                <tr key={product.id} className="bg-red-50 hover:bg-red-100/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <AlertTriangle className="w-4 h-4 text-red-500 mr-2 flex-shrink-0" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{product.name}</div>
                        <div className="text-xs text-gray-500">{product.batch}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-red-200 text-red-900">
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.minStock}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-red-600">
                    -{product.minStock - product.stock}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.supplier}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="bg-blue-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-blue-700 transition shadow-sm">
                      Generar Orden
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const SuppliersView = () => (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Gestión de Proveedores</h2>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition shadow-md">
          <Plus className="w-4 h-4 inline mr-2"/> Agregar Proveedor
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {suppliers.map((supplier) => (
          <div key={supplier} className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-500 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">{supplier}</h3>
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">Activo</span>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="flex items-center space-x-2"><Package className="w-4 h-4 text-blue-400"/><span>Productos: {products.filter(p => p.supplier === supplier).length}</span></p>
              <p className="flex items-center space-x-2"><Calendar className="w-4 h-4 text-gray-400"/><span>Último pedido: {new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span></p>
              <p className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-yellow-500"/>
                <span>Rating: <span className="text-yellow-500 font-bold">{'★'.repeat(4 + Math.floor(Math.random() * 2))}</span></span>
              </p>
            </div>
            <div className="mt-5 flex space-x-3 border-t pt-4">
              <button className="text-blue-600 text-sm font-medium hover:text-blue-800 flex items-center space-x-1">
                <Bell className="w-4 h-4"/> <span>Contactar</span>
              </button>
              <button className="text-green-600 text-sm font-medium hover:text-green-800 flex items-center space-x-1">
                <Plus className="w-4 h-4"/> <span>Nuevo Pedido</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ReportsView = () => (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Reportes y Análisis</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-600">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Reporte de Inventario</h3>
          <p className="text-gray-600 mb-4 text-sm">Detalle completo de productos, categorías, lotes y precios. Ideal para auditorías.</p>
          <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium bg-blue-50 px-3 py-1 rounded-lg transition hover:bg-blue-100">
            <Download className="w-4 h-4" />
            <span>Descargar PDF</span>
          </button>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-yellow-600">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Productos por Vencer</h3>
          <p className="text-gray-600 mb-4 text-sm">Lista de artículos con fecha de caducidad en los próximos 90 días para planificación.</p>
          <button className="flex items-center space-x-2 text-yellow-700 hover:text-yellow-900 font-medium bg-yellow-50 px-3 py-1 rounded-lg transition hover:bg-yellow-100">
            <Calendar className="w-4 h-4" />
            <span>Generar Reporte</span>
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-600">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Análisis de Proveedores</h3>
          <p className="text-gray-600 mb-4 text-sm">Métricas de rendimiento, tiempo de entrega y calidad de productos por proveedor.</p>
          <button className="flex items-center space-x-2 text-green-600 hover:text-green-800 font-medium bg-green-50 px-3 py-1 rounded-lg transition hover:bg-green-100">
            <Users className="w-4 h-4" />
            <span>Ver Análisis</span>
          </button>
        </div>
      </div>
    </div>
  );

  // Función principal para renderizar la vista activa
  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'products':
        return <ProductsInventory />;
      case 'add-product':
        return <AddProduct />;
      case 'critical-stock':
        return <CriticalStock />;
      case 'suppliers':
        return <SuppliersView />;
      case 'reports':
        return <ReportsView />;
      default:
        return <Dashboard />;
    }
  };

  // Estructura principal de la aplicación (Sidebar + Contenido)
  return (
    <div className="flex h-screen bg-gray-100 font-sans antialiased">
      {/* Sidebar / Navigation */}
      <div className="w-64 flex-shrink-0 shadow-2xl">
        <Navigation />
      </div>
      
      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto">
        {renderView()}
      </div>
    </div>
  );
};

export default StockWisePharmacy;
