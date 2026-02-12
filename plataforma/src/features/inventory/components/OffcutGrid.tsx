import { QrCode, Trash2, Box } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { Offcut } from '../useOffcuts';
import { format } from 'date-fns';

interface OffcutGridProps {
    offcuts: Offcut[];
    onSetLabel: (offcut: Offcut) => void;
    onDelete: (offcut: Offcut) => void;
}

export function OffcutGrid({ offcuts, onSetLabel, onDelete }: OffcutGridProps) {
    if (offcuts.length === 0) {
        return (
            <div className="col-span-full py-20 border-4 border-dashed border-brutal-gray-200 text-center bg-brutal-gray-50 rounded-lg shadow-[8px_8px_0_var(--color-brutal-gray-100)]">
                <p className="text-gray-400 font-extrabold uppercase tracking-widest">Nenhum retalho encontrado.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-fade-in">
            {offcuts.map((offcut) => (
                <div key={offcut.id} className="relative group perspective">
                    <Card className="bg-amber-50 border-2 border-brutal-black shadow-[6px_6px_0_var(--color-brutal-black)] hover:bg-white transition-all transform hover:-translate-y-1 block min-h-[220px]" noHover>
                        <div className="p-4 flex flex-col h-full justify-between">
                            {/* Header */}
                            <div className="flex justify-between items-start mb-3">
                                <div className="bg-brutal-black text-white text-[10px] font-black uppercase px-2 py-1 tracking-widest inline-block transform -rotate-1">
                                    RETALHO
                                </div>
                                <Badge variant="default" className="border-brutal-black text-[9px] bg-white text-brutal-black">
                                    {format(new Date(offcut.createdAt), 'dd/MM')}
                                </Badge>
                            </div>

                            {/* Content */}
                            <div>
                                <Link to={`/estoque/pelicula/${offcut.filmId}`} className="group/title block">
                                    <h3 className="font-extrabold text-lg uppercase leading-tight mb-1 text-brutal-black line-clamp-2 group-hover/title:text-blue-600 transition-colors flex items-center gap-2" title={offcut.filmName}>
                                        <Box className="w-4 h-4 text-gray-400 group-hover/title:text-blue-400" />
                                        {offcut.filmName}
                                    </h3>
                                </Link>
                                <p className="text-[10px] uppercase font-bold text-gray-400 italic mb-4 line-clamp-2 min-h-[20px]">
                                    {offcut.notes || 'Sem descrição'}
                                </p>

                                <div className="bg-white border-2 border-brutal-black p-3 text-center mb-4 shadow-[2px_2px_0_var(--color-brutal-gray-200)] relative overflow-hidden">
                                    <div className="text-[10px] font-black uppercase text-gray-400 mb-1">Medidas Úteis</div>
                                    <div className="text-2xl font-black text-brutal-black leading-none flex items-center justify-center gap-1">
                                        {offcut.width}cm <span className="text-xs text-gray-400">x</span> {offcut.length}cm
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 mt-auto pt-4 border-t-2 border-dashed border-gray-300">
                                <Button
                                    size="sm"
                                    onClick={() => onSetLabel(offcut)}
                                    className="flex-1 bg-white border-2 border-brutal-black text-brutal-black hover:bg-brutal-gray-100 shadow-[2px_2px_0_var(--color-brutal-black)] text-[10px] uppercase font-black"
                                >
                                    <QrCode className="w-3 h-3 mr-1" /> Etiqueta
                                </Button>
                                <Button
                                    size="sm"
                                    onClick={() => onDelete(offcut)}
                                    className="w-10 !px-0 bg-white border-2 border-brutal-black text-red-500 hover:bg-red-50 hover:border-red-500 shadow-[2px_2px_0_var(--color-red-200)] flex items-center justify-center group-hover:shadow-[4px_4px_0_var(--color-red-300)] transition-all"
                                    title="Excluir Retalho"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </Card>
                </div>
            ))}
        </div>
    );
}
