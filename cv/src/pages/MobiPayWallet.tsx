import React, { useState, useEffect } from 'react';
import { Home, Send, CreditCard, Settings, Plus, ArrowUp, ArrowDown, Eye, EyeOff, Bell, User, Lock, Shield, Smartphone, Wifi, QrCode, Search, MoreHorizontal, CheckCircle, AlertCircle, X, Sun } from 'lucide-react';

// Tailwind CSS is assumed to be available
const App = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [balance, setBalance] = useState(2847.65);
    const [showBalance, setShowBalance] = useState(true);
    const [transferData, setTransferData] = useState({
        recipient: '',
        amount: '',
        message: ''
    });
    // State for Settings PIN change
    const [currentPin, setCurrentPin] = useState('');
    const [newPin, setNewPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    // State for temporary notifications/alerts (to replace window.alert)
    const [notification, setNotification] = useState({ message: '', type: '' });

    // --- Mock Data (As provided, slightly extended for consistency) ---
    // Tipos explícitos para contactos y transacciones
    interface Contact {
      id: number;
      name: string;
      phone: string;
      avatar: string;
      frequent: boolean;
    }
    interface Transaction {
      id: number;
      type: 'received' | 'sent';
      amount: number;
      from?: string;
      to?: string;
      description: string;
      date: string;
      status: 'completed' | 'pending';
      avatar: string;
    }

    const transactions: Transaction[] = [
        {
            id: 1,
            type: 'received',
            amount: 250.00,
            from: 'Ana García',
            description: 'Pago de almuerzo',
            date: '2024-09-25 14:30',
            status: 'completed',
            avatar: 'https://placehold.co/100x100/A3E635/000000?text=AG'
        },
        {
            id: 2,
            type: 'sent',
            amount: -75.50,
            to: 'Carlos Méndez',
            description: 'Transferencia',
            date: '2024-09-25 12:15',
            status: 'completed',
            avatar: 'https://placehold.co/100x100/F97316/FFFFFF?text=CM'
        },
        {
            id: 3,
            type: 'received',
            amount: 120.00,
            from: 'María López',
            description: 'Reembolso taxi',
            date: '2024-09-24 18:45',
            status: 'completed',
            avatar: 'https://placehold.co/100x100/EC4899/FFFFFF?text=ML'
        },
        {
            id: 4,
            type: 'sent',
            amount: -45.25,
            to: 'Farmacia Central',
            description: 'Pago medicamentos',
            date: '2024-09-24 16:20',
            status: 'pending',
            avatar: 'https://placehold.co/100x100/1D4ED8/FFFFFF?text=FC'
        },
        {
            id: 5,
            type: 'received',
            amount: 350.00,
            from: 'Freelance Project',
            description: 'Pago por servicios',
            date: '2024-09-23 10:30',
            status: 'completed',
            avatar: 'https://placehold.co/100x100/34D399/FFFFFF?text=FP'
        }
    ];

    const contacts: Contact[] = [
        { id: 1, name: 'Ana García', phone: '+34 600 123 456', avatar: 'https://placehold.co/100x100/A3E635/000000?text=AG', frequent: true },
        { id: 2, name: 'Carlos Méndez', phone: '+34 600 789 012', avatar: 'https://placehold.co/100x100/F97316/FFFFFF?text=CM', frequent: true },
        { id: 3, name: 'María López', phone: '+34 600 345 678', avatar: 'https://placehold.co/100x100/EC4899/FFFFFF?text=ML', frequent: true },
        { id: 4, name: 'Pedro Ruiz', phone: '+34 600 901 234', avatar: 'https://placehold.co/100x100/EAB308/FFFFFF?text=PR', frequent: false },
        { id: 5, name: 'Laura Sánchez', phone: '+34 600 567 890', avatar: 'https://placehold.co/100x100/6366F1/FFFFFF?text=LS', frequent: false }
    ];

    const cards = [
        {
            id: 1,
            type: 'visa',
            number: '**** **** **** 1234',
            name: 'JUAN PÉREZ',
            expiry: '12/26',
            primary: true,
            balance: 1500.00,
            color: 'from-purple-600 to-pink-600'
        },
        {
            id: 2,
            type: 'mastercard',
            number: '**** **** **** 5678',
            name: 'JUAN PÉREZ',
            expiry: '08/27',
            primary: false,
            balance: 750.50,
            color: 'from-blue-600 to-indigo-700'
        }
    ];

    const quickActions = [
        { id: 'topup', icon: Plus, label: 'Recargar', color: 'bg-green-500' },
        { id: 'transfer', icon: Send, label: 'Enviar', color: 'bg-blue-500', onClick: () => setActiveTab('send') },
        { id: 'qr', icon: QrCode, label: 'QR Pay', color: 'bg-purple-500' },
        { id: 'bills', icon: CreditCard, label: 'Facturas', color: 'bg-orange-500' }
    ];

    // --- Utility Components ---

    const NotificationBar = () => {
        useEffect(() => {
            if (notification.message) {
                const timer = setTimeout(() => {
                    setNotification({ message: '', type: '' });
                }, 4000);
                return () => clearTimeout(timer);
            }
        }, [notification.message]);

        if (!notification.message) return null;

        const isSuccess = notification.type === 'success';
        const bgColor = isSuccess ? 'bg-green-500' : 'bg-red-500';
        const Icon = isSuccess ? CheckCircle : AlertCircle;

        return (
            <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 p-4 rounded-xl shadow-lg text-white font-medium ${bgColor} flex items-center space-x-3 transition-opacity duration-300 w-11/12 max-w-sm`}>
                <Icon className="w-5 h-5" />
                <span>{notification.message}</span>
                <button onClick={() => setNotification({ message: '', type: '' })} className="ml-auto">
                    <X className="w-5 h-5" />
                </button>
            </div>
        );
    };

    // --- Navigation Component ---

    const BottomNavigation = () => (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 max-w-md mx-auto rounded-t-xl shadow-2xl">
            <div className="flex justify-around items-center">
                <button
                    onClick={() => setActiveTab('home')}
                    className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
                        activeTab === 'home' ? 'text-purple-600 bg-purple-50' : 'text-gray-600 hover:text-purple-500'
                    }`}
                >
                    <Home className="w-6 h-6 mb-1" />
                    <span className="text-xs font-medium">Inicio</span>
                </button>

                <button
                    onClick={() => setActiveTab('send')}
                    className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
                        activeTab === 'send' ? 'text-purple-600 bg-purple-50' : 'text-gray-600 hover:text-purple-500'
                    }`}
                >
                    <Send className="w-6 h-6 mb-1" />
                    <span className="text-xs font-medium">Enviar</span>
                </button>

                <button
                    onClick={() => setActiveTab('cards')}
                    className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
                        activeTab === 'cards' ? 'text-purple-600 bg-purple-50' : 'text-gray-600 hover:text-purple-500'
                    }`}
                >
                    <CreditCard className="w-6 h-6 mb-1" />
                    <span className="text-xs font-medium">Tarjetas</span>
                </button>

                <button
                    onClick={() => setActiveTab('settings')}
                    className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
                        activeTab === 'settings' ? 'text-purple-600 bg-purple-50' : 'text-gray-600 hover:text-purple-500'
                    }`}
                >
                    <Settings className="w-6 h-6 mb-1" />
                    <span className="text-xs font-medium">Ajustes</span>
                </button>
            </div>
        </div>
    );

    // --- View Components ---

    const HomeView = () => (
        <div className="pb-20">
            {/* Header */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 px-6 pt-12 pb-8 rounded-b-3xl">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                            <User className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <p className="text-white/80 text-sm">Bienvenido</p>
                            <p className="text-white font-semibold text-lg">Juan Pérez</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button className="relative p-2 rounded-full hover:bg-white/10 transition-colors">
                            <Bell className="w-6 h-6 text-white" />
                            <span className="absolute top-0 right-0 bg-red-500 w-3 h-3 rounded-full border-2 border-purple-600"></span>
                        </button>
                        <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
                            <QrCode className="w-6 h-6 text-white" />
                        </button>
                    </div>
                </div>

                {/* Balance Card */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-white/80 text-sm">Saldo Total</p>
                        <button
                            onClick={() => setShowBalance(!showBalance)}
                            className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10"
                        >
                            {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                        </button>
                    </div>

                    <div className="mb-6">
                        <span className="text-4xl font-bold text-white">
                            ${showBalance ? balance.toFixed(2) : '****.**'}
                        </span>
                        <p className="text-white/60 text-sm mt-1">Disponible para usar</p>
                    </div>

                    <div className="flex space-x-3">
                        <button className="flex-1 bg-white text-purple-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-md">
                            Recargar Saldo
                        </button>
                        <button className="bg-white/20 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition-colors shadow-md">
                            Retirar
                        </button>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="px-6 py-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
                <div className="grid grid-cols-4 gap-4">
                    {quickActions.map(action => {
                        const Icon = action.icon;
                        return (
                            <button
                                key={action.id}
                                onClick={action.onClick}
                                className="flex flex-col items-center p-4 bg-white rounded-2xl shadow-sm hover:shadow-md hover:scale-[1.02] transition-all"
                            >
                                <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center mb-2 shadow-lg`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-sm font-medium text-gray-700">{action.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="px-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Transacciones Recientes</h3>
                    <button className="text-purple-600 font-medium text-sm hover:text-purple-700">Ver todas</button>
                </div>

                <div className="space-y-3">
                    {transactions.slice(0, 5).map(transaction => (
                        <div key={transaction.id} className="bg-white rounded-xl p-4 border border-gray-100 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                            <div className="flex items-center space-x-4">
                                <div className="relative">
                                    <img
                                        src={transaction.avatar}
                                        alt={transaction.from || transaction.to}
                                        className="w-12 h-12 rounded-full object-cover"
                                        onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                                            const target = e.target as HTMLImageElement;
                                            target.onerror = null;
                                            target.src = 'https://placehold.co/100x100/CCCCCC/000000?text=User';
                                        }}
                                    />
                                    <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white ${
                                        transaction.type === 'received' ? 'bg-green-500' : 'bg-red-500'
                                    }`}>
                                        {transaction.type === 'received' ?
                                            <ArrowDown className="w-3 h-3 text-white" /> :
                                            <ArrowUp className="w-3 h-3 text-white" />
                                        }
                                    </div>
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                {transaction.from || transaction.to}
                                            </p>
                                            <p className="text-sm text-gray-600">{transaction.description}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className={`font-bold ${
                                                transaction.type === 'received' ? 'text-green-600' : 'text-red-600'
                                            }`}>
                                                {transaction.type === 'received' ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                                            </p>
                                            <div className="flex items-center justify-end space-x-1 mt-1">
                                                {transaction.status === 'completed' ? (
                                                    <CheckCircle className="w-3 h-3 text-green-500" />
                                                ) : (
                                                    <AlertCircle className="w-3 h-3 text-yellow-500" />
                                                )}
                                                <p className="text-xs text-gray-500">
                                                    {transaction.status === 'completed' ? 'Completado' : 'Pendiente'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1">
                                        {new Date(transaction.date).toLocaleDateString('es-ES', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const SendView = () => {
        const [step, setStep] = useState<number>(1);
        const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

        const handleSendMoney = () => {
            if (transferData.amount && (selectedContact || transferData.recipient)) {
                const amountToSend = parseFloat(transferData.amount);
                if (amountToSend > balance) {
                    setNotification({ message: 'Error: Saldo insuficiente para realizar la transferencia.', type: 'error' });
                    return;
                }
                // Simular transferencia
                setBalance(prev => prev - amountToSend);
                setNotification({ message: `¡Transferencia de $${amountToSend.toFixed(2)} a ${selectedContact?.name || transferData.recipient} enviada con éxito!`, type: 'success' });

                setTransferData({ recipient: '', amount: '', message: '' });
                setSelectedContact(null);
                setStep(1);
                setActiveTab('home');
            }
        };

        return (
            <div className="pb-20">
                {/* Header */}
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 px-6 pt-12 pb-8 rounded-b-3xl">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold text-white">Enviar Dinero</h1>
                        <div className="text-right">
                            <p className="text-white/80 text-sm">Saldo disponible</p>
                            <p className="text-white font-semibold text-lg">${balance.toFixed(2)}</p>
                        </div>
                    </div>
                </div>

                <div className="px-6 py-6">
                    {step === 1 && (
                        <>
                            {/* Search */}
                            <div className="mb-6">
                                <div className="relative">
                                    <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Buscar contacto o número..."
                                        value={transferData.recipient}
                                        onChange={(e) => setTransferData({...transferData, recipient: e.target.value})}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors shadow-sm"
                                    />
                                </div>
                            </div>

                            {/* Frequent Contacts */}
                            <div className="mb-8">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contactos Frecuentes</h3>
                                <div className="flex space-x-4 overflow-x-auto pb-2">
                                    {contacts.filter(c => c.frequent).map(contact => (
                                        <button
                                            key={contact.id}
                                            onClick={() => {
                                                setSelectedContact(contact);
                                                setTransferData({...transferData, recipient: contact.name});
                                                setStep(2);
                                            }}
                                            className="flex flex-col items-center space-y-2 min-w-[70px] hover:scale-105 transition-transform"
                                        >
                                            <img
                                                src={contact.avatar}
                                                alt={contact.name}
                                                className="w-14 h-14 rounded-full object-cover border-4 border-purple-300"
                                                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                                                    const target = e.target as HTMLImageElement;
                                                    target.onerror = null;
                                                    target.src = 'https://placehold.co/100x100/CCCCCC/000000?text=User';
                                                }}
                                            />
                                            <span className="text-xs font-medium text-gray-700 text-center truncate w-full">
                                                {contact.name.split(' ')[0]}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* All Contacts */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Todos los Contactos</h3>
                                <div className="space-y-3">
                                    {contacts.map(contact => (
                                        <button
                                            key={contact.id}
                                            onClick={() => {
                                                setSelectedContact(contact);
                                                setTransferData({...transferData, recipient: contact.name});
                                                setStep(2);
                                            }}
                                            className="w-full flex items-center space-x-4 p-4 bg-white rounded-xl border border-gray-100 hover:bg-purple-50 transition-colors shadow-sm"
                                        >
                                            <img
                                                src={contact.avatar}
                                                alt={contact.name}
                                                className="w-12 h-12 rounded-full object-cover"
                                                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                                                    const target = e.target as HTMLImageElement;
                                                    target.onerror = null;
                                                    target.src = 'https://placehold.co/100x100/CCCCCC/000000?text=User';
                                                }}
                                            />
                                            <div className="flex-1 text-left">
                                                <p className="font-semibold text-gray-900">{contact.name}</p>
                                                <p className="text-sm text-gray-600">{contact.phone}</p>
                                            </div>
                                            {contact.frequent && (
                                                <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">
                                                    Frecuente
                                                </span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {step === 2 && selectedContact && (
                        <>
                            {/* Contact Info */}
                            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 mb-6 shadow-md">
                                <div className="flex items-center space-x-4 mb-4">
                                    <img
                                        src={selectedContact.avatar}
                                        alt={selectedContact.name}
                                        className="w-16 h-16 rounded-full object-cover border-4 border-purple-300"
                                        onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                                            const target = e.target as HTMLImageElement;
                                            target.onerror = null;
                                            target.src = 'https://placehold.co/100x100/CCCCCC/000000?text=User';
                                        }}
                                    />
                                    <div>
                                        <p className="text-xl font-bold text-gray-900">{selectedContact.name}</p>
                                        <p className="text-gray-600">{selectedContact.phone}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Amount Input */}
                            <div className="mb-6">
                                <label className="block text-gray-700 font-medium mb-2">Cantidad a Enviar</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-4 text-2xl font-bold text-gray-400">$</span>
                                    <input
                                        type="number"
                                        inputMode="decimal"
                                        placeholder="0.00"
                                        value={transferData.amount}
                                        onChange={(e) => setTransferData({...transferData, amount: e.target.value})}
                                        className="w-full pl-10 pr-4 py-4 text-2xl font-bold border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-purple-700"
                                    />
                                </div>
                                <div className="flex justify-between items-center mt-2">
                                    <p className="text-sm text-gray-600">
                                        Límite diario: $5,000
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        Saldo: <span className="font-semibold">${balance.toFixed(2)}</span>
                                    </p>
                                </div>
                            </div>

                            {/* Quick Amount Buttons */}
                            <div className="grid grid-cols-4 gap-3 mb-6">
                                {[50, 100, 200, 500].map(amount => (
                                    <button
                                        key={amount}
                                        onClick={() => setTransferData({...transferData, amount: amount.toString()})}
                                        className={`py-3 rounded-xl font-medium transition-colors border-2 border-purple-100 ${
                                            parseFloat(transferData.amount) === amount ? 'bg-purple-600 text-white shadow-lg' : 'bg-white text-purple-600 hover:bg-purple-50'
                                        }`}
                                    >
                                        ${amount}
                                    </button>
                                ))}
                            </div>

                            {/* Message */}
                            <div className="mb-8">
                                <label className="block text-gray-700 font-medium mb-2">Mensaje (Opcional)</label>
                                <textarea
                                    placeholder="Agregar nota..."
                                    value={transferData.message}
                                    onChange={(e) => setTransferData({...transferData, message: e.target.value})}
                                    rows={3}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none shadow-sm"
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="flex space-x-4">
                                <button
                                    onClick={() => { setStep(1); setSelectedContact(null); }}
                                    className="flex-1 py-4 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-md"
                                >
                                    Volver
                                </button>
                                <button
                                    onClick={handleSendMoney}
                                    disabled={!transferData.amount || parseFloat(transferData.amount) <= 0 || parseFloat(transferData.amount) > balance}
                                    className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                                >
                                    Enviar ${transferData.amount ? parseFloat(transferData.amount).toFixed(2) : '0.00'}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        );
    };

    const CardsView = () => (
        <div className="pb-20">
            {/* Header */}
            <div className="bg-gradient-to-br from-indigo-600 to-blue-600 px-6 pt-12 pb-8 rounded-b-3xl">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-white">Mis Tarjetas</h1>
                    <button className="bg-white/20 text-white px-4 py-2 rounded-full font-medium hover:bg-white/30 transition-colors shadow-md">
                        <Plus className="w-4 h-4 inline-block mr-1" /> Agregar
                    </button>
                </div>
            </div>

            <div className="px-6 py-6">
                {/* Cards */}
                <div className="space-y-6 mb-8">
                    {cards.map(card => (
                        <div key={card.id} className={`relative bg-gradient-to-r ${card.color} rounded-2xl p-6 text-white shadow-xl transform hover:scale-[1.01] transition-all`}>
                            {card.primary && (
                                <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold shadow-inner">
                                    Principal
                                </div>
                            )}

                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <p className="text-white/80 text-sm mb-1">Saldo Disponible</p>
                                    <p className="text-2xl font-bold">${card.balance.toFixed(2)}</p>
                                </div>
                                <div className="w-12 h-8 bg-white/20 rounded flex items-center justify-center border border-white/30">
                                    <span className="text-xs font-bold text-white tracking-widest">
                                        {card.type === 'visa' ? 'VISA' : 'MC'}
                                    </span>
                                </div>
                            </div>

                            <div className="mb-4">
                                <p className="text-2xl font-mono tracking-wider mb-2">{card.number}</p>
                            </div>

                            <div className="flex justify-between items-end">
                                <div>
                                    <p className="text-white/80 text-xs">Titular</p>
                                    <p className="font-semibold">{card.name}</p>
                                </div>
                                <div>
                                    <p className="text-white/80 text-xs">Vence</p>
                                    <p className="font-semibold">{card.expiry}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Card Actions */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <button className="bg-white rounded-xl p-4 border border-gray-200 shadow-md hover:shadow-lg hover:bg-gray-50 transition-all">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                                <Plus className="w-6 h-6 text-green-600" />
                            </div>
                            <div className="text-left">
                                <p className="font-semibold text-gray-900">Recargar</p>
                                <p className="text-sm text-gray-600">Añadir fondos</p>
                            </div>
                        </div>
                    </button>

                    <button className="bg-white rounded-xl p-4 border border-gray-200 shadow-md hover:shadow-lg hover:bg-gray-50 transition-all">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                <CreditCard className="w-6 h-6 text-blue-600" />
                            </div>
                            <div className="text-left">
                                <p className="font-semibold text-gray-900">Transferir</p>
                                <p className="text-sm text-gray-600">Entre tarjetas</p>
                            </div>
                        </div>
                    </button>
                </div>

                {/* Card Settings */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Configuración de Tarjetas</h3>

                    <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <Lock className="w-6 h-6 text-gray-600" />
                                <div>
                                    <p className="font-semibold text-gray-900">Bloquear Tarjeta</p>
                                    <p className="text-sm text-gray-600">Suspender temporalmente</p>
                                </div>
                            </div>
                            <button className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-red-200 transition-colors shadow-md">
                                Bloquear
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <Wifi className="w-6 h-6 text-gray-600" />
                                <div>
                                    <p className="font-semibold text-gray-900">Pagos Sin Contacto</p>
                                    <p className="text-sm text-gray-600">Activar/Desactivar NFC</p>
                                </div>
                            </div>
                            {/* Simple Toggle Button */}
                            <button className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-green-200 transition-colors shadow-md">
                                Activado
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const SettingsView = () => {
        const handleChangePin = (e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            if (!currentPin || !newPin || !confirmPin) {
                setNotification({ message: 'Error: Por favor, complete todos los campos del PIN.', type: 'error' });
                return;
            }
            if (newPin !== confirmPin) {
                setNotification({ message: 'Error: El nuevo PIN y la confirmación no coinciden.', type: 'error' });
                return;
            }
            if (currentPin === newPin) {
                setNotification({ message: 'Error: El nuevo PIN debe ser diferente al actual.', type: 'error' });
                return;
            }

            // Mock check: Assume '1234' is the current valid PIN for simulation
            if (currentPin !== '1234') {
                setNotification({ message: 'Error: El PIN actual es incorrecto.', type: 'error' });
                return;
            }

            // Simulate successful update
            setNotification({ message: '¡PIN de seguridad actualizado con éxito!', type: 'success' });
            setCurrentPin('');
            setNewPin('');
            setConfirmPin('');
        };

        // Tipado explícito para SettingItem
        interface SettingItemProps {
          icon: React.FC<{ className?: string }>;
          title: string;
          description: string;
          action: React.ReactNode;
        }
        const SettingItem: React.FC<SettingItemProps> = ({ icon: Icon, title, description, action }) => (
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Icon className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                            <p className="font-semibold text-gray-900">{title}</p>
                            <p className="text-sm text-gray-600">{description}</p>
                        </div>
                    </div>
                    {action}
                </div>
            </div>
        );

        return (
            <div className="pb-20">
                {/* Header */}
                <div className="bg-gradient-to-br from-pink-600 to-red-600 px-6 pt-12 pb-8 rounded-b-3xl">
                    <h1 className="text-2xl font-bold text-white">Configuración</h1>
                </div>

                <div className="px-6 py-6 space-y-8">
                    {/* Sección 1: Perfil y Cuenta */}
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Mi Cuenta</h2>
                        <div className="space-y-3">
                            <SettingItem
                                icon={User}
                                title="Editar Perfil"
                                description="Nombre, email y teléfono"
                                action={<MoreHorizontal className="w-5 h-5 text-gray-400" />}
                            />
                            <SettingItem
                                icon={Smartphone}
                                title="Dispositivos Conectados"
                                description="Gestiona sesiones activas"
                                action={<span className="text-purple-600 font-medium text-sm">2 Activos</span>}
                            />
                        </div>
                    </div>

                    {/* Sección 2: Seguridad */}
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Seguridad</h2>
                        <div className="space-y-3">
                            <SettingItem
                                icon={Shield}
                                title="Autenticación Biométrica"
                                description="Face ID / Huella Dactilar"
                                action={
                                    <button className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                                        Activado
                                    </button>
                                }
                            />
                            {/* Formulario de Cambio de PIN */}
                            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-md">
                                <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                                    <Lock className="w-5 h-5 text-gray-600" />
                                    <span>Cambiar PIN de Seguridad</span>
                                </h3>
                                <form onSubmit={handleChangePin} className="space-y-3">
                                    <input
                                        type="password"
                                        placeholder="PIN Actual"
                                        value={currentPin}
                                        onChange={(e) => setCurrentPin(e.target.value)}
                                        maxLength={4}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 text-center font-mono text-lg"
                                    />
                                    <input
                                        type="password"
                                        placeholder="Nuevo PIN (4 dígitos)"
                                        value={newPin}
                                        onChange={(e) => setNewPin(e.target.value)}
                                        maxLength={4}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 text-center font-mono text-lg"
                                    />
                                    <input
                                        type="password"
                                        placeholder="Confirmar Nuevo PIN"
                                        value={confirmPin}
                                        onChange={(e) => setConfirmPin(e.target.value)}
                                        maxLength={4}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500 text-center font-mono text-lg"
                                    />
                                    <button
                                        type="submit"
                                        className="w-full py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
                                        disabled={!currentPin || !newPin || !confirmPin}
                                    >
                                        Guardar Nuevo PIN
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Sección 3: Preferencias de la App */}
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Preferencias</h2>
                        <div className="space-y-3">
                            <SettingItem
                                icon={Bell}
                                title="Notificaciones Push"
                                description="Recibir alertas de transacciones"
                                action={
                                    <button className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                                        Activado
                                    </button>
                                }
                            />
                            <SettingItem
                                icon={Sun}
                                title="Modo Oscuro"
                                description="Alternar tema visual"
                                action={
                                    <button className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                                        Desactivado
                                    </button>
                                }
                            />
                        </div>
                    </div>

                    {/* Botón de Logout */}
                    <div className="pt-4">
                        <button className="w-full py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors shadow-lg flex items-center justify-center space-x-2">
                            <X className="w-5 h-5" />
                            <span>Cerrar Sesión</span>
                        </button>
                        <p className="text-center text-xs text-gray-400 mt-4">MobiPay Wallet v1.2.0</p>
                    </div>
                </div>
            </div>
        );
    };

    // --- Main App Render ---

    return (
        <div className="min-h-screen bg-gray-50 font-sans max-w-md mx-auto shadow-2xl relative overflow-hidden">
            <NotificationBar />
            <div className="w-full min-h-screen pb-16"> {/* Add padding for the bottom nav */}
                {activeTab === 'home' && <HomeView />}
                {activeTab === 'send' && <SendView />}
                {activeTab === 'cards' && <CardsView />}
                {activeTab === 'settings' && <SettingsView />}
            </div>
            <BottomNavigation />
        </div>
    );
};

export default App;
