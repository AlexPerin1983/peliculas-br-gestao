import { useState, useCallback, useEffect } from 'react';
import type { StockTransaction, TransactionType } from './types';
import { mockTransactions } from './mockData';

const MOVEMENTS_STORAGE_KEY = 'peliculas_br_inventory_movements';

export function useInventory() {

    // Lista de todas as transações (entradas/saídas)
    const [transactions, setTransactions] = useState<StockTransaction[]>(() => {
        const saved = localStorage.getItem(MOVEMENTS_STORAGE_KEY);
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error("Erro ao carregar movimentações de estoque", e);
                return mockTransactions;
            }
        }
        return mockTransactions;
    });

    // Salvar no localStorage sempre que mudar
    useEffect(() => {
        localStorage.setItem(MOVEMENTS_STORAGE_KEY, JSON.stringify(transactions));
    }, [transactions]);

    // Adiciona uma nova movimentação
    const addTransaction = useCallback((
        filmId: string,
        type: TransactionType,
        quantity: number,
        notes: string = '',
        width: number = 152
    ) => {
        const newTransaction: StockTransaction = {
            id: String(Date.now()),
            filmId,
            type,
            quantity,
            width,
            date: new Date().toISOString(),
            notes
        };

        setTransactions(prev => [newTransaction, ...prev]);
        return newTransaction;
    }, []);

    const getTransactionsByFilm = useCallback((filmId: string) => {
        return transactions.filter(t => t.filmId === filmId);
    }, [transactions]);

    return {
        transactions,
        addTransaction,
        getTransactionsByFilm,
    };
}
