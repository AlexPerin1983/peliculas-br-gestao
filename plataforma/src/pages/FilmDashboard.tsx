import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useFilms } from '../features/films/useFilms';
import { useInventory } from '../features/inventory/useInventory';
import { useOffcuts } from '../features/inventory/useOffcuts';
import type { TransactionType } from '../features/inventory/types';

// Modais
import { TransactionModal } from '../features/inventory/TransactionModal';
import { AddOffcutModal } from '../features/inventory/AddOffcutModal';
import { QrLabelModal } from '../features/inventory/QrLabelModal';
import {
    ArrowLeft,
    TrendingUp,
    TrendingDown,
    Shield,
    User,
    MessageCircle,
    Activity,
    Info,
    Scissors,
    QrCode,
    History,
    AlertTriangle,
    Sun,
    MapPin,
    Box,
    Plus,
    X
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { format } from 'date-fns';
import clsx from 'clsx';

export default function FilmDashboard() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { films, updateFilm } = useFilms();
    const { getTransactionsByFilm, addTransaction } = useInventory();
    const { offcuts, addOffcut } = useOffcuts();

    // Estados dos Modais
    const [showTransaction, setShowTransaction] = useState(false);
    const [showAddOffcut, setShowAddOffcut] = useState(false);
    const [showLabel, setShowLabel] = useState(false);
    const [minWidth, setMinWidth] = useState('');
    const [minLength, setMinLength] = useState('');

    const film = films.find(f => f.id === id);
    const transactions = id ? getTransactionsByFilm(id) : [];

    // Filtro de Retalhos
    const allFilmOffcuts = offcuts.filter(o => o.filmId === id);
    const hasAnyOffcuts = allFilmOffcuts.length > 0;

    const filmOffcuts = allFilmOffcuts.filter(o => {
        const w = parseFloat(minWidth);
        const l = parseFloat(minLength);

        if (!isNaN(w) && o.width < w) return false;
        if (!isNaN(l) && o.length < l) return false;

        return true;
    });

    // Outras bobinas do mesmo modelo
    const otherRolls = films.filter(f =>
        f.name === film?.name &&
        f.brand === film?.brand &&
        f.id !== id
    );

    if (!film) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                <AlertTriangle className="w-16 h-16 text-amber-500 mb-4" />
                <h2 className="text-2xl font-black uppercase text-brutal-black">Material não encontrado</h2>
                <Button onClick={() => navigate('/peliculas')} className="mt-4">Voltar ao Catálogo</Button>
            </div>
        );
    }

    const totalIn = transactions.filter(t => t.type === 'in').reduce((sum, t) => sum + t.quantity, 0);
    const totalOut = transactions.filter(t => t.type === 'out').reduce((sum, t) => sum + t.quantity, 0);
    const stockPercentage = Math.min(100, (film.currentLength / (film.initialLength || 30)) * 100);

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            {/* Top Navigation */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <Button
                    variant="ghost"
                    onClick={() => navigate('/estoque')}
                    className="border-2 border-brutal-black hover:bg-brutal-gray-100 flex-none"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" /> Painel de Estoque
                </Button>

                <div className="flex flex-wrap gap-2">
                    <Button
                        onClick={() => setShowTransaction(true)}
                        className="bg-brutal-black text-white hover:bg-brutal-gray-900 shadow-[4px_4px_0_var(--color-brutal-accent)] border-none font-black uppercase text-xs"
                    >
                        <Activity className="w-4 h-4 mr-2 text-brutal-accent" /> Registrar Movimento
                    </Button>
                    <Button
                        onClick={() => setShowAddOffcut(true)}
                        className="bg-amber-400 text-brutal-black hover:bg-amber-500 border-2 border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)] font-black uppercase text-xs"
                    >
                        <Scissors className="w-4 h-4 mr-2" /> Declarar Sobra
                    </Button>
                </div>
            </div>

            {/* Main Header / Cover */}
            <div className="relative">
                <Card className="bg-white border-4 border-brutal-black shadow-[12px_12px_0_var(--color-brutal-black)] p-0 overflow-hidden" noHover>
                    <div className="flex flex-col md:flex-row divide-y-4 md:divide-y-0 md:divide-x-4 divide-brutal-black">
                        {/* Info Section */}
                        <div className="flex-1 p-8">
                            <div className="flex items-center gap-3 mb-4">
                                <Badge variant="default" className="bg-brutal-black text-white px-3 py-1 text-[10px] uppercase tracking-widest border-none">
                                    {film.category}
                                </Badge>
                                <span className="text-[10px] font-black text-brutal-gray-400 uppercase tracking-widest">ID: {film.id}</span>
                            </div>
                            <h1 className="text-5xl font-black uppercase tracking-tighter text-brutal-black leading-none mb-2">
                                {film.name}
                            </h1>
                            <p className="text-xl font-bold text-purple-600 uppercase tracking-tight mb-8">
                                {film.brand}
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                <div>
                                    <div className="text-[10px] font-black text-brutal-gray-400 uppercase tracking-widest mb-1">Localização</div>
                                    <div className="flex items-center gap-2 font-black text-brutal-black uppercase">
                                        <MapPin className="w-4 h-4 text-red-500" /> {film.location || 'Não definida'}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black text-brutal-gray-400 uppercase tracking-widest mb-1">Dimensões (LxC)</div>
                                    <div className="font-black text-brutal-black uppercase">
                                        {film.width}cm x {film.initialLength}m
                                    </div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black text-brutal-gray-400 uppercase tracking-widest mb-1">Cadastrado em</div>
                                    <div className="font-black text-brutal-black uppercase">{format(new Date(film.createdAt), "dd/MM/yyyy")}</div>
                                </div>
                            </div>
                        </div>

                        {/* Stock Status Circle */}
                        <div className="w-full md:w-80 bg-brutal-gray-50 flex flex-col items-center justify-center p-8 text-center border-t-4 md:border-t-0 border-brutal-black">
                            <div className="relative w-40 h-40 mb-4">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle
                                        cx="80" cy="80" r="70"
                                        fill="transparent"
                                        stroke="#E2E8F0"
                                        strokeWidth="16"
                                    />
                                    <circle
                                        cx="80" cy="80" r="70"
                                        fill="transparent"
                                        stroke={stockPercentage < 20 ? '#EF4444' : (stockPercentage < 50 ? '#F59E0B' : '#10B981')}
                                        strokeWidth="16"
                                        strokeDasharray={440}
                                        strokeDashoffset={440 - (440 * stockPercentage) / 100}
                                        strokeLinecap="round"
                                        className="transition-all duration-1000 ease-out"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-4xl font-black text-brutal-black leading-none">{film.currentLength}m</span>
                                    <span className="text-[10px] font-black text-brutal-gray-400 uppercase tracking-widest mt-1">Disponível</span>
                                </div>
                            </div>
                            <div className="text-[10px] font-black text-brutal-gray-400 uppercase tracking-widest mt-2">
                                Original: {film.initialLength || 30}m
                            </div>
                            {stockPercentage < 20 && (
                                <div className="mt-2 flex items-center gap-1 text-[10px] font-black text-red-600 uppercase animate-pulse">
                                    <AlertTriangle className="w-3 h-3" /> Estoque Crítico
                                </div>
                            )}
                        </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Stats and Info */}
                <div className="space-y-8">
                    {/* Performance Tech Card */}
                    <Card className="p-6 border-4 border-brutal-black shadow-[8px_8px_0_var(--color-brutal-black)]" noHover>
                        <h3 className="text-sm font-black text-brutal-black uppercase tracking-widest mb-6 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-amber-500" /> Ficha de Performance
                        </h3>
                        <div className="space-y-4">
                            {[
                                { label: 'Visibilidade (VLT)', val: `${film.visibleLightTransmission}%`, icon: Info },
                                { label: 'Rejeição Calor (IR)', val: `${film.irRejection}%`, icon: Sun, highlight: 'text-red-500' },
                                { label: 'Energia (TSER)', val: `${film.totalSolarEnergyRejected}%`, icon: Activity, highlight: 'text-amber-500' },
                                { label: 'Bloqueio UV', val: `${film.uvTransmission < 1 ? '>99%' : film.uvTransmission + '%'}`, icon: Shield, highlight: 'text-blue-500' },
                                { label: 'Espessura', val: `${film.thickness} mil`, icon: Scissors },
                                { label: 'C. Sombreamento', val: film.shadingCoefficient, icon: Info },
                            ].map((spec, i) => (
                                <div key={i} className="flex justify-between items-center p-3 bg-brutal-gray-50 border-2 border-brutal-black">
                                    <div className="flex items-center gap-2">
                                        <spec.icon className="w-4 h-4 text-brutal-gray-400" />
                                        <span className="text-[10px] font-black uppercase text-brutal-black">{spec.label}</span>
                                    </div>
                                    <span className={clsx("text-lg font-black", spec.highlight || "text-brutal-black")}>{spec.val}</span>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Efficiency Card */}
                    {filmOffcuts.length > 0 && (
                        <Card className="p-6 border-4 border-brutal-black shadow-[8px_8px_0_var(--color-amber-400)] bg-amber-50" noHover>
                            <h3 className="text-sm font-black text-brutal-black uppercase tracking-widest mb-4 flex items-center justify-between">
                                <span className="flex items-center gap-2">
                                    <Scissors className="w-4 h-4 text-amber-600" /> Saúde do Estoque
                                </span>
                                <Badge className="bg-amber-400 text-brutal-black border-none font-black">ECONOMIA ATIVA</Badge>
                            </h3>
                            <div className="p-4 bg-white border-2 border-brutal-black">
                                <p className="text-xs font-bold text-brutal-gray-400 uppercase mb-2">Este rolo possui:</p>
                                <div className="text-2xl font-black text-brutal-black leading-tight">
                                    {filmOffcuts.length} <span className="text-xs">retalhos disponíveis</span>
                                </div>
                                <p className="text-[9px] font-black text-amber-700 uppercase mt-2">
                                    Dica: Priorize o uso dos retalhos antes de novos cortes!
                                </p>
                            </div>
                        </Card>
                    )}

                    {/* Warranty Card */}
                    <Card className="p-6 border-4 border-brutal-black shadow-[8px_8px_0_var(--color-brutal-black)] bg-blue-50" noHover>
                        <h3 className="text-sm font-black text-brutal-black uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Shield className="w-4 h-4 text-blue-600" /> Garantia Certificada
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-white border-2 border-brutal-black text-center">
                                <div className="text-[9px] font-black text-brutal-gray-400 uppercase mb-1">Fábrica</div>
                                <div className="text-xl font-black text-brutal-black">{film.manufacturerWarranty} <span className="text-[10px]">Anos</span></div>
                            </div>
                            <div className="p-3 bg-white border-2 border-brutal-black text-center">
                                <div className="text-[9px] font-black text-brutal-gray-400 uppercase mb-1">Serviço</div>
                                <div className="text-xl font-black text-brutal-black">{film.serviceWarranty} <span className="text-[10px]">Anos</span></div>
                            </div>
                        </div>
                    </Card>

                    {/* Supplier Card */}
                    <Card className="p-6 border-4 border-brutal-black shadow-[8px_8px_0_var(--color-brutal-black)] bg-purple-50" noHover>
                        <h3 className="text-sm font-black text-brutal-black uppercase tracking-widest mb-6 flex items-center gap-2">
                            <User className="w-4 h-4 text-purple-600" /> Dados do Fornecedor
                        </h3>
                        {film.supplierName ? (
                            <div className="space-y-4">
                                <div className="p-4 bg-white border-2 border-brutal-black">
                                    <div className="text-[10px] font-black text-brutal-gray-400 uppercase tracking-widest mb-1">Representante</div>
                                    <div className="font-black text-brutal-black uppercase text-lg">{film.supplierName}</div>
                                </div>
                                <Button
                                    className="w-full bg-emerald-500 text-white font-black hover:bg-emerald-600 border-2 border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)]"
                                    onClick={() => {
                                        if (!film.supplierPhone) return;
                                        const message = encodeURIComponent(
                                            `Olá! Gostaria de solicitar a reposição do material:\n\n` +
                                            `*Produto:* ${film.name} (${film.brand})\n` +
                                            `*Categoria:* ${film.category}\n` +
                                            `*Quantidade atual em estoque:* ${film.currentLength}m\n\n` +
                                            `Por favor, me informe o prazo e valor para um novo rolo.`
                                        );
                                        const phone = film.supplierPhone.replace(/\D/g, '');
                                        window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
                                    }}
                                >
                                    <MessageCircle className="w-5 h-5 mr-2" />
                                    {film.supplierPhone || 'CONTATO WHATSAPP'}
                                </Button>
                            </div>
                        ) : (
                            <div className="text-center py-4 border-2 border-dashed border-purple-200">
                                <p className="text-[10px] font-black uppercase text-purple-400 italic">Nenhum fornecedor vinculado</p>
                            </div>
                        )}
                    </Card>
                </div>

                {/* Right Column: History and Offcuts */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Activity Tabs */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-4">
                        <div className="flex-1 p-4 bg-white border-2 border-brutal-black flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-brutal-gray-100 border-2 border-brutal-black">
                                    <History className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-xs font-black uppercase">Extrato de Movimentação</h4>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase">Histórico Geral do ID</p>
                                </div>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            className="border-2 border-brutal-black p-6 font-black uppercase text-xs hover:bg-brutal-gray-50 h-auto sm:w-64"
                            onClick={() => setShowLabel(true)}
                        >
                            <QrCode className="w-5 h-5 mr-3" /> Imprimir Etiqueta QR
                        </Button>
                    </div>

                    {/* Transactions Table */}
                    <Card className="p-0 border-4 border-brutal-black shadow-[8px_8px_0_var(--color-brutal-black)] bg-white overflow-hidden" noHover>
                        <div className="px-6 py-4 border-b-4 border-brutal-black bg-brutal-black text-white flex justify-between items-center">
                            <h3 className="text-sm font-black uppercase tracking-widest">Últimas Movimentações</h3>
                            <div className="flex gap-4 text-[10px] font-bold">
                                <span className="text-emerald-400">Total Entrada: {totalIn}m</span>
                                <span className="text-red-400">Total Saída: {totalOut}m</span>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-brutal-gray-50 border-b-2 border-brutal-black">
                                    <tr>
                                        <th className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-brutal-gray-500">Data</th>
                                        <th className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-brutal-gray-500">Tipo</th>
                                        <th className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-brutal-gray-500">Qtd</th>
                                        <th className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-brutal-gray-500">Observação</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y-2 divide-brutal-gray-100">
                                    {transactions.length > 0 ? (
                                        transactions.map((t) => (
                                            <tr key={t.id} className="hover:bg-brutal-gray-50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col">
                                                        <span className="text-xs font-black text-brutal-black">{format(new Date(t.date), "dd/MM/yyyy")}</span>
                                                        <span className="text-[9px] font-bold text-gray-400 uppercase">{format(new Date(t.date), "HH:mm")}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className={clsx(
                                                        "inline-flex items-center gap-1.5 px-2 py-1 border-2 text-[10px] font-black uppercase",
                                                        t.type === 'in' ? "bg-emerald-50 border-emerald-500 text-emerald-700" : "bg-red-50 border-red-500 text-red-700"
                                                    )}>
                                                        {t.type === 'in' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                                        {t.type === 'in' ? 'Entrada' : (t.type === 'out' ? 'Saída' : 'Perda')}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 font-black text-sm">
                                                    <span className={t.type === 'in' ? "text-emerald-600" : "text-red-600"}>
                                                        {t.type === 'in' ? '+' : '-'}{t.quantity}m
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <p className="text-xs font-bold text-gray-500 truncate max-w-xs">{t.notes || '---'}</p>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-12 text-center text-[10px] font-black uppercase text-gray-300">
                                                Nenhuma movimentação para este material.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    {/* Section: Offcuts for this film */}
                    {hasAnyOffcuts && (
                        <div>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                <div className="flex items-center gap-2">
                                    <Scissors className="w-5 h-5 text-brutal-black" />
                                    <h3 className="text-sm font-black uppercase tracking-widest">Retalhos Disponíveis ({filmOffcuts.length})</h3>
                                </div>

                                {/* Filtro de Medidas (Compacto) */}
                                <div className="flex items-center gap-2 bg-amber-50 border-2 border-brutal-black p-1.5 shadow-[2px_2px_0_var(--color-brutal-black)]">
                                    <div className="p-1 bg-brutal-black text-white">
                                        <Plus className="w-3 h-3 rotate-45" />
                                    </div>
                                    <div className="flex items-center gap-2 h-7">
                                        <input
                                            type="number"
                                            value={minWidth}
                                            onChange={(e) => setMinWidth(e.target.value)}
                                            placeholder="LARGUR."
                                            className="w-16 h-full bg-white border-2 border-brutal-black px-1.5 text-[10px] font-black uppercase focus:outline-none"
                                        />
                                        <span className="text-[10px] font-black">X</span>
                                        <input
                                            type="number"
                                            value={minLength}
                                            onChange={(e) => setMinLength(e.target.value)}
                                            placeholder="COMPR."
                                            className="w-16 h-full bg-white border-2 border-brutal-black px-1.5 text-[10px] font-black uppercase focus:outline-none"
                                        />
                                        {(minWidth || minLength) && (
                                            <button
                                                onClick={() => { setMinWidth(''); setMinLength(''); }}
                                                className="text-red-500 hover:text-red-700 transition-colors"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {filmOffcuts.length > 0 ? (
                                    filmOffcuts.map(offcut => (
                                        <div key={offcut.id} className="p-4 bg-amber-50 border-2 border-brutal-black shadow-[4px_4px_0_var(--color-brutal-black)] flex justify-between items-center group hover:bg-white transition-all">
                                            <div>
                                                <div className="text-lg font-black text-brutal-black">{offcut.width} x {offcut.length} cm</div>
                                                <div className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                                                    <MapPin className="w-3 h-3 text-red-400" /> {offcut.location || 'Sem localização'}
                                                </div>
                                            </div>
                                            <Badge variant="default" className="text-[10px] bg-white border-2 border-brutal-black font-black">
                                                RETALHO #{offcut.id.substring(0, 4)}
                                            </Badge>
                                        </div>
                                    ))
                                ) : (
                                    <div className="col-span-full py-8 border-2 border-dashed border-amber-200 text-center rounded-lg bg-amber-50/50">
                                        <p className="text-[10px] font-black uppercase text-amber-600">Nenhum pedaço compatível com as medidas informadas.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Section: Other Rolls of the same material */}
                    {otherRolls.length > 0 && (
                        <div className="mt-8">
                            <div className="flex items-center gap-2 mb-4">
                                <Box className="w-5 h-5 text-indigo-600" />
                                <h3 className="text-sm font-black uppercase tracking-widest">Outras Bobinas deste Material ({otherRolls.length})</h3>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {otherRolls.map(roll => (
                                    <Link
                                        key={roll.id}
                                        to={`/estoque/pelicula/${roll.id}`}
                                        className="p-4 bg-indigo-50 border-2 border-indigo-200 hover:border-indigo-600 hover:bg-white transition-all shadow-[4px_4px_0_rgba(79,70,229,0.1)] flex justify-between items-center group"
                                    >
                                        <div>
                                            <div className="text-xs font-black text-indigo-900 uppercase">{roll.location || 'Sem Localização'}</div>
                                            <div className="text-lg font-black text-indigo-600">{roll.currentLength}m <span className="text-[10px] text-indigo-400">restantes</span></div>
                                        </div>
                                        <ArrowLeft className="w-4 h-4 text-indigo-300 group-hover:text-indigo-600 rotate-180 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            {/* SENIOR MODALS LAYER */}
            {showTransaction && (
                <TransactionModal
                    film={film}
                    onClose={() => setShowTransaction(false)}
                    onConfirm={(type: TransactionType, qty: number, notes: string) => {
                        addTransaction(film.id, type, qty, notes);
                        const newLen = type === 'in' ? film.currentLength + qty : film.currentLength - qty;
                        updateFilm(film.id, { currentLength: Math.max(0, newLen) });
                        setShowTransaction(false);
                    }}
                />
            )}

            {showAddOffcut && (
                <AddOffcutModal
                    fixedFilm={film}
                    onClose={() => setShowAddOffcut(false)}
                    onSave={(f, w, l, n, loc) => {
                        addOffcut(f, w, l, n, loc);
                        setShowAddOffcut(false);
                    }}
                />
            )}

            {showLabel && (
                <QrLabelModal
                    film={film}
                    onClose={() => setShowLabel(false)}
                />
            )}
        </div>
    );
}
