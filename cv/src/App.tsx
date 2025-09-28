import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Importa el componente principal (que contiene todas las secciones)
// Asumo que tu archivo se llama Home.tsx
import Home from './pages/Home';

// Importa los 9 componentes de página de detalle del portafolio
// NOTA: Es importante que el nombre del componente y el nombre del archivo coincidan.
import CliniBookAppointment from './pages/CliniBookAppointment';
import EduFlowAcademy from './pages/EduFlowAcademy';
import FitTrackPro from './pages/FitTrackPro';
import MobiPayWallet from './pages/MobiPayWallet';
import StockWisePharmacy from './pages/StockWisePharmacy';
import SynapseAnalyticsDashboard from './pages/SynapseAnalyticsDashboard';
import TastyOrderDelivery from './pages/TastyOrderDelivery';
// Asumo que este archivo se llama VeritasNewsPortal.tsx, ajusto la importación a PascalCase
import VeritasNewsPortal from './pages/VeritasTechNews'; 
import VirtualShop from './pages/VirtualShop';


const App: React.FC = () => {
    return (
        <BrowserRouter>
            <div className="min-h-screen bg-gray-50 font-sans p-4 lg:p-8">
                <Routes>
                    {/* 1. Ruta principal - Muestra Home.tsx (que incluye Home, About, Contact, Portfolio) */}
                    <Route path="/" element={<Home />} />
                    <Route path="/portfolio/clinibookappointment" element={<CliniBookAppointment />} />
                    <Route path="/portfolio/eduflowacademy" element={<EduFlowAcademy />} />
                    <Route path="/portfolio/fittrackpro" element={<FitTrackPro />} />
                    <Route path="/portfolio/mobipaywallet" element={<MobiPayWallet />} />
                    <Route path="/portfolio/stockwisepharmacy" element={<StockWisePharmacy />} />
                    <Route path="/portfolio/synapseanalyticsdashboard" element={<SynapseAnalyticsDashboard />} />
                    <Route path="/portfolio/tastyorderdelivery" element={<TastyOrderDelivery />} />
                    <Route path="/portfolio/veritasnewsportal" element={<VeritasNewsPortal />} />
                    <Route path="/portfolio/virtualshop" element={<VirtualShop />} />
                    

                    {/* 3. Manejador de ruta no encontrada */}
                    <Route path="*" element={<h1 className="text-3xl text-red-500 text-center py-20">404: Página no encontrada</h1>} />                
                </Routes>
            </div>
        </BrowserRouter>
    );
};

export default App;
