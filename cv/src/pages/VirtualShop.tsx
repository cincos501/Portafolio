import { useState, useEffect } from 'react';
import { ShoppingCart, Heart, Star, Filter, Search, User, Plus, Minus, CreditCard, Truck, Shield, ArrowLeft, Eye, Zap } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  category: string;
  image: string;
  inStock: boolean;
  badge: string;
  colors: string[];
  features: string[];
}

interface CartItem extends Product {
  quantity: number;
}

interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  paymentMethod: string;
}

const AuraShopEcommerce = () => {
  const [activeView, setActiveView] = useState<'products' | 'product-detail' | 'checkout' | 'order-success'>('products');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartCount, setCartCount] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'card'
  });

  const products = [
    {
      id: 1,
      name: 'AirPods Pro Max',
      description: 'Auriculares inalámbricos con cancelación de ruido activa y audio espacial',
      price: 549.99,
      originalPrice: 649.99,
      rating: 4.8,
      reviews: 1234,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400',
      inStock: true,
      badge: 'Más Vendido',
      colors: ['Silver', 'Space Gray', 'Sky Blue', 'Pink', 'Green'],
      features: ['Cancelación de ruido', 'Audio espacial', '20h batería']
    },
    {
      id: 2,
      name: 'MacBook Air M2',
      description: 'Laptop ultradelgada con chip M2, perfecta para trabajo y creatividad',
      price: 1199.99,
      originalPrice: 1299.99,
      rating: 4.9,
      reviews: 856,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400',
      inStock: true,
      badge: 'Nuevo',
      colors: ['Silver', 'Space Gray', 'Midnight', 'Starlight'],
      features: ['Chip M2', '13.6" Display', 'Hasta 18h batería']
    },
    {
      id: 3,
      name: 'Nike Air Max 270',
      description: 'Zapatillas deportivas con amortiguación Air Max para máximo confort',
      price: 159.99,
      originalPrice: 199.99,
      rating: 4.6,
      reviews: 2341,
      category: 'fashion',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
      inStock: true,
      badge: 'Oferta',
      colors: ['White/Black', 'Triple Black', 'White/Red', 'Blue/White'],
      features: ['Air Max cushioning', 'Breathable mesh', 'Rubber outsole']
    },
    {
      id: 4,
      name: 'Samsung Galaxy S24',
      description: 'Smartphone premium con cámara de 200MP y pantalla Dynamic AMOLED',
      price: 899.99,
      originalPrice: 999.99,
      rating: 4.7,
      reviews: 1567,
      category: 'electronics',
      image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400',
      inStock: true,
      badge: 'Oferta Limitada',
      colors: ['Phantom Black', 'Cream', 'Violet', 'Green'],
      features: ['200MP Camera', '6.2" Display', '4000mAh Battery']
    },
    {
      id: 5,
      name: 'Levi\'s 501 Original',
      description: 'Jeans clásicos de corte recto, ícono atemporal de la moda',
      price: 89.99,
      originalPrice: 109.99,
      rating: 4.4,
      reviews: 3456,
      category: 'fashion',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
      inStock: true,
      badge: '',
      colors: ['Dark Blue', 'Light Blue', 'Black', 'Stonewash'],
      features: ['100% Cotton', 'Classic fit', 'Button fly']
    },
    {
      id: 6,
      name: 'Instant Pot Duo 7-in-1',
      description: 'Olla multifuncional eléctrica: olla a presión, arrocera, yogurtera y más',
      price: 79.99,
      originalPrice: 99.99,
      rating: 4.5,
      reviews: 8901,
      category: 'home',
      image: 'https://images.unsplash.com/photo-1585515656850-5b23e4c2ed01?w=400',
      inStock: true,
      badge: 'Recomendado',
      colors: ['Stainless Steel', 'Black Stainless'],
      features: ['7-in-1 functions', '6Qt capacity', 'Smart programs']
    }
  ];

  const categories = [
    { id: 'all', name: 'Todos', icon: '🛍️' },
    { id: 'electronics', name: 'Electrónicos', icon: '📱' },
    { id: 'fashion', name: 'Moda', icon: '👕' },
    { id: 'home', name: 'Hogar', icon: '🏠' },
    { id: 'sports', name: 'Deportes', icon: '⚽' }
  ];

  useEffect(() => {
    const total = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(total);
  }, [cartItems]);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prevItems: CartItem[]) => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { ...product, quantity }];
    });
  };

  const updateCartQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCartItems(cartItems.filter(item => item.id !== productId));
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const getTotalPrice = (): string => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const Header = () => (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                AuraShop
              </h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => setActiveView('products')}
                className={`font-medium transition-colors ${
                  activeView === 'products' ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                Productos
              </button>
              <button className="text-gray-600 hover:text-purple-600 font-medium transition-colors">
                Ofertas
              </button>
              <button className="text-gray-600 hover:text-purple-600 font-medium transition-colors">
                Marcas
              </button>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            
            <button className="p-2 text-gray-600 hover:text-purple-600 relative">
              <Heart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </button>
            
            <button
              onClick={() => setActiveView('checkout')}
              className="p-2 text-gray-600 hover:text-purple-600 relative"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button className="p-2 text-gray-600 hover:text-purple-600">
              <User className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );

  const ProductCard = ({ product }: { product: Product }) => (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.badge && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {product.badge}
          </div>
        )}
        <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors">
          <Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
        </button>
        <button
          onClick={() => {
            setSelectedProduct(product);
            setActiveView('product-detail');
          }}
          className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100"
        >
          <div className="bg-white rounded-full p-3 transform scale-75 group-hover:scale-100 transition-transform">
            <Eye className="w-5 h-5 text-purple-600" />
          </div>
        </button>
      </div>
      
      <div className="p-6">
        <div className="flex items-center space-x-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-purple-600">${product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
            )}
          </div>
          {product.originalPrice > product.price && (
            <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs font-semibold">
              -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
            </span>
          )}
        </div>
        
        <button
          onClick={() => addToCart(product)}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105"
        >
          Añadir al Carrito
        </button>
      </div>
    </div>
  );

  const ProductsView = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">Productos Destacados</h2>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              <span>Filtros</span>
            </button>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
              <option>Más Popular</option>
              <option>Precio: Menor a Mayor</option>
              <option>Precio: Mayor a Menor</option>
              <option>Mejor Calificado</option>
            </select>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-4 mb-8">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <span>{category.icon}</span>
              <span className="font-medium">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );

  const ProductDetailView = () => {
    const [selectedColor, setSelectedColor] = useState<string>(selectedProduct?.colors[0] ?? '');
    const [quantity, setQuantity] = useState<number>(1);

    if (!selectedProduct) return null;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => setActiveView('products')}
          className="flex items-center space-x-2 text-purple-600 hover:text-purple-800 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a productos</span>
        </button>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={selectedProduct.image}
                    alt={`${selectedProduct.name} ${i}`}
                    className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(selectedProduct.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="text-gray-600 ml-2">({selectedProduct.reviews} reseñas)</span>
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{selectedProduct.name}</h1>
              <p className="text-gray-600 text-lg leading-relaxed">{selectedProduct.description}</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-4xl font-bold text-purple-600">${selectedProduct.price}</span>
              {selectedProduct.originalPrice > selectedProduct.price && (
                <>
                  <span className="text-xl text-gray-500 line-through">${selectedProduct.originalPrice}</span>
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                    -{Math.round(((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-3">Color</h3>
                <div className="flex space-x-3">
                  {selectedProduct.colors.map((color: string) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border-2 rounded-lg transition-all ${
                        selectedColor === color
                          ? 'border-purple-600 bg-purple-50 text-purple-600'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-3">Cantidad</h3>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                      className="p-3 hover:bg-gray-100"
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 py-3 font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-gray-100"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-gray-600">En stock</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Características</h3>
              <ul className="space-y-2">
                {selectedProduct.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex space-x-4">
              <button
                onClick={() => {
                  addToCart(selectedProduct, quantity);
                  setActiveView('checkout');
                }}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                Añadir al Carrito
              </button>
              <button className="px-6 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-xl hover:bg-purple-50 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <Truck className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Envío Gratis</p>
                <p className="text-xs text-gray-500">En pedidos +$50</p>
              </div>
              <div className="text-center">
                <Shield className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Garantía</p>
                <p className="text-xs text-gray-500">2 años</p>
              </div>
              <div className="text-center">
                <CreditCard className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Pago Seguro</p>
                <p className="text-xs text-gray-500">SSL protegido</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const CheckoutView = () => {
    const [currentStep, setCurrentStep] = useState(1);
    
    const handleCustomerInfoChange = (field: keyof CustomerInfo, value: string) => {
      setCustomerInfo({ ...customerInfo, [field]: value });
    };

    const handlePlaceOrder = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setCurrentStep(3);
      // Simular procesamiento del pedido
      setTimeout(() => {
        setActiveView('order-success');
        setCartItems([]);
      }, 2000);
    };

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => setActiveView('products')}
          className="flex items-center space-x-2 text-purple-600 hover:text-purple-800 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continuar comprando</span>
        </button>

        <h2 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h2>

        {/* Steps indicator */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep >= step 
                    ? 'bg-purple-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-16 h-1 mx-4 ${
                    currentStep > step ? 'bg-purple-600' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-6">Resumen del Pedido</h3>
                {cartItems.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">Tu carrito está vacío</p>
                    <button
                      onClick={() => setActiveView('products')}
                      className="mt-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700"
                    >
                      Ver Productos
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h4 className="font-semibold">{item.name}</h4>
                          <p className="text-gray-600">${item.price}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-3 py-1 border rounded">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="font-semibold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700"
                    >
                      Continuar al Pago
                    </button>
                  </div>
                )}
              </div>
            )}

            {currentStep === 2 && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-6">Información de Entrega y Pago</h3>
                <form onSubmit={handlePlaceOrder} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo</label>
                      <input
                        type="text"
                        required
                        value={customerInfo.name}
                        onChange={(e) => handleCustomerInfoChange('name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Juan Pérez"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={customerInfo.email}
                        onChange={(e) => handleCustomerInfoChange('email', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="juan@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                      <input
                        type="tel"
                        required
                        value={customerInfo.phone}
                        onChange={(e) => handleCustomerInfoChange('phone', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="+1 234 567 8900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Código Postal</label>
                      <input
                        type="text"
                        required
                        value={customerInfo.zipCode}
                        onChange={(e) => handleCustomerInfoChange('zipCode', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="12345"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Dirección</label>
                    <input
                      type="text"
                      required
                      value={customerInfo.address}
                      onChange={(e) => handleCustomerInfoChange('address', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="123 Calle Principal"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ciudad</label>
                    <input
                      type="text"
                      required
                      value={customerInfo.city}
                      onChange={(e) => handleCustomerInfoChange('city', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Ciudad"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">Método de Pago</label>
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="card"
                          checked={customerInfo.paymentMethod === 'card'}
                          onChange={(e) => handleCustomerInfoChange('paymentMethod', e.target.value)}
                          className="text-purple-600"
                        />
                        <CreditCard className="w-5 h-5 text-gray-600" />
                        <span>Tarjeta de Crédito/Débito</span>
                      </label>
                      <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="paypal"
                          checked={customerInfo.paymentMethod === 'paypal'}
                          onChange={(e) => handleCustomerInfoChange('paymentMethod', e.target.value)}
                          className="text-purple-600"
                        />
                        <div className="w-5 h-5 bg-blue-600 rounded"></div>
                        <span>PayPal</span>
                      </label>
                    </div>
                  </div>

                  {customerInfo.paymentMethod === 'card' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Número de Tarjeta</label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Fecha de Vencimiento</label>
                        <input
                          type="text"
                          placeholder="MM/AA"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50"
                    >
                      Volver
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700"
                    >
                      Confirmar Pedido
                    </button>
                  </div>
                </form>
              </div>
            )}

            {currentStep === 3 && (
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Procesando tu pedido...</h3>
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="bg-white rounded-2xl shadow-lg p-6 h-fit">
            <h3 className="text-xl font-semibold mb-6">Resumen del Pedido</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${getTotalPrice()}</span>
              </div>
              <div className="flex justify-between">
                <span>Envío</span>
                <span className="text-green-600">Gratis</span>
              </div>
              <div className="flex justify-between">
                <span>Impuestos</span>
                <span>${(parseFloat(getTotalPrice()) * 0.1).toFixed(2)}</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>${(parseFloat(getTotalPrice()) + parseFloat(getTotalPrice()) * 0.1).toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-2 text-green-700">
                <Truck className="w-5 h-5" />
                <span className="font-medium">Envío gratis en pedidos superiores a $50</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const OrderSuccessView = () => (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">¡Pedido Confirmado!</h2>
        <p className="text-gray-600 mb-6">
          Gracias por tu compra. Hemos recibido tu pedido y te enviaremos un email de confirmación con los detalles.
        </p>
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-600 mb-2">Número de pedido:</p>
          <p className="text-lg font-mono font-semibold">#AS{Date.now().toString().slice(-6)}</p>
        </div>
        <div className="space-y-3">
          <button
            onClick={() => setActiveView('products')}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700"
          >
            Continuar Comprando
          </button>
          <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50">
            Rastrear Pedido
          </button>
        </div>
      </div>
    </div>
  );

  const renderActiveView = () => {
    switch(activeView) {
      case 'products':
        return <ProductsView />;
      case 'product-detail':
        return <ProductDetailView />;
      case 'checkout':
        return <CheckoutView />;
      case 'order-success':
        return <OrderSuccessView />;
      default:
        return <ProductsView />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <Header />
      {renderActiveView()}
    </div>
  );
};

export default AuraShopEcommerce;