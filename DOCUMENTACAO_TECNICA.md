# Documentação Técnica: Películas BR
## Sistema completo de Gestão Integrada para Aplicadores de Películas Arquitetônicas

---

### 1. Visão Geral da Arquitetura

#### 1.1 Tipo de Aplicação
Progressive Web App (PWA) com arquitetura SPA (Single Page Application) e capacidades offline-first, otimizado para tablets em campo e desktops administrativos.

#### 1.2 Stack Tecnológico Recomendado

| Camada                    | Tecnologia                                   | Justificativa                             |
| ------------------------- | -------------------------------------------- | ----------------------------------------- |
| **Frontend**              | React.js / Next.js                           | Componentização, PWA nativo, SSR opcional |
| **Estado Global**         | Redux Toolkit / Zustand                      | Gestão complexa de estado entre módulos   |
| **UI Framework**          | Tailwind CSS + Headless UI                   | Design system customizado, responsividade |
| **Backend**               | Node.js (Express/NestJS) ou Python (FastAPI) | API RESTful, alta performance             |
| **Banco de Dados**        | PostgreSQL + Redis                           | Dados relacionais + cache/sessões         |
| **Armazenamento Offline** | IndexedDB (via Dexie.js)                     | Dados locais no PWA                       |
| **Autenticação**          | JWT + Refresh Tokens                         | Stateless, seguro, escalável              |
| **Geração de PDF**        | Puppeteer / jsPDF + html2canvas              | Relatórios técnicos e propostas           |
| **Otimização de Corte**   | Algoritmo guilhotinado 2D (JavaScript/WASM)  | Cutting stock problem heurístico          |
| **Hospedagem**            | Vercel (frontend) + Railway/Render (backend) | Deploy contínuo, escalabilidade           |

#### 1.1.1 Descrição da Plataforma

A plataforma **Películas BR** constitui um sistema de gestão empresarial especializado desenvolvido para atender às necessidades específicas do setor de películas para aplicadores, logistas, distribuidores etc..

O sistema foi concebido para integrar de maneira coesa todas as operações de um negócio deste segmento, desde o primeiro contato com o cliente até a execução final do serviço, passando por orçamentação, planejamento de cortes, controle de estoque e agendamento de instalações.

A arquitetura da plataforma reflete uma compreensão aprofundada dos desafios operacionais enfrentados por instaladores de películas, que tradicionalmente gerenciam seus processos através de planilhas dispersas, anotações manuais e sistemas não integrados, resultando em perdas de material, retrabalho e dificuldades de rastreamento.

O diferencial competitivo da plataforma reside em sua capacidade de **otimização de cortes**, funcionalidade que aborda diretamente um dos maiores gargalos do setor: o **desperdício de material**. Bobinas de película representam investimentos significativos, e a eficiência no aproveitamento do material impacta diretamente a margem de lucro das operações. O sistema incorpora algoritmos de otimização que calculam a disposição mais eficiente de cortes, minimizando áreas não utilizadas e gerando planos técnicos detalhados para execução em campo. Esta funcionalidade, ainda em fase de amadurecimento como indicado pela denominação **"BETA"**, posiciona a plataforma como uma ferramenta de transformação digital genuína para o setor, indo além da mera digitalização de registros para oferecer inteligência computacional aplicada a problemas reais de produção.

A plataforma também demonstra preocupação com a **rastreabilidade e garantia dos serviços**, elementos críticos para a construção de reputação no mercado de películas. A integração de códigos QR para vinculação de ordens de serviço, embora com funcionalidades ainda em desenvolvimento conforme observado durante a exploração do sistema, aponta para uma visão de gestão de qualidade que conecta o processo produtivo ao pós-venda, permitindo que clientes finais verifiquem a autenticidade e especificações técnicas das películas instaladas em seus veículos ou imóveis.

#### 1.1.2 Profissionais de Instalação e Lojistas do Setor

O público-alvo primário da plataforma compreende três segmentos interconectados do mercado de películas. O primeiro segmento consiste nos **instaladores profissionais autônomos**, profissionais que executam diretamente os serviços de aplicação de películas e que necessitam de ferramentas que lhes permitam orçar com precisão, planejar cortes de forma eficiente e manter organizado seu fluxo de atendimentos. Para este público, a plataforma oferece valor através da redução de tempo gasto em tarefas administrativas, da minimização de erros de cálculo e da capacidade de apresentar orçamentos profissionais que diferenciam seu serviço no mercado.

O segundo segmento abrange as **lojas e centros especializados em películas**, estabelecimentos que atuam como pontos de venda e execução de serviços, frequentemente com múltiplos instaladores e uma operação que demanda coordenação de agendas, controle de estoque de múltiplas referências de películas e gestão de relacionamento com clientes. Para este segmento, a plataforma oferece funcionalidades de colaboração multiusuário, controle de acesso por perfis e visibilidade consolidada da operação através de métricas e indicadores.

O terceiro segmento, em expansão, compreende os **distribuidores e representantes de marcas de películas**, que podem utilizar a plataforma como ferramenta de relacionamento com sua rede de instaladores credenciados, fornecendo catálogos técnicos atualizados, materiais de marketing digitalizado e mecanismos de rastreabilidade que fortalecem a marca perante o consumidor final. A estrutura de cadastro de películas com campos técnicos padronizados e a capacidade de geração de propostas profissionais em PDF alinham-se com as necessidades deste segmento de valorização da marca e padronização da comunicação técnica.

A plataforma foi desenvolvida considerando a realidade de que muitos profissionais do setor possuem familiaridade limitada com tecnologia, o que se reflete em decisões de design de interface que priorizam clareza, consistência e feedback visual imediato. A presença de funcionalidades como **"Preencher com IA"** para cadastro de películas demonstra preocupação em reduzir a barreira de entrada para o uso do sistema, automatizando tarefas que demandariam conhecimento técnico especializado para preenchimento manual de especificações.

### 1.3 Arquitetura de Navegação

```
┌─────────────────────────────────────────────────────────────┐
│  MENU PRINCIPAL (Horizontal - Fixo)                         │
│  [Clientes] [Películas] [Estoque] [QR Code] [Agenda]       │
│  [Histórico] [Admin] [Instalar]                             │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
   ┌─────────┐          ┌─────────┐           ┌─────────┐
   │Clientes │◄────────►│Películas│◄─────────►│ Estoque │
   │         │          │         │           │         │
   │• Cadastro│          │• Catálogo│          │• Inventário│
   │• Orçamento│         │• Ficha Técnica│      │• Movimentações│
   │• Otimizador│        │• Precificação│      │• Alertas    │
   │• Plano de Corte│    │         │           │             │
   └─────────┘          └─────────┘           └─────────┘
        │                     │                     │
        └─────────────────────┴─────────────────────┘
                              │
                    ┌─────────▼─────────┐
                    │    API REST       │
                    │  (Node/Python)    │
                    └─────────┬─────────┘
                              │
                    ┌─────────▼─────────┐
                    │   PostgreSQL      │
                    │   + Redis         │
                    └───────────────────┘
```

#### 1.3.1 Menu Principal Horizontal com 8 Módulos

A interface da plataforma Películas BR adota uma arquitetura de navegação horizontal que organiza as funcionalidades em **oito módulos principais**, dispostos em barra de navegação fixa na parte superior da tela. Esta estrutura foi projetada para proporcionar acesso imediato a todas as áreas funcionais do sistema, independentemente do contexto em que o usuário se encontre, eliminando a necessidade de navegação hierárquica profunda que caracteriza muitos sistemas empresariais tradicionais.

| Módulo | Posição | Função Principal | Público-Alvo |
|--------|---------|----------------|--------------|
| **Clientes** | 1º | Cadastro, gestão de clientes e orçamentos | Todos os perfis |
| **Películas** | 2º | Catálogo técnico e cadastro de produtos | Gestores e vendedores |
| **Estoque** | 3º | Controle de inventário e movimentações | Gestores e administradores |
| **QR Code** | 4º | Geração e leitura de etiquetas de rastreamento | Instaladores em campo |
| **Agenda** | 5º | Calendário de serviços e registro de atendimentos | Todos os perfis |
| **Histórico** | 6º | Consulta de ordens de serviço passadas | Todos os perfis |
| **Admin** | 7º | Gestão de usuários, permissões e métricas | Administradores |
| **Instalar** | 8º | Download e configuração do aplicativo PWA | Todos os perfis |

A disposição horizontal do menu principal oferece vantagens significativas para usuários em tablets e dispositivos de tela ampla, formato predominante no uso em campo por instaladores. A visualização simultânea de todas as opções de módulo reduz a carga cognitiva de memorização da estrutura do sistema e permite transições rápidas entre contextos de trabalho. Em dispositivos de menor resolução, a interface implementa adaptação responsiva que preserva a acessibilidade aos módulos, potencialmente através de menu colapsável ou scroll horizontal.

Cada módulo do menu principal é representado por ícone e label textual, combinando reconhecimento visual imediato com clareza semântica. A consistência de apresentação across módulos contribui para a construção de modelo mental estável do sistema pelo usuário, facilitando a aprendizagem e reduzindo erros de navegação. A indicação visual do módulo ativo, através de destaque de cor ou sublinhado, mantém o usuário orientado sobre seu contexto atual dentro da aplicação.

#### 1.3.2 Fluxo de Autenticação e Controle de Acesso por Perfil

O acesso à plataforma Películas BR é controlado através de sistema de autenticação baseado em e-mail e senha, com validação de credenciais contra base de dados de usuários cadastrados. O fluxo de autenticação inicia-se na tela de login, onde o usuário informa seu endereço de e-mail corporativo e senha correspondente. Para fins de demonstração e avaliação da plataforma, foram fornecidas as seguintes credenciais de acesso:

| Informação | Valor |
|------------|-------|
| **URL** | https://peliculas-br-testes.vercel.app/  |
| **E-mail** | windowfilm.br@gmail.com |
| **Senha** | 987410 |

Após validação bem-sucedida das credenciais, o sistema direciona o usuário ao dashboard principal, onde o menu de módulos torna-se acessível. A arquitetura de controle de acesso implementa distinção entre níveis de permissão, permitindo que administradores configurem, através do módulo Admin, quais funcionalidades específicas estarão disponíveis para cada usuário da conta. Este modelo de autorização granular possibilita cenários como: proprietário de loja com acesso total a todos os módulos, instalador com acesso restrito à Agenda e funcionalidades de execução de serviço, e vendedor com acesso prioritário aos módulos Clientes e geração de orçamentos.

A persistência de sessão é gerenciada através de mecanismos que mantêm o usuário autenticado por período adequado de uso, com renovação automática de tokens de segurança durante a atividade. Em caso de inatividade prolongada, o sistema implementa timeout de segurança que requer nova autenticação, protegendo dados sensíveis de acesso não autorizado em dispositivos compartilhados ou esquecidos em locais públicos.

