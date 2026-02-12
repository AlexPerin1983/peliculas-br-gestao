import type { Film } from './types';
import {
    X,
    Sun,
    Shield,
    DollarSign,
    Tag,
    Pencil,
    Ruler,
    MessageCircle,
    User
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import clsx from 'clsx';

interface FilmDetailProps {
    film: Film;
    onClose: () => void;
    onEdit: (film: Film) => void;
}

export function FilmDetail({ film, onClose, onEdit }: FilmDetailProps) {

    const getCategoryColor = (cat: string) => {
        if (cat.includes('Automotiva')) return 'bg-brutal-accent text-white';
        if (cat.includes('Arquitetônica')) return 'bg-purple-600 text-white';
        if (cat.includes('Segurança')) return 'bg-amber-500 text-brutal-black';
        return 'bg-brutal-gray-500 text-white';
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-brutal-black/60 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white border-4 border-brutal-black shadow-[12px_12px_0_var(--color-brutal-black)] w-full max-w-lg max-h-[90vh] overflow-hidden animate-scale-in flex flex-col">

                {/* Header Strip */}
                <div className={clsx(
                    "px-6 py-6 border-b-4 border-brutal-black relative shrink-0",
                    getCategoryColor(film.category)
                )}>
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-1.5 hover:bg-black/20 rounded transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="pr-8">
                        <div className="flex items-center gap-3 mb-2 opacity-90">
                            <Tag className="w-4 h-4" />
                            <span className="text-xs font-black uppercase tracking-widest">{film.brand}</span>
                        </div>
                        <h2 className="text-3xl font-black uppercase tracking-tighter leading-none mb-2">
                            {film.name}
                        </h2>
                        <div className="flex gap-2">
                            <Badge className="bg-white text-black border-none">{film.category}</Badge>
                            {film.thickness > 0 && (
                                <Badge className="bg-black/20 text-white border-none backdrop-blur-sm">
                                    <Ruler className="w-3 h-3 mr-1" /> {film.thickness} mil
                                </Badge>
                            )}
                        </div>
                    </div>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-white">

                    {/* Performance Block */}
                    <div>
                        <h3 className="text-sm font-black text-brutal-black uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Sun className="w-4 h-4 text-amber-500" />
                            Performance Solar
                        </h3>
                        <div className="grid grid-cols-3 gap-3">
                            <div className="border-2 border-brutal-black p-3 bg-brutal-gray-50 text-center shadow-[3px_3px_0_var(--color-brutal-black)]">
                                <div className="text-[10px] uppercase font-bold text-gray-400 mb-1">Calor (IR)</div>
                                <div className="text-2xl font-black text-red-500">{film.irRejection}%</div>
                                <div className="text-[8px] uppercase font-bold text-gray-400 mt-1">Rejeição</div>
                            </div>
                            <div className="border-2 border-brutal-black p-3 bg-brutal-gray-50 text-center shadow-[3px_3px_0_var(--color-brutal-black)]">
                                <div className="text-[10px] uppercase font-bold text-gray-400 mb-1">Luz (VLT)</div>
                                <div className="text-2xl font-black text-brutal-black">{film.visibleLightTransmission}%</div>
                                <div className="text-[8px] uppercase font-bold text-gray-400 mt-1">Transmissão</div>
                            </div>
                            <div className="border-2 border-brutal-black p-3 bg-brutal-gray-50 text-center shadow-[3px_3px_0_var(--color-brutal-black)]">
                                <div className="text-[10px] uppercase font-bold text-gray-400 mb-1">Total (TSER)</div>
                                <div className="text-2xl font-black text-amber-500">{film.totalSolarEnergyRejected}%</div>
                                <div className="text-[8px] uppercase font-bold text-gray-400 mt-1">Rejeitado</div>
                            </div>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-4 text-xs font-bold border-t-2 border-dashed border-gray-200 pt-4">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Coef. Sombreamento:</span>
                                <span>{film.shadingCoefficient}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Proteção UV:</span>
                                <span className="text-purple-600">99%</span>
                            </div>
                        </div>
                    </div>

                    {/* Warranty Block */}
                    <div>
                        <h3 className="text-sm font-black text-brutal-black uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Shield className="w-4 h-4 text-emerald-600" />
                            Cobertura de Garantia
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-emerald-50 border-2 border-emerald-100 p-3 rounded-none relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-1 bg-emerald-200 rounded-bl-lg">
                                    <span className="text-[10px] font-black uppercase text-emerald-800">Fábrica</span>
                                </div>
                                <div className="text-3xl font-black text-emerald-700 mb-1">{film.manufacturerWarranty}</div>
                                <div className="text-xs font-bold uppercase text-emerald-800">Anos</div>
                            </div>
                            <div className="bg-blue-50 border-2 border-blue-100 p-3 rounded-none relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-1 bg-blue-200 rounded-bl-lg">
                                    <span className="text-[10px] font-black uppercase text-blue-800">Aplicação</span>
                                </div>
                                <div className="text-3xl font-black text-blue-700 mb-1">{film.serviceWarranty}</div>
                                <div className="text-xs font-bold uppercase text-blue-800">Anos</div>
                            </div>
                        </div>
                    </div>

                    {/* Commercial Info */}
                    <div>
                        <h3 className="text-sm font-black text-brutal-black uppercase tracking-widest mb-4 flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-brutal-black" />
                            Dados Comerciais (Interno)
                        </h3>
                        <div className="bg-gray-100 p-4 border-l-4 border-brutal-black space-y-2 text-xs font-mono">
                            <div className="flex justify-between">
                                <span>Custo Metro Linear:</span>
                                <span className="font-bold">R$ {film.linearMeterPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Custo Mão de Obra:</span>
                                <span className="font-bold">R$ {film.laborPrice.toFixed(2)}</span>
                            </div>
                            <div className="border-t border-gray-300 my-1 pt-1 flex justify-between text-sm font-black">
                                <span>Preço Venda (Ref):</span>
                                <span className="text-emerald-600">R$ {film.sellingPrice.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Supplier Block */}
                    {film.supplierName && (
                        <div>
                            <h3 className="text-sm font-black text-brutal-black uppercase tracking-widest mb-4 flex items-center gap-2">
                                <User className="w-4 h-4 text-purple-600" />
                                Fornecedor
                            </h3>
                            <div className="bg-purple-50 border-2 border-purple-100 p-4 flex justify-between items-center">
                                <div>
                                    <div className="text-sm font-black text-brutal-black uppercase">{film.supplierName}</div>
                                    <div className="text-xs font-bold text-purple-600">{film.supplierPhone || 'Sem telefone'}</div>
                                </div>
                                {film.supplierPhone && (
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        className="h-10 w-10 !p-0 border-2 border-purple-200 text-purple-600"
                                        onClick={() => {
                                            const phone = film.supplierPhone?.replace(/\D/g, '');
                                            window.open(`https://wa.me/${phone}`, '_blank');
                                        }}
                                    >
                                        <MessageCircle className="w-5 h-5" />
                                    </Button>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t-4 border-brutal-black bg-brutal-gray-50 flex gap-4 shrink-0">
                    <Button variant="primary" className="flex-1" onClick={() => onEdit(film)}>
                        <Pencil className="w-4 h-4" /> Editar Dados
                    </Button>
                </div>

            </div>
        </div>
    );
}
