import { QrCode, Trash2, Box, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { Offcut } from '../useOffcuts';
import { format } from 'date-fns';

interface OffcutTableProps {
    offcuts: Offcut[];
    onSetLabel: (offcut: Offcut) => void;
    onDelete: (offcut: Offcut) => void;
}

export function OffcutTable({ offcuts, onSetLabel, onDelete }: OffcutTableProps) {
    if (offcuts.length === 0) {
        return (
            <Card className="p-12 text-center border-2 border-brutal-black bg-white shadow-[8px_8px_0_var(--color-brutal-black)]" noHover>
                <p className="text-gray-400 font-bold uppercase text-xs">Nenhum retalho encontrado.</p>
            </Card>
        );
    }

    return (
        <Card className="p-0 border-2 border-brutal-black bg-white overflow-hidden shadow-[8px_8px_0_var(--color-brutal-black)]" noHover>
            <div className="overflow-x-auto">
                <table className="brutal-table w-full">
                    <thead>
                        <tr>
                            <th className="pl-6 py-4">Material / Retalho</th>
                            <th className="text-center">Medidas Úteis</th>
                            <th className="text-center">Data</th>
                            <th className="text-right pr-6">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {offcuts.map((offcut) => (
                            <tr key={offcut.id} className="group hover:bg-brutal-gray-50 transition-colors">
                                <td className="pl-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded bg-amber-100 border border-amber-300 flex items-center justify-center">
                                            <Box className="w-4 h-4 text-amber-600" />
                                        </div>
                                        <div>
                                            <Link to={`/estoque/pelicula/${offcut.filmId}`} className="font-extrabold text-brutal-black uppercase text-sm hover:text-blue-600 transition-colors block">
                                                {offcut.filmName}
                                            </Link>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <span className="text-[10px] font-bold text-brutal-gray-400 uppercase italic">
                                                    {offcut.notes || 'Sem descrição'}
                                                </span>
                                                {offcut.location && (
                                                    <Badge variant="default" className="text-[8px] border-blue-100 bg-blue-50 text-blue-600 px-1 py-0 h-auto">
                                                        <MapPin className="w-2 h-2 mr-0.5" /> {offcut.location}
                                                    </Badge>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="text-center">
                                    <div className="inline-flex items-center gap-1 font-black text-brutal-black bg-white border-2 border-brutal-black px-3 py-1 text-sm shadow-[2px_2px_0_var(--color-brutal-gray-200)]">
                                        {offcut.width}cm <span className="text-gray-400">x</span> {offcut.length}cm
                                    </div>
                                </td>
                                <td className="text-center font-bold text-brutal-gray-400">
                                    <div className="flex items-center justify-center gap-1 text-[10px] uppercase">
                                        <Calendar className="w-3 h-3" />
                                        {format(new Date(offcut.createdAt), 'dd/MM/yyyy')}
                                    </div>
                                </td>
                                <td className="text-right pr-6">
                                    <div className="flex justify-end gap-2">
                                        <Button
                                            size="sm"
                                            onClick={() => onSetLabel(offcut)}
                                            className="px-2 border-2 border-brutal-black bg-white text-brutal-black hover:bg-brutal-gray-100"
                                            title="Imprimir Etiqueta"
                                        >
                                            <QrCode className="w-4 h-4" />
                                        </Button>
                                        <Button
                                            size="sm"
                                            onClick={() => onDelete(offcut)}
                                            className="px-2 border-2 border-red-200 bg-white text-red-500 hover:bg-red-50 hover:border-red-500"
                                            title="Excluir Retalho"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
}
