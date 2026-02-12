import { PackageOpen, DollarSign, AlertTriangle, TrendingUp, Layers } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import clsx from 'clsx';

interface InventoryStatsProps {
    totalMeters: number;
    totalValue: number;
    lowStockCount: number;
    totalRolls: number;
}

export function InventoryStats({ totalMeters, totalValue, lowStockCount, totalRolls }: InventoryStatsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
            {/* Total Meters Card */}
            <Card className="p-6 bg-brutal-black text-white border-none shadow-[8px_8px_0_var(--color-brutal-accent)]" noHover>
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-white/10 rounded">
                        <PackageOpen className="w-6 h-6 text-brutal-accent" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Total em Metros</span>
                </div>
                <div className="flex items-end justify-between">
                    <div className="text-4xl font-black">
                        {totalMeters.toFixed(1)}
                        <span className="text-lg opacity-50">m</span>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className="text-[10px] font-black uppercase text-brutal-accent flex items-center gap-1">
                            <Layers className="w-3 h-3" /> {totalRolls} Bobinas
                        </span>
                    </div>
                </div>
                <div className="w-full bg-white/10 h-1 mt-2">
                    <div className="bg-brutal-accent h-1" style={{ width: '75%' }}></div>
                </div>
            </Card>

            {/* Inventory Value Card */}
            <Card className="p-6 border-2 border-brutal-black bg-emerald-50 shadow-[8px_8px_0_var(--color-emerald-600)]" noHover>
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-emerald-100 border-2 border-emerald-200 rounded">
                        <DollarSign className="w-6 h-6 text-emerald-600" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-800">Valor em Estoque</span>
                </div>
                <div className="text-4xl font-black text-emerald-900 mb-1">
                    <span className="text-lg opacity-50 mr-1">R$</span>
                    {totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                </div>
                <div className="text-xs font-bold text-emerald-700 mt-1 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> Custo Base
                </div>
            </Card>

            {/* Attention Points Card */}
            <Card className={clsx(
                "p-6 border-2 shadow-[8px_8px_0_var(--color-red-600)]",
                lowStockCount > 0 ? "bg-red-50 border-red-200" : "bg-white border-brutal-black"
            )} noHover>
                <div className="flex justify-between items-start mb-4">
                    <div className={clsx("p-2 rounded border-2", lowStockCount > 0 ? "bg-red-100 border-red-200" : "bg-gray-100 border-gray-200")}>
                        <AlertTriangle className={clsx("w-6 h-6", lowStockCount > 0 ? "text-red-500" : "text-gray-400")} />
                    </div>
                    <span className={clsx("text-[10px] font-black uppercase tracking-widest", lowStockCount > 0 ? "text-red-800" : "text-gray-400")}>Pontos de Atenção</span>
                </div>
                <div className={clsx("text-4xl font-black mb-1", lowStockCount > 0 ? "text-red-600" : "text-gray-300")}>
                    {lowStockCount}
                </div>
                <div className={clsx("text-xs font-bold mt-1", lowStockCount > 0 ? "text-red-700" : "text-gray-400")}>
                    Itens abaixo do mínimo
                </div>
            </Card>
        </div>
    );
}
