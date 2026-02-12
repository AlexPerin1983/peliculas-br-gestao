import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import clsx from 'clsx';

export function DashboardLayout() {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-brutal-gray-50 flex">
            {/* Sidebar Managed here */}
            <Sidebar
                isCollapsed={isCollapsed}
                toggleCollapse={() => setIsCollapsed(!isCollapsed)}
            />

            {/* Main Content Area */}
            <div
                className={clsx(
                    "flex-1 flex flex-col transition-all duration-300",
                    isCollapsed ? "pl-16" : "pl-64"
                )}
            >
                <header className="h-16 bg-white border-b-2 border-brutal-black sticky top-0 z-30 flex items-center px-6">
                    <div className="flex-1">
                        <span className="text-xs font-bold text-brutal-gray-400 uppercase tracking-[0.2em]">
                            Plataforma de Gestão
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-none border-2 border-brutal-black bg-brutal-accent flex items-center justify-center text-white text-[10px] font-black">
                            AL
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-6 md:p-8">
                    <div className="mx-auto max-w-[1400px]">
                        <Outlet />
                    </div>
                </main>

                <footer className="bg-white border-t-2 border-brutal-black py-4 px-6 text-center text-[10px] font-black uppercase tracking-widest text-brutal-gray-400">
                    &copy; {new Date().getFullYear()} Películas BR · Sistema de Operação Industrial
                </footer>
            </div>
        </div>
    );
}
