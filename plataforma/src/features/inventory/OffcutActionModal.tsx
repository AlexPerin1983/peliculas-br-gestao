import type { Offcut } from './useOffcuts';
import { type Film } from '../films/types';
import { X, CheckCircle, Trash2, Scissors, MapPin, History, FileText, Sun, Shield, Save } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useState } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface OffcutActionModalProps {
    offcut: Offcut;
    parentFilm?: Film;
    onClose: () => void;
    onConsume: (id: string) => void;
    onUpdate: (id: string, updates: Partial<Offcut>) => void;
}

export function OffcutActionModal({ offcut, parentFilm, onClose, onConsume, onUpdate }: OffcutActionModalProps) {
    const [activeTab, setActiveTab] = useState<'info' | 'tech' | 'history'>('info');
    const [isEditing, setIsEditing] = useState(false);
    const [notes, setNotes] = useState(offcut.notes || '');
    const [location, setLocation] = useState(offcut.location || '');

    const handleSaveUpdates = () => {
        onUpdate(offcut.id, { notes, location });
        setIsEditing(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-brutal-black/90 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white border-4 border-brutal-black shadow-[12px_12px_0_var(--color-brutal-black)] w-full max-w-2xl animate-scale-in flex flex-col max-h-[90vh]">

                {/* Header Dinâmico */}
                <div className="bg-amber-400 p-6 border-b-4 border-brutal-black flex justify-between items-start shrink-0">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-brutal-black text-white border-none uppercase tracking-widest text-[10px]">Retalho Identificado</Badge>
                            <span className="text-[10px] font-mono text-brutal-black/60">ID: {offcut.id}</span>
                        </div>
                        <h2 className="text-3xl font-black uppercase tracking-tighter text-brutal-black leading-none">
                            {offcut.filmName}
                        </h2>
                        <div className="mt-2 flex items-center gap-4">
                            <div className="flex items-center gap-1 text-xs font-bold text-brutal-black">
                                <Scissors className="w-4 h-4" /> {offcut.width} x {offcut.length} cm
                            </div>
                            <div className="flex items-center gap-1 text-xs font-bold text-brutal-black">
                                <MapPin className="w-4 h-4" /> {offcut.location || 'Sem localização'}
                            </div>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-black/10 rounded-lg transition-colors">
                        <X className="w-8 h-8 text-brutal-black" />
                    </button>
                </div>

                {/* Tabs de Navegação */}
                <div className="flex border-b-2 border-brutal-black shrink-0 bg-brutal-gray-50">
                    <button
                        onClick={() => setActiveTab('info')}
                        className={`flex-1 py-4 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${activeTab === 'info' ? 'bg-white border-r-2 border-brutal-black' : 'opacity-40 hover:opacity-100'}`}
                    >
                        <FileText className="w-4 h-4" /> Geral
                    </button>
                    <button
                        onClick={() => setActiveTab('tech')}
                        className={`flex-1 py-4 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${activeTab === 'tech' ? 'bg-white border-x-2 border-brutal-black' : 'opacity-40 hover:opacity-100'}`}
                    >
                        <Sun className="w-4 h-4" /> Ficha Técnica
                    </button>
                    <button
                        onClick={() => setActiveTab('history')}
                        className={`flex-1 py-4 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${activeTab === 'history' ? 'bg-white border-l-2 border-brutal-black' : 'opacity-40 hover:opacity-100'}`}
                    >
                        <History className="w-4 h-4" /> Rastreio
                    </button>
                </div>

                {/* Conteúdo Scrollable */}
                <div className="flex-1 overflow-y-auto p-6 bg-white">

                    {activeTab === 'info' && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-brutal-gray-50 border-2 border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)]">
                                    <h4 className="text-[10px] font-black uppercase text-gray-400 mb-2">Localização Física</h4>
                                    {isEditing ? (
                                        <input
                                            value={location}
                                            onChange={(e) => setLocation(e.target.value)}
                                            className="w-full bg-white border-2 border-brutal-black p-2 text-sm font-bold uppercase"
                                            placeholder="Ex: Gaveta A"
                                        />
                                    ) : (
                                        <div className="text-lg font-black text-brutal-black flex items-center gap-2 uppercase">
                                            <MapPin className="w-4 h-4 text-red-500" /> {offcut.location || 'NÃO DEFINIDA'}
                                        </div>
                                    )}
                                </div>
                                <div className="p-4 bg-brutal-gray-50 border-2 border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)]">
                                    <h4 className="text-[10px] font-black uppercase text-gray-400 mb-2">Data de Criação</h4>
                                    <div className="text-lg font-black text-brutal-black uppercase">
                                        {format(new Date(offcut.createdAt), "dd 'de' MMM", { locale: ptBR })}
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 bg-brutal-gray-50 border-2 border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)]">
                                <div className="flex justify-between items-center mb-2">
                                    <h4 className="text-[10px] font-black uppercase text-gray-400">Notas e Observações</h4>
                                    <button
                                        onClick={() => isEditing ? handleSaveUpdates() : setIsEditing(true)}
                                        className="text-[10px] font-black uppercase text-brutal-accent bg-brutal-black px-2 py-1 flex items-center gap-1"
                                    >
                                        {isEditing ? <><Save className="w-3 h-3" /> Salvar</> : 'Editar'}
                                    </button>
                                </div>
                                {isEditing ? (
                                    <textarea
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        className="w-full bg-white border-2 border-brutal-black p-3 text-sm font-bold min-h-[100px]"
                                    />
                                ) : (
                                    <div className="text-sm font-bold text-brutal-black italic">
                                        "{offcut.notes || 'Nenhuma observação registrada para este retalho.'}"
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'tech' && (
                        <div className="space-y-6 animate-fade-in">
                            {parentFilm ? (
                                <>
                                    <div className="grid grid-cols-3 gap-3">
                                        <div className="border-2 border-brutal-black p-3 bg-red-50 text-center">
                                            <div className="text-[10px] uppercase font-bold text-red-400">Calor (IR)</div>
                                            <div className="text-2xl font-black text-red-600">{parentFilm.irRejection}%</div>
                                        </div>
                                        <div className="border-2 border-brutal-black p-3 bg-brutal-gray-50 text-center">
                                            <div className="text-[10px] uppercase font-bold text-gray-400">Luz (VLT)</div>
                                            <div className="text-2xl font-black text-brutal-black">{parentFilm.visibleLightTransmission}%</div>
                                        </div>
                                        <div className="border-2 border-brutal-black p-3 bg-amber-50 text-center">
                                            <div className="text-[10px] uppercase font-bold text-amber-400">Total (TSER)</div>
                                            <div className="text-2xl font-black text-amber-600">{parentFilm.totalSolarEnergyRejected}%</div>
                                        </div>
                                    </div>
                                    <div className="p-4 border-2 border-emerald-500 bg-emerald-50">
                                        <h3 className="text-xs font-black text-emerald-700 uppercase mb-2 flex items-center gap-2">
                                            <Shield className="w-4 h-4" /> Garantias Ativas
                                        </h3>
                                        <ul className="text-xs font-bold text-emerald-900 space-y-1">
                                            <li>• {parentFilm.manufacturerWarranty} anos de garantia de fábrica</li>
                                            <li>• {parentFilm.serviceWarranty} anos de garantia de instalação</li>
                                        </ul>
                                    </div>
                                </>
                            ) : (
                                <div className="p-10 text-center opacity-30">
                                    <Sun className="w-12 h-12 mx-auto mb-2" />
                                    <p className="text-sm font-black uppercase">Ficha técnica indisponível</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'history' && (
                        <div className="space-y-4 animate-fade-in">
                            <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-1 before:bg-brutal-gray-200">
                                <div className="relative">
                                    <div className="absolute -left-[31px] top-1 w-6 h-6 rounded-full bg-emerald-500 border-4 border-white shadow-sm flex items-center justify-center">
                                        <CheckCircle className="w-3 h-3 text-white" />
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-black uppercase text-gray-400">Gerado no Sistema</div>
                                        <div className="text-sm font-black text-brutal-black uppercase">Entrada de Sobra Detectada</div>
                                        <div className="text-[9px] font-bold text-gray-400">{format(new Date(offcut.createdAt), "dd/MM/yyyy 'às' HH:mm")}</div>
                                    </div>
                                </div>
                                <div className="relative">
                                    <div className="absolute -left-[31px] top-1 w-6 h-6 rounded-full bg-amber-400 border-4 border-white shadow-sm flex items-center justify-center">
                                        <MapPin className="w-3 h-3 text-white" />
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-black uppercase text-gray-400">Armazenamento</div>
                                        <div className="text-sm font-black text-brutal-black uppercase">Alocado em: {offcut.location || 'Local não definido'}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                </div>

                {/* Footer de Ações */}
                <div className="p-6 border-t-4 border-brutal-black bg-brutal-gray-50 flex gap-4 shrink-0">
                    <Button
                        variant="ghost"
                        className="flex-1 border-2 border-brutal-black text-red-500 hover:bg-red-50"
                        onClick={() => onConsume(offcut.id)}
                    >
                        <Trash2 className="w-5 h-5 mr-2" /> Descartar
                    </Button>
                    <Button
                        variant="primary"
                        className="flex-[2] bg-emerald-500 hover:bg-emerald-600 text-white shadow-[6px_6px_0_var(--color-brutal-black)]"
                        onClick={() => onConsume(offcut.id)}
                    >
                        <CheckCircle className="w-6 h-6 mr-2" /> Utilizar em Serviço
                    </Button>
                </div>

            </div>
        </div>
    );
}