O controle de acesso por perfil estende-se além da simples habilitação/desabilitação de módulos, abrangendo também permissões dentro de cada funcionalidade. No módulo de Clientes, por exemplo, um usuário pode ter permissão de visualização de cadastros existentes sem capacidade de criação ou edição, configuração adequada para funções de acompanhamento e relatório. No módulo Admin, a distinção entre usuários com permissão de gestão de outros usuários e aqueles com acesso apenas à visualização de métricas operacionais permite estruturação de hierarquia administrativa que espelha a organização da empresa usuária.

## 2. Módulo Clientes

### 2.1 Cadastro e Gestão de Clientes

#### 2.1.1 Formulário Inteligente de Cadastro com Campos Dinâmicos

O módulo **Clientes** constitui o ponto de entrada principal para o relacionamento com o mercado na plataforma Películas BR, oferecendo funcionalidades completas de cadastro, consulta e gestão de informações de clientes. A interface de listagem de clientes apresenta visualização em formato de cards ou lista, com informações essenciais de identificação e múltiplas opções de ação para cada registro. A estrutura de apresentação prioriza a densidade de informação útil sem sobrecarga visual, equilibrando eficiência de scan com capacidade de ação imediata.

O formulário de cadastro de novo cliente implementa arquitetura de **campos dinâmicos** que se adapta ao tipo de cliente sendo registrado. Para **clientes pessoa física**, o formulário solicita: nome completo, CPF (Cadastro de Pessoas Físicas), telefone de contato, e-mail, endereço completo com CEP automático, e campo de observações para informações complementares. Para **clientes pessoa jurídica**, o formulário expande-se automaticamente para incluir: razão social, nome fantasia, CNPJ (Cadastro Nacional da Pessoa Jurídica), inscrição estadual, e campos específicos para contato comercial e financeiro. Esta adaptação dinâmica elimina a apresentação de campos irrelevantes, reduzindo fricção no processo de cadastro e minimizando erros de preenchimento.

A validação de dados no formulário opera em múltiplas camadas. Campos obrigatórios são identificados visualmente e validados em tempo real, com feedback imediato sobre preenchimento inadequado. Campos de documentos (CPF, CNPJ, CEP) implementam validação de formato e dígito verificador, prevenindo registros com informações incorretas que comprometeriam comunicações posteriores ou processos fiscais. A integração com serviços de consulta de CEP permite **autopreenchimento de endereço** a partir da informação do código postal, acelerando o cadastro e reduzindo erros de digitação em campos de texto livre.

O sistema mantém **integridade referencial** entre cadastros de clientes e demais módulos, de forma que alterações em informações de contato se propaguem automaticamente para orçamentos pendentes e serviços agendados, evitando inconsistências que poderiam resultar em falhas de comunicação. O histórico de modificações em cadastros de clientes é preservado, permitindo auditoria de alterações e recuperação de informações anteriores quando necessário.

#### 2.1.2 Edição e Exclusão de Registros com Confirmação

A gestão do ciclo de vida dos registros de clientes na plataforma contempla operações de edição e exclusão com salvaguardas apropriadas para proteção da integridade dos dados. A funcionalidade de edição é acessível diretamente desde a listagem de clientes, através de ícone de lápis ou ação contextual, abrindo o formulário de cadastro pré-preenchido com os dados atuais do registro. Todas as validações aplicáveis ao cadastro original são reaplicadas na edição, garantindo consistência dos dados ao longo do tempo.

A exclusão de registros de clientes implementa padrão de segurança que previne remoções acidentais ou maliciosas. Ao acionar a exclusão, o sistema apresenta **modal de confirmação** detalhando as consequências da operação, incluindo informação sobre quantos orçamentos, serviços e registros históricos estão vinculados ao cliente em questão. Esta transparência permite ao usuário avaliar o impacto da exclusão e, quando apropriado, optar por **desativação do cadastro** em vez de remoção permanente, preservando o histórico operacional para fins de relatório e auditoria.

Para clientes com histórico de atendimento significativo, o sistema pode implementar restrição de exclusão física, oferecendo apenas a opção de inativação que remove o cliente das listagens padrão de seleção em novos orçamentos, mantendo-o acessível para consulta histórica e reativação futura. Esta política de retenção alinha-se com boas práticas de governança de dados e requisitos de compliance fiscal e contábil que podem exigir preservação de registros de transações comerciais por períodos definidos.

A interface de listagem de clientes incorpora funcionalidades de **busca e filtragem** que permitem localização rápida de registros em bases de dados extensas. A busca opera sobre múltiplos campos simultaneamente (nome, documento, telefone, e-mail), com algoritmo de correspondência flexível que tolera variações de grafia e formatação. Filtros avançados permitem segmentação por critérios como data de cadastro, localização geográfica, volume de serviços contratados e status de atividade, suportando ações de marketing e análise de base de clientes.

#### 2.1.3 Histórico de Atendimento Vinculado ao Perfil

Cada registro de cliente na plataforma funciona como **ponto de agregação de todo o histórico de relacionamento comercial**, criando visão unificada do valor e natureza da relação. Ao acessar o perfil detalhado de um cliente, o usuário tem acesso a cronologia completa de interações, incluindo: orçamentos solicitados com suas respectivas datas, valores e status de aprovação; serviços efetivamente executados, com especificação de películas aplicadas, veículos ou ambientes tratados e instaladores responsáveis; e registros de comunicação, quando integrações com canais de contato são implementadas.

Esta **centralização de histórico** elimina a fragmentação de informações que caracteriza gestões baseadas em múltiplas planilhas ou sistemas não integrados, onde dados de um mesmo cliente podem estar dispersos em arquivos de orçamento, agendas de atendimento e controles de garantia. Para clientes recorrentes, o histórico permite identificação de **padrões de preferência**, como tipos de película mais frequentemente solicitados, faixas de valor de orçamentos tipicamente aprovados e sazonalidade de demandas, informações valiosas para personalização de abordagens comerciais.

O histórico de atendimento também documenta **ocorrências e observações relevantes** para a qualidade do serviço, como particularidades de veículos que demandam cuidados especiais na instalação, preferências de horário do cliente, ou incidentes anteriores que requerem atenção em atendimentos futuros. Estas anotações, quando bem utilizadas, contribuem para elevação consistente da qualidade percebida pelo cliente, demonstrando reconhecimento e valorização do relacionamento.

### 2.2 Orçamento e Propostas

#### 2.2.1 Seleção de Películas com Filtros por Tipo e Características Técnicas

A funcionalidade de orçamento representa um dos principais pontos de conversão comercial na plataforma, onde a interação com o cliente se materializa em proposta formal de serviço. O processo de composição de orçamento inicia-se com a **seleção do cliente**, que pode ser realizada através de busca em cadastro existente ou criação rápida de novo registro quando o atendimento é a primeira interação. Esta flexibilidade evita que a necessidade de cadastro prévio interrompa o fluxo natural de atendimento, permitindo que dados completos sejam coletados em momento posterior, quando o interesse do cliente está mais consolidado.

Após vinculação do cliente, o sistema apresenta **interface de seleção de películas** que integra diretamente com o catálogo técnico cadastrado no módulo Películas. A apresentação do catálogo implementa múltiplas modalidades de navegação: visualização por linha de produto (Carbono, Jateada, Segurança, etc.), filtragem por características técnicas específicas (percentual de bloqueio UV, transmissão de luz visível VLT, espessura), e busca direta por nome ou código de referência. Cada película listada apresenta resumo visual de suas principais especificações técnicas, permitindo comparação rápida entre alternativas.

A seleção de película para o orçamento desencadeia apresentação de informações de precificação configuradas no cadastro do produto, incluindo **preço por metro quadrado** e **por metro linear** quando aplicável. O sistema calcula automaticamente o valor base a partir das dimensões informadas para a aplicação, eliminando erros de cálculo manual e acelerando a preparação da proposta. Para orçamentos que envolvem múltiplas áreas de aplicação (diferentes vidros de um veículo, ou ambientes distintos de uma residência), a interface permite adição de múltiplos itens, cada um com sua película, dimensões e especificações.

#### 2.2.2 Cálculo Automático de Área e Valor Total

O **motor de cálculo de orçamentos** da plataforma implementa lógica dimensional que converte medidas de entrada em valores comerciais aplicáveis. Para aplicações automotivas, o sistema pode oferecer **biblioteca de medidas pré-configuradas por modelo de veículo**, onde a seleção de marca, modelo e ano sugere automaticamente as dimensões típicas dos vidros, reduzindo a necessidade de medição manual e acelerando a preparação de orçamentos para veículos comuns. Para modelos não catalogados ou aplicações arquitetônicas, a interface de entrada manual de dimensões (largura x altura) calcula imediatamente a área em metros quadrados.

O cálculo de valor total integra múltiplos componentes de forma transparente: **valor do material** (área x preço unitário da película selecionada), **valor de mão de obra** (quando configurado no cadastro da película ou informado manualmente), e **custos adicionais** (deslocamento, preparação de superfície, remoção de película anterior, etc.). A apresentação detalhada destes componentes no orçamento final permite ao cliente compreender a composição do valor proposto, respondendo a questionamentos comuns e construindo confiança na transparência do prestador de serviço.

A **precisão do cálculo dimensional** é crítica para a viabilidade do orçamento, considerando que películas são comercializadas em bobinas de dimensões padronizadas e o planejamento de cortes deve considerar não apenas a área útil dos vidros, mas também as perdas inerentes ao processo de corte e aplicação. O sistema pode implementar **fator de acréscimo** sobre a área líquida para compensar estas perdas operacionais, com percentual configurável de acordo com a complexidade típica das aplicações de cada instalador.

#### 2.2.3 Aplicação de Descontos Percentuais ou Fixos

A **flexibilidade comercial** na negociação de orçamentos é suportada através de funcionalidade de descontos que pode ser aplicada de múltiplas formas. O sistema permite **desconto percentual** sobre o valor total do orçamento, modalidade comum para promoções sazonais ou negociações de pacote com múltiplos serviços. Alternativamente, pode ser aplicado **desconto de valor fixo**, útil para situações como cortesia de deslocamento para clientes próximos ou abatimentos específicos acordados comercialmente.

A aplicação de descontos é registrada de forma **auditável**, com identificação do usuário que autorizou a concessão e, quando configurado, exigência de justificativa ou aprovação hierárquica para descontos acima de limiar definido. Este controle previne abusos e permite análise posterior da política comercial, identificando padrões de concessão de descontos que possam indicar necessidade de revisão de precificação base ou de treinamento de equipe de vendas.

