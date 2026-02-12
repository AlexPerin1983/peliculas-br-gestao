import type { StockTransaction } from './types';

export const mockTransactions: StockTransaction[] = [
    {
        id: 'tx-1',
        filmId: 'film-1', // SolarGard
        type: 'in',
        quantity: 30, // entrou 30m
        width: 152,
        date: '2023-11-20',
        notes: 'Compra inicial',
    },
    {
        id: 'tx-2',
        filmId: 'film-1',
        type: 'out',
        quantity: 5, // saiu 5m
        width: 152,
        date: '2023-11-25',
        notes: 'Aplicação Cliente João',
        relatedClientId: 'client-1'
    },
    {
        id: 'tx-3',
        filmId: 'film-2', // 3M
        type: 'in',
        quantity: 15,
        width: 152,
        date: '2023-09-10',
        notes: 'Compra Fornecedor X'
    },
    {
        id: 'tx-4',
        filmId: 'film-2',
        type: 'out',
        quantity: 8,
        width: 152,
        date: '2023-10-01',
        notes: 'Aplicação Condomínio Solar'
    },
    {
        id: 'tx-5',
        filmId: 'film-2',
        type: 'loss',
        quantity: 2, // perdeu 2m
        width: 152,
        date: '2023-10-02',
        notes: 'Perda corte errado Instalação'
    }
];
