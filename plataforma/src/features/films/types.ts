export type FilmStatus = 'active' | 'inactive' | 'out_of_stock';

export interface FilmFormData {
    // Identificação
    name: string; // Nome do modelo
    brand: string; // Marca ou Distribuidor
    category: string; // Categoria (ex: Automotiva, Arquitetônica, Segurança)

    // Dados Técnicos
    uvTransmission: number; // % Transmissão UV (geralmente < 1%)
    irRejection: number; // % Rejeição Infravermelho
    visibleLightTransmission: number; // % Transmissão Luz Visível (VLT)
    shadingCoefficient: number; // Coeficiente de Sombreamento
    totalSolarEnergyRejected: number; // TSER
    totalSolarEnergyAbsorbed?: number; // TSEA (opcional)
    thickness: number; // Espessura em milimetros ou milésimos

    // Garantia (em anos)
    manufacturerWarranty: number;
    serviceWarranty: number;

    // Valores (R$)
    linearMeterPrice: number; // Custo metro linear
    laborPrice: number; // Custo mão de obra estimado/padrão
    sellingPrice: number; // Preço de venda final (sugerido)

    // Estoque
    width: number; // Largura do rolo (cm)
    initialLength: number; // Comprimento original do rolo (m)
    currentLength: number; // Comprimento atual no estoque (m)

    // Fornecedor
    supplierName?: string;
    supplierPhone?: string;

    // Localização Física
    location?: string; // Ex: Prateleira A, Rack 2
}

export interface Film extends FilmFormData {
    id: string;
    status: FilmStatus;
    createdAt: string;
    updatedAt: string;
}
