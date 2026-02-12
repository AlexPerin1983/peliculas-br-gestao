import type { Client } from './types';
import {
    X,
    Phone,
    Mail,
    MapPin,
    User,
    Building2,
    FileText,
    MessageCircle,
    Pencil,
    Hash
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import clsx from 'clsx';

interface ClientDetailProps {
    client: Client;
    onClose: () => void;
    onEdit: (client: Client) => void;
}

export function ClientDetail({ client, onClose, onEdit }: ClientDetailProps) {
    const displayName = client.type === 'pj'
        ? (client.nomeFantasia || client.razaoSocial || client.name)
        : client.name;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-brutal-black/60 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white border-4 border-brutal-black shadow-[12px_12px_0_var(--color-brutal-black)] w-full max-w-lg max-h-[90vh] overflow-hidden animate-scale-in">
                {/* Header */}
                <div className={clsx(
                    "px-6 py-8 border-b-4 border-brutal-black text-white relative",
                    client.type === 'pf' ? 'bg-brutal-accent' : 'bg-purple-600'
                )}>
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-1.5 text-white/70 hover:text-white transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-white border-2 border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)] flex items-center justify-center shrink-0">
                            {client.type === 'pf' ? <User className="w-8 h-8 text-brutal-accent" /> : <Building2 className="w-8 h-8 text-purple-600" />}
                        </div>
                        <div className="min-w-0">
                            <h2 className="text-2xl font-black uppercase tracking-tighter leading-none mb-2 truncate">{displayName}</h2>
                            <div className="flex items-center gap-2">
                                <Badge variant="accent" className="bg-white !text-brutal-black border-brutal-black">
                                    {client.type === 'pf' ? 'Pessoa Física' : 'Pessoa Jurídica'}
                                </Badge>
                                <Badge variant={client.status === 'ativo' ? 'success' : 'default'} className="bg-white border-brutal-black">
                                    {client.status}
                                </Badge>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Grid */}
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)] space-y-8">
                    {/* Key Metrics */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="border-2 border-brutal-black p-3 bg-white text-center shadow-[3px_3px_0_var(--color-brutal-black)]">
                            <p className="text-[10px] font-black text-brutal-gray-400 uppercase mb-1">Orc</p>
                            <p className="text-xl font-black">{client.totalBudgets}</p>
                        </div>
                        <div className="border-2 border-brutal-black p-3 bg-white text-center shadow-[3px_3px_0_var(--color-brutal-black)]">
                            <p className="text-[10px] font-black text-brutal-gray-400 uppercase mb-1">Srv</p>
                            <p className="text-xl font-black">{client.totalServices}</p>
                        </div>
                        <div className="border-2 border-brutal-black p-3 bg-white text-center shadow-[3px_3px_0_var(--color-brutal-black)]">
                            <p className="text-[10px] font-black text-brutal-gray-400 uppercase mb-1">Inv</p>
                            <p className="text-xl font-black text-emerald-600">
                                {client.totalSpent.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
                            </p>
                        </div>
                    </div>

                    {/* Rows */}
                    <div className="space-y-6">
                        <div className="space-y-3">
                            <h3 className="brutal-label text-brutal-black">Identificação Oficial</h3>
                            <div className="bg-brutal-gray-50 border-2 border-brutal-black p-3 space-y-2">
                                {client.cpf && <div className="flex items-center gap-2 text-xs font-bold"><Hash className="w-4 h-4 text-brutal-accent" /> CPF: {client.cpf}</div>}
                                {client.cnpj && <div className="flex items-center gap-2 text-xs font-bold"><Hash className="w-4 h-4 text-purple-600" /> CNPJ: {client.cnpj}</div>}
                                {client.razaoSocial && <div className="flex items-center gap-2 text-xs font-bold"><Building2 className="w-4 h-4 text-brutal-gray-500" /> {client.razaoSocial}</div>}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h3 className="brutal-label text-brutal-black">Dados de Contato</h3>
                            <div className="flex flex-wrap gap-4">
                                <div className="flex items-center gap-2 text-xs font-bold"><Phone className="w-4 h-4 text-brutal-accent" /> {client.phone}</div>
                                {client.email && <div className="flex items-center gap-2 text-xs font-bold"><Mail className="w-4 h-4 text-brutal-accent" /> {client.email}</div>}
                                {client.whatsapp && (
                                    <a href={`https://wa.me/55${client.whatsapp.replace(/\D/g, '')}`} target="_blank" className="flex items-center gap-2 text-xs font-black text-emerald-600 border-b-2 border-emerald-600">
                                        <MessageCircle className="w-4 h-4" /> WHATSAPP
                                    </a>
                                )}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h3 className="brutal-label text-brutal-black">Localização</h3>
                            <div className="flex items-start gap-2 text-xs font-bold">
                                <MapPin className="w-4 h-4 text-brutal-accent shrink-0 mt-0.5" />
                                <span>
                                    {client.street ? `${client.street}, ${client.number || 'S/N'}` : 'Endereço não informado'}
                                    {client.complement && <span className="text-brutal-gray-400"> ({client.complement})</span>}
                                    <br />
                                    {[client.neighborhood, client.city, client.state].filter(Boolean).join(', ')}
                                </span>
                            </div>
                        </div>

                        {client.notes && (
                            <div className="space-y-2">
                                <h3 className="brutal-label text-brutal-black">Memória Institucional</h3>
                                <div className="p-4 bg-amber-50 border-l-4 border-amber-500 font-bold text-xs leading-relaxed italic text-amber-900">
                                    "{client.notes}"
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t-4 border-brutal-black bg-brutal-gray-50 flex gap-4">
                    <Button variant="primary" className="flex-1" onClick={() => onEdit(client)}>
                        <Pencil className="w-4 h-4" /> Editar Cadastro
                    </Button>
                    <Button className="flex-1">
                        <FileText className="w-4 h-4" /> Novo Orçamento
                    </Button>
                </div>
            </div>
        </div>
    );
}
