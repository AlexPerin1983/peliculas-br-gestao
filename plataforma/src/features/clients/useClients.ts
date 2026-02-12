import { useState, useCallback, useEffect } from 'react';
import type { Client, ClientFormData } from './types';
import { mockClients } from './mockData';

const STORAGE_KEY = 'peliculas_br_clients';

export function useClients() {
    // Inicializa o estado com dados do localStorage ou mock se estiver vazio
    const [clients, setClients] = useState<Client[]>(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error("Erro ao carregar clientes do localStorage", e);
                return mockClients;
            }
        }
        return mockClients;
    });

    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState<'all' | 'pf' | 'pj'>('all');
    const [filterStatus, setFilterStatus] = useState<'all' | 'ativo' | 'inativo'>('all');

    // Persiste os dados sempre que a lista de clientes mudar
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
    }, [clients]);

    const filteredClients = clients.filter((client) => {
        const matchesSearch =
            client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            client.phone.includes(searchTerm) ||
            client.cpf?.includes(searchTerm) ||
            client.cnpj?.includes(searchTerm) ||
            client.nomeFantasia?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesType = filterType === 'all' || client.type === filterType;
        const matchesStatus = filterStatus === 'all' || client.status === filterStatus;

        return matchesSearch && matchesType && matchesStatus;
    });

    const addClient = useCallback((data: ClientFormData) => {
        const newClient: Client = {
            ...data,
            id: String(Date.now()),
            status: 'ativo',
            createdAt: new Date().toISOString().split('T')[0],
            updatedAt: new Date().toISOString().split('T')[0],
            totalBudgets: 0,
            totalServices: 0,
            totalSpent: 0,
        };
        setClients((prev) => [newClient, ...prev]);
        return newClient;
    }, []);

    const updateClient = useCallback((id: string, data: Partial<ClientFormData>) => {
        setClients((prev) =>
            prev.map((c) =>
                c.id === id
                    ? { ...c, ...data, updatedAt: new Date().toISOString().split('T')[0] }
                    : c
            )
        );
    }, []);

    const deleteClient = useCallback((id: string) => {
        setClients((prev) => prev.filter((c) => c.id !== id));
    }, []);

    const getClientById = useCallback(
        (id: string) => clients.find((c) => c.id === id),
        [clients]
    );

    return {
        clients: filteredClients,
        allClients: clients,
        searchTerm,
        setSearchTerm,
        filterType,
        setFilterType,
        filterStatus,
        setFilterStatus,
        addClient,
        updateClient,
        deleteClient,
        getClientById,
    };
}
