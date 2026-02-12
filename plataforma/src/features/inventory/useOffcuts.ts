import { useState, useEffect } from 'react';
import type { Film } from '../films/types';

const OFFCUTS_STORAGE_KEY = 'peliculas_br_offcuts';

export interface Offcut {
    id: string;
    filmId: string;
    filmName: string; // Cache nome pra facilitar
    width: number; // em cm
    length: number; // em cm (ou metros, vamos padronizar na UI)
    createdAt: string;
    notes?: string;
    location?: string; // Ex: Caixa de Retalhos A
}

export function useOffcuts() {
    const [offcuts, setOffcuts] = useState<Offcut[]>(() => {
        const saved = localStorage.getItem(OFFCUTS_STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem(OFFCUTS_STORAGE_KEY, JSON.stringify(offcuts));
    }, [offcuts]);

    const addOffcut = (film: Film, width: number, length: number, notes?: string, location?: string) => {
        const newOffcut: Offcut = {
            id: `ret-${Date.now()}`,
            filmId: film.id,
            filmName: film.name,
            width,
            length,
            createdAt: new Date().toISOString(),
            notes,
            location
        };
        setOffcuts(prev => [newOffcut, ...prev]);
        return newOffcut;
    };

    const updateOffcut = (id: string, updates: Partial<Offcut>) => {
        setOffcuts(prev => prev.map(o => o.id === id ? { ...o, ...updates } : o));
    };

    const removeOffcut = (id: string) => {
        setOffcuts(prev => prev.filter(o => o.id !== id));
    };

    return {
        offcuts,
        addOffcut,
        updateOffcut,
        removeOffcut
    };
}
