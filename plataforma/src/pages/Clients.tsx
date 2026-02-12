import { useState } from 'react';
import { useClients } from '../features/clients/useClients';
import { ClientCard } from '../features/clients/ClientCard';
import { ClientForm } from '../features/clients/ClientForm';
import { ClientDetail } from '../features/clients/ClientDetail';
import type { Client, ClientFormData } from '../features/clients/types';
import {
    Search,
    Plus,
    Users,
    LayoutGrid,
    LayoutList,
    User,
    Building2,

    Pencil,
    Trash2,
    FileText
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import clsx from 'clsx';
import { DeleteConfirmationModal } from '../components/ui/DeleteConfirmationModal';

export default function Clients() {
    const {
        clients,
        allClients,
        searchTerm,
        setSearchTerm,
        filterType,
        setFilterType,
        filterStatus,
        setFilterStatus,
        addClient,
        updateClient,
        deleteClient,
    } = useClients();

    const [showForm, setShowForm] = useState(false);
    const [editingClient, setEditingClient] = useState<Client | null>(null);
    const [viewingClient, setViewingClient] = useState<Client | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

    const totalClients = allClients.length;
    const activePF = allClients.filter((c) => c.type === 'pf' && c.status === 'ativo').length;
    const activePJ = allClients.filter((c) => c.type === 'pj' && c.status === 'ativo').length;
    const totalRevenue = allClients.reduce((sum, c) => sum + c.totalSpent, 0);

    const handleSave = (data: ClientFormData) => {
        if (editingClient) {
            updateClient(editingClient.id, data);
        } else {
            addClient(data);
        }
        setShowForm(false);
        setEditingClient(null);
    };

    const handleEdit = (client: Client) => {
        setViewingClient(null);
        setEditingClient(client);
        setShowForm(true);
    };

    const handleDelete = (id: string, e?: React.MouseEvent) => {
        e?.stopPropagation();
        setDeleteConfirm(id);
    };

    const confirmDelete = () => {
        if (deleteConfirm) {
            deleteClient(deleteConfirm);
            setDeleteConfirm(null);
        }
    };

    const handleBudget = (client: Client) => {
        console.log('Novo orçamento para:', client.name);
    };

    return (
        <div className="space-y-10 animate-fade-in pb-20">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-1 h-8 bg-brutal-black" />
                        <h1 className="text-4xl font-black uppercase tracking-tighter text-brutal-black leading-none">
                            Gestão de Clientes
                        </h1>
                    </div>
                    <p className="text-sm font-bold text-brutal-gray-400 uppercase tracking-widest pl-3">
                        Controle de Base e Inteligência de Atendimento
                    </p>
                </div>

                <Button
                    variant="primary"
                    onClick={() => { setEditingClient(null); setShowForm(true); }}
                    className="h-14 px-8 shadow-[6px_6px_0_var(--color-brutal-black)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
                >
                    <Plus className="w-5 h-5" />
                    <span className="text-sm font-black">Alistar Novo Cliente</span>
                </Button>
            </div>

            {/* Statistics Section - Brutalist Style */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Base Total', val: totalClients, icon: Users, color: 'bg-white' },
                    { label: 'Pessoa Física', val: activePF, icon: User, color: 'bg-blue-50' },
                    { label: 'Pessoa Jurídica', val: activePJ, icon: Building2, color: 'bg-purple-50' },
                    { label: 'Receita Acumulada', val: totalRevenue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }), color: 'bg-emerald-50' },
                ].map((stat, i) => (
                    <Card key={i} className={clsx("p-4 border-2 shadow-[4px_4px_0_var(--color-brutal-black)]", stat.color)} noHover>
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[10px] font-black text-brutal-gray-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
                                <p className="text-2xl font-black text-brutal-black leading-none">{stat.val}</p>
                            </div>
                            {stat.icon && <stat.icon className="w-5 h-5 text-brutal-black opacity-20" />}
                        </div>
                    </Card>
                ))}
            </div>

            {/* Toolbar - Brutalist Filters */}
            <Card className="p-0 border-2 shadow-[6px_6px_0_var(--color-brutal-black)] bg-white overflow-hidden" noHover>
                <div className="flex flex-col lg:flex-row divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-brutal-black">
                    {/* Search Input */}
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brutal-gray-400" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="PESQUISAR POR NOME, DOCUMENTO OU CONTATO..."
                            className="w-full pl-12 pr-4 py-5 text-xs font-black uppercase tracking-widest outline-none focus:bg-brutal-gray-50 transition-colors"
                        />
                    </div>

                    {/* Filters Group */}
                    <div className="flex flex-wrap sm:flex-nowrap divide-x-2 divide-brutal-black bg-brutal-gray-50">
                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value as any)}
                            className="px-4 py-3 bg-transparent text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer"
                        >
                            <option value="all">Tipo: Todos</option>
                            <option value="pf">Pessoa Física</option>
                            <option value="pj">Pessoa Jurídica</option>
                        </select>

                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value as any)}
                            className="px-4 py-3 bg-transparent text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer"
                        >
                            <option value="all">Status: Todos</option>
                            <option value="ativo">Ativos</option>
                            <option value="inativo">Inativos</option>
                        </select>

                        <div className="flex divide-x-2 divide-brutal-black">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={clsx(
                                    "px-4 py-3 transition-colors",
                                    viewMode === 'grid' ? "bg-brutal-black text-white" : "hover:bg-brutal-gray-100"
                                )}
                            >
                                <LayoutGrid className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={clsx(
                                    "px-4 py-3 transition-colors",
                                    viewMode === 'list' ? "bg-brutal-black text-white" : "hover:bg-brutal-gray-100"
                                )}
                            >
                                <LayoutList className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Main Content View */}
            {clients.length > 0 ? (
                viewMode === 'grid' ? (
                    /* Grid View: uses auto-fill to add cards instead of stretching them */
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-6">
                        {clients.map((client) => (
                            <ClientCard
                                key={client.id}
                                client={client}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                onBudget={handleBudget}
                                onClick={setViewingClient}
                            />
                        ))}
                    </div>
                ) : (
                    /* List View: Spreadsheet / Table style */
                    <Card className="p-0 border-2 border-brutal-black shadow-[8px_8px_0_var(--color-brutal-black)] overflow-hidden bg-white" noHover>
                        <div className="overflow-x-auto">
                            <table className="brutal-table">
                                <thead>
                                    <tr>
                                        <th>Identificação</th>
                                        <th>Documento</th>
                                        <th>Tipo</th>
                                        <th>Contato principal</th>
                                        <th>Localidade</th>
                                        <th>Faturamento</th>
                                        <th>Status</th>
                                        <th className="text-right">Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {clients.map((client) => (
                                        <tr key={client.id} onClick={() => setViewingClient(client)} className="cursor-pointer">
                                            <td>
                                                <div className="font-extrabold text-brutal-black uppercase tracking-tight">
                                                    {client.type === 'pj' ? (client.nomeFantasia || client.name) : client.name}
                                                </div>
                                            </td>
                                            <td><span className="font-mono font-bold text-xs">{client.type === 'pf' ? client.cpf : client.cnpj}</span></td>
                                            <td>
                                                <Badge variant={client.type === 'pf' ? 'accent' : 'info'} className="text-[9px]">
                                                    {client.type === 'pf' ? 'PF' : 'PJ'}
                                                </Badge>
                                            </td>
                                            <td>
                                                <div className="flex flex-col">
                                                    <span className="font-bold">{client.phone}</span>
                                                    <span className="text-[10px] text-brutal-gray-400 font-bold">{client.email}</span>
                                                </div>
                                            </td>
                                            <td><span className="font-bold text-xs uppercase tracking-tighter">{client.neighborhood || '---'}, {client.city}</span></td>
                                            <td><span className="font-black text-emerald-600">{client.totalSpent.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span></td>
                                            <td>
                                                <Badge variant={client.status === 'ativo' ? 'success' : 'default'} className="!text-[8px] !py-0">
                                                    {client.status}
                                                </Badge>
                                            </td>
                                            <td className="text-right" onClick={(e) => e.stopPropagation()}>
                                                <div className="flex justify-end gap-1">
                                                    <Button variant="ghost" size="sm" onClick={() => handleEdit(client)} className="!p-1.5 border-0"><Pencil className="w-3.5 h-3.5" /></Button>
                                                    <Button variant="ghost" size="sm" onClick={() => handleBudget(client)} className="!p-1.5 border-0"><FileText className="w-3.5 h-3.5 text-emerald-500" /></Button>
                                                    <Button variant="ghost" size="sm" onClick={(e) => handleDelete(client.id, e)} className="!p-1.5 border-0"><Trash2 className="w-3.5 h-3.5 text-brutal-danger" /></Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                )
            ) : (
                /* Empty State */
                <div className="py-20 flex flex-col items-center text-center">
                    <div className="w-24 h-24 border-4 border-brutal-black bg-brutal-gray-100 flex items-center justify-center mb-6 shadow-[8px_8px_0_var(--color-brutal-black)]">
                        <Users className="w-12 h-12 text-brutal-gray-300" />
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">Sem Resultados de Inteligência</h3>
                    <p className="text-sm font-bold text-brutal-gray-400 uppercase tracking-widest max-w-md mx-auto mb-8">
                        Sua base de dados está limpa ou os filtros atuais não encontraram registros compatíveis.
                    </p>
                    <Button variant="primary" onClick={() => { setEditingClient(null); setShowForm(true); }} className="px-8 py-4">
                        Iniciar Novo Alistamento
                    </Button>
                </div>
            )}

            {/* Modals */}
            {showForm && (
                <ClientForm
                    client={editingClient}
                    onSave={handleSave}
                    onClose={() => { setShowForm(false); setEditingClient(null); }}
                />
            )}

            {viewingClient && (
                <ClientDetail
                    client={viewingClient}
                    onClose={() => setViewingClient(null)}
                    onEdit={handleEdit}
                />
            )}

            {deleteConfirm && (
                <DeleteConfirmationModal
                    title="ELIMINAR REGISTRO?"
                    description="ESTA OPERAÇÃO É IRREVERSÍVEL. O HISTÓRICO E OS DADOS ASSOCIADOS SERÃO DESTRUÍDOS DA BASE ATIVA."
                    onClose={() => setDeleteConfirm(null)}
                    onConfirm={confirmDelete}
                    confirmText="ELIMINAR"
                />
            )}
        </div>
    );
}
