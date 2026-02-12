import { useEffect } from 'react';
import type { Film, FilmFormData } from './types';
import { X, Box, Tag, Sun, DollarSign, Save, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import clsx from 'clsx';

// Schema de Validação
const filmSchema = z.object({
    name: z.string().min(1, "NOME DO MODELO É OBRIGATÓRIO"),
    brand: z.string().min(1, "MARCA É OBRIGATÓRIA"),
    category: z.string().min(1, "CATEGORIA É OBRIGATÓRIA"),

    // Dimensões
    width: z.coerce.number().min(0, "LARGURA INVÁLIDA"),
    initialLength: z.coerce.number().min(0, "TAMANHO ORIGINAL INVÁLIDO"),
    currentLength: z.coerce.number().min(0, "ESTOQUE INVÁLIDO"),

    // Performance (0-100 ou valores positivos)
    visibleLightTransmission: z.coerce.number().min(0).max(100),
    irRejection: z.coerce.number().min(0).max(100),
    uvTransmission: z.coerce.number().min(0).max(100),
    totalSolarEnergyRejected: z.coerce.number().min(0).max(100),
    shadingCoefficient: z.coerce.number().min(0),
    thickness: z.coerce.number().min(0),
    totalSolarEnergyAbsorbed: z.coerce.number().optional().default(0),

    // Preços e Garantias
    linearMeterPrice: z.coerce.number().min(0),
    laborPrice: z.coerce.number().min(0),
    sellingPrice: z.coerce.number().min(0),
    manufacturerWarranty: z.coerce.number().min(0),
    serviceWarranty: z.coerce.number().min(0),

    // Fornecedor
    supplierName: z.string().optional(),
    supplierPhone: z.string().optional(),

    // Localização
    location: z.string().optional(),
});

type FilmFormSchema = z.infer<typeof filmSchema>;

interface FilmFormProps {
    film?: Film | null;
    onSave: (data: FilmFormData) => void;
    onClose: () => void;
}

export function FilmForm({ film, onSave, onClose }: FilmFormProps) {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm<FilmFormSchema>({
        resolver: zodResolver(filmSchema) as any,
        defaultValues: {
            width: 152,
            initialLength: 30,
            currentLength: 0,
            visibleLightTransmission: 50,
            uvTransmission: 1,
            irRejection: 0,
            shadingCoefficient: 0,
            totalSolarEnergyRejected: 0,
            thickness: 1.5,
            manufacturerWarranty: 5,
            serviceWarranty: 1,
            linearMeterPrice: 0,
            laborPrice: 0,
            sellingPrice: 0,
            supplierName: '',
            supplierPhone: '',
            location: '',
        }
    });

    useEffect(() => {
        if (film) {
            // Remove campos extras que não estão no form data (id, dates)
            const { id, status, createdAt, updatedAt, ...rest } = film;
            reset(rest);
        }
    }, [film, reset]);

    const onSubmit = async (data: FilmFormSchema) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 600)); // Simula rede
            onSave(data as FilmFormData);
            toast.success(film ? 'PELÍCULA ATUALIZADA COM SUCESSO!' : 'PELÍCULA CADASTRADA COM SUCESSO!');
            onClose();
        } catch (error) {
            console.error(error);
            toast.error('ERRO AO SALVAR DADOS.');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-brutal-black/60 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white border-4 border-brutal-black shadow-[12px_12px_0_var(--color-brutal-black)] w-full max-w-4xl max-h-[90vh] flex flex-col animate-scale-in overflow-hidden">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b-4 border-brutal-black bg-purple-600 text-white">
                    <div className="flex items-center gap-3">
                        <Box className="w-8 h-8" />
                        <div>
                            <h2 className="text-xl font-black uppercase tracking-tighter leading-none">
                                {film ? 'Editar Especificação' : 'Nova Especificação Técnica'}
                            </h2>
                            <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">
                                Cadastro de Material e Parâmetros de Performance
                            </p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-none transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content - Scrollable Form */}
                <div className="flex-1 overflow-y-auto p-6 bg-brutal-gray-50">
                    <form id="film-form" onSubmit={handleSubmit(onSubmit as any)} className="space-y-8">

                        {/* Section 1: Identificação */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="md:col-span-3 pb-2 border-b-2 border-brutal-black/20 flex items-center gap-2">
                                <Tag className="w-5 h-5 text-brutal-accent" />
                                <h3 className="font-black text-brutal-black uppercase tracking-tight">Identificação do Material</h3>
                            </div>

                            <div className="md:col-span-1">
                                <Input
                                    label="Marca / Fabricante"
                                    placeholder="EX: 3M, SOLARGARD..."
                                    error={errors.brand?.message}
                                    {...register('brand')}
                                />
                            </div>
                            <div className="md:col-span-2">
                                <Input
                                    label="Modelo / Nome Técnico"
                                    placeholder="EX: CARBON 35, WINDOW BLUE..."
                                    error={errors.name?.message}
                                    {...register('name')}
                                />
                            </div>
                            <div className="md:col-span-1">
                                <label className="block text-xs font-black text-brutal-black uppercase tracking-widest mb-1.5">
                                    Categoria de Uso
                                </label>
                                <select
                                    className={clsx(
                                        "w-full px-4 py-3 bg-white border-2 border-brutal-black font-bold text-sm outline-none transition-all uppercase",
                                        "focus:shadow-[4px_4px_0_var(--color-brutal-black)]",
                                        errors.category && "border-red-500 bg-red-50"
                                    )}
                                    {...register('category')}
                                >
                                    <option value="">Selecione...</option>
                                    <option value="Automotiva">Automotiva</option>
                                    <option value="Arquitetônica">Arquitetônica</option>
                                    <option value="Segurança">Segurança / Antivandalismo</option>
                                    <option value="Decorativa">Decorativa / Jateada</option>
                                </select>
                                {errors.category && (
                                    <span className="text-[10px] font-black uppercase text-red-500 mt-1 block tracking-wider animate-slide-up">
                                        {errors.category.message}
                                    </span>
                                )}
                            </div>
                            <div className="md:col-span-1">
                                <Input
                                    label="Comp. Original (m)"
                                    type="number"
                                    placeholder="30"
                                    error={errors.initialLength?.message}
                                    {...register('initialLength')}
                                />
                            </div>
                            <div className="md:col-span-1">
                                <Input
                                    label="Estoque Atual (m)"
                                    type="number"
                                    placeholder="0"
                                    error={errors.currentLength?.message}
                                    {...register('currentLength')}
                                />
                            </div>
                            <div className="md:col-span-1">
                                <Input
                                    label="Largura do Rolo (cm)"
                                    type="number"
                                    placeholder="152"
                                    error={errors.width?.message}
                                    {...register('width')}
                                />
                            </div>
                        </div>

                        {/* Section 2: Dados Técnicos */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-4 border-2 border-brutal-black shadow-[4px_4px_0_var(--color-brutal-gray-200)]">
                            <div className="col-span-full pb-2 border-b-2 border-brutal-black/10 flex items-center gap-2 mb-2">
                                <Sun className="w-5 h-5 text-amber-500" />
                                <h3 className="font-black text-brutal-black uppercase tracking-tight">Especificações Técnicas</h3>
                            </div>

                            <Input
                                label="VLT (%) - Visibilidade"
                                type="number"
                                min="0" max="100"
                                error={errors.visibleLightTransmission?.message}
                                {...register('visibleLightTransmission')}
                            />
                            <Input
                                label="IR Rejection (%) - Calor"
                                type="number"
                                min="0" max="100"
                                error={errors.irRejection?.message}
                                {...register('irRejection')}
                            />
                            <Input
                                label="UV Block (%) - Proteção"
                                type="number"
                                min="0" max="100"
                                error={errors.uvTransmission?.message}
                                {...register('uvTransmission')}
                            />
                            <Input
                                label="TSER (%) - Energia Total"
                                type="number"
                                min="0" max="100"
                                error={errors.totalSolarEnergyRejected?.message}
                                {...register('totalSolarEnergyRejected')}
                            />
                            <Input
                                label="Coef. Sombreamento (SC)"
                                type="number"
                                step="0.01"
                                error={errors.shadingCoefficient?.message}
                                {...register('shadingCoefficient')}
                            />
                            <Input
                                label="Espessura (mil)"
                                type="number"
                                step="0.1"
                                error={errors.thickness?.message}
                                {...register('thickness')}
                            />
                        </div>

                        {/* Section 3: Garantias e Valores */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="md:col-span-3 pb-2 border-b-2 border-brutal-black/20 flex items-center gap-2">
                                <DollarSign className="w-5 h-5 text-emerald-600" />
                                <h3 className="font-black text-brutal-black uppercase tracking-tight">Comercial e Garantias</h3>
                            </div>

                            <div className="bg-emerald-50 p-3 border-2 border-emerald-200">
                                <Input
                                    label="Custo Metro (R$)"
                                    type="number"
                                    step="0.01"
                                    error={errors.linearMeterPrice?.message}
                                    {...register('linearMeterPrice')}
                                />
                            </div>
                            <div className="bg-emerald-50 p-3 border-2 border-emerald-200">
                                <Input
                                    label="Custo Mão de Obra (R$)"
                                    type="number"
                                    step="0.01"
                                    error={errors.laborPrice?.message}
                                    {...register('laborPrice')}
                                />
                            </div>
                            <div className="bg-emerald-100 p-3 border-2 border-emerald-400">
                                <Input
                                    label="Preço Venda Sugerido (R$)"
                                    type="number"
                                    step="0.01"
                                    className="!border-emerald-600 !text-emerald-900"
                                    error={errors.sellingPrice?.message}
                                    {...register('sellingPrice')}
                                />
                            </div>

                            <div className="md:col-span-1.5">
                                <Input
                                    label="Garantia Fabricante (Anos)"
                                    type="number"
                                    error={errors.manufacturerWarranty?.message}
                                    {...register('manufacturerWarranty')}
                                />
                            </div>
                            <div className="md:col-span-1.5">
                                <Input
                                    label="Garantia Aplicação (Anos)"
                                    type="number"
                                    error={errors.serviceWarranty?.message}
                                    {...register('serviceWarranty')}
                                />
                            </div>

                            {/* Section 4: Fornecedor */}
                            <div className="md:col-span-3 pb-2 mt-4 border-b-2 border-brutal-black/20 flex items-center gap-2">
                                <Box className="w-5 h-5 text-purple-600" />
                                <h3 className="font-black text-brutal-black uppercase tracking-tight">Dados do Fornecedor</h3>
                            </div>

                            <div className="md:col-span-1">
                                <Input
                                    label="Nome do Fornecedor"
                                    placeholder="Ex: Distribuidora 3M..."
                                    error={errors.supplierName?.message}
                                    {...register('supplierName')}
                                />
                            </div>
                            <div className="md:col-span-2">
                                <Input
                                    label="WhatsApp / Telefone"
                                    placeholder="Ex: 11988776655 (Apenas números)"
                                    error={errors.supplierPhone?.message}
                                    {...register('supplierPhone')}
                                />
                            </div>

                            <div className="md:col-span-3">
                                <Input
                                    label="Localização Física no Estoque"
                                    placeholder="Ex: Prateleira A, Rack 4, Gaveta 2..."
                                    error={errors.location?.message}
                                    {...register('location')}
                                />
                            </div>
                        </div>

                    </form>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t-4 border-brutal-black bg-white flex justify-end gap-4 shrink-0">
                    <Button
                        variant="ghost"
                        onClick={onClose}
                        type="button"
                    >
                        Cancelar Operação
                    </Button>
                    <Button
                        variant="primary"
                        type="submit"
                        form="film-form"
                        className="min-w-[200px]"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Save className="w-5 h-5 mr-2" />}
                        {film ? 'Atualizar Especificação' : 'Registrar Película'}
                    </Button>
                </div>

            </div>
        </div>
    );
}
