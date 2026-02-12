import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { DashboardLayout } from './layouts/DashboardLayout';
import Home from './pages/Home';
import Clients from './pages/Clients';
import Films from './pages/Films';
import Inventory from './pages/Inventory';
import QRCode from './pages/QRCode';
import Agenda from './pages/Agenda';
import History from './pages/History';
import Admin from './pages/Admin';
import Install from './pages/Install';
import FilmDashboard from './pages/FilmDashboard';

function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-center"
        richColors
        theme="light"
        toastOptions={{
          className: "!border-2 !border-brutal-black !rounded-none !shadow-[6px_6px_0_var(--color-brutal-black)] !font-black !uppercase !text-xs",
          style: { borderRadius: 0 }
        }}
      />
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="clientes" element={<Clients />} />
          <Route path="peliculas" element={<Films />} />
          <Route path="estoque" element={<Inventory />} />
          <Route path="estoque/pelicula/:id" element={<FilmDashboard />} />
          <Route path="qrcode" element={<QRCode />} />
          <Route path="agenda" element={<Agenda />} />
          <Route path="historico" element={<History />} />
          <Route path="admin" element={<Admin />} />
          <Route path="instalar" element={<Install />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
