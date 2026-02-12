import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import type { Film } from '../features/films/types';
import type { TransactionType } from '../features/inventory/types';
import { useInventory } from '../features/inventory/useInventory';
import { useFilms } from '../features/films/useFilms';
import { useOffcuts, type Offcut } from '../features/inventory/useOffcuts';

// Modais
import { TransactionModal } from '../features/inventory/TransactionModal';
import { QrLabelModal } from '../features/inventory/QrLabelModal';
import { QrOffcutLabelModal } from '../features/inventory/QrOffcutLabelModal';
import { OffcutActionModal } from '../features/inventory/OffcutActionModal';
import { DuplicateRollModal } from '../features/inventory/DuplicateRollModal';
import { DeleteConfirmationModal } from '../components/ui/DeleteConfirmationModal';

// Components
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import {
    History,
    AlertTriangle,
} from 'lucide-react';
import { Pagination } from '../components/ui/Pagination';
import clsx from 'clsx';

// Sub-components
import { InventoryStats } from '../features/inventory/components/InventoryStats';
import { InventoryTabs } from '../features/inventory/components/InventoryTabs';
import { InventoryFilters } from '../features/inventory/components/InventoryFilters';
import { FilmTable } from '../features/inventory/components/FilmTable';
import { FilmGrid } from '../features/inventory/components/FilmGrid';
import { OffcutGrid } from '../features/inventory/components/OffcutGrid';
import { OffcutTable } from '../features/inventory/components/OffcutTable';

