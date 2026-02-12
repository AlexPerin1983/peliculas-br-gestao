import { useState } from 'react';
import { X, MapPin, Copy } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import type { Film } from '../films/types';

interface DuplicateRollModalProps {
    film: Film;
    onClose: () => void;
    onConfirm: (location: string) => void;
}

export function DuplicateRollModal({ film, onClose, onConfirm }: DuplicateRollModalProps) {
    const [location, setLocation] = useState(film.location || 'LOJA');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (location.trim()) {
            onConfirm(location.trim());
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-brutal-black/40 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            />

            {/* Modal Content */}
            <Card
                className="relative w-full max-w-md bg-white border-4 border-brutal-black shadow-[12px_12px_0_var(--color-brutal-black)] animate-slide-up overflow-hidden"
                noHover
            >
                {/* Header */}
                <div className="bg-indigo-600 p-6 border-b-4 border-brutal-black relative">
                    <button
                        onClick={onClose}
                        className="absolute right-4 top-4 p-1 bg-white border-2 border-brutal-black hover:bg-red-50 hover:text-red-500 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-white border-2 border-brutal-black">
                            <Copy className="w-6 h-6 text-indigo-600" />
                        </div>
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter leading-none">
                            Duplicar Bobina
                        </h2>
                    </div>
                    <p className="text-indigo-100 text-[10px] font-black uppercase tracking-widest pl-11">
                        Cadastrar novo rolo de {film.name}
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div>
                        <label className="block text-xs font-black text-brutal-black uppercase tracking-widest mb-3 flex items-center gap-2">
                            <MapPin className="w-4 h-4" /> Qual a localização desta nova bobina?
                        </label>
                        <input
                            type="text"
                            autoFocus
                            value={location}
                            onChange={(e) => setLocation(e.target.value.toUpperCase())}
                            placeholder="EX: PRATELEIRA A, LOJA, DEPÓSITO..."
                            className="w-full h-14 bg-brutal-gray-50 border-2 border-brutal-black px-4 font-black uppercase tracking-widest text-sm focus:bg-white focus:outline-none focus:ring-0 transition-colors"
                        />
                        <p className="mt-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
                            A nova bobina será cadastrada com a metragem inicial padrão deste material ({film.initialLength || 30}m).
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={onClose}
                            className="flex-1 h-14 border-2 border-brutal-black uppercase font-black tracking-widest hover:bg-brutal-gray-50"
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            className="flex-1 h-14 bg-indigo-600 text-white hover:bg-indigo-700 shadow-[4px_4px_0_var(--color-brutal-black)] active:shadow-none active:translate-x-1 active:translate-y-1"
                        >
                            CONFIRMAR
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