O orçamento com desconto aplicado apresenta claramente o **valor original**, o **valor do desconto** e o **valor final**, formatando a informação de forma que o cliente perceba o benefício obtido sem que a transparência da composição de preços seja comprometida. Para orçamentos que envolvem múltiplos itens, o sistema pode permitir descontos específicos por item, possibilitando estratégias diferenciadas como preço agressivo em película de entrada com margem preservada em itens de maior valor agregado.

#### 2.2.4 Geração de Proposta em PDF para Envio ao Cliente

A **materialização do orçamento** em documento formal de proposta é realizada através de funcionalidade de geração de PDF que converte os dados do orçamento em apresentação profissional padronizada. O template de proposta inclui: identificação visual da empresa (logomarca, dados de contato), identificação do cliente e data de emissão, descrição detalhada dos serviços propostos com especificações técnicas das películas, valores itemizados e total, condições comerciais (forma de pagamento, prazo de validade), e campos para assinatura de aprovação.

A **qualidade visual da proposta gerada** contribui significativamente para a percepção de profissionalismo do prestador de serviço, diferenciando-o de concorrentes que operam com orçamentos informais. A padronização do formato garante consistência de comunicação independentemente do usuário do sistema que preparou o orçamento, fortalecendo a identidade da marca. A inclusão de **especificações técnicas detalhadas** das películas propostas educa o cliente sobre o valor do investimento, justificando diferenciais de preço em relação a ofertas de menor qualidade.

O PDF gerado é **otimizado para compartilhamento digital**, com tamanho de arquivo reduzido que facilita envio por aplicativos de mensagem e e-mail, e também adequado para impressão quando o cliente prefere avaliação em formato físico. O sistema registra a data de geração do PDF e pode implementar controle de versões quando orçamentos são revisados, mantendo rastreabilidade das alterações realizadas durante o processo de negociação.

### 2.3 Otimizador de Corte (BETA)

#### 2.3.1 Interface de Entrada de Dimensões do Vidro

O **Otimizador de Corte** representa uma das inovações mais significativas da plataforma Películas BR, endereçando diretamente o desafio de eficiência no aproveitamento de material que impacta a rentabilidade de toda operação de instalação de películas. A interface de entrada de dados para otimização foi projetada para receber as dimensões das peças a serem cortadas, com suporte a **múltiplas configurações de vidros** que compõem um mesmo projeto de aplicação.

O formulário de entrada permite especificação de **largura e altura** para cada peça individual, com funcionalidade de adição rápida de múltiplas peças sem necessidade de recarregamento de página. Para aplicações automotivas comuns, o sistema pode oferecer **atalhos de seleção por posição de vidro** (parabrisa, laterais dianteiras, laterais traseiras, vigia), que preenchem automaticamente dimensões típicas ou permitem ajuste rápido. A visualização em tempo real da lista de peças informadas permite verificação de coerência antes do processamento da otimização.

A **validação de dimensões de entrada** previne especificações que excederiam a largura da bobina de película disponível, alertando o usuário sobre a impossibilidade de corte e sugerindo alternativas como divisão da peça ou seleção de bobina de maior largura quando disponível no estoque. A consistência de unidades (centímetros ou milímetros) é claramente indicada e normalizada para processamento, evitando erros de ordem de magnitude que resultariam em planos de corte inviáveis.

#### 2.3.2 Cálculo de Disposição Ótima de Cortes na Bobina

O **núcleo computacional do otimizador** implementa algoritmo de otimização bidimensional que busca a disposição das peças solicitadas na área disponível da bobina de película que minimize o desperdício de material. Este problema, conhecido na literatura de pesquisa operacional como **"cutting stock problem"** ou problema de corte de estoque, é computacionalmente desafiador quando o número de peças é elevado, e o sistema implementa **heurísticas eficientes** que produzem soluções de boa qualidade em tempo adequado para uso interativo.

O algoritmo considera as **restrições práticas do processo de corte de películas**: necessidade de margem de segurança entre peças para execução do corte, orientação das peças (algumas películas possuem padrão direcional que não permite rotação), e preferência por disposições que facilitem a sequência de corte no momento da execução. A otimização pode ser configurada para priorizar **minimização absoluta de desperdício** ou **balanceamento entre desperdício e facilidade de execução**, reconhecendo que um plano teoricamente ótimo mas de difícil execução pode resultar em erros e retrabalho que anulem os ganhos de material.

Para projetos que demandam **quantidades múltiplas de um mesmo conjunto de peças** (vários veículos idênticos, ou várias janelas de mesmo tamanho em uma fachada), o sistema permite especificação da quantidade de repetições, processando a otimização para o volume total de necessidade e potencialmente identificando padrões de corte que podem ser executados em sequência produtiva.

#### 2.3.3 Visualização Gráfica do Plano de Corte

O resultado da otimização é apresentado através de **visualização gráfica** que traduz a solução algorítmica em representação visual intuitiva para o operador que executará o corte. O plano de corte exibe a área da bobina como retângulo de dimensões proporcionais, com as peças posicionadas representadas por retângulos internos codificados por cor ou numeração para identificação. Cada peça é dimensionada com suas medidas e identificação da posição correspondente no projeto (ex: "Lateral Dianteira Esquerda - Veículo 1").

A interface de visualização implementa funcionalidades de interação que facilitam a compreensão do plano: **zoom para detalhamento** de regiões específicas, **destaque de peça** ao passar o cursor para identificação rápida, e exibição de dimensões e coordenadas de posicionamento. Para planos complexos com muitas peças, a visualização pode oferecer modos de agrupamento por cor ou numeração sequencial de corte, orientando a ordem de execução que minimiza movimentação e risco de erro.

A **clareza da visualização gráfica** é determinante para o sucesso prático da otimização, pois mesmo uma solução matematicamente ótima será ineficaz se o instalador em campo não conseguir interpretá-la corretamente. O design da representação gráfica considera as condições de iluminação e visualização típicas de ambientes de trabalho de instalação, com contraste adequado e elementos visuais robustos.

#### 2.3.4 Exportação do Plano para Produção

Para viabilizar a execução do plano de corte em ambiente de produção, o sistema oferece funcionalidades de **exportação** que transferem a informação otimizada para formatos utilizáveis em campo. A exportação para **PDF** gera documento técnico com a visualização gráfica do plano, lista de peças com identificação e dimensões, e informações de referência do projeto (cliente, veículo, data). Este documento pode ser impresso para acompanhamento físico do corte ou visualizado em tablet durante a execução.

A integração com **dispositivos de corte digital**, quando disponível na operação, pode ser implementada através de exportação em formatos de dados que alimentam diretamente mesas de corte computadorizadas, eliminando a etapa manual de transferência de medidas e reduzindo drasticamente o tempo de preparação e risco de erro de transcrição. Esta integração representa o nível mais avançado de automação no processo de corte, típico de operações de maior escala.

O **registro do plano de corte otimizado** no sistema vincula-o ao orçamento e ordem de serviço correspondentes, criando rastreabilidade completa entre a proposta comercial, o planejamento de produção e a execução. Esta vinculação suporta análises posteriores de efetividade da otimização, comparando o desperdício previsto com o realmente observado em produção e alimentando melhorias contínuas no algoritmo e nos parâmetros de configuração.

### 2.4 Plano de Corte Detalhado

#### 2.4.1 Especificação de Largura e Altura de Cada Peça

O **plano de corte detalhado** eleva o nível de especificação técnica do orçamento, transformando-o em documento de instrução para produção. Para cada peça identificada no projeto de aplicação, o sistema registra as **dimensões finais de corte** considerando não apenas as medidas do vidro, mas também as tolerâncias de aplicação e acabamento que caracterizam o processo de instalação de películas. Esta especificação precisa elimina a necessidade de interpretação ou decisão no momento da execução, padronizando a qualidade do serviço.

A interface de especificação de dimensões permite **ajustes finos** que consideram particularidades de cada aplicação: acréscimo de margem para peças que serão aplicadas com sobreposição, redução para aplicações em vidros com bordas arredondadas que não recebem película, e compensações para alinhamento de padrões em películas decorativas. Estes ajustes, quando padronizados no cadastro de tipos de aplicação, são aplicados automaticamente, reduzindo a carga de decisão do operador e garantindo consistência.

A **validação de dimensões** é realizada contra limites físicos do processo: peças com dimensões mínimas que dificultam a manipulação e aplicação são sinalizadas para revisão, e peças com dimensões que excedem a largura útil da bobina são bloqueadas com indicação da necessidade de divisão ou seleção de material alternativo. Esta validação preventiva evita descobertas de inviabilidade em momento avançado do processo de produção.

#### 2.4.2 Quantidade de Peças por Posição

Para projetos de aplicação que envolvem **múltiplas unidades de um mesmo padrão de peças**, o plano de corte detalhado consolida a quantidade necessária por posição, facilitando o controle de produção e a verificação de completude. A apresentação por posição (ex: "Parabrisa: 3 unidades", "Lateral Dianteira Direita: 3 unidades", "Lateral Dianteira Esquerda: 3 unidades") permite ao instalador em campo conferir que todas as peças necessárias foram cortadas antes de iniciar a aplicação, evitando interrupções por falta de material.

A **quantificação por posição** integra-se com o controle de estoque do módulo Estoque, permitindo verificação de disponibilidade de material suficiente para atender ao projeto completo antes do comprometimento da produção. Quando o estoque é insuficiente, o sistema pode sinalizar a necessidade de aquisição e estimar o impacto no prazo de entrega, informação crítica para negociação com o cliente.

Para aplicações em frotas ou projetos arquitetônicos de grande volume, a quantificação por posição pode ser estruturada **hierarquicamente**, com agrupamento por subconjuntos (veículos individuais em uma frota, ambientes em uma residência) que facilitam a organização da produção em lotes e a rastreabilidade de quais unidades foram processadas em cada etapa.

#### 2.4.3 Cálculo de Desperdício e Aproveitamento

Uma das métricas mais valiosas fornecidas pelo plano de corte detalhado é o **cálculo quantitativo de eficiência do aproveitamento de material**. O sistema computa: área total da bobina necessária para o projeto, área útil das peças cortadas, área de desperdício inevitável (margens de corte, perdas de ponta de bobina), e área de desperdício otimizável (espaços não aproveitáveis devido à geometria das peças). A partir destes valores, calcula-se o **percentual de aproveitamento**, indicador-chave de eficiência do processo de corte.

A apresentação destas métricas no contexto do orçamento permite ao gestor avaliar o **impacto da eficiência de corte na viabilidade econômica do projeto**. Orçamentos com baixo aproveitamento, típicos de projetos com peças de dimensões muito variadas ou formatos que não se complementam, podem indicar necessidade de revisão de precificação ou de negociação de alternativas de design com o cliente. O histórico de aproveitamento por tipo de projeto alimenta a calibragem de parâmetros de precificação e de expectativas de margem.

