import { Link, useLocation } from 'react-router-dom';
import {
    Users,
    Film,
    Package,
    QrCode,
    Calendar,
    History,
    Settings,
    Download
} from 'lucide-react';
import clsx from 'clsx';

const modules = [
    { name: 'Clientes', icon: Users, path: '/clientes' },
    { name: 'Películas', icon: Film, path: '/peliculas' },
    { name: 'Estoque', icon: Package, path: '/estoque' },
    { name: 'QR Code', icon: QrCode, path: '/qrcode' },
    { name: 'Agenda', icon: Calendar, path: '/agenda' },
    { name: 'Histórico', icon: History, path: '/historico' },
    { name: 'Admin', icon: Settings, path: '/admin' },
    { name: 'Instalar', icon: Download, path: '/instalar' },
];

export function Navigation() {
    const location = useLocation();

    return (
        <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-2">
                        <Link to="/" className="text-xl font-bold tracking-tight text-white hover:text-gray-200">
                            Películas BR
                        </Link>
                    </div>

                    <div className="hidden md:flex space-x-1 overflow-x-auto">
                        {modules.map((module) => {
                            const isActive = location.pathname.startsWith(module.path);
                            return (
                                <Link
                                    key={module.path}
                                    to={module.path}
                                    className={clsx(
                                        'flex flex-col items-center justify-center px-3 py-2 rounded-md text-xs font-medium transition-colors',
                                        isActive
                                            ? 'bg-gray-800 text-white shadow-sm'
                                            : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                    )}
                                >
                                    <module.icon className="w-5 h-5 mb-1" />
                                    {module.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Mobile Menu Button - TODO */}
                    <div className="md:hidden">
                        <button className="text-gray-400 hover:text-white">
                            <span className="sr-only">Open menu</span>
                            {/* Menu Icon */}
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
