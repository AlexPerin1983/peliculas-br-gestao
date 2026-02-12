import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFilms } from '../features/films/useFilms';
import { FilmCard } from '../features/films/FilmCard';
import { FilmForm } from '../features/films/FilmForm';
import { FilmDetail } from '../features/films/FilmDetail';
import type { Film, FilmFormData } from '../features/films/types';
import {
    Search,
    Plus,
    LayoutGrid,
    LayoutList,
    Box,


    Tag,
    AlertTriangle,
    Pencil,
    Trash2
} from 'lucide-react';
import { DeleteConfirmationModal } from '../components/ui/DeleteConfirmationModal';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Pagination } from '../components/ui/Pagination';
import clsx from 'clsx';

export default function Films() {
    const navigate = useNavigate();
    const {
        films,
        allFilms,
        searchTerm,
        setSearchTerm,
        filterBrand,
        setFilterBrand,
        filterStatus,
        setFilterStatus,
        addFilm,
        updateFilm,
        deleteFilm
    } = useFilms();

    const [showForm, setShowForm] = useState(false);
    const [editingFilm, setEditingFilm] = useState<Film | null>(null);
    const [viewingFilm, setViewingFilm] = useState<Film | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(12);

    // Lógica de Agrupamento: Transforma múltiplas bobinas em modelos únicos no catálogo
    const groupedFilmsMap = films.reduce((acc, film) => {
        const key = `${film.name}-${film.brand}-${film.category}`;
        if (!acc[key]) {
            acc[key] = {
                ...film,
                rollsCount: 1,
            };
        } else {
            acc[key].rollsCount += 1;
            acc[key].currentLength += film.currentLength;
        }
        return acc;
    }, {} as Record<string, Film & { rollsCount: number }>);

    const displayFilms = Object.values(groupedFilmsMap);

    // Pagination Logic
    const totalPages = Math.ceil(displayFilms.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedFilms = displayFilms.slice(startIndex, startIndex + itemsPerPage);

    // Stats
    const totalInventory = allFilms.reduce((sum, f) => sum + f.currentLength, 0);
    const uniqueBrands = Array.from(new Set(allFilms.map(f => f.brand)));
    const lowStockCount = allFilms.filter(f => f.currentLength < 10).length;

    const handleSave = (data: FilmFormData) => {
        if (editingFilm) {
            updateFilm(editingFilm.id, data);
        } else {
            addFilm(data);
        }
        setShowForm(false);
        setEditingFilm(null);
    };

    const handleEdit = (film: Film) => {
        setViewingFilm(null);
        setEditingFilm(film);
        setShowForm(true);
    };

    const handleDelete = (id: string, e?: React.MouseEvent) => {
        e?.stopPropagation();
        setDeleteConfirm(id);
    };

    const confirmDelete = () => {
        if (deleteConfirm) {
            deleteFilm(deleteConfirm);
            setDeleteConfirm(null);
        }
    };

    return (
        <div className="space-y-10 animate-fade-in pb-20">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-1 h-8 bg-brutal-black" />
                        <h1 className="text-4xl font-black uppercase tracking-tighter text-brutal-black leading-none">
                            Catálogo de Películas
                        </h1>
                    </div>
                    <p className="text-sm font-bold text-brutal-gray-400 uppercase tracking-widest pl-3">
                        Especificações Técnicas e Controle de Estoque
                    </p>
                </div>

                <Button
                    variant="primary"
                    onClick={() => { setEditingFilm(null); setShowForm(true); }}
                    className="h-14 px-8 shadow-[6px_6px_0_var(--color-brutal-black)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
                >
                    <Plus className="w-5 h-5" />
                    <span className="text-sm font-black">Novo Material</span>
                </Button>
            </div>

            {/* Statistics Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Modelos Ativos', val: displayFilms.length, icon: Tag, color: 'bg-white' },
                    { label: 'Metros em Estoque', val: `${totalInventory}m`, icon: Box, color: 'bg-emerald-50' },
                    { label: 'Alertas de Estoque', val: lowStockCount, icon: AlertTriangle, color: 'bg-red-50' },
                    { label: 'Marcas Homologadas', val: uniqueBrands.length, icon: Tag, color: 'bg-blue-50' },
                ].map((stat, i) => (
                    <Card key={i} className={clsx("p-4 border-2 shadow-[4px_4px_0_var(--color-brutal-black)]", stat.color)} noHover>
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[10px] font-black text-brutal-gray-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
                                <p className="text-2xl font-black text-brutal-black leading-none">{stat.val}</p>
                            </div>
                            {stat.icon && <stat.icon className="w-5 h-5 text-brutal-black opacity-20" />}
                        </div>
                    </Card>
                ))}
            </div>

            {/* Toolbar */}
            <Card className="p-0 border-2 shadow-[6px_6px_0_var(--color-brutal-black)] bg-white overflow-hidden" noHover>
                <div className="flex flex-col lg:flex-row divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-brutal-black">
                    {/* Search Input */}
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brutal-gray-400" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="PESQUISAR POR MODELO, MARCA OU CATEGORIA..."
                            className="w-full pl-12 pr-4 py-5 text-xs font-black uppercase tracking-widest outline-none focus:bg-brutal-gray-50 transition-colors"
                        />
                    </div>

                    {/* Filters Group */}
                    <div className="flex flex-wrap sm:flex-nowrap divide-x-2 divide-brutal-black bg-brutal-gray-50">
                        <select
                            value={filterBrand}
                            onChange={(e) => setFilterBrand(e.target.value)}
                            className="px-4 py-3 bg-transparent text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer min-w-[150px]"
                        >
                            <option value="all">Marca: Todas</option>
                            {uniqueBrands.map(brand => (
                                <option key={brand} value={brand}>{brand}</option>
                            ))}
                        </select>

                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value as any)}
                            className="px-4 py-3 bg-transparent text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer"
                        >
                            <option value="all">Status: Todos</option>
                            <option value="active">Em Estoque</option>
                            <option value="out_of_stock">Esgotado</option>
                        </select>

                        <div className="flex divide-x-2 divide-brutal-black">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={clsx(
                                    "px-4 py-3 transition-colors",
                                    viewMode === 'grid' ? "bg-brutal-black text-white" : "hover:bg-brutal-gray-100"
                                )}
                            >
                                <LayoutGrid className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={clsx(
                                    "px-4 py-3 transition-colors",
                                    viewMode === 'list' ? "bg-brutal-black text-white" : "hover:bg-brutal-gray-100"
                                )}
                            >
                                <LayoutList className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Pagination Settings */}
                    <div className="hidden sm:flex items-center px-4 bg-white divide-x-2 divide-brutal-black border-l-2 border-brutal-black">
                        <select
                            value={itemsPerPage}
                            onChange={(e) => {
                                setItemsPerPage(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                            className="px-4 py-3 bg-transparent text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer"
                        >
                            <option value={12}>12 por página</option>
                            <option value={24}>24 por página</option>
                            <option value={48}>48 por página</option>
                        </select>
                    </div>
                </div>
            </Card>

            {/* Content View */}
            {displayFilms.length > 0 ? (
                <>
                    {viewMode === 'grid' ? (
                        <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-6">
                            {paginatedFilms.map((film) => (
                                <FilmCard
                                    key={film.id}
                                    film={film}
                                    rollsCount={film.rollsCount}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>
                    ) : (
                        <Card className="p-0 border-2 border-brutal-black shadow-[8px_8px_0_var(--color-brutal-black)] overflow-hidden bg-white" noHover>
                            <div className="overflow-x-auto">
                                <table className="brutal-table">
                                    <thead>
                                        <tr>
                                            <th>Modelo / Marca</th>
                                            <th className="text-center">VLT (Luz)</th>
                                            <th className="text-center">IR (Calor)</th>
                                            <th className="text-center">TSER</th>
                                            <th>Estoque Total</th>
                                            <th>Qtd. Bobinas</th>
                                            <th>Preço Venda</th>
                                            <th className="text-right">Ações</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginatedFilms.map((film) => (
                                            <tr key={film.id} onClick={() => navigate(`/estoque/pelicula/${film.id}`)} className="cursor-pointer group hover:bg-brutal-gray-50 transition-colors">
                                                <td>
                                                    <div className="font-extrabold text-brutal-black uppercase tracking-tight">{film.name}</div>
                                                    <div className="text-[9px] font-bold text-brutal-gray-400 uppercase tracking-widest">{film.brand} • {film.category}</div>
                                                </td>
                                                <td className="text-center font-mono font-bold">{film.visibleLightTransmission}%</td>
                                                <td className="text-center font-mono font-bold text-red-500">{film.irRejection}%</td>
                                                <td className="text-center font-mono font-bold text-amber-500">{film.totalSolarEnergyRejected}%</td>
                                                <td>
                                                    <Badge variant={film.currentLength > 0 ? 'success' : 'danger'} className="text-[9px]">
                                                        {film.currentLength.toFixed(1)}m
                                                    </Badge>
                                                </td>
                                                <td className="text-center">
                                                    <span className="text-[10px] font-black px-2 py-1 bg-indigo-50 text-indigo-600 border border-indigo-100 uppercase">
                                                        {film.rollsCount} Und
                                                    </span>
                                                </td>
                                                <td className="font-black text-emerald-600">R$ {film.sellingPrice.toFixed(0)}</td>
                                                <td className="text-right" onClick={(e) => e.stopPropagation()}>
                                                    <div className="flex justify-end gap-1">
                                                        <Button variant="ghost" size="sm" onClick={() => handleEdit(film)} className="!p-1.5 border-0"><Pencil className="w-3.5 h-3.5" /></Button>
                                                        <Button variant="ghost" size="sm" onClick={(e) => handleDelete(film.id, e)} className="!p-1.5 border-0"><Trash2 className="w-3.5 h-3.5 text-brutal-danger" /></Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    )}

                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                        className="mt-12"
                    />
                </>
            ) : (
                /* Empty State */
                <div className="py-20 flex flex-col items-center text-center">
                    <div className="w-24 h-24 border-4 border-brutal-black bg-brutal-gray-100 flex items-center justify-center mb-6 shadow-[8px_8px_0_var(--color-brutal-black)]">
                        <Tag className="w-12 h-12 text-brutal-gray-300" />
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">Catálogo Vazio</h3>
                    <p className="text-sm font-bold text-brutal-gray-400 uppercase tracking-widest max-w-md mx-auto mb-8">
                        Nenhum material encontrado com os filtros atuais.
                    </p>
                    <Button variant="primary" onClick={() => { setEditingFilm(null); setShowForm(true); }} className="px-8 py-4">
                        Cadastrar Primeira Película
                    </Button>
                </div>
            )}

            {/* Modals */}
            {showForm && (
                <FilmForm
                    film={editingFilm}
                    onSave={handleSave}
                    onClose={() => { setShowForm(false); setEditingFilm(null); }}
                />
            )}

            {viewingFilm && (
                <FilmDetail
                    film={viewingFilm}
                    onClose={() => setViewingFilm(null)}
                    onEdit={handleEdit}
                />
            )}

            {deleteConfirm && (
                <DeleteConfirmationModal
                    title="REMOVER MATERIAL?"
                    description="ESSA AÇÃO NÃO PODE SER DESFEITA. O HISTÓRICO TÉCNICO SERÁ PERDIDO."
                    onClose={() => setDeleteConfirm(null)}
                    onConfirm={confirmDelete}
                    confirmText="REMOVER"
                />
            )}
        </div>
    );
}