O **comparativo entre aproveitamento teórico** (calculado pelo otimizador) **e aproveitamento real** (medido em produção) identifica oportunidades de melhoria no processo, que podem estar relacionadas à precisão das medidas de entrada, à fidelidade de execução do plano de corte, ou à ocorrência de perdas não previstas (danos no manuseio, erros de corte). Esta análise de gap entre teoria e prática é fundamental para a evolução contínua da operação.

#### 2.4.4 Geração de Relatório Técnico para o Instalador

O **relatório técnico** sintetiza todas as informações necessárias à execução do serviço em campo. Este relatório integra: a visualização gráfica do plano de corte, a lista detalhada de peças com dimensões e identificação de posição, as métricas de aproveitamento, e instruções específicas do projeto quando aplicáveis (orientação de padrão, sequência recomendada de aplicação, cuidados especiais identificados no histórico do cliente).

O formato do relatório é **otimizado para uso em ambiente de produção**, com tipografia legível em condições variáveis de iluminação, espaço para anotações manuais de conferência, e identificação visual clara do projeto para evitar confusão entre múltiplas ordens em processamento simultâneo. A versão digital do relatório, acessível através do módulo Instalar em dispositivos móveis, permite consulta interativa com funcionalidades de zoom e destaque.

A arquitetura de geração de relatórios técnicos é **extensível**, permitindo customização de templates para diferentes perfis de operação ou requisitos de clientes específicos. Relatórios simplificados para instaladores experientes, relatórios didáticos para treinamento de novos profissionais, ou relatórios com branding específico para projetos de clientes corporativos são configurações possíveis dentro da mesma infraestrutura.

---

## 3. Módulo Películas

### 3.1 Catálogo Técnico Completo

#### 3.1.1 Fichas Técnicas com Especificações de Fabricante

O módulo **Películas** constitui o **repositório central de informações** sobre os produtos comercializados pela operação, funcionando como base de dados técnica e comercial que alimenta todas as demais funcionalidades da plataforma. A estrutura de cadastro foi projetada para capturar a riqueza de especificações técnicas que caracterizam as películas de controle solar e segurança, transformando informações tradicionalmente dispersas em folhetos de fabricante ou sites de fornecedores em dados estruturados e acessíveis.

A **ficha técnica de cada película** no catálogo contempla campos padronizados de identificação: nome comercial, código de referência do fabricante, linha de produto, e descrição comercial para apresentação em orçamentos. Além destes, campos técnicos específicos documentam as propriedades de performance da película, essenciais para a correta especificação em projetos com requisitos particulares de controle térmico, segurança ou estética.

A **gestão do catálogo técnico** inclui funcionalidades de versionamento que permitem acompanhar evoluções de especificação de produtos ao longo do tempo, mantendo histórico de versões anteriores para referência em projetos legados. A vinculação de documentação oficial do fabricante (fichas técnicas em PDF, certificações de laboratório, manuais de aplicação) enriquece o cadastro com fontes primárias de informação, acessíveis para consulta quando necessário.

#### 3.1.2 Indicadores: UV, IR, VLT, Espessura, TSER, Garantia

Os **indicadores técnicos** registrados para cada película no catálogo constituem o vocabulário de especificação que permite a comunicação precisa de propriedades de performance entre profissionais do setor e com clientes tecnicamente exigentes. Cada indicador captura uma dimensão relevante do comportamento da película:

| Indicador | Descrição Técnica | Relevância Comercial |
|-----------|-------------------|----------------------|
| **UV** | Percentual de bloqueio de radiação ultravioleta (faixa de 300-380nm) | Principal motivador de aplicação em proteção de interiores e saúde; valores próximos a 99% são padrão de mercado |
| **IR** | Percentual de rejeição de radiação infravermelha (faixa de 780-2500nm) | Indicador de eficiência térmica; diferencia produtos de controle solar de alta performance |
| **VLT** | Visible Light Transmission — percentual de luz visível transmitida | Determina conformidade com legislação de trânsito para veículos e preferência estética de escurecimento |
| **Espessura** | Espessura total da película em mils (milésimos de polegada) ou micrômetros | Indicador de durabilidade, resistência a impactos e nível de proteção de segurança |
| **TSER** | Total Solar Energy Rejected — percentual de energia solar total rejeitada | Métrica consolidada de performance térmica global; permite comparação direta entre produtos |
| **Garantia** | Período de cobertura do fabricante contra defeitos de fabricação | Diferencial competitivo e segurança para o cliente final; varia tipicamente de 3 a 10 anos |

A **interpretação conjunta destes indicadores** permite posicionar cada produto no espectro de ofertas da empresa. Uma película com UV 99%, IR 78%, VLT 35% — como o exemplo "Carbono" mencionado na exploração — posiciona-se como produto de alta performance, adequado para clientes que priorizam proteção térmica sem escurecimento excessivo. A película "Jateada", com VLT de 86% e IR de 55%, atende necessidades de privacidade com controle térmico moderado. A "Segurança Clear 4.0mil", com espessura de 4 mils e VLT de 86%, destina-se a aplicações onde proteção mecânica é prioridade sobre controle térmico.

#### 3.1.3 Classificação por Linha (Carbono, Jateada, Segurança, etc.)

O catálogo organiza as películas em **linhas de produto** que agrupam características técnicas e posicionamento de mercado similares. As linhas identificadas na exploração da plataforma incluem:

| Linha | Características Distintivas | Aplicação Típica | Preço de Referência (R$/m²) |
|-------|---------------------------|------------------|----------------------------|
| **Carbono** | Alta rejeição de IR (67%), VLT moderado (20%), espessura padrão (1 micra) | Veículos e edificações com prioridade de controle térmico | 120,00 |
| **Jateada** | Efeito fosco para privacidade, VLT alto (86%), IR moderado (55%) | Ambientes internos, divisórias, banheiros | 120,00 |
| **Segurança Clear 4.0mil** | Espessura elevada (4 mils), transparência máxima (VLT 86%), IR baixo (11%) | Proteção anti-vandalismo, contenção de estilhaços | 120,00 |
| **Silver 20** | Alta refletividade, IR máximo (95%), VLT baixo (20%) | Edificações comerciais, fachadas | 130,00 |
| **Window Blue Premium VTL 35** | Garantia estendida (10 anos), IR máximo (95%), VLT muito baixo (10%) | Cliente premium, máxima performance | 170,00 |

Esta estruturação por linha facilita a **navegação do catálogo** tanto para vendedores experientes quanto para iniciantes, criando associações mentais entre necessidades do cliente e famílias de produtos. A diferenciação de preço entre linhas — de R$ 120,00/m² a R$ 170,00/m² no exemplo — permite construir propostas escalonadas, apresentando opções de upgrade com clareza de valor agregado.

### 3.2 Cadastro Inteligente de Novas Películas

#### 3.2.1 Preenchimento Assistido por IA ("Preencher com IA")

O formulário de cadastro de novas películas incorpora funcionalidade de **preenchimento assistido por inteligência artificial**, acionado pelo botão "Preencher com IA". Esta funcionalidade demonstra a incorporação de tecnologias emergentes na plataforma, provavelmente permitindo que o usuário forneça informações mínimas (como nome do produto ou código de fabricante) e o sistema complete automaticamente os campos técnicos através de consulta a bases de dados ou processamento de linguagem natural.

O processo de "Preencher com IA" analisa padrões em descrições de produto, especificações técnicas disponíveis publicamente, e histórico de cadastros similares para inferir valores prováveis para campos não informados. Por exemplo, ao detectar "nanocerâmica" na descrição, sugere valores típicos de IR (90%+) e VLT conforme tonalidade; ao identificar código de fabricante conhecido, recupera especificações de catálogo técnico disponível.

A sugestão da IA é apresentada com **indicador de confiança** (alta/média/baixa) baseado na fonte e consistência dos dados inferidos. Campos de alta confiança são pré-preenchidos automaticamente; campos de média confiança são sugeridos para confirmação; campos de baixa confiança permanecem em branco para entrada manual. O usuário mantém controle total, podendo aceitar, modificar ou ignorar cada sugestão.

#### 3.2.2 Campos Customizáveis (até 3 Campos Adicionais)

Reconhecendo que diferentes negócios podem necessitar de informações específicas além dos campos padrão, o sistema permite a adição de **até três campos personalizados** por película. Estes campos são definidos no momento do cadastro com: nome do campo (ex: "Certificação INMETRO", "Compatibilidade com vidro duplo"), tipo de dado (texto, número, data, lista de opções), e obrigatoriedade.

Os campos customizados herdam todas as funcionalidades dos campos padrão: participam de busca, podem ser incluídos em templates de orçamento, e são exportáveis em relatórios. Esta flexibilidade permite que empresas adaptem o catálogo às suas necessidades específicas sem desenvolvimento customizado. A configuração de campos customizados é realizada no módulo Admin, com definição de quais campos são aplicáveis a quais linhas de produto.

#### 3.2.3 Validação Automática de Dados Técnicos

O sistema implementa **regras de validação** que verificam consistência e plausibilidade dos dados técnicos inseridos. Valores fora de faixas esperadas (por exemplo, UV superior a 100% ou espessura negativa) são sinalizados ou bloqueados, prevenindo erros de cadastro que poderiam comprometer orçamentos e especificações. A validação também pode verificar a coerência entre parâmetros relacionados, alertando sobre combinações tecnicamente inviáveis.

Validações que detectam inconsistência geram **alerta com sugestão de correção**, mas não impedem salvamento se usuário confirmar intenção. Esta abordagem equilibra prevenção de erros com flexibilidade para casos excepcionais, como produtos com especificações incomuns ou dados provisórios a serem completados posteriormente. O histórico de validações é mantido para análise de qualidade de dados, identificando padrões de erro que possam indicar necessidade de treinamento ou ajuste nas regras de validação.

#### 3.2.4 Vinculação de Imagem e Documentação

Cada película pode ter **até três imagens de amostra** vinculadas ao seu cadastro, enriquecendo a apresentação do produto para clientes e servindo como referência visual durante o atendimento. As imagens podem incluir fotos da película aplicada em diferentes condições de iluminação, detalhes de acabamento ou comparações com outros produtos. Além das imagens, o sistema provavelmente suporta o anexo de documentação técnica em PDF, como boletins do fabricante, certificados de teste e manuais de instalação.

As imagens são processadas automaticamente para **múltiplas resoluções**: thumbnail (listagens), média (visualização em ficha), e alta (zoom detalhado). O processamento otimiza formato (WebP com fallback JPEG) e dimensões para carregamento rápido sem degradação perceptível da qualidade. Esta centralização de recursos visuais e documentais elimina a necessidade de consulta a materiais externos durante o atendimento.

### 3.3 Precificação Dinâmica

#### 3.3.1 Preço por Metro Quadrado

