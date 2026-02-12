import { Box, Scissors } from 'lucide-react';
import { Badge } from '../../../components/ui/Badge';
import clsx from 'clsx';

interface InventoryTabsProps {
    activeTab: 'films' | 'offcuts';
    setActiveTab: (tab: 'films' | 'offcuts') => void;
    offcutsCount: number;
}

export function InventoryTabs({ activeTab, setActiveTab, offcutsCount }: InventoryTabsProps) {
    return (
        <div className="flex gap-4 border-b-2 border-brutal-black pb-0 mt-4">
            <button
                onClick={() => setActiveTab('films')}
                className={clsx(
                    "px-6 py-3 font-black uppercase tracking-tight text-sm border-t-2 border-x-2 border-brutal-black -mb-[2px] z-10 transition-all",
                    activeTab === 'films' ? "bg-white translate-y-0" : "bg-brutal-gray-100 text-gray-500 translate-y-1 hover:bg-brutal-gray-50"
                )}
            >
                <div className="flex items-center gap-2">
                    <Box className="w-4 h-4" />
                    Bobinas (Rolos)
                </div>
            </button>
            <button
                onClick={() => setActiveTab('offcuts')}
                className={clsx(
                    "px-6 py-3 font-black uppercase tracking-tight text-sm border-t-2 border-x-2 border-brutal-black -mb-[2px] z-10 transition-all",
                    activeTab === 'offcuts' ? "bg-amber-400 text-brutal-black translate-y-0 border-b-white" : "bg-brutal-gray-100 text-gray-500 translate-y-1 hover:bg-brutal-gray-50"
                )}
            >
                <div className="flex items-center gap-2">
                    <Scissors className="w-4 h-4" />
                    Retalhos (Sobras)
                    <Badge variant="default" className="ml-1 h-5 px-1.5 bg-white border-brutal-black text-brutal-black text-[9px]">
                        {offcutsCount}
                    </Badge>
                </div>
            </button>
        </div>
    );
}
