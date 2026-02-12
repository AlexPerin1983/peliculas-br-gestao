import { Link } from 'react-router-dom';
import { QrCode, MessageCircle, Copy, MapPin, Scissors } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { Film } from '../../films/types';
import clsx from 'clsx';

interface FilmGridProps {
    films: Film[];
    onSetLabel: (film: Film) => void;
    onRestock: (film: Film) => void;
    onSelect: (film: Film) => void;
    onDuplicate: (film: Film) => void;
    offcuts?: any[];
}

export function FilmGrid({ films, onSetLabel, onRestock, onSelect, onDuplicate, offcuts = [] }: FilmGridProps) {
    if (films.length === 0) {
        return (
            <div className="col-span-full py-20 border-4 border-dashed border-brutal-gray-200 text-center bg-brutal-gray-50 rounded-lg shadow-[8px_8px_0_var(--color-brutal-gray-100)]">
                <p className="text-gray-400 font-extrabold uppercase tracking-widest">Nenhuma bobina encontrada.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-fade-in">
            {films.map((film) => {
                const total = film.initialLength || 30;
                const percentage = Math.min(100, (film.currentLength / total) * 100);
                const isLow = film.currentLength < (total * 0.2);
                const isEmpty = film.currentLength <= 0;

                const filmOffcuts = offcuts.filter(o => o.filmId === film.id);
                const offcutCount = filmOffcuts.length;
                const hasManyOffcuts = offcutCount >= 3;

                return (
                    <Card
                        key={film.id}
                        className={clsx(
                            "bg-white border-2 border-brutal-black shadow-[6px_6px_0_var(--color-brutal-black)] transition-all transform hover:-translate-y-1 block h-full overflow-hidden",
                            hasManyOffcuts ? "ring-4 ring-amber-400 ring-offset-0 bg-amber-50/30" : ""
                        )}
                        noHover
                    >
                        <div className="p-4 flex flex-col h-full">
                            {/* Header */}
                            <div className="flex justify-between items-start mb-3">
                                <Badge variant={isLow ? 'danger' : 'default'} className="border-brutal-black font-black uppercase text-[9px]">
                                    {isEmpty ? 'ESGOTADO' : (isLow ? 'REPOR ESTOQUE' : 'EM ESTOQUE')}
                                </Badge>
                                {film.location && (
                                    <Badge variant="default" className="border-blue-200 bg-blue-50 text-blue-600 font-black uppercase text-[9px] flex items-center gap-1">
                                        <MapPin className="w-2.5 h-3" /> {film.location}
                                    </Badge>
                                )}
                                {offcutCount > 0 && (
                                    <Badge
                                        variant="default"
                                        className={clsx(
                                            "border-amber-500 font-black uppercase text-[9px] flex items-center gap-1.5",
                                            hasManyOffcuts ? "bg-amber-400 text-brutal-black" : "bg-amber-50 text-amber-700"
                                        )}
                                    >
                                        <Scissors className="w-2.5 h-2.5" />
                                        {offcutCount} {offcutCount === 1 ? 'RETALHO' : 'RETALHOS'}
                                    </Badge>
                                )}
                            </div>

                            {/* Content */}
                            <div className="mb-4">
                                <Link to={`/estoque/pelicula/${film.id}`} className="group block">
                                    <h3 className="font-extrabold text-xl uppercase tracking-tighter leading-tight text-brutal-black group-hover:text-blue-600 transition-colors line-clamp-2 mb-1" title={film.name}>
                                        {film.name}
                                    </h3>
                                </Link>
                                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-2">
                                    {film.brand} <span className="w-1 h-1 bg-gray-300 rounded-full" /> {film.category}
                                </p>
                            </div>

                            {/* Stock Indicator */}
                            <div className="mb-6">
                                <div className="flex justify-between items-end mb-1.5">
                                    <span className="text-[10px] font-black uppercase text-gray-400">Nível da Bobina</span>
                                    <span className={clsx("text-lg font-black leading-none", isLow ? "text-red-500" : "text-emerald-500")}>
                                        {film.currentLength}m <span className="text-[10px] text-gray-400 uppercase">/ {total}m</span>
                                    </span>
                                </div>
                                <div className="w-full h-3 bg-brutal-gray-100 border-2 border-brutal-black shadow-[2px_2px_0_var(--color-brutal-gray-100)]">
                                    <div
                                        className={clsx("h-full transition-all duration-500", isLow ? "bg-red-500" : "bg-emerald-500")}
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                            </div>

                            {/* Actions Group */}
                            <div className="grid grid-cols-2 gap-2 mt-auto">
                                <Button
                                    onClick={() => onSelect(film)}
                                    className="w-full bg-brutal-black text-white hover:bg-gray-800 shadow-[2px_2px_0_var(--color-brutal-gray-200)] text-[11px] font-black uppercase"
                                >
                                    Movimento
                                </Button>
                                <div className="flex gap-1.5 justify-end">
                                    <Button
                                        size="sm"
                                        onClick={() => onSetLabel(film)}
                                        className="w-10 !px-0 flex items-center justify-center bg-white border-2 border-brutal-black hover:bg-brutal-gray-50 shadow-[2px_2px_0_var(--color-brutal-black)]"
                                        title="Etiqueta"
                                    >
                                        <QrCode className="w-4 h-4 text-brutal-black" />
                                    </Button>
                                    <Button
                                        size="sm"
                                        onClick={() => onDuplicate(film)}
                                        className="w-10 !px-0 flex items-center justify-center bg-white border-2 border-brutal-black hover:bg-indigo-50 shadow-[2px_2px_0_var(--color-indigo-100)]"
                                        title="Duplicar Bobina"
                                    >
                                        <Copy className="w-4 h-4 text-indigo-600" />
                                    </Button>
                                    {isLow && film.supplierPhone && (
                                        <Button
                                            size="sm"
                                            onClick={() => onRestock(film)}
                                            className="w-10 !px-0 flex items-center justify-center bg-emerald-50 border-2 border-emerald-600 hover:bg-emerald-100 shadow-[2px_2px_0_var(--color-emerald-100)]"
                                            title="Reposição"
                                        >
                                            <MessageCircle className="w-4 h-4 text-emerald-600" />
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </Card>
                );
            })}
        </div>
    );
}