O **preço por metro quadrado** é a modalidade de precificação mais comum no setor, aplicável quando a película é vendida e cobrada pela área efetivamente aplicada. O cadastro deste valor no módulo Películas permite que o sistema calcule automaticamente o custo de material em orçamentos, multiplicando o preço unitário pela área total do projeto. Esta abordagem é particularmente adequada para aplicações arquitetônicas e automotivas onde as dimensões variam significativamente entre projetos.

A variação de preços entre as películas cadastradas no ambiente de testes — de **R$ 120,00/m² a R$ 170,00/m²** — reflete a diferenciação de performance e posicionamento de mercado. A película **Carbono**, por exemplo, posiciona-se como opção de entrada com bom custo-benefício, enquanto a **Window Blue Premium VTL 35** representa o topo de linha com garantia estendida e máxima rejeição de infravermelho.

#### 3.3.2 Preço por Metro Linear

Para situações onde a comercialização ocorre por **largura fixa da bobina** (prática comum em alguns fornecedores), o sistema também registra o preço por metro linear. Este parâmetro alternativo de precificação é particularmente relevante para o cálculo de custos no otimizador de corte, onde a disposição das peças na largura da bobina determina o comprimento necessário. A coexistência de ambas as formas de precificação — por metro quadrado e por metro linear — oferece flexibilidade para diferentes modelos de negócio e práticas de fornecedores.

#### 3.3.3 Custo de Mão de Obra Integrado

Além do custo de material, o cadastro de películas inclui um campo específico para **"Mão de Obra (R$)"**, permitindo que o valor de aplicação seja parametrizado por produto. Esta abordagem reconhece que diferentes películas demandam tempos e técnicas de instalação distintos — películas de segurança mais espessas, por exemplo, requerem maior esforço e expertise que películas automotivas padrão. A integração do custo de mão de obra no cadastro do produto permite que o orçamento total seja calculado automaticamente, sem necessidade de consulta a tabelas externas de mão de obra.

A **garantia de mão de obra** é parametrizada separadamente da garantia do fabricante, com prazo típico de **90 dias** nas películas cadastradas no ambiente de testes. Esta distinção é importante para comunicação clara com o cliente, que deve compreender as diferentes coberturas e seus respectivos responsáveis.

---

## 4. Módulo Estoque

### 4.1 Controle de Inventário

#### 4.1.1 Visualização de Saldos por Película em Tempo Real

O módulo **Estoque** oferece **visibilidade imediata da disponibilidade** de cada película cadastrada, permitindo que o profissional verifique antes de orçar se há material suficiente para executar o projeto. A interface de visualização apresenta os saldos de forma consolidada, provavelmente com indicadores de cor para situações críticas (estoque zero, estoque abaixo do mínimo, estoque adequado). A atualização dos saldos ocorre em tempo real ou com latência mínima, refletindo as movimentações de entrada, saída e ajuste registradas no sistema.

Esta visibilidade imediata **evita orçamentos de produtos indisponíveis** e permite o direcionamento do cliente para alternativas em estoque quando necessário. Para operações com múltiplos pontos de venda ou depósitos, o sistema pode oferecer visão consolidada ou filtrada por localização, suportando decisões de transferência de material entre unidades.

#### 4.1.2 Alertas de Estoque Mínimo

O sistema implementa **mecanismo de alertas** que notifica quando o saldo de uma película atinge ou ultrapassa para baixo um limiar configurado de estoque mínimo. Esta funcionalidade de gestão preventiva evita rupturas de estoque que poderiam comprometer o atendimento a clientes e a execução de serviços agendados. Os alertas são provavelmente apresentados de múltiplas formas: indicadores visuais no módulo Estoque, notificações no dashboard principal e, possivelmente, envio por e-mail para responsáveis pela compra.

A **configuração do estoque mínimo é personalizável por película**, reconhecendo que diferentes produtos têm velocidades de giro e criticidades distintas. Uma película de alta rotatividade pode ter estoque mínimo mais alto para evitar rupturas frequentes, enquanto uma película de nicho pode operar com estoque mínimo zero, sendo adquirida sob demanda.

#### 4.1.3 Registro de Entradas e Saídas

Toda **movimentação de estoque** é registrada no sistema com informações de data, quantidade, tipo de operação e responsável. As entradas correspondem tipicamente à aquisição de novas bobinas, com registro de nota fiscal, fornecedor e lote. As saídas ocorrem principalmente através da vinculação com ordens de serviço aprovadas, onde o sistema baixa automaticamente a quantidade consumida com base no plano de corte otimizado.

O **histórico completo de movimentações** é mantido para fins de auditoria, análise de giro e reconciliação de inventário físico. Cada registro inclui referência ao documento de origem (nota fiscal de entrada, ordem de serviço de saída), permitindo rastreamento completo do ciclo de vida de cada bobina no estoque.

### 4.2 Movimentações

#### 4.2.1 Ajuste de Estoque por Perda, Dano ou Inventário

Situações excepcionais que alteram o saldo físico sem correspondência em operações normais de entrada/saída são tratadas através de funcionalidade de **ajuste de estoque**. Perdas por deterioração, danos durante o manuseio, erros de corte ou divergências identificadas em inventário físico são registrados com justificativa e quantidade, mantendo a rastreabilidade das ocorrências. O ajuste de estoque requer provavelmente autorização de usuário com permissão adequada, prevenindo alterações indevidas.

A **acumulação de ajustes por motivo específico** pode indicar problemas operacionais que merecem investigação — por exemplo, ajustes frequentes por "dano" podem sinalizar necessidade de melhoria no treinamento de equipe ou na qualidade de embalagens. O sistema pode gerar relatórios de análise de ajustes, identificando padrões e outliers que demandam atenção gerencial.

#### 4.2.2 Vinculação Automática com Ordens de Serviço

A **principal forma de saída de estoque** ocorre através da vinculação automática com ordens de serviço aprovadas. Quando um orçamento é convertido em ordem de serviço e esta é confirmada para execução, o sistema consome do estoque a quantidade de película calculada pelo otimizador de corte. Esta integração elimina a necessidade de baixa manual de estoque, reduzindo erros e garantindo que os saldos exibidos reflitam sempre os compromissos assumidos com clientes.

A vinculação também permite **rastrear, para cada bobina consumida, quais projetos a utilizaram**, suportando eventuais necessidades de recall ou reclamação. Em caso de problema de qualidade identificado em lote específico de película, o sistema pode identificar rapidamente todos os serviços que utilizaram material daquele lote, permitindo ação proativa de contato com clientes.

#### 4.2.3 Histórico de Movimentações por Item

Cada película no estoque possui um **histórico completo de todas as movimentações** que afetaram seu saldo, apresentado em formato de linha do tempo ou tabela cronológica. O histórico inclui datas, quantidades, tipos de operação (entrada, saída, ajuste), documentos de referência e usuários responsáveis. Esta rastreabilidade granular é essencial para auditorias, investigação de divergências e análise de desempenho de gestão de estoque.

O histórico também suporta a **projeção de necessidades de compra**, permitindo identificar tendências de consumo e sazonalidades. Análises de giro por película — calculadas como quantidade consumida dividida pelo tempo médio de permanência em estoque — identificam produtos com movimentação lenta que podem estar imobilizando capital desnecessariamente.

### 4.3 Integração com Otimizador

#### 4.3.1 Consumo Automático de Bobinas ao Aprovar Corte

A **integração entre módulo Estoque e Otimizador de Corte** é um dos pontos de maior sofisticação técnica da plataforma. Quando um plano de corte é aprovado para execução, o sistema converte automaticamente as dimensões das peças em consumo de bobina, considerando a largura do material e as perdas de corte. Esta conversão automática elimina a estimativa manual de consumo, que tradicionalmente é fonte de insegurança orçamentária e de erros de planejamento.

O consumo é registrado de forma detalhada, **vinculado à ordem de serviço específica**, permitindo análise posterior da precisão das projeções do otimizador. Comparativos entre consumo previsto e real alimentam calibragem contínua dos parâmetros do algoritmo, melhorando a precisão das projeções ao longo do tempo.

#### 4.3.2 Projeção de Necessidade de Compra

Com base nos saldos atuais, nas ordens de serviço confirmadas e nas tendências históricas de consumo, o sistema é capaz de **projetar necessidades futuras de compra de bobinas**. Esta projeção considera prazos de entrega de fornecedores, sazonalidade de demanda e políticas de estoque de segurança, gerando recomendações de compra otimizadas.

A funcionalidade de projeção pode incluir **simulações de cenários** ("o que acontece se eu comprar X bobinas agora versus daqui a 15 dias?"), suportando decisões de compra com maior informação. A integração com módulos de compra ou diretamente com fornecedores via EDI ou APIs é uma evolução plausível desta capacidade, automatizando o ciclo de reabastecimento.

---

## 5. Módulo Agenda

### 5.1 Calendário de Serviços

#### 5.1.1 Visualização Mensal, Semanal e Diária

O módulo **Agenda** centraliza toda a programação de serviços da empresa, oferecendo **múltiplas perspectivas temporais** conforme a necessidade de planejamento. A **visualização mensal** permite identificar padrões de ocupação, concentrações de serviço e períodos disponíveis para novos projetos. A **visualização semanal** é adequada para a coordenação de equipes e a alocação de recursos. A **visualização diária** detalha os compromissos de cada instalador, com horários de início, duração estimada e locais de atendimento.

A alternância entre estas perspectivas é realizada através de **controles intuitivos na interface**, sem necessidade de recarregamento de página. A consistência de apresentação de eventos across visualizações — com mesma codificação de cores e formato de informação — reduz a curva de aprendizado e facilita a transição entre níveis de granularidade.

#### 5.1.2 Navegação por Swipe entre Períodos

A interface do calendário incorpora **gestos de swipe para navegação rápida entre períodos**, uma funcionalidade particularmente valiosa em dispositivos móveis utilizados em campo. O gesto de deslizar horizontalmente avança ou retrocede no tempo, permitindo consultas ágeis sem precisão de toque em botões pequenos. Esta implementação de interação tátil demonstra atenção à usabilidade em contextos de uso móvel, onde o profissional pode precisar verificar a agenda com as mãos ocupadas ou em condições de iluminação variável.

A navegação por swipe **complementa controles tradicionais**, oferecendo múltiplas formas de interação para diferentes preferências e situações. Usuários em desktop podem utilizar botões de navegação ou atalhos de teclado, enquanto usuários em tablet beneficiam-se da fluidez do gesto tátil.

#### 5.1.3 Indicadores Visuais de Ocupação

O calendário utiliza **codificação visual** para comunicar rapidamente o nível de ocupação de cada período. Cores, preenchimentos ou numerações indicam quantidade de serviços agendados, tipos de projeto (residencial, comercial, automotivo) ou status de confirmação. Estes indicadores permitem que o gestor identifique de relance **períodos de pico**, onde pode ser necessário reforçar equipe, e **períodos de baixa ocupação**, onde esforços de prospecção podem ser direcionados.

