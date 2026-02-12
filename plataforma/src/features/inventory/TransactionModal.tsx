import type { Film } from '../films/types';
import type { TransactionType } from './types';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { X, ArrowDown, ArrowUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';

interface TransactionModalProps {
    film: Film;
    onClose: () => void;
    onConfirm: (type: TransactionType, quantity: number, notes: string) => void;
}

export function TransactionModal({ film, onClose, onConfirm }: TransactionModalProps) {

    // Schema Dinâmico
    const transactionSchema = z.object({
        type: z.enum(['in', 'out', 'loss', 'adjustment']),
        quantity: z.coerce.number().positive("DIGITE UMA QUANTIDADE VÁLIDA"),
        notes: z.string().optional()
    }).superRefine((data, ctx) => {
        if ((data.type === 'out' || data.type === 'loss') && data.quantity > film.currentLength) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `SALDO INSUFICIENTE (MÁX: ${film.currentLength}m)`,
                path: ['quantity']
            });
        }
    });

    type TransactionFormSchema = z.infer<typeof transactionSchema>;

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isSubmitting }
    } = useForm<TransactionFormSchema>({
        resolver: zodResolver(transactionSchema) as any,
        defaultValues: {
            type: 'out',
            quantity: 0,
            notes: ''
        }
    });

    const type = watch('type');
    const isLoss = type === 'loss';

    const handleTypeChange = (newType: TransactionType) => {
        setValue('type', newType);
    };

    const toggleLoss = () => {
        if (type === 'loss') {
            setValue('type', 'out');
        } else if (type === 'out') {
            setValue('type', 'loss');
        }
    };

    const onSubmit = (data: any) => {
        try {
            onConfirm(data.type, data.quantity, data.notes || '');
            toast.success('MOVIMENTAÇÃO REGISTRADA!');
            onClose();
        } catch (error) {
            toast.error('ERRO AO REGISTRAR MOVIMENTAÇÃO.');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-brutal-black/60 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white border-4 border-brutal-black shadow-[12px_12px_0_var(--color-brutal-black)] w-full max-w-md animate-scale-in">

                {/* Header */}
                <div className="px-6 py-4 border-b-4 border-brutal-black bg-brutal-black text-white flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-black uppercase tracking-tighter leading-none">Movimentação Estoque</h2>
                        <p className="text-[10px] uppercase font-bold text-brutal-gray-400 mt-1">{film.name} - {film.brand}</p>
                    </div>
                    <button onClick={onClose} className="hover:text-brutal-accent transition-colors"><X className="w-6 h-6" /></button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">

                    {/* Operation Type Selector */}
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            type="button"
                            onClick={() => handleTypeChange('out')}
                            className={clsx(
                                "flex flex-col items-center justify-center p-4 border-2 transition-all",
                                (type === 'out' || type === 'loss')
                                    ? "bg-red-50 border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)] translate-x-[-2px] translate-y-[-2px]"
                                    : "bg-white border-brutal-gray-200 text-brutal-gray-400 hover:border-brutal-black hover:text-brutal-black"
                            )}
                        >
                            <ArrowDown className={clsx("w-8 h-8 mb-2", (type === 'out' || type === 'loss') ? "text-red-600" : "opacity-50")} />
                            <span className="font-black uppercase tracking-wide text-xs">Saída / Uso</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleTypeChange('in')}
                            className={clsx(
                                "flex flex-col items-center justify-center p-4 border-2 transition-all",
                                type === 'in'
                                    ? "bg-emerald-50 border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)] translate-x-[-2px] translate-y-[-2px]"
                                    : "bg-white border-brutal-gray-200 text-brutal-gray-400 hover:border-brutal-black hover:text-brutal-black"
                            )}
                        >
                            <ArrowUp className={clsx("w-8 h-8 mb-2", type === 'in' ? "text-emerald-600" : "opacity-50")} />
                            <span className="font-black uppercase tracking-wide text-xs">Entrada / Compra</span>
                        </button>
                    </div>

                    {/* Quantity Input */}
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="text-xs font-black uppercase tracking-widest text-brutal-black">Quantidade (Metros Lineares)</label>
                            <span className="text-[10px] font-bold bg-brutal-gray-100 px-2 py-0.5 rounded text-brutal-gray-500">Saldo: {film.currentLength}m / {film.initialLength || 30}m</span>
                        </div>
                        <div className="relative">
                            <input
                                type="number"
                                step="0.1"
                                className={clsx(
                                    "w-full text-3xl font-black text-center border-4 py-4 outline-none transition-colors",
                                    errors.quantity
                                        ? "border-red-500 bg-red-50 text-red-600 focus:border-red-600"
                                        : "border-brutal-black focus:border-brutal-accent"
                                )}
                                placeholder="0.0"
                                {...register('quantity')}
                                autoFocus
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-brutal-gray-400">METROS</span>
                        </div>
                        {errors.quantity && (
                            <div className="mt-2 text-xs font-bold text-red-600 flex items-center gap-1 animate-pulse">
                                <AlertTriangle className="w-3 h-3" /> {errors.quantity.message}
                            </div>
                        )}
                    </div>

                    {/* Notes (Optional) */}
                    <Input
                        label="Observação / Cliente"
                        placeholder="Opcional: Cliente, NF, Motivo..."
                        error={errors.notes?.message}
                        {...register('notes')}
                    />

                    {/* Loss Toggle (Only visible if 'out' or 'loss') */}
                    {(type === 'out' || type === 'loss') && (
                        <button
                            type="button"
                            onClick={toggleLoss}
                            className="text-[10px] font-bold uppercase flex items-center gap-2 hover:opacity-80 transition-opacity w-full justify-end"
                        >
                            <div className={clsx(
                                "w-4 h-4 border-2 flex items-center justify-center transition-colors",
                                isLoss ? "bg-red-500 border-red-500" : "border-brutal-gray-300"
                            )}>
                                {isLoss && <CheckCircle2 className="w-3 h-3 text-white" />}
                            </div>
                            <span className={isLoss ? "text-red-500" : "text-brutal-gray-400"}>
                                Marcar como Perda / Descarte
                            </span>
                        </button>
                    )}

                    {/* Action Button */}
                    <Button
                        type="submit"
                        variant={type === 'in' ? 'success' : (isLoss ? 'danger' : 'primary')}
                        className="w-full h-12 text-sm shadow-[4px_4px_0_var(--color-brutal-black)]"
                        disabled={isSubmitting}
                    >
                        {type === 'in' ? 'Confirmar Entrada (+)' : (isLoss ? 'Registrar Perda (X)' : 'Confirmar Saída (-)')}
                    </Button>

                </form>
            </div>
        </div>
    );
}
