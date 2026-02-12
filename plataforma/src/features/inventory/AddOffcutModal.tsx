import { type Film } from '../films/types';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { X, Save, Scissors } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';

const offcutSchema = z.object({
    filmId: z.string().min(1, 'SELECIONE UM MATERIAL'),
    width: z.coerce.number().min(1, 'LARGURA INVÁLIDA'),
    length: z.coerce.number().min(1, 'COMPRIMENTO INVÁLIDO'),
    notes: z.string().optional(),
    location: z.string().optional()
});

type OffcutFormSchema = z.infer<typeof offcutSchema>;

interface AddOffcutModalProps {
    films?: Film[];
    fixedFilm?: Film;
    onClose: () => void;
    onSave: (film: Film, width: number, length: number, notes: string, location: string) => void;
}

export function AddOffcutModal({ films = [], fixedFilm, onClose, onSave }: AddOffcutModalProps) {

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<OffcutFormSchema>({
        resolver: zodResolver(offcutSchema) as any,
        defaultValues: {
            filmId: fixedFilm?.id || ''
        }
    });

    const onSubmit = (data: any) => {
        const film = fixedFilm || films.find(f => f.id === data.filmId);
        if (film) {
            onSave(film, data.width, data.length, data.notes || '', data.location || '');
            toast.success('RETALHO CADASTRADO COM SUCESSO!');
            onClose();
        } else {
            toast.error('ERRO: MATERIAL NÃO ENCONTRADO.');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-brutal-black/80 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white border-4 border-brutal-black shadow-[12px_12px_0_var(--color-brutal-black)] w-full max-w-md animate-scale-in">

                <div className="bg-brutal-black text-white p-4 flex justify-between items-center border-b-4 border-brutal-black">
                    <div className="flex items-center gap-2">
                        <Scissors className="w-5 h-5 text-brutal-accent" />
                        <h2 className="text-xl font-black uppercase tracking-tighter">Declarar Retalho</h2>
                    </div>
                    <button onClick={onClose} className="p-1 hover:text-brutal-accent transition-colors"><X className="w-6 h-6" /></button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">

                    {fixedFilm ? (
                        <div className="p-4 bg-brutal-gray-50 border-2 border-brutal-black">
                            <span className="block text-[10px] font-black uppercase text-gray-400 mb-1">Material Selecionado</span>
                            <span className="block font-black text-brutal-black uppercase truncate">{fixedFilm.name}</span>
                            <span className="block text-[10px] font-bold text-indigo-600 uppercase mt-0.5">{fixedFilm.brand}</span>
                        </div>
                    ) : (
                        <div>
                            <label className="block text-xs font-black uppercase mb-1.5 text-brutal-black">Qual Material Sobrou?</label>
                            <select
                                className={`w-full p-3 bg-white border-2 font-bold uppercase focus:outline-none transition-all ${errors.filmId
                                    ? 'border-red-500 bg-red-50'
                                    : 'border-brutal-black focus:shadow-[4px_4px_0_var(--color-brutal-black)]'
                                    }`}
                                {...register('filmId')}
                            >
                                <option value="">SELECIONE O FILME...</option>
                                {films.map(f => (
                                    <option key={f.id} value={f.id}>{f.name} ({f.brand})</option>
                                ))}
                            </select>
                            {errors.filmId && (
                                <span className="text-[10px] font-black uppercase text-red-500 mt-1 block tracking-wider animate-slide-up">
                                    {errors.filmId.message}
                                </span>
                            )}
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Largura (cm)"
                            type="number"
                            placeholder="Ex: 50"
                            error={errors.width?.message}
                            {...register('width')}
                        />
                        <Input
                            label="Comprimento (cm)"
                            type="number"
                            placeholder="Ex: 120"
                            error={errors.length?.message}
                            {...register('length')}
                        />
                    </div>

                    <Input
                        label="Observações (Opcional)"
                        placeholder="Ex: Sobra do Creta..."
                        {...register('notes')}
                    />

                    <Input
                        label="Localização (Opcional)"
                        placeholder="Ex: Gaveta de Sobras 1"
                        {...register('location')}
                    />

                    <div className="pt-2 flex gap-3">
                        <Button variant="ghost" className="flex-1 border-2 border-brutal-black" onClick={onClose} type="button">
                            Cancelar
                        </Button>
                        <Button variant="primary" type="submit" className="flex-1 shadow-[4px_4px_0_var(--color-brutal-black)]" disabled={isSubmitting}>
                            <Save className="w-4 h-4 mr-2" />
                            Salvar Sobra
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
