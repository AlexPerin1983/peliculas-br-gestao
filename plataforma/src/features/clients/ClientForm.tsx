import { useEffect } from 'react';
import type { Client, ClientFormData } from './types'; // Mantendo tipos originais para compatibilidade
import { X, User, Building2, Save, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import clsx from 'clsx';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'; // Importante: certifique-se de que zod está instalado
import { toast } from 'sonner'; // Importante: certifique-se de que sonner está instalado e configurado no App.tsx

// Schema de Validação
const clientSchema = z.object({
    type: z.enum(['pf', 'pj']),
    name: z.string().min(3, 'NOME MUITO CURTO (MÍN. 3 CARACTERES)'),
    cpf: z.string().optional(),
    razaoSocial: z.string().optional(),
    nomeFantasia: z.string().optional(),
    cnpj: z.string().optional(),
    inscricaoEstadual: z.string().optional(),
    phone: z.string().min(10, 'TELEFONE INVÁLIDO'),
    whatsapp: z.string().optional(),
    email: z.string().email('EMAIL INVÁLIDO').or(z.literal('')),
    cep: z.string().optional(),
    street: z.string().optional(),
    number: z.string().optional(),
    complement: z.string().optional(),
    neighborhood: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    notes: z.string().optional(),
});

type ClientFormSchema = z.infer<typeof clientSchema>;

interface ClientFormProps {
    client?: Client | null;
    onSave: (data: ClientFormData) => void;
    onClose: () => void;
}

export function ClientForm({ client, onSave, onClose }: ClientFormProps) {
    const isEditing = !!client;

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isSubmitting },
        reset
    } = useForm<ClientFormSchema>({
        resolver: zodResolver(clientSchema),
        defaultValues: {
            type: 'pf',
            name: '',
            phone: '',
            email: '',
            notes: '',
            // ... outros campos iniciam vazios
        }
    });

    // Observar tipo para renderização condicional
    const type = watch('type');

    // Carregar dados se edição
    useEffect(() => {
        if (client) {
            // Reset com dados do cliente, garantindo defaults para null/undefined
            reset({
                type: client.type,
                name: client.name,
                cpf: client.cpf || '',
                razaoSocial: client.razaoSocial || '',
                nomeFantasia: client.nomeFantasia || '',
                cnpj: client.cnpj || '',
                inscricaoEstadual: client.inscricaoEstadual || '',
                phone: client.phone,
                whatsapp: client.whatsapp || '',
                email: client.email || '',
                cep: client.cep || '',
                street: client.street || '',
                number: client.number || '',
                complement: client.complement || '',
                neighborhood: client.neighborhood || '',
                city: client.city || '',
                state: client.state || '',
                notes: client.notes || '',
            });
        }
    }, [client, reset]);

    const onSubmit = async (data: ClientFormSchema) => {
        try {
            await new Promise((r) => setTimeout(r, 600)); // Simulação de delay para feedback visual
            onSave(data as ClientFormData);
            toast.success(isEditing ? 'CLIENTE ATUALIZADO COM SUCESSO!' : 'CLIENTE CADASTRADO COM SUCESSO!');
            onClose();
        } catch (error) {
            toast.error('ERRO AO SALVAR CLIENTE.');
            console.error(error);
        }
    };

    // Masks
    const maskCPF = (v: string) => v.replace(/\D/g, '').replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4").slice(0, 14);
    const maskCNPJ = (v: string) => v.replace(/\D/g, '').replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5").slice(0, 18);
    const maskPhone = (v: string) => v.replace(/\D/g, '').replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3").slice(0, 15);
    const maskCEP = (v: string) => v.replace(/\D/g, '').replace(/(\d{5})(\d{3})/, "$1-$2").slice(0, 9);

    const handleTypeChange = (newType: 'pf' | 'pj') => {
        setValue('type', newType);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-brutal-black/60 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white border-4 border-brutal-black shadow-[12px_12px_0_var(--color-brutal-black)] w-full max-w-2xl max-h-[90vh] overflow-hidden animate-scale-in">
                <div className="flex items-center justify-between px-6 py-4 border-b-4 border-brutal-black bg-brutal-black text-white">
                    <h2 className="text-xl font-black uppercase tracking-tighter">
                        {isEditing ? 'Atualizar Registro' : 'Novo Alistamento'}
                    </h2>
                    <Button variant="ghost" onClick={onClose} className="!p-1 text-white border-0 hover:bg-white/10">
                        <X className="w-6 h-6" />
                    </Button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto max-h-[calc(90vh-140px)] p-6 space-y-8">
                    {/* Module: Type */}
                    <section>
                        <h3 className="brutal-label mb-3 text-brutal-black">Natureza Jurídica</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => handleTypeChange('pf')}
                                className={clsx(
                                    "flex items-center justify-center gap-3 p-4 border-2 font-black uppercase text-xs tracking-widest transition-all",
                                    type === 'pf'
                                        ? "bg-brutal-accent text-white border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)]"
                                        : "bg-white text-brutal-gray-400 border-brutal-gray-200 hover:border-brutal-black"
                                )}
                            >
                                <User className="w-5 h-5" /> Pessoa Física
                            </button>
                            <button
                                type="button"
                                onClick={() => handleTypeChange('pj')}
                                className={clsx(
                                    "flex items-center justify-center gap-3 p-4 border-2 font-black uppercase text-xs tracking-widest transition-all",
                                    type === 'pj'
                                        ? "bg-purple-600 text-white border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)]"
                                        : "bg-white text-brutal-gray-400 border-brutal-gray-200 hover:border-brutal-black"
                                )}
                            >
                                <Building2 className="w-5 h-5" /> Pessoa Jurídica
                            </button>
                        </div>
                    </section>

                    {/* Module: Details */}
                    <section className="space-y-4">
                        <h3 className="brutal-label mb-3 text-brutal-black">Dados Mandatórios</h3>

                        <Input
                            label={type === 'pf' ? 'Nome Completo' : 'Responsável'}
                            placeholder="Digite o nome aqui..."
                            error={errors.name?.message}
                            {...register('name')}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {type === 'pf' ? (
                                <Input
                                    label="CPF"
                                    placeholder="000.000.000-00"
                                    error={errors.cpf?.message}
                                    {...register('cpf', {
                                        onChange: (e) => e.target.value = maskCPF(e.target.value)
                                    })}
                                />
                            ) : (
                                <>
                                    <Input
                                        label="CNPJ"
                                        placeholder="00.000.000/0000-00"
                                        error={errors.cnpj?.message}
                                        {...register('cnpj', {
                                            onChange: (e) => e.target.value = maskCNPJ(e.target.value)
                                        })}
                                    />
                                    <Input
                                        label="Razão Social"
                                        placeholder="Empresa LTDA"
                                        error={errors.razaoSocial?.message}
                                        {...register('razaoSocial')}
                                    />
                                </>
                            )}
                            <Input
                                label="Telefone de Contato"
                                placeholder="(00) 00000-0000"
                                error={errors.phone?.message}
                                {...register('phone', {
                                    onChange: (e) => e.target.value = maskPhone(e.target.value)
                                })}
                            />
                            <Input
                                label="WhatsApp"
                                placeholder="(00) 00000-0000"
                                error={errors.whatsapp?.message}
                                {...register('whatsapp', {
                                    onChange: (e) => e.target.value = maskPhone(e.target.value)
                                })}
                            />
                        </div>
                        <Input
                            label="Endereço de E-mail"
                            type="email"
                            placeholder="cliente@dominio.com"
                            error={errors.email?.message}
                            {...register('email')}
                        />
                    </section>

                    {/* Module: Locale */}
                    <section className="space-y-4">
                        <h3 className="brutal-label mb-3 text-brutal-black">Localização</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <Input
                                label="CEP"
                                placeholder="00000-000"
                                error={errors.cep?.message}
                                {...register('cep', {
                                    onChange: (e) => e.target.value = maskCEP(e.target.value)
                                })}
                            />
                            <div className="md:col-span-3">
                                <Input
                                    label="Logradouro"
                                    placeholder="Av. Principal, Rua..."
                                    error={errors.street?.message}
                                    {...register('street')}
                                />
                            </div>
                            <Input
                                label="Número"
                                placeholder="S/N"
                                error={errors.number?.message}
                                {...register('number')}
                            />
                            <div className="md:col-span-2">
                                <Input
                                    label="Bairro"
                                    placeholder="Ex: Tambaú"
                                    error={errors.neighborhood?.message}
                                    {...register('neighborhood')}
                                />
                            </div>
                            <Input
                                label="Cidade"
                                placeholder="João Pessoa"
                                error={errors.city?.message}
                                {...register('city')}
                            />
                        </div>
                    </section>

                    <section>
                        <h3 className="brutal-label mb-3 text-brutal-black">Anotações Estratégicas</h3>
                        <textarea
                            className="brutal-input min-h-[100px] resize-none"
                            placeholder="Preferências de películas, horários, histórico relevante..."
                            {...register('notes')}
                        />
                    </section>
                </form>

                <div className="p-6 border-t-4 border-brutal-black bg-brutal-gray-50 flex justify-end gap-4">
                    <Button onClick={onClose} disabled={isSubmitting}>Cancelar</Button>
                    <Button variant="primary" onClick={handleSubmit(onSubmit)} disabled={isSubmitting}>
                        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                        {isSubmitting ? 'Processando...' : 'Salvar Registro'}
                    </Button>
                </div>
            </div>
        </div>
    );
}
