import { Search, Plus, Filter, LayoutGrid, LayoutList } from 'lucide-react';
import { Card } from '../../../components/ui/Card';

interface InventoryFiltersProps {
    activeTab: 'films' | 'offcuts';
    searchTerm: string;
    setSearchTerm: (val: string) => void;
    statusFilter: string;
    setStatusFilter: (val: string) => void;
    locationFilter: string;
    setLocationFilter: (val: string) => void;
    locations: string[];
    viewMode: 'grid' | 'list';
    setViewMode: (mode: 'grid' | 'list') => void;
    minWidth: string;
    setMinWidth: (val: string) => void;
    minLength: string;
    setMinLength: (val: string) => void;
}

export function InventoryFilters({
    activeTab,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    locationFilter,
    setLocationFilter,
    locations,
    viewMode,
    setViewMode,
    minWidth,
    setMinWidth,
    minLength,
    setMinLength
}: InventoryFiltersProps) {
    return (
        <div className="space-y-4">
            <Card className="p-4 border-2 border-brutal-black bg-white shadow-[4px_4px_0_var(--color-brutal-black)] !mt-0 relative z-0" noHover>
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative flex-1 w-full">
                        <input
                            type="text"
                            placeholder={activeTab === 'films' ? "PESQUISAR POR MATERIAL, MARCA OU CATEGORIA..." : "BUSCAR SOBRA POR MATERIAL OU OBS..."}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full h-11 pl-10 pr-4 py-3 bg-brutal-gray-50 border-2 border-brutal-gray-200 text-sm font-bold uppercase placeholder:text-gray-400 focus:outline-none focus:border-brutal-black focus:bg-white transition-all"
                        />
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <Search className="w-5 h-5" />
                        </div>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                        {activeTab === 'films' ? (
                            <div className="relative">
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="h-11 pl-4 pr-10 bg-white border-2 border-brutal-gray-200 text-xs font-black uppercase text-brutal-black focus:outline-none focus:border-brutal-black appearance-none cursor-pointer min-w-[160px]"
                                >
                                    <option value="all">STATUS: TODOS</option>
                                    <option value="ok">NORMAL</option>
                                    <option value="low">BAIXO ESTOQUE</option>
                                    <option value="empty">ESGOTADO</option>
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none border-l-2 border-brutal-black pl-2">
                                    <Filter className="w-3 h-3" />
                                </div>
                            </div>
                        ) : null}

                        {activeTab === 'films' && (
                            <div className="relative">
                                <select
                                    value={locationFilter}
                                    onChange={(e) => setLocationFilter(e.target.value)}
                                    className="h-11 pl-4 pr-10 bg-white border-2 border-brutal-gray-200 text-xs font-black uppercase text-brutal-black focus:outline-none focus:border-brutal-black appearance-none cursor-pointer min-w-[160px]"
                                >
                                    <option value="all">TODAS LOCALIZAÇÕES</option>
                                    {locations.map(loc => (
                                        <option key={loc} value={loc}>{loc.toUpperCase()}</option>
                                    ))}
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none border-l-2 border-brutal-black pl-2">
                                    <Filter className="w-3 h-3" />
                                </div>
                            </div>
                        )}


                        <div className="flex border-2 border-brutal-black divide-x-2 divide-brutal-black bg-white shrink-0">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 h-10 transition-colors ${viewMode === 'grid' ? 'bg-brutal-black text-white' : 'hover:bg-brutal-gray-100 text-brutal-black'}`}
                                title="Visualizar em Cards"
                            >
                                <LayoutGrid className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-2 h-10 transition-colors ${viewMode === 'list' ? 'bg-brutal-black text-white' : 'hover:bg-brutal-gray-100 text-brutal-black'}`}
                                title="Visualizar em Lista"
                            >
                                <LayoutList className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Quick Dimension Filter for Offcuts */}
            {activeTab === 'offcuts' && (
                <Card className="p-3 border-2 border-brutal-black bg-amber-50 shadow-[4px_4px_0_var(--color-brutal-black)] !mt-0" noHover>
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="bg-brutal-black text-white p-1.5 border border-brutal-black">
                                <Plus className="w-4 h-4 rotate-45" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-tighter text-brutal-black">
                                Encontrar retalho para vidro de:
                            </span>
                        </div>

                        <div className="flex items-center gap-3 flex-1 w-full sm:w-auto">
                            <div className="relative flex-1 sm:max-w-[150px]">
                                <input
                                    type="number"
                                    value={minWidth}
                                    onChange={(e) => setMinWidth(e.target.value)}
                                    placeholder="LARG. (cm)"
                                    className="w-full h-10 pl-3 pr-8 bg-white border-2 border-brutal-black text-xs font-black uppercase focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                                />
                                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-black text-gray-400">CM</span>
                            </div>

                            <div className="text-brutal-black font-black">X</div>

                            <div className="relative flex-1 sm:max-w-[150px]">
                                <input
                                    type="number"
                                    value={minLength}
                                    onChange={(e) => setMinLength(e.target.value)}
                                    placeholder="COMP. (cm)"
                                    className="w-full h-10 pl-3 pr-8 bg-white border-2 border-brutal-black text-xs font-black uppercase focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                                />
                                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-black text-gray-400">CM</span>
                            </div>

                            {(minWidth || minLength) && (
                                <button
                                    onClick={() => { setMinWidth(''); setMinLength(''); }}
                                    className="p-2 text-red-500 hover:bg-red-50 transition-colors uppercase text-[9px] font-black underline underline-offset-4"
                                >
                                    Limpar
                                </button>
                            )}
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
}
