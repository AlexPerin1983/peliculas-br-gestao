import type { Film } from './types';

export const mockFilms: Film[] = [
    {
        id: 'film-1',
        name: 'Nano Ceramic 05',
        brand: 'SolarGard',
        category: 'Automotiva',

        uvTransmission: 1, // 1%
        irRejection: 90, // 90%
        visibleLightTransmission: 5, // 5%
        shadingCoefficient: 0.45,
        totalSolarEnergyRejected: 65, // 65%
        thickness: 1.5, // 1.5 mil

        manufacturerWarranty: 10,
        serviceWarranty: 3,

        linearMeterPrice: 120.00,
        laborPrice: 150.00,
        sellingPrice: 350.00,

        width: 60, // 60 inches / 1.52m
        initialLength: 30,
        currentLength: 20, // metros
        supplierName: 'Distribuidora SolarGard',
        supplierPhone: '11999999999',

        status: 'active',
        createdAt: '2023-11-20',
        updatedAt: '2023-12-15',
    },
    {
        id: 'film-2',
        name: 'Safety Security 4mil',
        brand: '3M',
        category: 'Segurança',

        uvTransmission: 1,
        irRejection: 25,
        visibleLightTransmission: 88,
        shadingCoefficient: 0.88,
        totalSolarEnergyRejected: 18,
        thickness: 4.0,

        manufacturerWarranty: 5,
        serviceWarranty: 2,

        linearMeterPrice: 85.00,
        laborPrice: 180.00,
        sellingPrice: 320.00,

        width: 60,
        initialLength: 15,
        currentLength: 5, // baixo estoque
        supplierName: 'Representante 3M',
        supplierPhone: '21988888888',

        status: 'active',
        createdAt: '2023-09-10',
        updatedAt: '2023-10-05',
    },
    {
        id: 'film-3',
        name: 'Carbon Professional 35',
        brand: 'Llumar',
        category: 'Arquitetônica',

        uvTransmission: 1,
        irRejection: 55,
        visibleLightTransmission: 35,
        shadingCoefficient: 0.62,
        totalSolarEnergyRejected: 48,
        thickness: 1.5,

        manufacturerWarranty: 7,
        serviceWarranty: 5,

        linearMeterPrice: 95.00,
        laborPrice: 140.00,
        sellingPrice: 300.00,

        width: 72, // 1.83m
        initialLength: 30,
        currentLength: 0, // zerado
        supplierName: 'Llumar BR',
        supplierPhone: '31977777777',

        status: 'out_of_stock',
        createdAt: '2023-10-01',
        updatedAt: '2023-12-18',
    },
];
