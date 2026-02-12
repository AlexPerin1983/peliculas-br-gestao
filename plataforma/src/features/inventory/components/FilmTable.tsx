import { Link } from 'react-router-dom';
import { QrCode, MessageCircle, Copy, MapPin, Scissors } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { Film } from '../../films/types';
import clsx from 'clsx';

interface FilmTableProps {
    films: Film[];
    onSetLabel: (film: Film) => void;
    onRestock: (film: Film) => void;
    onSelect: (film: Film) => void;
    onDuplicate: (film: Film) => void;
    offcuts?: any[];
}

export function FilmTable({ films, onSetLabel, onRestock, onSelect, onDuplicate, offcuts = [] }: FilmTableProps) {
    if (films.length === 0) {
        return (
            <Card className="p-12 text-center border-2 border-brutal-black bg-white shadow-[8px_8px_0_var(--color-brutal-black)]" noHover>
                <p className="text-gray-400 font-bold uppercase text-xs">Nenhum material encontrado.</p>
            </Card>
        );
    }

    return (
        <Card className="p-0 border-2 border-brutal-black bg-white overflow-hidden shadow-[8px_8px_0_var(--color-brutal-black)]" noHover>
            <div className="overflow-x-auto">
                <table className="brutal-table w-full">
                    <thead>
                        <tr>
                            <th className="pl-6 py-4">Bobina / Local</th>
                            <th className="w-32 text-center">Nível</th>
                            <th className="w-32 text-center">Disponível</th>
                            <th className="w-40 text-right pr-6">Ação Rápida</th>
                        </tr>
                    </thead>
                    <tbody>
                        {films.map((film) => {
                            const total = film.initialLength || 30;
                            const percentage = Math.min(100, (film.currentLength / total) * 100);
                            const isLow = film.currentLength < (total * 0.2);
                            const isEmpty = film.currentLength <= 0;

                            const filmOffcuts = offcuts.filter(o => o.filmId === film.id);
                            const offcutCount = filmOffcuts.length;
                            const hasManyOffcuts = offcutCount >= 3;

                            return (
                                <tr key={film.id} className={clsx(
                                    "group transition-colors",
                                    hasManyOffcuts ? "bg-amber-50/50 hover:bg-amber-100/50" : "hover:bg-brutal-gray-50"
                                )}>
                                    <td className="pl-6 py-4">
                                        <Link to={`/estoque/pelicula/${film.id}`} className="flex items-center gap-3 hover:opacity-70 transition-opacity">
                                            <div className={clsx(
                                                "w-10 h-10 flex items-center justify-center border-2 font-black text-xs uppercase rounded",
                                                isLow ? "bg-red-100 border-red-300 text-red-700" : "bg-brutal-gray-100 border-brutal-black text-brutal-black"
                                            )}>
                                                {film.brand.substring(0, 2)}
                                            </div>
                                            <div>
                                                <div className="font-extrabold text-brutal-black uppercase tracking-tight flex items-center gap-2">
                                                    {film.name} • {film.width}cm x {film.initialLength}m
                                                    {film.location && (
                                                        <span className="bg-blue-50 text-blue-600 border border-blue-200 text-[8px] px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                                            <MapPin className="w-2 h-2" /> {film.location}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-[10px] font-bold text-brutal-gray-400 uppercase tracking-widest flex items-center gap-2">
                                                    {film.brand} • {film.category}
                                                    {offcutCount > 0 && (
                                                        <span className={clsx(
                                                            "flex items-center gap-1 font-black px-1.5 py-0.5 border rounded uppercase",
                                                            hasManyOffcuts ? "bg-amber-400 border-amber-500 text-brutal-black" : "bg-amber-50 border-amber-200 text-amber-700"
                                                        )}>
                                                            <Scissors className="w-2.5 h-2.5" />
                                                            {offcutCount} {offcutCount === 1 ? 'retalho' : 'retalhos'}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </Link>
                                    </td>
                                    <td className="text-center px-4">
                                        <div className="w-full h-2 bg-brutal-gray-200 rounded-full overflow-hidden border border-brutal-gray-300">
                                            <div
                                                className={clsx("h-full transition-all duration-500", isLow ? "bg-red-500" : "bg-emerald-500")}
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </div>
                                    </td>
                                    <td className="text-center">
                                        <div className="flex flex-col items-center">
                                            <Badge variant={isEmpty ? 'danger' : (isLow ? 'warning' : 'success')} className="text-xs font-mono">
                                                {film.currentLength}m
                                            </Badge>
                                            <span className="text-[9px] font-black text-gray-400 mt-1 uppercase">de {total}m</span>
                                        </div>
                                    </td>
                                    <td className="text-right pr-6">
                                        <div className="flex justify-end gap-2">
                                            <Button
                                                size="sm"
                                                onClick={() => onSetLabel(film)}
                                                className="px-2 border-2 border-brutal-black bg-white text-brutal-black hover:bg-brutal-gray-100"
                                                title="Etiqueta Rolo QR"
                                            >
                                                <QrCode className="w-4 h-4" />
                                            </Button>
                                            {isLow && film.supplierPhone && (
                                                <Button
                                                    size="sm"
                                                    onClick={() => onRestock(film)}
                                                    className="px-2 border-2 border-emerald-600 bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                                                    title="Pedir Reposição (WhatsApp)"
                                                >
                                                    <MessageCircle className="w-4 h-4" />
                                                    <span className="ml-1 text-[10px] font-black uppercase hidden xl:inline">Reposição</span>
                                                </Button>
                                            )}
                                            <Button
                                                size="sm"
                                                onClick={() => onDuplicate(film)}
                                                className="px-2 border-2 border-indigo-600 bg-indigo-50 text-indigo-600 hover:bg-indigo-100"
                                                title="Cadastrar Nova Bobina deste Material"
                                            >
                                                <Copy className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                size="sm"
                                                onClick={() => onSelect(film)}
                                                className="border-2 border-brutal-black shadow-[2px_2px_0_var(--color-brutal-black)] hover:translate-y-[1px] hover:translate-x-[1px] hover:shadow-none transition-all active:translate-y-[2px] active:translate-x-[2px]"
                                            >
                                                Movimento
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </Card>
    );
}
