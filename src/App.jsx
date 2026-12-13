import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/public/Home';
import Services from './pages/public/Services';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import Login from './pages/public/Login';
import Track from './pages/public/Track';
import { AdminOverview, AdminClients, AdminTrips, AdminFleet, AdminStaff, AdminSettings } from './pages/dashboard/AdminPages';
import { ClientShipments, ClientTracking, ClientPayments, ClientProfile } from './pages/dashboard/ClientPages';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="servicios" element={<Services />} />
          <Route path="nosotros" element={<About />} />
          <Route path="contacto" element={<Contact />} />
          <Route path="track/:guide" element={<Track />} />
        </Route>
        <Route path="login" element={<Login />} />

        <Route path="admin" element={<ProtectedRoute role="admin"><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<AdminOverview />} />
          <Route path="clientes" element={<AdminClients />} />
          <Route path="viajes" element={<AdminTrips />} />
          <Route path="flotilla" element={<AdminFleet />} />
          <Route path="personal" element={<AdminStaff />} />
          <Route path="configuracion" element={<AdminSettings />} />
        </Route>
        <Route path="cliente" element={<ProtectedRoute role="client"><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<ClientShipments />} />
          <Route path="rastreo" element={<ClientTracking />} />
          <Route path="pagos" element={<ClientPayments />} />
          <Route path="perfil" element={<ClientProfile />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return <BrowserRouter><AnimatedRoutes /></BrowserRouter>;
}
