export default function Home() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
            <p className="text-gray-500">
                Bem-vindo ao Sistema Películas BR. Selecione um módulo no menu para começar.
            </p>

            {/* Quick Stats or Shortcuts here */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Orçamentos Pendentes</h3>
                    <p className="mt-2 text-3xl font-semibold text-gray-900">12</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Serviços Agendados</h3>
                    <p className="mt-2 text-3xl font-semibold text-gray-900">5</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Estoque Baixo</h3>
                    <p className="mt-2 text-3xl font-semibold text-red-600">3 Itens</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Faturamento Mês</h3>
                    <p className="mt-2 text-3xl font-semibold text-green-600">R$ 15k</p>
                </div>
            </div>
        </div>
    );
}
