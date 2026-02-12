export type ClientType = 'pf' | 'pj';

export type ClientStatus = 'ativo' | 'inativo';

export interface Client {
    id: string;
    type: ClientType;
    status: ClientStatus;
    createdAt: string;
    updatedAt: string;

    // Pessoa Física
    name: string;
    cpf?: string;

    // Pessoa Jurídica
    razaoSocial?: string;
    nomeFantasia?: string;
    cnpj?: string;
    inscricaoEstadual?: string;

    // Contato
    phone: string;
    whatsapp?: string;
    email?: string;

    // Endereço
    cep?: string;
    street?: string;
    number?: string;
    complement?: string;
    neighborhood?: string;
    city?: string;
    state?: string;

    // Observações
    notes?: string;

    // Métricas
    totalBudgets: number;
    totalServices: number;
    totalSpent: number;
}

export interface ClientFormData {
    type: ClientType;
    name: string;
    cpf?: string;
    razaoSocial?: string;
    nomeFantasia?: string;
    cnpj?: string;
    inscricaoEstadual?: string;
    phone: string;
    whatsapp?: string;
    email?: string;
    cep?: string;
    street?: string;
    number?: string;
    complement?: string;
    neighborhood?: string;
    city?: string;
    state?: string;
    notes?: string;
}
