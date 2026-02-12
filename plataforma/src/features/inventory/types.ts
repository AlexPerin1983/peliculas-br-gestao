import type { Film } from '../films/types';

export type TransactionType = 'in' | 'out' | 'adjustment' | 'loss';

export interface StockTransaction {
    id: string;
    filmId: string;
    type: TransactionType;
    quantity: number; // em metros lineares
    width: number; // largura do rolo em cm (para calcular m² se necessário)
    date: string;
    notes?: string;
    relatedClientId?: string; // opcional, para linkar com cliente no futuro
    relatedServiceId?: string; // opcional
}

export interface InventoryItem extends Film {
    minStockAlert: number; // Nível mínimo para alerta (em metros)
    lastMovementDate: string;
}

// Estatísticas Agregadas para Dashboard
export interface InventoryStats {
    totalLinearMeters: number;
    totalValue: number; // Baseado no Custo Metro
    lowStockCount: number;
}
