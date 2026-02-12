import { useState } from 'react';
import { useOffcuts } from './useOffcuts';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Scissors, QrCode, PackageCheck } from 'lucide-react';
import { format } from 'date-fns';
import { QrOffcutLabelModal } from './QrOffcutLabelModal';

export function OffcutsList() {
    const { offcuts, removeOffcut } = useOffcuts();
    const [labelOffcut, setLabelOffcut] = useState<any | null>(null);

    // Filter Logic if needed (search)
    return (
        <div className="space-y-6 animate-fade-in">
            {offcuts.length === 0 ? (
                <div className="text-center py-20 border-2 border-dashed border-brutal-gray-300">
                    <Scissors className="w-12 h-12 mx-auto text-brutal-gray-300 mb-4" />
                    <h3 className="text-xl font-black uppercase text-brutal-gray-400">Nenhum Retalho Registrado</h3>
                    <p className="text-xs font-bold uppercase text-brutal-gray-300 mt-2">Clique em "Novo Retalho" para salvar uma sobra.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {offcuts.map((offcut) => (
                        <div key={offcut.id} className="relative group perspective">
                            <div className="absolute top-0 right-0 w-8 h-8 bg-black z-10 clip-corner-br" />

                            <Card className="bg-amber-50 border-2 border-brutal-black shadow-[6px_6px_0_var(--color-brutal-black)] hover:bg-white transition-all transform hover:-translate-y-1" noHover>
                                <div className="p-4 flex flex-col h-full justify-between min-h-[220px]">

                                    {/* Header */}
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="bg-brutal-black text-white text-[10px] font-black uppercase px-2 py-1 tracking-widest inline-block transform -rotate-1">
                                            RETALHO
                                        </div>
                                        <Badge variant="neutral" className="border-brutal-black text-[9px] bg-white">
                                            {format(new Date(offcut.createdAt), 'dd/MM')}
                                        </Badge>
                                    </div>

                                    {/* Main Content */}
                                    <div>
                                        <h3 className="font-extrabold text-lg uppercase leading-tight mb-1 text-brutal-black line-clamp-2" title={offcut.filmName}>
                                            {offcut.filmName}
                                        </h3>
                                        <p className="text-[10px] uppercase font-bold text-gray-400 italic mb-4 line-clamp-2 min-h-[20px]">
                                            {offcut.notes || '"Sobra sem descrição"'}
                                        </p>

                                        <div className="bg-white border-2 border-brutal-black p-3 text-center mb-4 shadow-[2px_2px_0_var(--color-brutal-gray-200)]">
                                            <div className="text-[10px] font-black uppercase text-gray-400 mb-1">Medidas Úteis</div>
                                            <div className="text-2xl font-black text-brutal-black leading-none flex items-center justify-center gap-1">
                                                {offcut.width}cm <span className="text-xs text-gray-400">x</span> {offcut.length}cm
                                            </div>
                                        </div>
                                    </div>

                                    {/* Footer Actions */}
                                    <div className="flex gap-2 mt-auto pt-4 border-t-2 border-dashed border-gray-200">
                                        <Button
                                            size="sm"
                                            onClick={() => setLabelOffcut(offcut)}
                                            className="flex-1 bg-white border-2 border-brutal-black text-brutal-black hover:bg-brutal-gray-100 shadow-[2px_2px_0_var(--color-brutal-black)] text-[10px] uppercase"
                                        >
                                            <QrCode className="w-3 h-3 mr-1" /> Etiqueta
                                        </Button>
                                        <Button
                                            size="sm"
                                            onClick={() => removeOffcut(offcut.id)}
                                            className="w-8 !px-0 bg-white border-2 border-brutal-black text-red-500 hover:bg-red-50 hover:border-red-500 shadow-[2px_2px_0_var(--color-red-200)]"
                                            title="Baixar / Remover"
                                        >
                                            <PackageCheck className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    ))}
                </div>
            )}

            {labelOffcut && (
                <QrOffcutLabelModal
                    offcut={labelOffcut}
                    onClose={() => setLabelOffcut(null)}
                />
            )}
        </div>
    );
}
