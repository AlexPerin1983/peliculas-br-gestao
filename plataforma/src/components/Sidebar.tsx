import { Link, useLocation } from 'react-router-dom';
import {
    Users,
    Film,
    Package,
    QrCode,
    Calendar,
    History,
    Settings,
    Download,
    ChevronLeft,
    ChevronRight,
    Menu
} from 'lucide-react';
import clsx from 'clsx';
import { Button } from './ui/Button';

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

interface SidebarProps {
    isCollapsed: boolean;
    toggleCollapse: () => void;
}

export function Sidebar({ isCollapsed, toggleCollapse }: SidebarProps) {
    const location = useLocation();

    return (
        <aside
            className={clsx(
                "fixed left-0 top-0 h-screen bg-white border-r-2 border-brutal-black z-40 transition-all duration-300 flex flex-col",
                isCollapsed ? "w-16" : "w-64"
            )}
        >
            {/* Brand Header */}
            <div className="h-16 flex items-center px-4 border-b-2 border-brutal-black bg-brutal-black text-white overflow-hidden">
                <Link to="/" className="flex items-center gap-3 shrink-0">
                    <Menu className="w-6 h-6" />
                    {!isCollapsed && (
                        <span className="text-lg font-black tracking-tighter uppercase whitespace-nowrap">
                            Películas BR
                        </span>
                    )}
                </Link>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 overflow-y-auto overflow-x-hidden p-2 space-y-1 scrollbar-none">
                {modules.map((module) => {
                    const isActive = location.pathname.startsWith(module.path);
                    return (
                        <Link
                            key={module.path}
                            to={module.path}
                            title={isCollapsed ? module.name : undefined}
                            className={clsx(
                                "flex items-center gap-3 p-3 font-bold transition-all relative group",
                                isActive
                                    ? "bg-brutal-accent text-white border-2 border-brutal-black shadow-[2px_2px_0_var(--color-brutal-black)]"
                                    : "text-brutal-gray-600 hover:bg-brutal-gray-100 border-2 border-transparent"
                            )}
                        >
                            <module.icon className={clsx("w-5 h-5 shrink-0", isActive ? "" : "group-hover:text-brutal-black")} />
                            <span className={clsx(
                                "whitespace-nowrap transition-opacity duration-200 uppercase text-xs tracking-widest",
                                isCollapsed ? "opacity-0 invisible w-0" : "opacity-100 visible"
                            )}>
                                {module.name}
                            </span>

                            {/* Tooltip for collapsed state */}
                            {isCollapsed && (
                                <div className="absolute left-16 bg-brutal-black text-white px-2 py-1 text-[10px] font-bold rounded-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                                    {module.name}
                                </div>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer / Collapse Toggle */}
            <div className="p-2 border-t-2 border-brutal-black flex justify-center">
                <Button
                    variant="ghost"
                    onClick={toggleCollapse}
                    className="w-full justify-center !p-1 border-0 hover:bg-brutal-gray-100"
                >
                    {isCollapsed ? <ChevronRight className="w-6 h-6" /> : <ChevronLeft className="w-6 h-6" />}
                    {!isCollapsed && <span className="text-[10px] uppercase tracking-tighter ml-2">Recolher Menu</span>}
                </Button>
            </div>
        </aside>
    );
}