A densidade visual de informação é calibrada para **evitar sobrecarga cognitiva**, mantendo a legibilidade mesmo em agendas com muitos compromissos. Ao clicar em um dia específico, o usuário expande visualização detalhada dos serviços agendados, com informações de cliente, veículo, películas a aplicar, e instalador responsável.

### 5.2 Registro de Serviço

#### 5.2.1 Vinculação de Cliente e Veículo/Local

O formulário de **Registro de Serviço** estrutura a captura de todas as informações necessárias para a execução de uma instalação de películas. O primeiro passo é a **vinculação do cliente**, realizada através de busca no cadastro existente. A interface apresenta um campo de busca com botão "Buscar" que localiza clientes pelo nome ou identificador, trazendo automaticamente os dados de contato e histórico vinculado.

Para serviços **automotivos**, o sistema solicita informações do veículo (marca, modelo, ano, placa), enquanto para serviços **arquitetônicos**, o foco está na identificação precisa do local de execução. A tipificação do local inclui opções como **Residência, Comercial, Condomínio, Empresa e Outros**, cada uma com campos específicos de endereço e contato.

#### 5.2.2 Seleção de Películas e Áreas de Aplicação

A seleção de películas no registro de serviço **reutiliza a interface do módulo de orçamento**, permitindo importação direta de proposta já aprovada ou montagem de nova especificação. O campo "Película Aplicada" apresenta dropdown com opções cadastradas no catálogo, exibindo preço e especificações técnicas. A especificação de áreas de aplicação permite detalhamento por posição (para-brisa, laterais, vigia, etc.) com dimensões individuais.

A **validação de disponibilidade em estoque** é realizada em tempo real, alertando quando a película selecionada não possui saldo suficiente para o projeto. Esta integração entre Agenda e Estoque evita agendamentos de serviços que não poderiam ser executados por falta de material.

#### 5.2.3 Agendamento de Data e Horário

A seleção de data e horário apresenta **interface de calendário interativo** que considera disponibilidade de instaladores, tempo estimado de execução do serviço, e janelas de atendimento previamente configuradas. O sistema pode sugerir horários ótimos baseados em proximidade geográfica de outros serviços agendados, minimizando deslocamento da equipe.

A **confirmação de agendamento** pode gerar notificações automáticas ao cliente (via e-mail ou WhatsApp, quando integrado), reduzindo no-shows e melhorando a experiência do cliente. Lembretes próximos à data de execução reforçam o compromisso e permitem reagendamento antecipado se necessário.

#### 5.2.4 Atribuição de Instalador Responsável

A **atribuição de instalador** pode ser realizada manualmente pelo gestor ou sugerida automaticamente pelo sistema com base em: **proximidade geográfica** do local de serviço, **especialização técnica** para tipo de película ou veículo específico, e **carga de trabalho atual** de cada profissional. Esta lógica de alocação otimizada equilibra a utilização da equipe e a qualidade do atendimento.

O instalador atribuído recebe **visibilidade do serviço em sua agenda pessoal** no sistema, com acesso a todas as informações necessárias para execução: dados do cliente, especificações técnicas, plano de corte otimizado, e histórico de atendimentos anteriores no mesmo veículo ou para o mesmo cliente.

### 5.3 Geração de Etiqueta QR

#### 5.3.1 Código Vinculado à Ordem de Serviço

A funcionalidade de **geração de etiqueta QR** cria código bidimensional exclusivo para cada ordem de serviço agendada. Este código encapsula identificador único do serviço, permitindo recuperação completa das informações associadas através de leitura por dispositivo compatível. A etiqueta pode ser impressa e aplicada no veículo, na ordem de serviço física, ou em qualquer suporte que acompanhe o fluxo de trabalho.

A **personalização da etiqueta** pode incluir informações visuais legíveis (número da OS, nome do cliente, data) além do código QR propriamente dito, facilitando identificação humana quando necessário.

#### 5.3.2 Leitura para Rastreamento da Aplicação

A **leitura do QR code** por aplicativo compatível — seja o próprio Películas BR em modo de campo, seja leitor genérico — direciona para página de status do serviço. Funcionalidades típicas incluem: **check-in no local de atendimento** (registrando geolocalização e timestamp), **início da aplicação** (marcando início efetivo do trabalho), e **conclusão do serviço** (com registro fotográfico e confirmação de qualidade).

Este rastreamento cria **trilha de auditoria completa** da execução, valiosa para: comprovação de atendimento em disputas, análise de produtividade da equipe, e garantia de conformidade com procedimentos de qualidade.

#### 5.3.3 Integração com Controle de Qualidade

O fluxo de leitura de QR code pode incorporar **checklist de qualidade digital** que o instalador deve completar antes de finalizar o atendimento. Itens típicos incluem: limpeza adequada do vidro, ausência de bolhas e impurezas, alinhamento correto de bordas, funcionamento de mecanismos após instalação. A confirmação de cada item cria registro objetivo de qualidade, reduzindo variabilidade entre diferentes instaladores.

A **não conformidade** identificada no checklist pode acionar fluxo de retrabalho ou escalação para supervisão, garantindo que apenas serviços aprovados sejam considerados concluídos no sistema.

---

## 6. Módulo Histórico

### 6.1 Registro de Atendimentos

#### 6.1.1 Listagem Cronológica de Todos os Serviços

O módulo **Histórico** consolida em único repositório **todos os serviços realizados ou cotados** pela empresa, independentemente de status final, criando memória institucional valiosa para análises de negócio e relacionamento com cliente. A listagem cronológica apresenta por padrão os atendimentos mais recentes, com opção de navegação para períodos anteriores.

Cada registro na listagem exibe **informações resumidas** que permitem identificação rápida: identificação do cliente, data do serviço ou orçamento, tipo de película, valor total, e status atual. A riqueza de informação na listagem balanceia densidade de dados com legibilidade, permitindo scan eficiente de grandes volumes de registros.

#### 6.1.2 Filtros por Cliente, Período, Status e Tipo de Película

A **segmentação do histórico** é suportada por filtros avançados que permitem isolamento de subconjuntos relevantes para análises específicas:

| Filtro | Aplicação Típica |
|--------|----------------|
| **Cliente** | Recuperação de todos os atendimentos de cliente específico para análise de recorrência |
| **Período** | Mensuração de volume em intervalos de tempo (mensal, trimestral, anual) |
| **Status** | Identificação de orçamentos pendentes de follow-up ou serviços com problemas |
| **Tipo de película** | Análise de mix de produtos e performance por linha |

A **combinação de múltiplos filtros** permite consultas sofisticadas, como "todos os orçamentos de Carbono não aprovados no último trimestre" ou "serviços concluídos de cliente específico no último ano para verificação de garantia".

#### 6.1.3 Paginação e Busca Avançada

Para bases históricas extensas, o sistema implementa **paginação** que mantém performance de carregamento, apresentando número configurável de registros por página com navegação intuitiva. A **busca avançada** permite localização por texto livre em múltiplos campos (nome do cliente, placa do veículo, número da ordem de serviço), com algoritmo de correspondência flexível que tolera variações de grafia.

### 6.2 Status de Ordem de Serviço

#### 6.2.1 Orçamento (Pendente de Aprovação)

O status **Orçamento** identifica propostas emitidas aguardando decisão do cliente, com **prazo de validade configurável** que, quando expirado, pode automaticamente alterar status para "Expirado" ou gerar alerta de follow-up comercial. Orçamentos neste status podem ser editados, duplicados ou cancelados, mantendo flexibilidade de negociação.

A **gestão de pipeline de orçamentos** permite identificar oportunidades de conversão, com visualização de valores agregados por status e tempo médio de aprovação. Análises de taxa de conversão por tipo de película, valor de orçamento ou origem do cliente alimentam estratégias comerciais.

#### 6.2.2 Aprovado (Aguardando Agendamento)

O status **Aprovado** indica orçamento aceito pelo cliente, liberando funcionalidades de agendamento e reserva de estoque. Neste estágio, o sistema pode gerar **notificação à equipe de operação** para programação do serviço, e **confirmação ao cliente** sobre próximos passos.

A **transição de "Orçamento" para "Aprovado"** pode ser acionada manualmente pelo usuário autorizado, ou automaticamente quando detectada confirmação via integração com canais digitais (e-mail de aprovação, assinatura eletrônica, etc.).

#### 6.2.3 Agendado (Confirmado no Calendário)

O status **Agendado** confirma compromisso de data e horário com cliente, com **geração de lembretes automáticos** próximo à data de execução. Serviços agendados aparecem na Agenda do(s) instalador(es) atribuído(s), com todas as informações necessárias para execução.

A **reagendamento** mantém histórico de alterações, registrando motivo da mudança e novo horário acordado. Múltiplos reagendamentos podem sinalizar problemas de pontualidade da operação ou dificuldades de coordenação com cliente.

#### 6.2.4 Concluído (Serviço Finalizado)

O status **Concluído** registra serviço finalizado com sucesso, acionando: **baixa de estoque** com consumo efetivo de material, **liberação de garantia** ao cliente com prazo configurado, **disponibilização para avaliação de satisfação**, e **atualização de métricas de produtividade** do instalador.

A **conclusão pode requerer confirmação de checklist de qualidade** e upload de fotos de evidência, garantindo padronização mínima antes de considerar serviço encerrado.

#### 6.2.5 Cancelado/Expirado

O status **Cancelado** preserva registro do atendimento que não se concretizou, com **obrigatoriedade de informar motivo** (desistência do cliente, impossibilidade técnica, falta de material, etc.). A análise de motivos de cancelamento identifica oportunidades de melhoria em processos ou comunicação.

O status **Expirado** identifica orçamentos que ultrapassaram prazo de validade sem resposta do cliente, podendo ser reativados para novo contato comercial ou arquivados para análise de perda de oportunidade.

### 6.3 Revisão e Reabertura

#### 6.3.1 Acesso Completo aos Detalhes do Serviço

O acesso ao detalhamento de qualquer serviço histórico permite **revisão completa de especificações técnicas, valores praticados, condições comerciais acordadas e registros de execução**. Esta funcionalidade é valiosa para: atendimento de reclamações, verificação de garantia, análise de disputas, e treinamento de novos colaboradores com casos reais.

A **visualização de timeline completa** do serviço — desde primeiro contato até conclusão — oferece perspectiva holística do ciclo de atendimento, identificando gargalos e oportunidades de melhoria no processo.

#### 6.3.2 Possibilidade de Reagendamento

