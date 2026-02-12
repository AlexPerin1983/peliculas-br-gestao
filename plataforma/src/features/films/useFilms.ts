import { useState, useCallback, useEffect } from 'react';
import type { Film, FilmFormData } from './types';
import { mockFilms } from './mockData';

const STORAGE_KEY = 'peliculas_br_films';

export function useFilms() {
    // Inicializa com dados do localStorage ou use os mocks iniciais se for a primeira vez
    const [films, setFilms] = useState<Film[]>(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error("Erro ao carregar películas do localStorage", e);
                return mockFilms;
            }
        }
        return mockFilms;
    });

    const [searchTerm, setSearchTerm] = useState('');
    const [filterBrand, setFilterBrand] = useState<string>('all');
    const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'out_of_stock'>('all');

    // Persistindo
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(films));
    }, [films]);

    // Filtragem Avançada
    const filteredFilms = films.filter((film) => {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch =
            film.name.toLowerCase().includes(searchLower) ||
            film.brand.toLowerCase().includes(searchLower) ||
            film.category.toLowerCase().includes(searchLower);

        const matchesBrand = filterBrand === 'all' || film.brand === filterBrand;
        const matchesStatus = filterStatus === 'all' || film.status === filterStatus;

        return matchesSearch && matchesBrand && matchesStatus;
    });

    const addFilm = useCallback((data: FilmFormData) => {
        const newFilm: Film = {
            ...data,
            id: String(Date.now()),
            status: data.currentLength > 0 ? 'active' : 'out_of_stock',
            createdAt: new Date().toISOString().split('T')[0],
            updatedAt: new Date().toISOString().split('T')[0],
        };
        setFilms((prev) => [newFilm, ...prev]);
        return newFilm;
    }, []);

    const updateFilm = useCallback((id: string, data: Partial<FilmFormData>) => {
        setFilms((prev) =>
            prev.map((f) =>
                f.id === id
                    ? {
                        ...f,
                        ...data,
                        updatedAt: new Date().toISOString().split('T')[0],
                        // Auto-update status based on length if updated
                        status: (data.currentLength !== undefined ? (data.currentLength > 0 ? 'active' : 'out_of_stock') : f.status)
                    }
                    : f
            )
        );
    }, []);

    const deleteFilm = useCallback((id: string) => {
        setFilms((prev) => prev.filter((f) => f.id !== id));
    }, []);

    return {
        films: filteredFilms,
        allFilms: films,
        searchTerm,
        setSearchTerm,
        filterBrand,
        setFilterBrand,
        filterStatus,
        setFilterStatus,
        addFilm,
        updateFilm,
        deleteFilm,
    };
}
