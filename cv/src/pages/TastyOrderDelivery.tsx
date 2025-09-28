import React, { useState, useEffect } from 'react';
import { Home, Search, ShoppingCart, User, Plus, Minus, Star, Clock, Truck, MapPin, Filter, Heart, ArrowLeft, CheckCircle, CreditCard, Bike, Phone, MessageCircle } from 'lucide-react';

// Tipos para restaurante, menú y carrito
interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  popular?: boolean;
}
interface Restaurant {
  id: number;
  name: string;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  cuisine: string;
  featured: boolean;
  popular: boolean;
  menu: MenuItem[];
}
interface CartItem extends MenuItem {
  restaurantId: number;
  restaurantName: string;
  quantity: number;
  cartId: string;
}

// Tailwind CSS is assumed to be available
const TastyOrderDelivery = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [orderStatus, setOrderStatus] = useState<'pending' | 'preparing' | 'on_route' | 'delivered' | null>(null); // 'pending', 'preparing', 'on_route', 'delivered'
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  
  // Mock User/Location Data
  const user = { name: 'Sofía', location: 'Calle Reforma 123, CDMX' };
  
  const categories = [
    { id: 'all', name: 'Todo', icon: '🍽️' },
    { id: 'pizza', name: 'Pizza', icon: '🍕' },
    { id: 'burger', name: 'Hamburguesas', icon: '🍔' },
    { id: 'sushi', name: 'Sushi', icon: '🍣' },
    { id: 'dessert', name: 'Postres', icon: '🍰' },
    { id: 'coffee', name: 'Café', icon: '☕' },
    { id: 'healthy', name: 'Saludable', icon: '🥗' }
  ];

  const restaurants = [
    {
      id: 1,
      name: 'Mama Mia Pizzería',
      category: 'pizza',
      image: 'https://placehold.co/600x400/FF5733/white?text=Pizza+MamaMia',
      rating: 4.8,
      reviews: 1247,
      deliveryTime: '25-35',
      deliveryFee: 2.99,
      minOrder: 15,
      cuisine: 'Italiana',
      featured: true,
      popular: true,
      menu: [
        { id: 1, name: 'Pizza Margherita', description: 'Salsa de tomate, mozzarella fresca, albahaca', price: 18.99, image: 'https://placehold.co/400x300/F08080/white?text=Margherita', popular: true },
        { id: 2, name: 'Pizza Pepperoni', description: 'Salsa de tomate, mozzarella, pepperoni premium', price: 21.99, image: 'https://placehold.co/400x300/CD5C5C/white?text=Pepperoni', popular: true },
        { id: 3, name: 'Pizza Quattro Stagioni', description: 'Jamón, champiñones, aceitunas, alcachofas', price: 24.99, image: 'https://placehold.co/400x300/B22222/white?text=Quattro' }
      ]
    },
    {
      id: 2,
      name: 'Burger House',
      category: 'burger',
      image: 'https://placehold.co/600x400/4CAF50/white?text=Burger+House',
      rating: 4.6,
      reviews: 856,
      deliveryTime: '20-30',
      deliveryFee: 1.99,
      minOrder: 12,
      cuisine: 'Americana',
      featured: false,
      popular: true,
      menu: [
        { id: 4, name: 'Classic Burger', description: 'Carne 180g, lechuga, tomate, cebolla, queso cheddar', price: 14.99, image: 'https://placehold.co/400x300/8BC34A/black?text=Classic', popular: true },
        { id: 5, name: 'BBQ Bacon Burger', description: 'Carne 200g, bacon, salsa BBQ, cebolla caramelizada', price: 17.99, image: 'https://placehold.co/400x300/689F38/white?text=BBQ+Bacon' },
        { id: 6, name: 'Veggie Burger', description: 'Hamburguesa de quinoa, aguacate, brotes, salsa verde', price: 13.99, image: 'https://placehold.co/400x300/33691E/white?text=Veggie' }
      ]
    },
    {
      id: 3,
      name: 'Sakura Sushi',
      category: 'sushi',
      image: 'https://placehold.co/600x400/00BCD4/white?text=Sushi+Sakura',
      rating: 4.9,
      reviews: 642,
      deliveryTime: '35-45',
      deliveryFee: 3.99,
      minOrder: 20,
      cuisine: 'Japonesa',
      featured: true,
      popular: false,
      menu: [
        { id: 7, name: 'Sashimi Mix', description: 'Salmón, atún, pez mantequilla (12 piezas)', price: 28.99, image: 'https://placehold.co/400x300/0097A7/white?text=Sashimi', popular: true },
        { id: 8, name: 'California Roll', description: 'Cangrejo, aguacate, pepino (8 piezas)', price: 16.99, image: 'https://placehold.co/400x300/00ACC1/white?text=California' },
        { id: 9, name: 'Dragon Roll', description: 'Anguila, aguacate, salsa especial (8 piezas)', price: 22.99, image: 'https://placehold.co/400x300/00796B/white?text=Dragon+Roll' }
      ]
    },
    {
      id: 4,
      name: 'Green Bowl',
      category: 'healthy',
      image: 'https://placehold.co/600x400/9CCC65/white?text=Green+Bowl',
      rating: 4.7,
      reviews: 423,
      deliveryTime: '15-25',
      deliveryFee: 1.49,
      minOrder: 10,
      cuisine: 'Saludable',
      featured: false,
      popular: true,
      menu: [
        { id: 10, name: 'Buddha Bowl', description: 'Quinoa, aguacate, brócoli, zanahoria, edamame', price: 16.99, image: 'https://placehold.co/400x300/C5E1A5/black?text=Buddha', popular: true },
        { id: 11, name: 'Poke Bowl', description: 'Salmón, arroz, aguacate, pepino, alga nori', price: 19.99, image: 'https://placehold.co/400x300/8BC34A/black?text=Poke' },
        { id: 12, name: 'Ensalada César', description: 'Lechuga romana, pollo, parmesano, crutones', price: 14.99, image: 'https://placehold.co/400x300/7CB342/white?text=Caesar' }
      ]
    },
    {
      id: 5,
      name: 'Sweet Dreams',
      category: 'dessert',
      image: 'https://placehold.co/600x400/FBC02D/black?text=Sweet+Dreams',
      rating: 4.5,
      reviews: 298,
      deliveryTime: '20-30',
      deliveryFee: 2.49,
      minOrder: 8,
      cuisine: 'Postres',
      featured: true,
      popular: false,
      menu: [
        { id: 13, name: 'Cheesecake de Fresa', description: 'Cremoso cheesecake con coulis de fresa fresca', price: 8.99, image: 'https://placehold.co/400x300/FFEB3B/black?text=Cheesecake', popular: true },
        { id: 14, name: 'Brownie Chocolate', description: 'Brownie tibio con helado de vainilla y nueces', price: 7.99, image: 'https://placehold.co/400x300/FFC107/black?text=Brownie' },
        { id: 15, name: 'Tiramisú', description: 'Clásico tiramisú italiano con café y mascarpone', price: 9.99, image: 'https://placehold.co/400x300/FF9800/black?text=Tiramisu' }
      ]
    }
  ];

  // --- Utility Functions ---

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesCategory = selectedCategory === 'all' || restaurant.category === selectedCategory;
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          restaurant.menu.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item: MenuItem, restaurantId: number) => {
    const restaurantName = restaurants.find(r => r.id === restaurantId)?.name;

    // Logic to prevent adding items from different restaurants
    if (cartItems.length > 0 && cartItems[0].restaurantId !== restaurantId) {
      // In a real app, we'd show a modal here to ask if they want to clear the cart
      alert("Tu carrito ya tiene artículos de otro restaurante. Por favor, vacía tu carrito o finaliza tu pedido actual.");
      return;
    }

    setCartItems(prev => {
      // Check if this item (by ID and restaurant) is already in the cart
      const existingItemIndex = prev.findIndex(ci => ci.id === item.id && ci.restaurantId === restaurantId);

      if (existingItemIndex > -1) {
        // If it exists, increment its quantity
        return prev.map((ci, index) =>
          index === existingItemIndex
            ? { ...ci, quantity: ci.quantity + 1 }
            : ci
        );
      } else {
        // If it's a new item, create it with quantity 1 and a unique cartId
        const cartItem = {
          ...item,
          restaurantId,
          restaurantName: restaurantName || '',
          quantity: 1,
          cartId: `${restaurantId}-${item.id}-${Date.now()}` // Unique ID for the line item
        };
        return [...prev, cartItem];
      }
    });
  };

  const updateCartQuantity = (cartId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCartItems(prev => prev.filter(item => item.cartId !== cartId));
    } else {
      setCartItems(prev => prev.map(item =>
        item.cartId === cartId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const calculateTotals = () => {
    const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const restaurantId = cartItems.length > 0 ? cartItems[0].restaurantId : null;
    const restaurant = restaurants.find(r => r.id === restaurantId);
    const deliveryFee = restaurant ? restaurant.deliveryFee : 0;
    const total = subtotal + deliveryFee;
    return { subtotal, deliveryFee, total, restaurantName: restaurant?.name || '' };
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };
  
  const placeOrder = () => {
    setIsPlacingOrder(true);
    // Simulate API call delay
    setTimeout(() => {
      setCartItems([]);
      setOrderStatus('pending');
      setActiveTab('orders');
      setIsPlacingOrder(false);
    }, 1500);
  };

  // --- UI Components ---

  const BottomNavigation = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 max-w-md mx-auto z-50">
      <div className="flex justify-around items-center">
        {/* Home */}
        <button
          onClick={() => { setActiveTab('home'); setSelectedRestaurant(null); }}
          className={`flex flex-col items-center py-2 px-4 rounded-xl transition-colors ${
            activeTab === 'home' ? 'text-orange-600 bg-orange-50' : 'text-gray-600 hover:text-orange-500'
          }`}
        >
          <Home className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Inicio</span>
        </button>
        
        {/* Search */}
        <button
          onClick={() => setActiveTab('search')}
          className={`flex flex-col items-center py-2 px-4 rounded-xl transition-colors ${
            activeTab === 'search' ? 'text-orange-600 bg-orange-50' : 'text-gray-600 hover:text-orange-500'
          }`}
        >
          <Search className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Buscar</span>
        </button>
        
        {/* Cart */}
        <button
          onClick={() => setActiveTab('cart')}
          className={`flex flex-col items-center py-2 px-4 rounded-xl transition-colors relative ${
            activeTab === 'cart' ? 'text-orange-600 bg-orange-50' : 'text-gray-600 hover:text-orange-500'
          }`}
        >
          <ShoppingCart className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Carrito</span>
          {getTotalItems() > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-bounce">
              {getTotalItems()}
            </span>
          )}
        </button>
        
        {/* Orders */}
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex flex-col items-center py-2 px-4 rounded-xl transition-colors ${
            activeTab === 'orders' ? 'text-orange-600 bg-orange-50' : 'text-gray-600 hover:text-orange-500'
          }`}
        >
          <Truck className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Pedidos</span>
        </button>
        
        {/* Profile */}
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center py-2 px-4 rounded-xl transition-colors ${
            activeTab === 'profile' ? 'text-orange-600 bg-orange-50' : 'text-gray-600 hover:text-orange-500'
          }`}
        >
          <User className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Perfil</span>
        </button>
      </div>
    </div>
  );

  const RestaurantCard: React.FC<{ restaurant: Restaurant }> = ({ restaurant }) => (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:shadow-xl cursor-pointer mb-6"
      onClick={() => setSelectedRestaurant(restaurant)}
    >
      {/* Image */}
      <div className="relative h-40">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
          onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
            const target = e.target as HTMLImageElement;
            target.src = `https://placehold.co/600x400/CCCCCC/white?text=${restaurant.name}`;
          }}
        />
        {restaurant.featured && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            Destacado
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-1 truncate">{restaurant.name}</h3>
        <p className="text-sm text-gray-500 mb-2">{restaurant.cuisine} • {categories.find(c => c.id === restaurant.category)?.name}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-3">
            <span className="flex items-center font-semibold text-orange-500">
              <Star className="w-4 h-4 mr-1 fill-orange-500" />
              {restaurant.rating.toFixed(1)}
              <span className="text-gray-400 ml-1 font-normal">({restaurant.reviews})</span>
            </span>
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-1 text-gray-400" />
              {restaurant.deliveryTime} min
            </span>
          </div>
          <span className="font-semibold text-green-600">
            ${restaurant.deliveryFee === 0 ? 'Gratis' : restaurant.deliveryFee.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );

  const HomeView = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 to-red-600 px-6 pt-12 pb-8 text-white rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <MapPin className="w-4 h-4 text-orange-200" />
              <span className="text-orange-200 text-sm">Entregar en</span>
            </div>
            <p className="text-xl font-semibold">{user.location}</p>
          </div>
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center border-2 border-white">
            <User className="w-6 h-6" />
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Busca comida o restaurantes..."
            className="w-full py-3 pl-12 pr-4 text-gray-800 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-orange-300"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setActiveTab('search')}
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>
      </div>

      <div className="px-6 py-4">
        {/* Categories Carousel */}
        <h2 className="text-xl font-bold mb-3 text-gray-800">Categorías</h2>
        <div className="flex space-x-3 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex flex-col items-center justify-center p-3 w-20 h-20 rounded-xl shadow-md flex-shrink-0 transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-orange-600 text-white ring-2 ring-offset-2 ring-orange-600'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="text-2xl mb-1">{cat.icon}</span>
              <span className="text-xs font-medium text-center">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Restaurant List */}
        <h2 className="text-xl font-bold mt-4 mb-4 text-gray-800">
          {selectedCategory === 'all' ? 'Restaurantes Populares' : `Resultados para ${categories.find(c => c.id === selectedCategory)?.name}`}
        </h2>
        
        {filteredRestaurants.length === 0 ? (
          <div className="text-center py-10 bg-gray-50 rounded-xl mt-4">
            <Filter className="w-10 h-10 mx-auto text-gray-400 mb-3" />
            <p className="text-gray-600 font-semibold">No se encontraron resultados.</p>
            <p className="text-sm text-gray-500">Intenta con otra categoría o búsqueda.</p>
          </div>
        ) : (
          <div>
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const RestaurantDetailView: React.FC<{ restaurant: Restaurant }> = ({ restaurant }) => (
    <div className="pb-20">
      {/* Header Image */}
      <div className="relative h-60">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
          onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
            const target = e.target as HTMLImageElement;
            target.src = `https://placehold.co/600x400/CCCCCC/white?text=${restaurant.name}`;
          }}
        />
        <button
          onClick={() => setSelectedRestaurant(null)}
          className="absolute top-4 left-4 p-2 bg-white rounded-full shadow-lg text-gray-800 z-10"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="p-6 -mt-8 bg-white rounded-t-3xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">{restaurant.name}</h1>
        <div className="flex items-center space-x-3 text-sm text-gray-600 mb-4">
          <span className="flex items-center font-semibold text-orange-500">
            <Star className="w-4 h-4 mr-1 fill-orange-500" />
            {restaurant.rating.toFixed(1)} ({restaurant.reviews})
          </span>
          <span className="flex items-center">
            <Clock className="w-4 h-4 mr-1 text-gray-500" />
            {restaurant.deliveryTime} min
          </span>
          <span className="text-green-600 font-semibold">
            <Truck className="w-4 h-4 mr-1 inline" />
            ${restaurant.deliveryFee.toFixed(2)}
          </span>
        </div>
        <p className="text-gray-500 mb-6">{restaurant.cuisine} • {categories.find(c => c.id === restaurant.category)?.name}</p>

        {/* Menu Items */}
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Menú</h2>
        {restaurant.menu.map((item: MenuItem) => (
          <div key={item.id} className="flex items-center justify-between border-b border-gray-100 py-4 last:border-b-0">
            <div className="flex-1 pr-4">
              <div className="flex items-center">
                <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                {item.popular && (
                  <span className="ml-2 text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full font-medium">Popular</span>
                )}
              </div>
              <p className="text-sm text-gray-500 my-1">{item.description}</p>
              <p className="text-lg font-bold text-green-600">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex-shrink-0 relative">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-xl shadow-md"
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://placehold.co/80x80/CCCCCC/white?text=Food`;
                }}
              />
              <button
                onClick={() => addToCart(item, restaurant.id)}
                className="absolute -bottom-2 -right-2 p-2 bg-orange-600 text-white rounded-full shadow-lg transform transition hover:scale-105"
                title="Añadir al carrito"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary Button */}
      {getTotalItems() > 0 && (
        <div className="fixed bottom-20 left-0 right-0 max-w-md mx-auto px-6 z-40">
          <button
            onClick={() => setActiveTab('cart')}
            className="w-full bg-green-600 text-white font-bold py-4 rounded-xl flex justify-between items-center shadow-xl hover:bg-green-700 transition"
          >
            <span className="ml-4 bg-green-700 px-2 py-1 rounded-lg text-sm">{getTotalItems()} Artículos</span>
            <span>Ver Carrito</span>
            <span className="mr-4">${calculateTotals().subtotal.toFixed(2)}</span>
          </button>
        </div>
      )}
    </div>
  );

  const CartView = () => {
    const { subtotal, deliveryFee, total, restaurantName } = calculateTotals();

    if (cartItems.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center h-full pt-16 px-6 text-center">
          <ShoppingCart className="w-16 h-16 text-gray-400 mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Tu carrito está vacío</h1>
          <p className="text-gray-500 mb-6">Parece que aún no has añadido ningún plato. ¡Ve a buscar algo delicioso!</p>
          <button 
            onClick={() => { setActiveTab('home'); setSelectedRestaurant(null); }}
            className="bg-orange-600 text-white font-semibold py-3 px-8 rounded-xl shadow-lg hover:bg-orange-700 transition"
          >
            Explorar Restaurantes
          </button>
        </div>
      );
    }

    return (
      <div className="pb-36 pt-12 px-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Tu Pedido</h1>
        
        <div className="bg-white p-4 rounded-xl shadow-lg mb-6">
          <h2 className="text-xl font-bold text-orange-600 mb-2 flex items-center">
            <Truck className="w-5 h-5 mr-2" /> {restaurantName}
          </h2>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2" />
            <span>Entregando en: {user.location}</span>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="space-y-4 mb-8">
          {cartItems.map((item: CartItem) => (
            <div key={item.cartId} className="flex items-center justify-between bg-white p-3 rounded-xl shadow-sm">
              <div className="flex items-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-lg mr-4"
                  onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://placehold.co/64x64/CCCCCC/white?text=Food`;
                  }}
                />
                <div>
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-green-600 font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                  <p className="text-xs text-gray-500">Precio unitario: ${item.price.toFixed(2)}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateCartQuantity(item.cartId, item.quantity - 1)}
                  className="p-1 bg-gray-200 rounded-full hover:bg-gray-300 transition"
                  disabled={isPlacingOrder}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold w-4 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateCartQuantity(item.cartId, item.quantity + 1)}
                  className="p-1 bg-orange-100 text-orange-600 rounded-full hover:bg-orange-200 transition"
                  disabled={isPlacingOrder}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Totals Summary */}
        <div className="bg-white p-5 rounded-xl shadow-lg space-y-3">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal ({getTotalItems()} artículos)</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Costo de envío</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="border-t pt-3 flex justify-between font-bold text-xl text-gray-800">
            <span>Total a pagar</span>
            <span className="text-orange-600">${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Checkout Button */}
        <button
          onClick={placeOrder}
          className={`w-full mt-6 py-4 rounded-xl font-bold text-white transition transform ${isPlacingOrder ? 'bg-gray-400 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 shadow-xl'}`}
          disabled={isPlacingOrder}
        >
          {isPlacingOrder ? 'Procesando Pedido...' : 'Realizar Pedido'}
          <CreditCard className="w-5 h-5 inline ml-2 mb-0.5" />
        </button>
      </div>
    );
  };

  const OrdersView = () => {
    // Mock order steps
    const steps = [
      { status: 'pending', name: 'Pedido Confirmado', icon: CheckCircle, details: 'Tu pedido ha sido recibido y es correcto.', time: 'Ahora' },
      { status: 'preparing', name: 'Preparando Comida', icon: Clock, details: 'El restaurante está cocinando tu pedido.', time: '+10 min' },
      { status: 'on_route', name: 'En Camino', icon: Bike, details: 'Tu repartidor está en ruta hacia tu ubicación.', time: '+20 min' },
      { status: 'delivered', name: 'Entregado', icon: MapPin, details: '¡Disfruta tu comida!', time: '+35 min' },
    ];
    
    // Determine current step index based on orderStatus state
    let currentStepIndex = -1;
    if (orderStatus === 'pending') currentStepIndex = 0;
    else if (orderStatus === 'preparing') currentStepIndex = 1;
    else if (orderStatus === 'on_route') currentStepIndex = 2;
    else if (orderStatus === 'delivered') currentStepIndex = 3;

    // Simulate progress if an order is active
    useEffect(() => {
      if (orderStatus && orderStatus !== 'delivered') {
        const statuses: Array<'pending' | 'preparing' | 'on_route' | 'delivered'> = ['pending', 'preparing', 'on_route', 'delivered'];
        const currentStatusIndex = statuses.indexOf(orderStatus);

        const timer = setTimeout(() => {
          if (currentStatusIndex < statuses.length - 1) {
            setOrderStatus(statuses[currentStatusIndex + 1]);
          }
        }, 8000); // Advance status every 8 seconds

        return () => clearTimeout(timer);
      }
    }, [orderStatus]);

    return (
      <div className="pt-12 px-6 pb-20">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Mis Pedidos</h1>

        {!orderStatus ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg">
            <Truck className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <p className="text-lg font-semibold text-gray-700 mb-2">Aún no tienes pedidos activos</p>
            <p className="text-sm text-gray-500">Cuando realices tu primer pedido, podrás seguirlo aquí.</p>
            <button 
                onClick={() => setActiveTab('home')}
                className="mt-4 bg-orange-600 text-white font-semibold py-2 px-6 rounded-xl transition hover:bg-orange-700"
            >
                Pedir Ahora
            </button>
          </div>
        ) : (
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-4 flex items-center text-orange-600">
              <Truck className="w-5 h-5 mr-2" /> Seguimiento del Pedido Actual
            </h2>
            <p className="text-sm text-gray-500 mb-6">Pedido de Mama Mia Pizzería (ID: #1A3B4C)</p>

            <div className="space-y-6 relative">
                {/* Timeline Connector Line */}
                <div className="absolute top-2 bottom-2 left-3 w-0.5 bg-gray-200"></div>

                {steps.map((step, index) => {
                    const isActive = index <= currentStepIndex;
                    const isCurrent = index === currentStepIndex;

                    return (
                        <div key={step.status} className="flex items-start">
                            {/* Icon/Dot */}
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                                isCurrent ? 'bg-orange-600 text-white ring-4 ring-orange-200' :
                                isActive ? 'bg-green-500 text-white' :
                                'bg-gray-300 text-gray-600'
                            }`}>
                                <step.icon className="w-4 h-4" />
                            </div>
                            
                            {/* Content */}
                            <div className="ml-4 flex-1 pt-0.5">
                                <h3 className={`font-semibold ${isActive ? 'text-gray-800' : 'text-gray-400'}`}>
                                    {step.name}
                                </h3>
                                <p className="text-sm text-gray-500">{step.details}</p>
                            </div>
                            <span className="text-xs text-gray-400 pt-1">{step.time}</span>
                        </div>
                    );
                })}
            </div>

            <div className="mt-8 pt-4 border-t border-gray-100 flex justify-around">
                <button className="flex items-center text-orange-600 font-semibold hover:bg-orange-50 p-2 rounded-xl transition">
                    <Phone className="w-4 h-4 mr-1" /> Llamar
                </button>
                <button className="flex items-center text-orange-600 font-semibold hover:bg-orange-50 p-2 rounded-xl transition">
                    <MessageCircle className="w-4 h-4 mr-1" /> Chatear
                </button>
            </div>

            {currentStepIndex === 3 && (
                <button 
                    onClick={() => setOrderStatus(null)}
                    className="w-full mt-4 bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700"
                >
                    Finalizar Pedido
                </button>
            )}
          </div>
        )}
      </div>
    );
  };

  const SearchView = () => (
    <div className="pt-12 px-6 pb-20">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Buscar Comida</h1>
      
      {/* Search Input */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Busca por restaurante, plato o tipo de comida..."
          className="w-full py-3 pl-12 pr-4 text-gray-800 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
      </div>

      {searchQuery.length > 0 && (
        <>
          <h2 className="text-xl font-bold mb-4 text-gray-800">Resultados para "{searchQuery}"</h2>
          
          {filteredRestaurants.length === 0 ? (
            <div className="text-center py-10 bg-gray-50 rounded-xl mt-4">
              <Filter className="w-10 h-10 mx-auto text-gray-400 mb-3" />
              <p className="text-gray-600 font-semibold">No se encontraron resultados.</p>
              <p className="text-sm text-gray-500">Intenta con un término de búsqueda diferente.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredRestaurants.map(restaurant => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          )}
        </>
      )}

      {searchQuery.length === 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Explorar por Tipo</h2>
          <div className="grid grid-cols-2 gap-4">
            {categories.filter(c => c.id !== 'all').map(cat => (
              <button
                key={cat.id}
                onClick={() => {setSelectedCategory(cat.id); setActiveTab('home');}}
                className="flex items-center justify-center p-4 bg-white rounded-xl shadow-md transition hover:ring-2 ring-orange-500"
              >
                <span className="text-2xl mr-3">{cat.icon}</span>
                <span className="text-base font-semibold text-gray-700">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const ProfileView = () => (
    <div className="pt-12 px-6 pb-20 text-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Mi Perfil</h1>

      <div className="w-24 h-24 mx-auto bg-orange-100 rounded-full flex items-center justify-center mb-4 border-4 border-orange-500">
        <User className="w-12 h-12 text-orange-600" />
      </div>
      <h2 className="text-2xl font-semibold text-gray-800">{user.name}</h2>
      <p className="text-gray-500 mb-8">sofia.delivery@app.com</p>

      <div className="bg-white p-6 rounded-xl shadow-lg space-y-4 text-left">
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <MapPin className="w-5 h-5 text-orange-600 flex-shrink-0" />
            <div>
                <p className="font-semibold text-gray-800">Dirección</p>
                <p className="text-sm text-gray-500 truncate">{user.location}</p>
            </div>
        </div>
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <CreditCard className="w-5 h-5 text-orange-600 flex-shrink-0" />
            <div>
                <p className="font-semibold text-gray-800">Métodos de Pago</p>
                <p className="text-sm text-gray-500">**** **** **** 4242</p>
            </div>
        </div>
        <button className="w-full flex items-center justify-center space-x-2 text-red-600 font-semibold py-3 border border-red-200 rounded-xl hover:bg-red-50 transition">
            <Heart className="w-5 h-5" />
            <span>Mis Favoritos</span>
        </button>
        <button className="w-full flex items-center justify-center space-x-2 text-gray-600 font-semibold py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition">
            <Phone className="w-5 h-5" />
            <span>Soporte</span>
        </button>
      </div>
      
      <button className="mt-8 w-full py-3 text-white bg-red-500 rounded-xl font-bold shadow-md hover:bg-red-600 transition">
          Cerrar Sesión
      </button>

    </div>
  );

  const renderContent = () => {
    if (selectedRestaurant) {
      return <RestaurantDetailView restaurant={selectedRestaurant} />;
    }

    switch (activeTab) {
      case 'home':
        return <HomeView />;
      case 'search':
        return <SearchView />;
      case 'cart':
        return <CartView />;
      case 'orders':
        return <OrdersView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* Main Content Area (Mobile-focused max-width) */}
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl">
        {renderContent()}
      </div>

      {/* Fixed Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
};

export default TastyOrderDelivery;