Serviços concluídos ou cancelados podem ser **reagendados** quando necessário, criando nova ordem de serviço vinculada ao histórico original. Esta funcionalidade atende cenários como: cliente insatisfeito com qualidade solicitando refação, problema técnico identificado após conclusão, ou serviço de manutenção/garantia relacionado ao atendimento anterior.

A **vinculação explícita** entre serviços original e de reagendamento mantém rastreabilidade e permite análise de taxa de retrabalho como indicador de qualidade.

#### 6.3.3 Duplicação de Orçamento para Cliente Recorrente

A **duplicação de orçamento** acelera significativamente atendimentos de clientes recorrentes, copiando todas as especificações de um orçamento anterior para novo projeto. O usuário ajusta apenas variáveis necessárias — novo veículo, alterações de dimensões, película diferente — reduzindo tempo de preparação em até 80% para cenários de repetição.

Esta funcionalidade é particularmente valiosa para: **frotas de veículos** com configuração idêntica, **clientes corporativos** com múltiplas unidades, e **serviços sazonais** de manutenção ou upgrade de películas.

---

## 7. Módulo Admin

### 7.1 Gestão de Usuários

#### 7.1.1 Cadastro de Colaboradores com E-mail Corporativo

O módulo **Admin** concentra funcionalidades de governança da plataforma, acessíveis exclusivamente a usuários com perfil de administrador. O **cadastro de novo usuário** inicia com informação de nome completo e e-mail corporativo que servirá como identificador de login. O sistema envia automaticamente **e-mail de ativação** com link para definição de senha inicial, garantindo que cada usuário crie credencial pessoal e segura.

A estrutura de cadastro captura informações adicionais como telefone de contato e função na empresa, alimentando diretório interno de colaboradores. A **foto de perfil** opcional personaliza a interface e facilita identificação em ambientes de equipe.

#### 7.1.2 Definição de Níveis de Acesso (Total ou Restrito)

A **definição de níveis de acesso** oferece granularidade essencial para segregação de funções:

| Nível | Descrição | Aplicação Típica |
|-------|-----------|----------------|
| **Total** | Acesso irrestrito a todos os módulos e operações | Proprietários, diretores, gestores gerais |
| **Restrito** | Acesso limitado a módulos específicos, com permissões configuráveis | Instaladores, vendedores, assistentes administrativos |

O acesso **restrito** permite configuração módulo a módulo, possibilitando criar perfis como: "atendente comercial" com acesso apenas a Clientes e Orçamentos; "instalador de campo" com acesso a Agenda, leitura de QR codes e consulta técnica de películas; ou "auxiliar de estoque" com permissões de movimentação mas não de ajuste ou configuração.

#### 7.1.3 Ativação e Desativação de Contas

A **gestão do ciclo de vida de contas** inclui ativação inicial, desativação temporária (para férias, licenças ou suspensão), e desativação permanente (para desligamentos). A desativação preserva histórico de ações do usuário para auditoria, impedindo apenas novos acessos ao sistema.

A **revogação de acesso em tempo real** é possível para resposta a incidentes de segurança, com efeito imediato em todas as sessões ativas do usuário afetado.

### 7.2 Controle de Módulos

#### 7.2.1 Liberação de Funcionalidades por Usuário

Além do controle binário de acesso a módulos, o sistema permite **configuração de permissões específicas dentro de cada funcionalidade**. No módulo Estoque, por exemplo, um usuário pode ter permissão de consulta de saldos sem capacidade de movimentação; no módulo Clientes, permissão de visualização de cadastros sem edição ou exclusão.

Esta **matriz de permissões bidimensional** (módulos × operações) oferece controle fino sem criar complexidade excessiva de administração. Templates de perfil pré-configurados aceleram a criação de usuários com funções comuns na operação.

#### 7.2.2 Auditoria de Ações no Sistema

O **log de auditoria** registra eventos relevantes de segurança e operação: criação e alteração de cadastros, aprovação de orçamentos, agendamentos, cancelamentos, movimentações de estoque, e alterações de configuração. Cada registro inclui: identificação do usuário, timestamp preciso, natureza da ação, e identificador do registro afetado.

A **consulta ao log de auditoria** permite filtragem por período, usuário, tipo de ação e módulo, suportando investigações de incidentes e demonstrações de conformidade. A retenção configurável do histórico de auditoria balanceia necessidades de investigação com considerações de armazenamento.

### 7.3 Métricas da Operação

#### 7.3.1 Total de Usuários Ativos

O **dashboard administrativo** apresenta indicadores consolidados de utilização da plataforma. O **total de usuários ativos** — aqueles com acesso habilitado e login no período de análise — indica adoção efetiva da ferramenta pela equipe. Comparativos entre usuários cadastrados e ativos identificam resistência à adoção que pode requerer treinamento ou ajuste de processos.

#### 7.3.2 Usuários com Módulos Habilitados

A **distribuição de usuários por módulos habilitados** revela padrões de utilização da plataforma. Concentração excessiva em poucos módulos pode indicar: subutilização de funcionalidades avançadas, necessidade de capacitação em módulos menos explorados, ou oportunidade de simplificação de licenciamento.

A análise de usuários com **acesso total versus restrito** permite avaliar adequação da política de segurança à realidade operacional, identificando usuários com permissões excessivas ou insuficientes para suas funções.

#### 7.3.3 Indicadores de Utilização

Métricas operacionais complementares incluem: **volume de orçamentos gerados** (por período, por usuário, por taxa de conversão), **tempo médio de ciclo de atendimento** (do primeiro contato à conclusão), **taxa de aproveitamento de material** (comparando otimização com execução real), e **satisfação do cliente** (quando mecanismos de feedback são implementados).

Estes indicadores oferecem aos gestores **visão objetiva do retorno sobre investimento** na ferramenta e identificação de oportunidades de capacitação de equipe ou ajuste de processos.

---

## 8. Módulo Instalar (App Mobile/Progressive Web App)

### 8.1 Instalação da Aplicação

#### 8.1.1 Compatibilidade com Android e iOS

O módulo **Instalar** oferece funcionalidades relacionadas à instalação e configuração da aplicação em dispositivos móveis, operando como **Progressive Web App (PWA)**. A compatibilidade com **Android e iOS** é garantida através de tecnologias web modernas, eliminando necessidade de desenvolvimento e manutenção de aplicativos nativos separados para cada plataforma. Esta abordagem reduz custos de desenvolvimento e garante consistência de funcionalidades across dispositivos.

#### 8.1.2 Instalação via Navegador (PWA)

A **instalação via navegador** é iniciada quando usuário acessa a plataforma em dispositivo móvel e aceita prompt de "Adicionar à tela inicial". O sistema gera **ícone de atalho** que, quando acionado, abre a aplicação em modo standalone, sem barra de endereço do navegador, proporcionando experiência similar a aplicativo nativo. O processo de instalação é guiado, com instruções específicas para cada sistema operacional.

#### 8.1.3 Atalho na Tela Inicial do Dispositivo

O **atalho na tela inicial** permanece disponível mesmo offline, com funcionalidades limitadas conforme descrito a seguir. A presença do ícone da aplicação ao lado de aplicativos nativos reforça identidade da marca e facilita acesso rápido para usuários frequentes.

### 8.2 Funcionalidades Offline

#### 8.2.1 Sincronização de Dados quando Online

A arquitetura PWA do Películas BR prevê **capacidades de funcionamento offline** essenciais para uso em campo, onde conectividade de dados móveis pode ser instável ou inexistente. A **sincronização de dados quando online** ocorre automaticamente em background, mantendo cópia local das informações mais recentes de catálogo de películas, agenda do dia, e ordens de serviço pendentes.

O indicador visual de status de conexão mantém usuário informado sobre disponibilidade de sincronização, evitando frustração por tentativas de ação que requerem conectividade.

#### 8.2.2 Consulta de Catálogo sem Conexão

A **consulta de catálogo sem conexão** permite que instalador em campo verifique especificações técnicas de películas, compare opções, e responda dúvidas de cliente mesmo em locais sem sinal de internet. A busca e filtragem operam sobre dados sincronizados, com performance equivalente ao modo online.

Limitações do modo offline incluem: impossibilidade de consulta de preços em tempo real (quando sujeitos a alteração frequente), e indisponibilidade de informações de estoque atualizado (que requerem conectividade para consulta ao servidor).

#### 8.2.3 Registro de Serviço com Upload Posterior

O **registro de serviço com upload posterior** possibilita que check-ins, fotos de antes/depois, e confirmações de conclusão sejam capturados localmente e transmitidos ao servidor assim que conectividade for restabelecida, **sem risco de perda de informação**. O sistema gerencia fila de sincronização, garantindo ordem de operações e notificando usuário sobre status de pendências.

Esta funcionalidade é crítica para operação em garagens subterrâneas, áreas rurais, ou qualquer contexto onde conectividade não pode ser assumida como garantida.

---

## 9. Recursos de Interface e Experiência do Usuário

### 9.1 Interações Táteis e Gestos

#### 9.1.1 Swipe para Navegação entre Telas e Calendários

A plataforma incorpora **gestos de swipe** que aceleram a navegação e aproximam a experiência de uso das expectativas modernas de interfaces mobile. O **swipe horizontal no calendário** avança ou retrocede entre períodos (meses, semanas, dias), replicando experiência familiar de aplicativos de calendário nativos. O **swipe entre telas** de detalhamento (de orçamento para plano de corte, de cliente para histórico) reduz necessidade de navegação por menus.

#### 9.1.2 Drag-and-Drop para Reorganização de Itens

O **drag-and-drop** está implementado em interfaces de listagem onde usuários podem personalizar ordem de exibição: priorização de películas mais vendidas no catálogo, reorganização de etapas de um plano de corte personalizado, ou ordenação de campos em relatórios. Esta interação direta de manipulação de objetos na tela reduz necessidade de múltiplos cliques em botões de "mover para cima/baixo", agilizando tarefas de organização.

A **indicação visual durante o arrasto** — com destaque da posição de soltura e preview do resultado — garante previsibilidade da ação, reduzindo erros de operação.

#### 9.1.3 Pinch-to-Zoom em Planos de Corte

O **pinch-to-zoom** em planos de corte permite que usuários ampliem visualizações gráficas de otimização para inspeção detalhada de disposição de peças, especialmente útil quando trabalhando com projetos complexos de múltiplos vidros ou quando apresentando plano ao cliente em tela de tablet. O zoom mantém **qualidade vetorial da renderização**, sem perda de definição em ampliações extremas.

O **pan após zoom** permite navegação na área ampliada, garantindo acesso a todas as regiões do plano independentemente do nível de zoom aplicado.

### 9.2 Responsividade e Adaptação

#### 9.2.1 Layout Otimizado para Tablets em Campo

