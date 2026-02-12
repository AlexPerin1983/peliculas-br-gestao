import type { Client } from './types';
import {
    Phone,
    Mail,
    MoreVertical,
    FileText,
    Pencil,
    Trash2,
    User,
    Building2,
    Calendar,
    MessageCircle
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import clsx from 'clsx';

interface ClientCardProps {
    client: Client;
    onEdit: (client: Client) => void;
    onDelete: (id: string) => void;
    onBudget: (client: Client) => void;
    onClick: (client: Client) => void;
}

export function ClientCard({ client, onEdit, onDelete, onBudget, onClick }: ClientCardProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const displayName = client.type === 'pj' ? (client.nomeFantasia || client.razaoSocial || client.name) : client.name;
    const document = client.type === 'pf' ? client.cpf : client.cnpj;

    return (
        <Card className="relative group p-0 overflow-hidden min-w-[320px]" noHover={false}>
            {/* Header Accent */}
            <div className={clsx(
                "h-2 w-full border-b-2 border-brutal-black",
                client.type === 'pf' ? "bg-brutal-accent" : "bg-purple-500"
            )} />

            <div className="p-5 overflow-hidden">
                {/* Top Info */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3 min-w-0" onClick={() => onClick(client)}>
                        <div className={clsx(
                            "w-12 h-12 border-2 border-brutal-black flex items-center justify-center shrink-0 shadow-[2px_2px_0_var(--color-brutal-black)]",
                            client.type === 'pf' ? "bg-blue-50 text-brutal-accent" : "bg-purple-50 text-purple-600"
                        )}>
                            {client.type === 'pf' ? <User className="w-6 h-6" /> : <Building2 className="w-6 h-6" />}
                        </div>
                        <div className="min-w-0">
                            <h3 className="font-extrabold text-sm text-brutal-black uppercase tracking-tight truncate leading-none mb-1">
                                {displayName}
                            </h3>
                            <div className="flex items-center gap-2">
                                <Badge variant={client.type === 'pf' ? 'accent' : 'info'} className="text-[9px]">
                                    {client.type === 'pf' ? 'PF' : 'PJ'}
                                </Badge>
                                {document && (
                                    <span className="text-[10px] text-brutal-gray-400 font-mono font-bold tracking-tighter">{document}</span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
                            className="!p-1 border-0"
                        >
                            <MoreVertical className="w-4 h-4" />
                        </Button>

                        {menuOpen && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                                <div className="absolute right-0 top-8 w-44 bg-white border-2 border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)] z-20 py-1 animate-scale-in">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); onBudget(client); setMenuOpen(false); }}
                                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-brutal-black hover:bg-brutal-gray-100 uppercase tracking-tighter"
                                    >
                                        <FileText className="w-4 h-4 text-emerald-500" />
                                        Novo Orçamento
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); onEdit(client); setMenuOpen(false); }}
                                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-brutal-black hover:bg-brutal-gray-100 uppercase tracking-tighter"
                                    >
                                        <Pencil className="w-4 h-4 text-brutal-accent" />
                                        Editar
                                    </button>
                                    <hr className="my-1 border-brutal-black" />
                                    <button
                                        onClick={(e) => { e.stopPropagation(); onDelete(client.id); setMenuOpen(false); }}
                                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-brutal-danger hover:bg-red-50 uppercase tracking-tighter"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        Excluir
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Contact Strip */}
                <div className="space-y-2 mb-4 bg-brutal-gray-50 p-3 border-2 border-brutal-black shadow-[2px_2px_0_var(--color-brutal-black)]">
                    <div className="flex items-center gap-2 text-xs font-bold text-brutal-black">
                        <Phone className="w-3.5 h-3.5 text-brutal-accent" />
                        <span className="truncate">{client.phone}</span>
                        {client.whatsapp && (
                            <a
                                href={`https://wa.me/55${client.whatsapp.replace(/\D/g, '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="ml-auto text-emerald-600 hover:text-emerald-700 transition-colors"
                            >
                                <MessageCircle className="w-4 h-4" />
                            </a>
                        )}
                    </div>
                    {client.email && (
                        <div className="flex items-center gap-2 text-xs font-bold text-brutal-gray-600">
                            <Mail className="w-3.5 h-3.5 text-brutal-accent" />
                            <span className="truncate">{client.email}</span>
                        </div>
                    )}
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-1 mb-4">
                    <div className="bg-white border-2 border-brutal-black p-1.5 text-center">
                        <div className="text-[8px] font-black text-brutal-gray-400 uppercase leading-none mb-1">Orc</div>
                        <div className="text-xs font-black">{client.totalBudgets}</div>
                    </div>
                    <div className="bg-white border-2 border-brutal-black p-1.5 text-center">
                        <div className="text-[8px] font-black text-brutal-gray-400 uppercase leading-none mb-1">Srv</div>
                        <div className="text-xs font-black">{client.totalServices}</div>
                    </div>
                    <div className="bg-white border-2 border-brutal-black p-1.5 text-center">
                        <div className="text-[8px] font-black text-brutal-gray-400 uppercase leading-none mb-1">Total</div>
                        <div className="text-xs font-black text-emerald-600">
                            {client.totalSpent > 1000 ? `${(client.totalSpent / 1000).toFixed(1)}k` : client.totalSpent}
                        </div>
                    </div>
                </div>

                {/* Footer info */}
                <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest">
                    <div className="flex items-center gap-1 text-brutal-gray-400">
                        <Calendar className="w-3 h-3" />
                        {new Date(client.updatedAt).toLocaleDateString('pt-BR')}
                    </div>
                    <Badge variant={client.status === 'ativo' ? 'success' : 'default'} className="!text-[8px] !py-0">
                        {client.status}
                    </Badge>
                </div>
            </div>
        </Card>
    );
}
