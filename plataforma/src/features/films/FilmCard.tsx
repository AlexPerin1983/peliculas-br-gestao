import type { Film } from './types';
import { Link } from 'react-router-dom';
import {
    Pencil,
    Trash2,
    MoreVertical,
    Eye,
    ThermometerSun,
    Sun,
    Box,
    DollarSign,
    Layers
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import clsx from 'clsx';

interface FilmCardProps {
    film: Film;
    onEdit: (film: Film) => void;
    onDelete: (id: string) => void;
    rollsCount?: number;
}

export function FilmCard({ film, onEdit, onDelete, rollsCount }: FilmCardProps) {
    const [menuOpen, setMenuOpen] = useState(false);

    // Calcula classe de cor baseada na categoria para fácil identificação
    const getCategoryColor = (cat: string) => {
        if (cat.includes('Automotiva')) return 'bg-brutal-accent text-white';
        if (cat.includes('Arquitetônica')) return 'bg-purple-600 text-white';
        if (cat.includes('Segurança')) return 'bg-amber-500 text-brutal-black';
        return 'bg-brutal-gray-500 text-white';
    }

    return (
        <Card className="relative group p-0 overflow-hidden min-w-[320px]" noHover={false}>
            {/* Header Tech Strip */}
            <div className={clsx(
                "h-2 w-full border-b-2 border-brutal-black",
                getCategoryColor(film.category)
            )} />

            <div className="p-5">
                {/* Header & Brand */}
                <div className="flex justify-between items-start mb-4">
                    <Link to={`/estoque/pelicula/${film.id}`} className="cursor-pointer flex-1 mr-2 hover:opacity-70 transition-opacity">
                        <div className="flex items-center gap-2 mb-2">
                            <Badge className="text-[9px] tracking-widest uppercase !py-0.5 !px-1.5 border-brutal-black bg-white">
                                {film.brand}
                            </Badge>
                            {/* Status Indicator Small */}
                            <div className={clsx(
                                "w-2 h-2 border border-brutal-black",
                                film.currentLength > 5 ? "bg-emerald-500" : (film.currentLength > 0 ? "bg-amber-400" : "bg-red-500")
                            )} title={rollsCount ? `${rollsCount} unidades físicas` : `Estoque: ${film.currentLength}m`} />
                        </div>
                        <h3 className="font-extrabold text-lg text-brutal-black uppercase tracking-tight leading-none mb-1 truncate w-full" title={film.name}>
                            {film.name}
                        </h3>
                        <span className="text-[10px] font-black text-brutal-gray-400 uppercase tracking-widest">
                            {film.category} • {film.width}cm x {film.initialLength}m
                        </span>
                    </Link>

                    {/* Kebab Menu - Brutalista e Consistente com Clientes */}
                    <div className="relative">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
                            className="!p-1 border-0 hover:bg-brutal-gray-50"
                        >
                            <MoreVertical className="w-5 h-5 text-brutal-black" />
                        </Button>

                        {menuOpen && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                                <div className="absolute right-0 top-8 w-40 bg-white border-2 border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)] z-20 animate-scale-in flex flex-col">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); onEdit(film); setMenuOpen(false); }}
                                        className="w-full flex items-center gap-2 px-4 py-3 text-xs font-black text-brutal-black hover:bg-brutal-gray-100 uppercase tracking-tight border-b-2 border-brutal-gray-100 transition-colors text-left"
                                    >
                                        <Pencil className="w-4 h-4 text-brutal-accent" />
                                        Editar
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); onDelete(film.id); setMenuOpen(false); }}
                                        className="w-full flex items-center gap-2 px-4 py-3 text-xs font-black text-brutal-danger hover:bg-red-50 uppercase tracking-tight transition-colors text-left"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        Excluir
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Main Specs Grid - The "Tech Block" */}
                <Link to={`/estoque/pelicula/${film.id}`} className="grid grid-cols-3 gap-2 mb-4 cursor-pointer hover:opacity-80 transition-opacity">
                    {/* VLT */}
                    <div className="border-2 border-brutal-black p-1.5 text-center bg-brutal-gray-50 group-hover:bg-white transition-colors" title="Transmissão de Luz Visível">
                        <Eye className="w-4 h-4 mx-auto mb-1 text-brutal-black" />
                        <div className="text-[10px] font-black uppercase">VLT</div>
                        <div className="text-sm font-black text-brutal-accent">{film.visibleLightTransmission}%</div>
                    </div>

                    {/* IR Rejection */}
                    <div className="border-2 border-brutal-black p-1.5 text-center bg-brutal-gray-50 group-hover:bg-white transition-colors" title="Rejeição de Infravermelho">
                        <ThermometerSun className="w-4 h-4 mx-auto mb-1 text-red-500" />
                        <div className="text-[10px] font-black uppercase">IR-R</div>
                        <div className="text-sm font-black">{film.irRejection}%</div>
                    </div>

                    {/* TSER */}
                    <div className="border-2 border-brutal-black p-1.5 text-center bg-brutal-gray-50 group-hover:bg-white transition-colors" title="Total Energia Solar Rejeitada">
                        <Sun className="w-4 h-4 mx-auto mb-1 text-amber-500" />
                        <div className="text-[10px] font-black uppercase">TSER</div>
                        <div className="text-sm font-black">{film.totalSolarEnergyRejected}%</div>
                    </div>
                </Link>

                {/* Inventory & Pricing Strip */}
                <div className="flex items-center justify-between border-t-2 border-brutal-black pt-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                        {rollsCount && rollsCount > 1 ? (
                            <>
                                <Layers className="w-3.5 h-3.5 text-indigo-500" />
                                <span>{film.currentLength.toFixed(1)}m <span className="text-[9px] text-indigo-400 uppercase">({rollsCount} Bobinas)</span></span>
                            </>
                        ) : (
                            <>
                                <Box className="w-3.5 h-3.5 text-brutal-gray-500" />
                                <span>{film.currentLength}m <span className="text-[9px] text-brutal-gray-400 uppercase">Estoque</span></span>
                            </>
                        )}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-black text-emerald-700">
                        <DollarSign className="w-3.5 h-3.5" />
                        <span>R$ {film.sellingPrice.toFixed(0)} <span className="text-[9px] text-brutal-gray-400 font-bold uppercase">/m²</span></span>
                    </div>
                </div>
            </div>
        </Card>
    );
}