export default function InventoryDashboard() {
    const { addTransaction } = useInventory();
    const { films, updateFilm, addFilm } = useFilms();
    const { offcuts, removeOffcut, updateOffcut } = useOffcuts();

    // Estados Globais
    const [activeTab, setActiveTab] = useState<'films' | 'offcuts'>('films');
    const [searchParams] = useSearchParams();

    // Estados Filmes
    const [selectedFilm, setSelectedFilm] = useState<Film | null>(null);
    const [labelFilm, setLabelFilm] = useState<Film | null>(null);
    const [duplicatingFilm, setDuplicatingFilm] = useState<Film | null>(null);

    // Estados Retalhos
    const [scannedOffcut, setScannedOffcut] = useState<Offcut | null>(null);
    const [labelOffcut, setLabelOffcut] = useState<Offcut | null>(null);
    const [offcutToDelete, setOffcutToDelete] = useState<Offcut | null>(null);

    // Filtros
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [locationFilter, setLocationFilter] = useState('all');
    const [showHistory, setShowHistory] = useState(false);
    const [minWidth, setMinWidth] = useState('');
    const [minLength, setMinLength] = useState('');

    // Paginação
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(12);

    // Modo de Visualização
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    // Lista de localizações únicas
    const locations = Array.from(new Set(films.map(f => f.location).filter(Boolean))) as string[];

    // ------------------------------------------------------------------
    // LÓGICA DE SCAN (URL)
    // ------------------------------------------------------------------
    useEffect(() => {
        const scanFilmId = searchParams.get('scan');
        const scanOffcutId = searchParams.get('offcut');

        if (scanFilmId) {
            const foundFilm = films.find(f => f.id === scanFilmId);
            if (foundFilm) {
                setActiveTab('films');
                setSelectedFilm(foundFilm);
            }
        }

        if (scanOffcutId) {
            const foundOffcut = offcuts.find(o => o.id === scanOffcutId);
            if (foundOffcut) {
                setActiveTab('offcuts');
                setScannedOffcut(foundOffcut);
            }
        }
    }, [searchParams, films, offcuts]);

    // ------------------------------------------------------------------
    // CALCULOS E FILTROS
    // ------------------------------------------------------------------
    const totalMeters = films.reduce((acc, film) => acc + film.currentLength, 0);
    const totalValue = films.reduce((acc, film) => acc + (film.currentLength * film.linearMeterPrice), 0);
    const lowStockCount = films.filter(f => f.currentLength < (f.initialLength || 30) * 0.2).length;

    const filteredFilms = films.filter(film => {
        const matchesSearch =
            film.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            film.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
            film.category.toLowerCase().includes(searchTerm.toLowerCase());

        if (!matchesSearch) return false;

        const matchesLocation = locationFilter === 'all' || film.location === locationFilter;
        if (!matchesLocation) return false;

        const total = film.initialLength || 30;
        if (statusFilter === 'low') return film.currentLength < (total * 0.2) && film.currentLength > 0;
        if (statusFilter === 'empty') return film.currentLength <= 0;
        if (statusFilter === 'ok') return film.currentLength >= (total * 0.2);

        return true;
    });

    const filteredOffcuts = offcuts.filter(offcut => {
        const matchesSearch =
            offcut.filmName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (offcut.notes || '').toLowerCase().includes(searchTerm.toLowerCase());

        if (!matchesSearch) return false;

        const w = parseFloat(minWidth);
        const l = parseFloat(minLength);

        if (!isNaN(w) && offcut.width < w) return false;
        if (!isNaN(l) && offcut.length < l) return false;

        return true;
    });

    // Paginação Logic
    const currentList = activeTab === 'films' ? filteredFilms : filteredOffcuts;
    const totalPages = Math.ceil(currentList.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedFilms = filteredFilms.slice(startIndex, startIndex + itemsPerPage);
    const paginatedOffcuts = filteredOffcuts.slice(startIndex, startIndex + itemsPerPage);

    // Reset page when tab or filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [activeTab, searchTerm, statusFilter, locationFilter, minWidth, minLength]);

    // ------------------------------------------------------------------
    // AÇÕES
    // ------------------------------------------------------------------
    const handleTransaction = (type: TransactionType, quantity: number, notes: string) => {
        if (!selectedFilm) return;
        addTransaction(selectedFilm.id, type, quantity, notes);

        let newLength = selectedFilm.currentLength;
        if (type === 'in') newLength += quantity;
        else newLength -= quantity;

        updateFilm(selectedFilm.id, { currentLength: Math.max(0, newLength) });
        setSelectedFilm(null);
    };

    const handleRestockRequest = (film: Film) => {
        if (!film.supplierPhone) return;

        const message = encodeURIComponent(
            `Olá! Gostaria de solicitar a reposição do material:\n\n` +
            `*Produto:* ${film.name} (${film.brand})\n` +
            `*Categoria:* ${film.category}\n` +
            `*Quantidade atual em estoque:* ${film.currentLength}m\n\n` +
            `Por favor, me informe o prazo e valor para um novo rolo.`
        );

        const phone = film.supplierPhone.replace(/\D/g, '');
        window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
    };

    const handleDuplicateRoll = (film: Film) => {
        setDuplicatingFilm(film);
    };

    const confirmDuplicateRoll = (location: string) => {
        if (duplicatingFilm) {
            addFilm({
                ...duplicatingFilm,
                currentLength: duplicatingFilm.initialLength || 30, // Começa cheia
                location: location,
            });
            setDuplicatingFilm(null);
        }
    };

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-1 h-8 bg-brutal-black" />
                        <h1 className="text-4xl font-black uppercase tracking-tighter text-brutal-black leading-none">
                            Controle de Estoque
                        </h1>
                    </div>
                    <p className="text-sm font-bold text-brutal-gray-400 uppercase tracking-widest pl-3">
                        Giro de Materiais e Reposição
                    </p>
                </div>

                <div className="flex gap-2">
                    <Button
                        variant="ghost"
                        onClick={() => setShowHistory(!showHistory)}
                        className="border-2 border-brutal-black hover:bg-brutal-gray-100 hidden md:flex font-black"
                    >
                        <History className="w-5 h-5 mr-2" />
                        {showHistory ? 'Ocultar Histórico' : 'Ver Histórico'}
                    </Button>
                </div>
            </div>

            {/* KPI Cards */}
            {activeTab === 'films' && (
                <InventoryStats
                    totalMeters={totalMeters}
                    totalValue={totalValue}
                    lowStockCount={lowStockCount}
                    totalRolls={films.length}
                />
            )}

            {/* TAB CONTROLLERS */}
            <InventoryTabs
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                offcutsCount={offcuts.length}
            />

            {/* CONTROLS BAR (Search & Action) */}
            <InventoryFilters
                activeTab={activeTab}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                locationFilter={locationFilter}
                setLocationFilter={setLocationFilter}
                locations={locations}
                viewMode={viewMode}
                setViewMode={setViewMode}
                minWidth={minWidth}
                setMinWidth={setMinWidth}
                minLength={minLength}
                setMinLength={setMinLength}
            />

            {/* CONTENT AREA */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mt-6">
                <div className={clsx("col-span-1 transition-all", showHistory ? "lg:col-span-2" : "lg:col-span-3")}>
                    {activeTab === 'films' ? (
                        viewMode === 'list' ? (
                            <FilmTable
                                films={paginatedFilms}
                                offcuts={offcuts}
                                onSetLabel={setLabelFilm}
                                onRestock={handleRestockRequest}
                                onSelect={setSelectedFilm}
                                onDuplicate={handleDuplicateRoll}
                            />
                        ) : (
                            <FilmGrid
                                films={paginatedFilms}
                                offcuts={offcuts}
                                onSetLabel={setLabelFilm}
                                onRestock={handleRestockRequest}
                                onSelect={setSelectedFilm}
                                onDuplicate={handleDuplicateRoll}
                            />
                        )
                    ) : (
                        viewMode === 'list' ? (
                            <OffcutTable
                                offcuts={paginatedOffcuts}
                                onSetLabel={setLabelOffcut}
                                onDelete={setOffcutToDelete}
                            />
                        ) : (
                            <OffcutGrid
                                offcuts={paginatedOffcuts}
                                onSetLabel={setLabelOffcut}
                                onDelete={setOffcutToDelete}
                            />
                        )
                    )}

                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                        className="mt-8"
                    />
                </div>

                {/* Histórico Sidebar */}
                {showHistory && (
                    <div className="col-span-1 animate-slide-in-right">
                        <Card className="border-4 border-brutal-black bg-brutal-black shadow-[8px_8px_0_var(--color-brutal-accent)] p-0 overflow-hidden" noHover>
                            <div className="p-4 border-b-2 border-white/20 flex justify-between items-center text-white">
                                <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                                    <History className="w-4 h-4 text-brutal-accent" /> Giro Recente
                                </h3>
                                <button onClick={() => setShowHistory(false)} className="text-white/40 hover:text-white">
                                    <AlertTriangle className="w-4 h-4 rotate-45" />
                                </button>
                            </div>
                            <div className="divide-y-2 divide-white/10 max-h-[600px] overflow-y-auto">
                                <Link
                                    to="/historico"
                                    className="block p-4 bg-white/10 text-center text-[10px] font-black uppercase text-white hover:bg-brutal-accent hover:text-brutal-black transition-colors"
                                >
                                    Ver Histórico Completo
                                </Link>
                            </div>
                        </Card>
                    </div>
                )}
            </div>

            {/* MODALS */}
            {selectedFilm && (
                <TransactionModal
                    film={selectedFilm}
                    onClose={() => setSelectedFilm(null)}
                    onConfirm={handleTransaction}
                />
            )}

            {labelFilm && (
                <QrLabelModal
                    film={labelFilm}
                    onClose={() => setLabelFilm(null)}
                />
            )}


            {scannedOffcut && (
                <OffcutActionModal
                    offcut={scannedOffcut}
                    onClose={() => setScannedOffcut(null)}
                    onConsume={() => {
                        removeOffcut(scannedOffcut.id);
                        setScannedOffcut(null);
                    }}
                    onUpdate={(updates) => updateOffcut(scannedOffcut.id, updates)}
                />
            )}

            {labelOffcut && (
                <QrOffcutLabelModal
                    offcut={labelOffcut}
                    onClose={() => setLabelOffcut(null)}
                />
            )}

            {offcutToDelete && (
                <DeleteConfirmationModal
                    title="Excluir Retalho"
                    description={`Tem certeza que deseja excluir o retalho de ${offcutToDelete.filmName} (${offcutToDelete.width}x${offcutToDelete.length}cm)?`}
                    onClose={() => setOffcutToDelete(null)}
                    onConfirm={() => {
                        removeOffcut(offcutToDelete.id);
                        setOffcutToDelete(null);
                    }}
                />
            )}

            {duplicatingFilm && (
                <DuplicateRollModal
                    film={duplicatingFilm}
                    onClose={() => setDuplicatingFilm(null)}
                    onConfirm={confirmDuplicateRoll}
                />
            )}
        </div>
    );
}