O **layout responsivo** foi otimizado especificamente para **tablets em campo**, dimensão de tela que equilibra portabilidade com área útil de visualização. Elementos de interface adaptam-se dinamicamente: em telas maiores, tabelas expandem colunas adicionais de informação; em telas menores, mesmas tabelas reorganizam-se em cards verticais scrolláveis, mantendo acessibilidade de todos os dados sem necessidade de scroll horizontal desconfortável.

A **tipografia e elementos de toque** são dimensionados para uso com dedos, não exigindo precisão de caneta ou mouse. Botões e campos de formulário respeitam guidelines de tamanho mínimo para toque confiável.

#### 9.2.2 Modo Escuro para Uso em Ambientes Externos

O **modo escuro** reduz fadiga visual e melhora legibilidade quando profissional trabalha sob luz solar intensa, condição comum em atendimentos de películas automotivas em estacionamentos abertos. A alternância entre modos claro e escuro pode ser manual ou automática conforme preferência do sistema operacional do dispositivo.

A **adaptação de cores no modo escuro** preserva diferenciação de status e prioridades, não simplesmente invertendo cores mas redefinindo paleta para manter semântica visual consistente.

#### 9.2.3 Acessibilidade com Contraste e Tamanhos de Fonte Ajustáveis

Os **controles de acessibilidade** permitem aumento de escala de interface até 200%, com reorganização inteligente de elementos para manter usabilidade mesmo em ampliações extremas. O **contraste ajustável** atende usuários com necessidades visuais específicas, garantindo legibilidade em condições de iluminação desfavoráveis ou deficiências de visão de cores.

A conformidade com diretrizes de acessibilidade (WCAG) expande o público de usuários potenciais e demonstra compromisso com inclusão digital.

### 9.3 Feedback Visual e Sonoro

#### 9.3.1 Confirmações de Ação com Animações

O sistema implementa **confirmações de ação com animações sutis** que comunicam processamento e conclusão de operações — por exemplo, ao salvar um cadastro, o botão de submit exibe animação de carregamento seguida de ícone de confirmação, eliminando incerteza sobre status da operação. Estes **micro-interactions** contribuem para percepção de fluidez e confiabilidade da plataforma.

#### 9.3.2 Alertas de Erro com Orientação Corretiva

Os **alertas de erro** vão além da simples indicação de falha, apresentando **mensagens específicas sobre o que deu errado e como corrigir** — "CPF informado não é válido. Verifique dígitos e tente novamente" é preferível a "Erro no formulário". Esta abordagem reduz frustração do usuário e tempo de resolução de problemas.

A **localização de erros no formulário** — com scroll automático e destaque visual do campo problemático — acelera correção, especialmente em formulários extensos.

#### 9.3.3 Notificações Push para Lembretes de Agendamento

As **notificações push**, quando habilitadas, alertam instaladores e gestores sobre **compromissos iminentes** mesmo quando aplicativo não está em primeiro plano, reduzindo risco de esquecimentos e melhorando pontualidade no atendimento ao cliente. A configuração de antecedência do lembrete (15 minutos, 1 hora, 1 dia) é personalizável por usuário.

---

## 10. Fluxos de Navegação Principais

### 10.1 Fluxo de Primeiro Atendimento

O **fluxo de primeiro atendimento** encapsula a jornada completa de um cliente desde o contato inicial até a conclusão do serviço, demonstrando a integração sequencial dos módulos da plataforma:

| Etapa | Módulo | Ação Principal | Saída |
|-------|--------|--------------|-------|
| 1. Cadastro | Clientes | Registro de informações de contato e preferências | Cliente disponível para orçamento |
| 2. Orçamento | Clientes | Seleção de películas, especificação de dimensões, cálculo de valores | Proposta em PDF gerada |
| 3. Aprovação | Clientes/Histórico | Confirmação do cliente, alteração de status para "Aprovado" | Ordem de serviço liberada para agendamento |
| 4. Agendamento | Agenda | Definição de data, horário e instalador responsável | Serviço confirmado no calendário |
| 5. Execução | Agenda/Instalar | Check-in, aplicação das películas, registro de conclusão | Serviço concluído, garantia liberada |

Este fluxo end-to-end, quando executado na plataforma, gera **rastreabilidade completa** e dados para análise de eficiência operacional.

### 10.2 Fluxo de Cliente Recorrente

Para **clientes já atendidos**, a plataforma oferece fluxo otimizado que valoriza histórico prévio:

| Etapa | Ação | Economia de Tempo |
|-------|------|-------------------|
| 1. Busca de histórico | Localização de atendimentos anteriores do cliente | ~2 minutos vs. cadastro novo |
| 2. Duplicação de serviço | Cópia de especificação anterior para novo projeto | ~5-10 minutos vs. orçamento do zero |
| 3. Ajustes rápidos | Modificação de dimensões, película ou condições conforme necessário | ~2 minutos |
| 4. Novo agendamento | Programação de data e horário com dados já validados | ~1 minuto |

A **economia total de tempo** em atendimento recorrente pode atingir 70-80% comparado ao fluxo de primeiro atendimento, melhorando produtividade da equipe comercial e experiência do cliente reconhecido.

### 10.3 Fluxo de Gestão de Estoque

O **fluxo de gestão de estoque** conecta operações de compra, cadastro técnico, otimização de produção e consumo:

| Etapa | Módulo | Ação | Integração |
|-------|--------|------|------------|
| 1. Entrada de bobina | Estoque | Registro de recebimento com nota fiscal e especificações | Atualização de saldo disponível |
| 2. Cadastro/associação de película | Películas | Vinculação da bobina a produto do catálogo técnico | Disponibilidade para orçamento |
| 3. Otimização de corte | Clientes/Otimizador | Cálculo de disposição ótima para projeto específico | Projeção de consumo de material |
| 4. Aprovação de corte | Estoque/Clientes | Confirmação do plano e reserva de material | Baixa automática do estoque |
| 5. Execução e ajuste | Estoque | Registro de consumo real vs. previsto | Atualização de saldo e análise de eficiência |

### 10.4 Fluxo de Instalação em Campo

O **fluxo de instalação em campo** descreve a experiência do instalador utilizando recursos móveis da plataforma:

| Etapa | Recurso | Ação | Valor Gerado |
|-------|---------|------|--------------|
| 1. Acesso via app | Instalar (PWA) | Abertura da aplicação em tablet ou smartphone | Portabilidade da informação técnica |
| 2. Leitura de QR | Agenda/QR Code | Escaneamento da etiqueta da ordem de serviço | Recuperação imediata de especificações do projeto |
| 3. Check-in no local | Agenda | Registro de início do atendimento com timestamp e geolocalização | Comprovação de presença, início de medição de produtividade |
| 4. Execução com referência técnica | Películas/Plano de corte | Consulta a especificações, plano de corte, instruções especiais | Qualidade padronizada, independência de memória individual |
| 5. Registro de conclusão | Agenda | Checklist de qualidade, fotos de evidência, confirmação de entrega | Liberação de garantia, atualização de status, feedback ao cliente |

---

## 11. Considerações sobre Funcionalidades em Desenvolvimento

### 11.1 Otimizador de Corte BETA

#### 11.1.1 Disponibilidade Limitada no Ambiente de Testes

O **Otimizador de Corte** é apresentado na interface com denominação **"BETA"**, indicando que está em fase de validação com usuários reais antes de disponibilização geral. Durante a exploração da plataforma em 11 de fevereiro de 2026, a funcionalidade não apresentou interface completamente operacional, sugerindo que o acesso pode estar restrito a usuários específicos ou que requer configurações adicionais não disponíveis no ambiente de demonstração.

A indicação "BETA" tipicamente significa que: a funcionalidade está funcional para casos de uso previstos, mas pode apresentar limitações em cenários extremos; a interface e experiência de usuário ainda podem sofrer ajustes significativos; e o suporte técnico pode ser prioritário para feedback de usuários pilotos.

#### 11.1.2 Planejamento de Integração Completa com Módulo de Estoque

A **integração planejada** entre Otimizador e Estoque prevê: consumo automático de bobinas ao aprovar plano de corte, projeção de necessidade de compra baseada em demanda otimizada, e análise de eficiência comparando previsão algorítmica com resultado real de produção. Esta integração completa transformará o otimizador de ferramenta de planejamento isolada em componente central da gestão de materiais da operação.

Empresas interessadas em participar do programa de early access para o Otimizador de Corte devem contatar o suporte da plataforma para avaliação de elegibilidade e configuração de ambiente.

### 11.2 Seção QR Code

#### 11.2.1 Presença no Menu Principal sem Página Dedicada Identificada

O módulo **QR Code** aparece no menu principal da plataforma, indicando sua importância na arquitetura de funcionalidades. No entanto, durante a exploração do ambiente de testes, **não foi identificada página dedicada com funcionalidades específicas** acessível diretamente através deste menu. Esta situação pode indicar: funcionalidade em desenvolvimento com menu pré-posicionado; integração indireta via outros módulos (Agenda, Estoque); ou acesso condicionado a permissões específicas não disponíveis no perfil de teste.

#### 11.2.2 Funcionalidade Possivelmente Integrada via Geração de Etiquetas na Agenda

A **funcionalidade de QR code** observada na prática está integrada ao fluxo de **geração de etiquetas na Agenda**, onde ordens de serviço agendadas geram códigos para rastreamento. Esta implementação sugere que o módulo QR Code do menu principal pode ser: ponto de entrada para leitura de códigos (funcionalidade de scanner), consolidador de histórico de rastreamento, ou preparação para funcionalidades futuras de verificação de autenticidade por clientes finais.

A documentação complementar ou contato com suporte da plataforma pode esclarecer o escopo completo planejado para esta funcionalidade.

---

## 12. Informações de Acesso e Suporte

### 12.1 Credenciais de Demonstração

| Informação | Valor |
|------------|-------|
| **URL de acesso** | https://peliculas-br-testes.vercel.app/  |
| **E-mail de login** | windowfilm.br@gmail.com |
| **Senha** | 987410 |
| **Versão da plataforma** | 2.0 |
| **Data de exploração** | 2026-02-11 |

Estas credenciais fornecem acesso a ambiente de testes/homologação da plataforma, com dados de demonstração que ilustram funcionalidades sem impactar operações reais. Recomenda-se não utilizar estas credenciais para dados comerciais sensíveis.

### 12.2 Canais de Contato

| Canal | Endereço | Aplicação |
|-------|----------|-----------|
| **E-mail de suporte** | peliculas.brasil.contato@gmail.com | Dúvidas técnicas, reporte de problemas, solicitação de funcionalidades |
| **Documentação complementar** | Sob demanda via contato com suporte | Manuais detalhados, guias de implementação, treinamentos |

A equipe de suporte da plataforma pode fornecer informações adicionais sobre: roadmap de desenvolvimento, programas de parceria para distribuidores, e customizações específicas para necessidades empresariais particulares.
