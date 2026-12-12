import { NucleusMeta, SyllabusTopic } from '../types';

export const NUCLEI_META: NucleusMeta[] = [
  {
    id: 'quimica',
    name: 'Química e Físico-Química',
    shortName: 'Química',
    color: '#0E4D64',
    questions2026: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33],
    summary2023:
      'Referência comparativa: cobrança mais concentrada em reconhecimento direto de conceitos, propriedades periódicas, balanceamento e cálculos químicos delimitados.',
    summary2026:
      'Fato documental (Prova 14 — 13 questões, Q21 a Q33): combina itens diretos (Q26, Q27, Q28, Q30) com cenários operacionais de dutos e terminais — vazamento de H2SO4 com pureza comercial (Q22), limpeza química com NaOH (Q24), corrosão por CO2 úmido (Q25), separação de resíduo água+acetona+sólido (Q32) e refino de petróleo (Q33), além de cálculos integrados como limitante + gases ideais (Q29) e equilíbrio heterogêneo Kp/Kc (Q31).',
    statementDifference:
      'Enunciados contextualizam a química dentro da integridade de dutos, tratamento de resíduos, limpeza química de equipamentos e processos de refino, exigindo seleção correta dos dados relevantes.',
    requiredKnowledge:
      'Estequiometria (pureza e limitante), soluções (% m/m e densidade), funções inorgânicas, oxirredução, equilíbrio químico (Kp/Kc), gases ideais, química orgânica e processos de refino.',
    requiredReasoning:
      'Converter texto operacional em modelo estequiométrico ou termoquímico, identificar reagente limitante/excesso e evitar inversões de fator de pureza.',
    exampleComparison:
      'Em vez de pedir apenas "calcule a massa de NaHCO3", a Q22 apresenta um vazamento de H2SO4 em duto neutralizado por bicarbonato comercial a 90% de pureza.',
    whatToLearn:
      'Dominar a base estequiométrica e de equilíbrio químico e treinar a tradução de ocorrências industriais (vazamentos, soluções, efluentes) em equações químicas.'
  },
  {
    id: 'mecanica_resmat',
    name: 'Mecânica e Resistência dos Materiais',
    shortName: 'Mecânica e ResMat',
    color: '#1D4ED8',
    questions2026: [34, 38, 39, 40, 41],
    summary2023:
      'Referência comparativa: aplicação direta de leis de Newton, estática básica e cálculo simples de tensão normal ou cisalhante.',
    summary2026:
      'Fato documental (Prova 14 — 5 questões: Q34, Q38, Q39, Q40, Q41): mantém cálculos delimitados (plano inclinado Q38, força resultante 90° Q39, tensão normal média Q40), mas inclui distratores geométricos (raio da roldana móvel na Q34) e exige raciocínio conceitual refinado sobre distribuição de tensões normais e cisalhantes na flexão de vigas (Q41).',
    statementDifference:
      'Presença de figuras esquemáticas com dados extras que não entram na conta (Q34) e perguntas sequenciais sobre a mesma peça estrutural (Q40 e Q41).',
    requiredKnowledge:
      'Cinemática de roldanas, decomposição vetorial, 2ª Lei de Newton, tensão normal (σ = F/A), flexão em vigas e variação da tensão cisalhante ao longo da seção.',
    requiredReasoning:
      'Separar dados pertinentes de distratores geométricos, converter unidades para MPa (N/mm²) e visualizar onde atuam compressão, tração e cisalhamento na viga.',
    exampleComparison:
      'Na Q40 calcula-se σ = F/A (12 MPa); na Q41 a mesma peça vira viga biapoiada sob flexão para testar se o candidato sabe que na fibra superior extrema a tensão cisalhante é nula.',
    whatToLearn:
      'Não decorar apenas fórmulas: compreender a distribuição física de esforços em cabos, polias e seções transversais de vigas e dutos apoiados.'
  },
  {
    id: 'fluidos',
    name: 'Mecânica dos Fluidos',
    shortName: 'Mec. dos Fluidos',
    color: '#0284C7',
    questions2026: [35, 36, 48, 58],
    summary2023:
      'Referência comparativa: aplicação de conceitos e cálculos delimitados de pressão hidrostática, vazão e equação da continuidade.',
    summary2026:
      'Fato documental (Prova 14 — 4 questões diretas: Q35, Q36, Q48, Q58, além da integração na Q60): convive com cálculos delimitados (pistão hidráulico Q35, vazão de enchimento Q36, barômetro/Stevin Q48) e evolui para interpretação física de escoamento real em dutos de 120 km versus manifolds de terminais (Q58).',
    statementDifference:
      'Substituição parcial de exercícios numéricos isolados por comparação qualitativa entre trechos industriais reais (oleoduto longo vs manifold curto).',
    requiredKnowledge:
      'Pressão (F/A), Teorema de Stevin (ΔP = ρgh), vazão volumétrica e conversão de unidades, perda de carga distribuída (Darcy-Weisbach) e localizada (acessórios).',
    requiredReasoning:
      'Identificar qual mecanismo físico domina em cada trecho de tubulação (comprimento L/D extenso vs concentração de curvas, válvulas e reduções).',
    exampleComparison:
      '2023: cálculo delimitado de pressão ou vazão. 2026 (Q58): comparar 120 km de oleoduto enterrado com poucos metros de manifold contendo válvula de controle, redução e curvas de 90°.',
    whatToLearn:
      'Entender o significado físico de cada termo da perda de carga e dominar conversões rápidas (cm²→m², Pa→MPa, m³/h→m³/min).'
  },
  {
    id: 'instrumentacao',
    name: 'Instrumentação, Medição e Controle',
    shortName: 'Instrumentação',
    color: '#0F766E',
    questions2026: [37, 42, 43, 44, 45, 46, 47],
    summary2023:
      'Referência comparativa: reconhecimento de instrumentos, princípios de medição, simbologia básica e propriedades metrológicas.',
    summary2026:
      'Fato documental (Prova 14 — 7 questões: Q37, Q42–Q47): é o núcleo com maior salto operacional! Cobra TAG ANSI/ISA-5.1 em fluxograma (Q42), dinâmica de tanque com LIC em modo manual (Q43), conversão 4–20 mA em kPa com LRV ≠ 0 (Q44), válvula Fail Open em recirculação de bomba (Q45) e independência entre BPCS e SIS (Q46), além de metrologia básica (Q37, Q47).',
    statementDifference:
      'Enunciados longos que descrevem cenários reais de sala de controle, folha de dados de válvula e arquitetura de estação de bloqueio, exigindo diagnóstico técnico.',
    requiredKnowledge:
      'Norma ANSI/ISA-5.1, modos Manual vs Automático, zero vivo 4–20 mA (LRV/URV), ação de falha segura (FO/FC), segurança funcional (SIS vs BPCS) e algarismos significativos.',
    requiredReasoning:
      'Ler o contexto operacional para descobrir o estado da malha (aberta/fechada), a posição segura em falta de ar e o propósito da independência física.',
    exampleComparison:
      '2023: reconhecer o instrumento ou propriedade metrológica. 2026 (Q43, Q45, Q46): prever o comportamento do nível do TQ-12 em manual e especificar ação ar-para-fechar na FV-3110.',
    whatToLearn:
      'Pensar como operador e técnico de instrumentação de terminal: fluxo de sinal, modo do controlador, atuação da mola sem ar e camadas de proteção.'
  },
  {
    id: 'termodinamica',
    name: 'Termologia e Termodinâmica',
    shortName: 'Termodinâmica',
    color: '#B45309',
    questions2026: [49, 50, 57, 59],
    summary2023:
      'Referência comparativa: definições diretas de escalas, mecanismos de calor, fórmulas da 1ª Lei e rendimento de máquinas térmicas.',
    summary2026:
      'Fato documental (Prova 14 — 4 questões: Q49, Q50, Q57, Q59): combina itens conceituais/clássicos (mecanismos de transferência de calor Q49, 1ª Lei entre mesmos estados Q50) com leitura de diagramas industriais T-S (Ciclo de Carnot de motor diesel Q57) e P-V de teste de bancada com integração de PV=nRT e ΔU=nCvΔT (Q59).',
    statementDifference:
      'Uso de gráficos T-S e P-V com dados extras (como S1 e S2 na Q57, ou trajetória inclinada na Q59 que tenta induzir cálculo de área/trabalho em vez de ΔU).',
    requiredKnowledge:
      'Condução/convecção/radiação, 1ª Lei (ΔU = Q - W e convenção de sinais), Ciclo de Carnot (η = 1 - Tc/Th) e energia interna de gás ideal via diagrama P-V.',
    requiredReasoning:
      'Usar U como função de estado para fugir de cálculos desnecessários de trabalho (área P-V) e verificar unidades (kPa·L = J, Kelvin obrigatório).',
    exampleComparison:
      'Na Q59, o gráfico P-V mostra uma reta de (200 kPa, 30 L) até (500 kPa, 20 L). Quem calcula a área acha 3,5 kJ (distrator B); quem aplica Δ(PV)=nRΔT acha ΔU = 10 kJ.',
    whatToLearn:
      'Diferenciar grandezas de estado (U, T) de grandezas de processo (Q, W) e praticar leitura rápida de diagramas T-S e P-V.'
  },
  {
    id: 'eletricidade',
    name: 'Eletricidade e Eletromagnetismo',
    shortName: 'Eletricidade',
    color: '#4338CA',
    questions2026: [51, 52, 54, 55, 56],
    summary2023:
      'Referência comparativa: questões conceituais e circuitos simples aplicando Lei de Ohm, potência e conceitos básicos de eletromagnetismo.',
    summary2026:
      'Fato documental (Prova 14 — 5 questões: Q51, Q52, Q54, Q55, Q56): mantém base conceitual sólida (eletrização por atrito Q51, resistor ôhmico Q52, corrente média em intervalos distintos Q54) com contextualização física e industrial (força magnética na AMAS Q55 e raios-X na radiografia de soldas em dutos Q56).',
    statementDifference:
      'Contextos reais (inspeção radiográfica de solda em duto na Q56; fenômeno geofísico AMAS na Q55) usados para testar princípios físicos fundamentais.',
    requiredKnowledge:
      'Processos de eletrização, 1ª Lei de Ohm, corrente elétrica média (ΔQ/Δt), força magnética (F = |q|vBsenθ) e espectro eletromagnético.',
    requiredReasoning:
      'Ponderar intervalos de tempo diferentes na média de corrente (Q54) e identificar o fenômeno físico por trás da aplicação industrial (Q56).',
    exampleComparison:
      'Em vez de perguntar "qual onda tem maior frequência?", a Q56 descreve elétrons acelerados contra alvo metálico na inspeção de soldas em dutos.',
    whatToLearn:
      'Relacionar fenômenos eletromagnéticos com técnicas de inspeção, proteção eletrostática e instrumentação em campo.'
  },
  {
    id: 'equipamentos',
    name: 'Equipamentos, Tubulações e Bombas',
    shortName: 'Equipamentos e Bombas',
    color: '#0369A1',
    questions2026: [60],
    summary2023:
      'Referência comparativa: identificação de tipos de bombas (como bomba volumétrica rotativa) e componentes básicos de tubulações.',
    summary2026:
      'Fato documental (Prova 14 — Q60 explícita, além de forte presença transversal em Q43 [bomba de deslocamento positivo], Q45 [recirculação da bomba P-31], Q46 [estação de bloqueio] e Q58 [oleoduto e manifold]): foco em diagnóstico operacional de cavitação e escolha da intervenção para elevar o NPSH disponível.',
    statementDifference:
      'Sai da simples classificação de equipamento e passa ao diagnóstico de falha em operação real (sintomas acústicos, vibração, erosão no rotor e mitigação).',
    requiredKnowledge:
      'Bombas centrífugas vs deslocamento positivo, curva do sistema, cavitação, NPSH disponível vs NPSH requerido, válvulas e manifolds.',
    requiredReasoning:
      'Conectar sintomas de campo (ruído de pedregulhos, queda de vazão, erosão) à variável física causadora (pressão na sucção < Pv) e selecionar a correção que aumenta o NPSHd.',
    exampleComparison:
      '2023: identificar uma bomba volumétrica rotativa. 2026 (Q60): diagnosticar cavitação pelos sintomas e escolher "reduzir perda de carga na sucção" para elevar o NPSHd.',
    whatToLearn:
      'Dominar a equação do NPSH disponível e saber o efeito de cada manobra operacional (rotação, válvula na sucção, nível do tanque, temperatura) sobre a cavitação.'
  },
  {
    id: 'sms',
    name: 'Segurança, Meio Ambiente e Saúde',
    shortName: 'SMS',
    color: '#047857',
    questions2026: [53],
    summary2023:
      'Referência comparativa: normas básicas de segurança, EPIs e conceitos ambientais isolados.',
    summary2026:
      'Fato documental (Prova 14 — Q53 explícita sobre segregação segura de resíduos, além de transversalidade em Q22 [neutralização de vazamento químico] e Q46 [segurança funcional SIS]): o SMS aparece integrado às decisões operacionais e ambientais de campo.',
    statementDifference:
      'Mesmo quando direto (Q53), exige critério técnico de segurança industrial (compatibilidade química e periculosidade) acima de critérios meramente logísticos.',
    requiredKnowledge:
      'Segregação e compatibilidade de resíduos industriais, contenção/neutralização de vazamentos químicos e camadas de proteção operacional.',
    requiredReasoning:
      'Priorizar critérios intrínsecos de risco (características e incompatibilidade química) sobre variáveis operacionais secundárias (distância, área ou frequência).',
    exampleComparison:
      'Na Q53, o candidato deve descartar opções logísticas plausíveis (área de geração, distância, frequência) e escolher características e compatibilidade dos resíduos.',
    whatToLearn:
      'Integrar segurança de processo e gestão ambiental às operações de manutenção, limpeza química e transferência de produtos.'
  }
];

export const EVOLUTION_EXAMPLES = [
  {
    id: 'bombas',
    title: 'Exemplo 1 — Bombas',
    nucleus: 'Equipamentos, Tubulações e Bombas',
    pattern2023: 'Identificação de uma bomba volumétrica rotativa (reconhecimento de princípio construtivo e classificação).',
    pattern2026: 'Q60 (Prova 14): Diagnóstico de cavitação a partir de sintomas operacionais (queda repentina de vazão, ruído de "pedregulhos", vibração e erosão no rotor) e escolha da intervenção capaz de aumentar o NPSH disponível (reduzir perda de carga na sucção).',
    whyDifferent:
      'Em 2023 basta reconhecer o equipamento em uma figura ou definição. Em 2026, o candidato precisa ligar sintoma físico → fenômeno termohidráulico (vaporização na sucção) → parâmetro de projeto (NPSHd vs NPSHr) → ação corretiva segura, descartando ações que agravam o problema (como aumentar rotação ou estrangular a sucção).'
  },
  {
    id: 'instrumentacao',
    title: 'Exemplo 2 — Instrumentação',
    nucleus: 'Instrumentação, Medição e Controle',
    pattern2023: 'Reconhecimento de instrumentos, princípios de medição e propriedades metrológicas.',
    pattern2026: 'Q42 a Q46 (Prova 14): Interpretação de TAG ANSI/ISA-5.1 (FIT-2103), dinâmica do nível com controlador em manual (LIC-1205), conversão 4–20 mA com zero vivo, especificação de válvula Fail Open (ar-para-fechar) e independência entre controle (BPCS) e segurança (SIS).',
    whyDifferent:
      'O mesmo domínio deixa de ser vocabulário estático para virar leitura sistêmica de malha: o candidato simula mentalmente o que acontece no tanque TQ-12 quando a malha é aberta e avalia o risco caso falte ar ou haja falha de componente compartilhado.'
  },
  {
    id: 'fluidos',
    title: 'Exemplo 3 — Mecânica dos Fluidos',
    nucleus: 'Mecânica dos Fluidos',
    pattern2023: 'Aplicação de conceitos e cálculos delimitados (pressão hidrostática, vazão, Stevin).',
    pattern2026: 'Q58 (Prova 14): Análise comparativa entre perdas de carga distribuídas (oleoduto enterrado de 120 km retilíneo) e localizadas (trecho curto de manifold com válvula de controle, redução de diâmetro e duas curvas de 90°).',
    whyDifferent:
      'Mesmo mantendo questões de cálculo delimitado (como Q35, Q36 e Q48), a banca passa a cobrar julgamento físico de engenharia em instalações reais, exigindo distinguir onde domina o atrito contínuo (f·L/D) de onde dominam as singularidades (ΣK).'
  }
];

/**
 * 38 tópicos programáticos organizados pelos 8 núcleos,
 * distinguindo conteúdo expressamente previsto no edital vs conteúdo correlato identificado nas questões,
 * sem eliminar tópicos apenas porque não apareceram na prova de 2026.3.
 */
export const SYLLABUS_TOPICS: SyllabusTopic[] = [
  // QUÍMICA E FÍSICO-QUÍMICA (9 tópicos)
  {
    id: 'q_estrutura_atomica',
    code: 'QUI-01',
    name: 'Estrutura atômica, natureza elétrica e formação de íons',
    nucleus: 'quimica',
    description: 'Partículas subatômicas, número atômico, massa e formação de cátions e ânions por transferência de elétrons.',
    subtopics: ['Prótons, nêutrons e elétrons', 'Cátions e ânions', 'Nuclídeos: isótopos, isóbaros e isótonos'],
    editalType: 'expresso',
    relation2023: 'Cobrança conceitual direta sobre partículas fundamentais e semelhanças atômicas.',
    relation2026: 'Presente em Q21 (formação de Na+ e Cl- em meios corrosivos) e Q26 (nuclídeos e tabela periódica).',
    relatedQuestions2026: [21, 26],
    prerequisites: ['Noções básicas de átomo neutro'],
    formulas: [{ formula: 'A = Z + N', meaning: 'Número de massa = prótons + nêutrons' }],
    priority: 'alta'
  },
  {
    id: 'q_tabela_periodica',
    code: 'QUI-02',
    name: 'Classificação periódica e propriedades dos elementos',
    nucleus: 'quimica',
    description: 'Localização em períodos e grupos na Tabela Periódica (fornecida na prova) e propriedades periódicas.',
    subtopics: ['Períodos e grupos (1 a 18)', 'Metais, ametais e semimetais', 'Eletronegatividade e raio atômico'],
    editalType: 'expresso',
    relation2023: 'Identificação direta de famílias e tendências periódicas.',
    relation2026: 'Cobrada de forma integrada na Q26 usando a Tabela Periódica oficial do caderno de prova.',
    relatedQuestions2026: [26],
    prerequisites: ['Estrutura atômica'],
    formulas: [],
    priority: 'media'
  },
  {
    id: 'q_ligacoes_hibridizacao',
    code: 'QUI-03',
    name: 'Ligações químicas, geometria molecular e hibridização',
    nucleus: 'quimica',
    description: 'Ligações iônicas, covalentes (polares e apolares), metálicas e hibridização sp, sp2 e sp3.',
    subtopics: ['Ligação iônica vs covalente', 'Polaridade de ligações e moléculas', 'Hibridização de orbitais (sp, sp2, sp3)'],
    editalType: 'expresso',
    relation2023: 'Classificação direta de ligações e forças intermoleculares.',
    relation2026: 'Cobrada na Q28 (hibridização sp2 e ligação covalente polar no SO2).',
    relatedQuestions2026: [28],
    prerequisites: ['Tabela periódica e valência'],
    formulas: [{ formula: 'Domínios = ligantes + pares livres', meaning: '2→sp | 3→sp2 | 4→sp3' }],
    priority: 'media'
  },
  {
    id: 'q_funcoes_inorganicas',
    code: 'QUI-04',
    name: 'Funções inorgânicas e reações de neutralização',
    nucleus: 'quimica',
    description: 'Ácidos, bases, sais e óxidos (básicos, ácidos e neutros) em processos industriais e corrosivos.',
    subtopics: ['Ácidos e bases de Arrhenius', 'Sais e hidrólise', 'Óxidos básicos (CaO) e óxidos ácidos (CO2)'],
    editalType: 'expresso',
    relation2023: 'Nomenclatura e identificação isolada de funções.',
    relation2026: 'Cobrada na Q25 em contexto de contaminantes e água em petróleo/derivados.',
    relatedQuestions2026: [25],
    prerequisites: ['Ligações químicas'],
    formulas: [{ formula: 'Ácido + Base → Sal + H2O', meaning: 'Reação de neutralização' }],
    priority: 'alta'
  },
  {
    id: 'q_estequiometria',
    code: 'QUI-05',
    name: 'Cálculos estequiométricos, pureza e reagente limitante',
    nucleus: 'quimica',
    description: 'Relações molares, massa molar, grau de pureza comercial, rendimento e excesso de reagentes.',
    subtopics: ['Mol e massa molar', 'Pureza de reagentes comerciais', 'Reagente limitante e em excesso'],
    editalType: 'expresso',
    relation2023: 'Cálculos estequiométricos diretos com um único reagente puro.',
    relation2026: 'Forte presença em Q22 (neutralização de H2SO4 com NaHCO3 90% puro) e Q29 (limitante + gases).',
    relatedQuestions2026: [22, 29],
    prerequisites: ['Balanceamento de equações'],
    formulas: [{ formula: 'n = m / M', meaning: 'Número de mols = massa / massa molar' }],
    priority: 'alta'
  },
  {
    id: 'q_solucoes_dissociacao',
    code: 'QUI-06',
    name: 'Sistemas aquosos: dissolução, dissociação e ionização',
    nucleus: 'quimica',
    description: 'Comportamento de solutos iônicos e moleculares em água, solvatação e condutividade eletrolítica.',
    subtopics: ['Dissociação iônica e solvatação', 'Dissolução molecular (sacarose/etanol)', 'Ionização de ácidos'],
    editalType: 'expresso',
    relation2023: 'Diferenciação conceitual entre eletrólitos e não eletrólitos.',
    relation2026: 'Cobrada na Q23 comparando NaCl, sacarose e etanol em operações industriais.',
    relatedQuestions2026: [23],
    prerequisites: ['Ligações químicas'],
    formulas: [],
    priority: 'alta'
  },
  {
    id: 'q_concentracao',
    code: 'QUI-07',
    name: 'Concentração de soluções e conversão de unidades',
    nucleus: 'quimica',
    description: 'Concentração comum (g/L), título (% m/m), densidade e concentração molar (mol/L).',
    subtopics: ['Título em massa (% m/m)', 'Densidade da solução', 'Molaridade (mol/L) e diluição'],
    editalType: 'expresso',
    relation2023: 'Aplicação direta de C = m/V ou M = n/V.',
    relation2026: 'Cobrada na Q24 (solução de NaOH 20% m/m e d = 1,20 g/mL para limpeza química).',
    relatedQuestions2026: [24],
    prerequisites: ['Massa molar e regras de três'],
    formulas: [{ formula: 'M = (1000 · d · τ) / MM', meaning: 'Relação entre densidade (g/mL), título e molaridade' }],
    priority: 'alta'
  },
  {
    id: 'q_gases_estequiometria',
    code: 'QUI-08',
    name: 'Comportamento ideal dos gases e misturas gasosas',
    nucleus: 'quimica',
    description: 'Equação de Clapeyron (PV = nRT), pressão parcial, fração molar e estequiometria com gases.',
    subtopics: ['Equação de estado dos gases ideais', 'Pressão total e pressões parciais', 'Conversão °C → K'],
    editalType: 'expresso',
    relation2023: 'Uso isolado de P1V1/T1 = P2V2/T2 ou PV = nRT.',
    relation2026: 'Integrada a estequiometria + reagente em excesso na Q29 e ao equilíbrio químico na Q31.',
    relatedQuestions2026: [29, 31],
    prerequisites: ['Estequiometria'],
    formulas: [{ formula: 'P · V = n · R · T', meaning: 'R = 0,082 atm·L/(mol·K) e T em Kelvin' }],
    priority: 'alta'
  },
  {
    id: 'q_oxirreducao',
    code: 'QUI-09',
    name: 'Oxirredução, número de oxidação (Nox) e eletroquímica básica',
    nucleus: 'quimica',
    description: 'Cálculo de Nox, identificação de agente oxidante/redutor, balanceamento de elétrons e base da corrosão.',
    subtopics: ['Variação de Nox', 'Semirreações em meio ácido/básico', 'Corrosão e proteção catódica (conceito correlato)'],
    editalType: 'expresso',
    relation2023: 'Identificação de espécie oxidada/reduzida e pilhas básicas.',
    relation2026: 'Cobrada na Q30 (semirreação do iodato IO3- em meio ácido).',
    relatedQuestions2026: [30],
    prerequisites: ['Funções inorgânicas'],
    formulas: [{ formula: 'Oxidação: perda de e- (Nox sobe) | Redução: ganho de e- (Nox desce)', meaning: 'Regra fundamental redox' }],
    priority: 'alta'
  },
  {
    id: 'q_equilibrio_quimico',
    code: 'QUI-10',
    name: 'Equilíbrio químico homogêneo e heterogêneo (Kc e Kp)',
    nucleus: 'quimica',
    description: 'Constantes Kc e Kp, exclusão de sólidos/líquidos puros, deslocamento de equilíbrio (Le Chatelier).',
    subtopics: ['Expressão de Kc e Kp', 'Relação Kp = Kc·(RT)^Δn', 'Princípio de Le Chatelier'],
    editalType: 'expresso',
    relation2023: 'Deslocamento de equilíbrio qualitativo ou cálculo direto de Kc.',
    relation2026: 'Cobrada na Q31 (decomposição heterogênea do NH4HS sólido exigindo Kp → Kc).',
    relatedQuestions2026: [31],
    prerequisites: ['Gases ideais'],
    formulas: [{ formula: 'Kp = Kc · (R · T)^Δn', meaning: 'Δn = mols gasosos produtos − reagentes' }],
    priority: 'alta'
  },
  {
    id: 'q_separacao_misturas',
    code: 'QUI-11',
    name: 'Separação de misturas e propriedades físicas dos materiais',
    nucleus: 'quimica',
    description: 'Filtração, decantação, centrifugação, destilação simples/fracionada aplicadas a resíduos e processos.',
    subtopics: ['Misturas homogêneas vs heterogêneas', 'Filtração por meio poroso', 'Destilação por ponto de ebulição'],
    editalType: 'expresso',
    relation2023: 'Associação direta entre tipo de mistura e método de separação.',
    relation2026: 'Cobrada na Q32 em cenário de tratamento de resíduo industrial (água + acetona + particulado).',
    relatedQuestions2026: [32],
    prerequisites: ['Estados físicos e mudanças de fase'],
    formulas: [],
    priority: 'media'
  },
  {
    id: 'q_organica',
    code: 'QUI-12',
    name: 'Química Orgânica: cadeias carbônicas e hidrocarbonetos',
    nucleus: 'quimica',
    description: 'Classificação de cadeias carbônicas, funções orgânicas e propriedades de hidrocarbonetos.',
    subtopics: ['Cadeia acíclica/cíclica, normal/ramificada', 'Homogênea/heterogênea, saturada/insaturada', 'Alcanos, alcenos e aromáticos'],
    editalType: 'expresso',
    relation2023: 'Nomenclatura IUPAC e identificação de funções orgânicas.',
    relation2026: 'Cobrada na Q27 (classificação de cadeia condensada insaturada e ramificada).',
    relatedQuestions2026: [27],
    prerequisites: ['Tetravalência do carbono'],
    formulas: [],
    priority: 'media'
  },
  {
    id: 'q_petroleo_refino',
    code: 'QUI-13',
    name: 'Processamento e refino de petróleo (destilação e craqueamento)',
    nucleus: 'quimica',
    description: 'Etapas primárias e de conversão no refino: dessalgação, destilação atmosférica/a vácuo e craqueamento catalítico.',
    subtopics: ['Destilação fracionada por faixa de ebulição', 'Craqueamento catalítico (FCC)', 'Hidrotratamento (conceito complementar)'],
    editalType: 'correlato',
    relation2023: 'Conceitos gerais de derivados do petróleo.',
    relation2026: 'Cobrada diretamente na Q33 (destilação fracionada × craqueamento catalítico).',
    relatedQuestions2026: [33],
    prerequisites: ['Separação de misturas e hidrocarbonetos'],
    formulas: [],
    priority: 'alta'
  },

  // MECÂNICA E RESISTÊNCIA DOS MATERIAIS (6 tópicos)
  {
    id: 'm_cinematica_polias',
    code: 'MEC-01',
    name: 'Cinemática angular e transmissão por cabos, tambores e polias',
    nucleus: 'mecanica_resmat',
    description: 'Movimento circular uniforme, acoplamento v = ω·r e vantagem cinemática/mecânica em talhas e roldanas móveis.',
    subtopics: ['Velocidade angular e linear (v = ω·r)', 'Roldana fixa vs roldana móvel', 'Identificação de dados geométricos irrelevantes'],
    editalType: 'expresso',
    relation2023: 'Conversão simples entre rpm, rad/s e velocidade linear.',
    relation2026: 'Cobrada na Q34 (tambor + roldana fixa + roldana móvel com raio distrator de 25 cm).',
    relatedQuestions2026: [34],
    prerequisites: ['Unidades de ângulo e tempo'],
    formulas: [{ formula: 'v_cabo = ω · r_tambor ; v_carga = v_cabo / 2^n', meaning: 'n = número de roldanas móveis' }],
    priority: 'alta'
  },
  {
    id: 'm_dinamica_plano_inclinado',
    code: 'MEC-02',
    name: 'Leis de Newton, força resultante e plano inclinado',
    nucleus: 'mecanica_resmat',
    description: 'Diagrama de corpo livre, decomposição do peso em rampas e cálculo de aceleração.',
    subtopics: ['2ª Lei de Newton (FR = m·a)', 'Decomposição Px = P·senθ e Py = P·cosθ', 'Atrito estático e cinético'],
    editalType: 'expresso',
    relation2023: 'Aplicação direta de F = m·a ou atrito em superfície horizontal.',
    relation2026: 'Cobrada na Q38 (reboque em rampa de 30°).',
    relatedQuestions2026: [38],
    prerequisites: ['Trigonometria básica (sen 30°, cos 30°)'],
    formulas: [{ formula: 'F - P·sen(θ) = m · a', meaning: 'Equação dinâmica na subida sem atrito' }],
    priority: 'media'
  },
  {
    id: 'm_estatica_vetores',
    code: 'MEC-03',
    name: 'Estática do ponto material, composição vetorial e equilíbrio',
    nucleus: 'mecanica_resmat',
    description: 'Equilíbrio de forças concorrentes, cabos de içamento e cálculo de resultante vetorial.',
    subtopics: ['Soma vetorial e Teorema de Pitágoras', 'Condições de equilíbrio ΣFx = 0, ΣFy = 0', 'Momento de uma força (torque)'],
    editalType: 'expresso',
    relation2023: 'Cálculo de torque ou equilíbrio simples.',
    relation2026: 'Cobrada na Q39 (sustentação de carga por dois cabos a 90°).',
    relatedQuestions2026: [39],
    prerequisites: ['Vetores no plano'],
    formulas: [{ formula: 'R = √(F1² + F2² + 2·F1·F2·cosθ)', meaning: 'Para 90°, reduz-se a √(F1² + F2²)' }],
    priority: 'media'
  },
  {
    id: 'm_resmat_tensao_normal',
    code: 'MEC-04',
    name: 'Tensão normal média, deformação e Lei de Hooke',
    nucleus: 'mecanica_resmat',
    description: 'Solicitação axial de tração e compressão, cálculo em MPa e módulo de elasticidade.',
    subtopics: ['Tensão normal σ = F / A', 'Conversão kN, cm², mm² e MPa', 'Deformação específica ε e Lei de Hooke'],
    editalType: 'expresso',
    relation2023: 'Cálculo direto de σ = F/A ou alongamento ΔL = FL/(EA).',
    relation2026: 'Cobrada na Q40 (barra 1 cm × 1 cm sob tração de 1,2 kN → 12 MPa).',
    relatedQuestions2026: [40],
    prerequisites: ['Conversão de áreas e prefixos SI'],
    formulas: [{ formula: 'σ = F / A  (1 MPa = 1 N/mm²)', meaning: 'Tensão normal média uniforme' }],
    priority: 'alta'
  },
  {
    id: 'm_resmat_flexao',
    code: 'MEC-05',
    name: 'Flexão em vigas, esforço cortante e distribuição de tensões',
    nucleus: 'mecanica_resmat',
    description: 'Tensões normais de tração/compressão na flexão e comportamento do cisalhamento transversal (τ = VQ/Ib).',
    subtopics: ['Linha neutra e fibras extremas', 'Compressão vs tração na flexão', 'Tensão cisalhante nula nas bordas livres'],
    editalType: 'expresso',
    relation2023: 'Identificação qualitativa de momento fletor e cortante.',
    relation2026: 'Cobrada com alta precisão conceitual na Q41 (viga biapoiada: fibra superior sofre apenas tensão normal de compressão).',
    relatedQuestions2026: [41],
    prerequisites: ['Tensão normal e estática'],
    formulas: [{ formula: 'σ = -M·y / I  ;  τ = V·Q / (I·b)', meaning: 'Na fibra extrema (y = max), Q = 0 → τ = 0' }],
    priority: 'alta'
  },
  {
    id: 'm_materiais_ensaios',
    code: 'MEC-06',
    name: 'Propriedades mecânicas dos materiais e ensaios (tração/dureza)',
    nucleus: 'mecanica_resmat',
    description: 'Diagrama tensão-deformação, limite de escoamento, resistência à tração, ductilidade e tenacidade.',
    subtopics: ['Região elástica vs plástica', 'Limite de escoamento e ruptura', 'Materiais dúcteis vs frágeis'],
    editalType: 'expresso',
    relation2023: 'Leitura conceitual de propriedades no ensaio de tração.',
    relation2026: 'Não apareceu questão isolada de ensaio de tração em 2026.3, mas segue no edital como base para integridade de dutos.',
    relatedQuestions2026: [],
    prerequisites: ['Tensão normal e deformação'],
    formulas: [{ formula: 'σ = E · ε', meaning: 'Região elástica linear (Lei de Hooke)' }],
    priority: 'complementacao'
  },

  // MECÂNICA DOS FLUIDOS (5 tópicos)
  {
    id: 'f_hidrostatica_pressao',
    code: 'FLU-01',
    name: 'Pressão, princípio de Pascal e Teorema de Stevin',
    nucleus: 'fluidos',
    description: 'Pressão manométrica e absoluta, transmissão hidráulica (prensas/pistões) e coluna de fluido.',
    subtopics: ['Definição de pressão p = F/A', 'Teorema de Stevin ΔP = ρ·g·Δh', 'Pressão manométrica × absoluta'],
    editalType: 'expresso',
    relation2023: 'Cálculos delimitados de pressão hidrostática e manômetros em U.',
    relation2026: 'Cobrada em Q35 (pistão hidráulico em MPa) e Q48 (barômetro/diferença de altitude via Stevin).',
    relatedQuestions2026: [35, 48],
    prerequisites: ['Massa específica e unidades SI'],
    formulas: [{ formula: 'p = F / A  ;  ΔP = ρ · g · Δh', meaning: '1 Pa = 1 N/m² ; 1 MPa = 10^6 Pa' }],
    priority: 'alta'
  },
  {
    id: 'f_vazao_continuidade',
    code: 'FLU-02',
    name: 'Vazão volumétrica/mássica e Equação da Continuidade',
    nucleus: 'fluidos',
    description: 'Cálculo de vazão por volume/tempo e velocidade média em tubulações (Q = A·v).',
    subtopics: ['Vazão Q = V/Δt = A·v', 'Vazão mássica ṁ = ρ·Q', 'Conversões m³/h ↔ m³/min ↔ L/s'],
    editalType: 'expresso',
    relation2023: 'Cálculo direto da variação de velocidade em redução de diâmetro.',
    relation2026: 'Cobrada em Q36 (enchimento de reservatório em m³/min) e aplicada na dinâmica de tanque da Q43.',
    relatedQuestions2026: [36, 43],
    prerequisites: ['Geometria espacial básica'],
    formulas: [{ formula: 'Q = V / Δt = A · v', meaning: 'Para fluido incompressível, A1·v1 = A2·v2' }],
    priority: 'alta'
  },
  {
    id: 'f_bernoulli_energia',
    code: 'FLU-03',
    name: 'Equação de Bernoulli e balanço de energia mecânica',
    nucleus: 'fluidos',
    description: 'Energia de pressão, cinética e potencial em escoamento, base para medição diferencial e bombas.',
    subtopics: ['Carga de pressão (P/γ)', 'Carga cinética (v²/2g) e potencial (z)', 'Linha piezométrica e linha de energia'],
    editalType: 'expresso',
    relation2023: 'Aplicação algébrica entre dois pontos sem ou com perda de carga dada.',
    relation2026: 'Base implícita para análise de perdas de carga (Q58) e cálculo de NPSH disponível na sucção (Q60).',
    relatedQuestions2026: [58, 60],
    prerequisites: ['Stevin e Continuidade'],
    formulas: [{ formula: 'P1/γ + v1²/(2g) + z1 + Hb = P2/γ + v2²/(2g) + z2 + hp', meaning: 'Equação da Energia com bomba e perda de carga' }],
    priority: 'alta'
  },
  {
    id: 'f_perdas_carga',
    code: 'FLU-04',
    name: 'Perda de carga distribuída (major) e localizada (minor)',
    nucleus: 'fluidos',
    description: 'Atrito ao longo de trechos retos de dutos versus perdas em válvulas, curvas, reduções e manifolds.',
    subtopics: ['Equação de Darcy-Weisbach', 'Fator de atrito e rugosidade (Reynolds)', 'Coeficiente K de singularidades e comprimento equivalente'],
    editalType: 'expresso',
    relation2023: 'Conceito de perda de carga e fatores que aumentam o atrito.',
    relation2026: 'Cobrada na Q58 comparando trecho A (oleoduto 120 km) e trecho B (manifold de recebimento).',
    relatedQuestions2026: [58, 60],
    prerequisites: ['Escoamento laminar/turbulento e Bernoulli'],
    formulas: [
      { formula: 'hf = f · (L/D) · (v²/2g)', meaning: 'Perda de carga distribuída' },
      { formula: 'hL = ΣK · (v²/2g)', meaning: 'Perda de carga localizada em acessórios' }
    ],
    priority: 'alta'
  },
  {
    id: 'f_viscosidade_reynolds',
    code: 'FLU-05',
    name: 'Propriedades dos fluidos, viscosidade e Número de Reynolds',
    nucleus: 'fluidos',
    description: 'Viscosidade dinâmica e cinemática, fluidos newtonianos e regimes laminar/turbulento.',
    subtopics: ['Viscosidade μ e ν = μ/ρ', 'Número de Reynolds Re = ρvD/μ', 'Regime laminar (Re < 2100) vs turbulento'],
    editalType: 'expresso',
    relation2023: 'Cálculo ou identificação de regime de escoamento pelo número de Reynolds.',
    relation2026: 'Não caiu cálculo isolado de Re em 2026.3, mas fundamenta o atrito e perda de carga em oleodutos.',
    relatedQuestions2026: [],
    prerequisites: ['Unidades dinâmicas'],
    formulas: [{ formula: 'Re = (ρ · v · D) / μ', meaning: 'Adimensional que governa o regime de escoamento' }],
    priority: 'media'
  },

  // INSTRUMENTAÇÃO, MEDIÇÃO E CONTROLE (6 tópicos)
  {
    id: 'i_metrologia_si',
    code: 'INS-01',
    name: 'Sistema Internacional (SI), grandezas e algarismos significativos',
    nucleus: 'instrumentacao',
    description: 'Unidades fundamentais e derivadas do SI (Hz, Pa, N, J, W), prefixos e precisão metrológica.',
    subtopics: ['Unidades SI (Hz = ciclos/s)', 'Algarismos significativos e arredondamento', 'Exatidão, precisão, repetibilidade e histerese'],
    editalType: 'expresso',
    relation2023: 'Propriedades metrológicas (exatidão vs precisão, erro sistemático vs aleatório).',
    relation2026: 'Cobrada em Q37 (definição de hertz) e Q47 (algarismos significativos em 0,02040 m).',
    relatedQuestions2026: [37, 47],
    prerequisites: ['Notação científica'],
    formulas: [{ formula: '1 Hz = 1 s^-1', meaning: 'Ciclos por segundo no SI' }],
    priority: 'media'
  },
  {
    id: 'i_isa51_tag',
    code: 'INS-02',
    name: 'Simbologia e identificação funcional de instrumentos (ANSI/ISA-5.1)',
    nucleus: 'instrumentacao',
    description: 'Leitura de fluxogramas P&ID, formação de TAGs (1ª letra = variável, seguintes = funções) e localização.',
    subtopics: ['Variáveis medidas (F, L, P, T)', 'Funções (I, T, C, E, Q, V, S, A)', 'Diferença entre símbolo de localização e TAG funcional'],
    editalType: 'expresso',
    relation2023: 'Reconhecimento básico do significado isolado de siglas (FT, PT, LT).',
    relation2026: 'Cobrada na Q42 exigindo construir o TAG FIT-2103 a partir de especificação funcional e regra de localização da norma.',
    relatedQuestions2026: [42],
    prerequisites: ['Grandezas de processo'],
    formulas: [{ formula: 'TAG = [Variável] + [Modificador/Funções] - [Malha]', meaning: 'Ex.: FIT-2103 (Flow Indicating Transmitter)' }],
    priority: 'alta'
  },
  {
    id: 'i_sinal_4_20ma',
    code: 'INS-03',
    name: 'Transmissores analógicos 4–20 mA, LRV, URV e calibração',
    nucleus: 'instrumentacao',
    description: 'Transmissão a dois fios, conceito de zero vivo (4 mA), span, LRV/URV e interpolação linear.',
    subtopics: ['Escala 4–20 mA (span = 16 mA)', 'Vantagens do zero vivo (detecção de fio rompido)', 'Conversão corrente ↔ variável de processo'],
    editalType: 'expresso',
    relation2023: 'Conversão simples ou identificação do padrão 4–20 mA.',
    relation2026: 'Cobrada na Q44 com LRV ≠ 0 (200 a 1.200 kPa) exigindo precisão de leitura de laço (13,6 mA → 800 kPa).',
    relatedQuestions2026: [44],
    prerequisites: ['Proporção linear'],
    formulas: [{ formula: 'PV = LRV + [(I - 4) / 16] · (URV - LRV)', meaning: 'Equação universal do laço 4–20 mA' }],
    priority: 'alta'
  },
  {
    id: 'i_malha_manual_auto',
    code: 'INS-04',
    name: 'Malhas de controle: modo Manual vs Automático e dinâmica de processos',
    nucleus: 'instrumentacao',
    description: 'Funcionamento da malha fechada (sensor → transmissor → controlador → elemento final) e efeito da transferência para manual.',
    subtopics: ['Malha aberta (Manual) vs fechada (Automático)', 'Ação direta e reversa', 'Processos integradores (nível em tanques)'],
    editalType: 'expresso',
    relation2023: 'Identificação dos blocos de uma malha de realimentação.',
    relation2026: 'Cobrada em alto nível operacional na Q43 (tanque TQ-12 com LIC-1205 em manual e entrada > saída).',
    relatedQuestions2026: [43],
    prerequisites: ['Vazão e balanço de massa'],
    formulas: [{ formula: 'ΔV/Δt = Q_in - Q_out', meaning: 'Em manual, abertura fixa não corrige desvio de nível' }],
    priority: 'alta'
  },
  {
    id: 'i_valvulas_falha_segura',
    code: 'INS-05',
    name: 'Válvulas de controle pneumáticas e ação de falha segura (FO / FC)',
    nucleus: 'instrumentacao',
    description: 'Atuador mola-diafragma, ação ar-para-fechar (Fail Open) vs ar-para-abrir (Fail Close) em proteção de equipamentos.',
    subtopics: ['Fail Open (FO / Ar-para-Fechar)', 'Fail Close (FC / Ar-para-Abrir)', 'Posicionador e linha de recirculação de bomba'],
    editalType: 'expresso',
    relation2023: 'Reconhecimento de tipos de válvulas (gaveta, globo, esfera, retenção).',
    relation2026: 'Cobrada na Q45 exigindo definir ação ar-para-fechar (Fail Open) na FV-3110 para proteger bomba centrífuga sem fonte auxiliar.',
    relatedQuestions2026: [45],
    prerequisites: ['Operação básica de bombas'],
    formulas: [{ formula: 'Sem ar: a mola vence! Se o ar fecha → mola abre (FO).', meaning: 'Regra de ouro de falha segura' }],
    priority: 'alta'
  },
  {
    id: 'i_sis_seguranca_funcional',
    code: 'INS-06',
    name: 'Sistemas Instrumentados de Segurança (SIS) e independência do BPCS',
    nucleus: 'instrumentacao',
    description: 'Separação física e lógica entre malha de controle básico (BPCS) e camada de proteção contra sobrepressão (SIS).',
    subtopics: ['Camadas de proteção (BPCS × SIS)', 'Sensores, resolvedor lógico e elementos finais dedicados', 'Eliminação de falha comum por compartilhamento'],
    editalType: 'correlato',
    relation2023: 'Conceitos gerais de intertravamento e alarmes.',
    relation2026: 'Cobrada na Q46 sobre estação de bloqueio EB-04 e objetivo de segurança funcional da separação integral.',
    relatedQuestions2026: [46],
    prerequisites: ['Malhas de controle'],
    formulas: [],
    priority: 'alta'
  },

  // TERMOLOGIA E TERMODINÂMICA (5 tópicos)
  {
    id: 't_transferencia_calor',
    code: 'TER-01',
    name: 'Mecanismos de transferência de calor: condução, convecção e radiação',
    nucleus: 'termodinamica',
    description: 'Processos de troca térmica em paredes de dutos, fluidos sob gravidade e superfícies aquecidas.',
    subtopics: ['Condução térmica em sólidos', 'Convecção natural e forçada em fluidos', 'Radiação térmica (ondas eletromagnéticas)'],
    editalType: 'expresso',
    relation2023: 'Definições diretas e exemplos cotidianos.',
    relation2026: 'Cobrada na Q49 contextualizada em processos industriais.',
    relatedQuestions2026: [49],
    prerequisites: ['Conceito de temperatura e calor'],
    formulas: [{ formula: 'q = -k·A·(ΔT/Δx)  [Condução]', meaning: 'Lei de Fourier (conceito qualitativo)' }],
    priority: 'alta'
  },
  {
    id: 't_primeira_lei',
    code: 'TER-02',
    name: 'Primeira Lei da Termodinâmica e função de estado (ΔU)',
    nucleus: 'termodinamica',
    description: 'Balanço de energia em sistemas fechados (ΔU = Q - W), convenção de sinais e independência do caminho.',
    subtopics: ['Calor Q, Trabalho W e Energia Interna U', 'Convenção de sinais IUPAC/Física', 'Processos entre mesmos estados inicial e final'],
    editalType: 'expresso',
    relation2023: 'Cálculo direto de ΔU = Q - W em uma única transformação.',
    relation2026: 'Cobrada na Q50 comparando dois processos I e II entre os mesmos estados.',
    relatedQuestions2026: [50],
    prerequisites: ['Conservação de energia'],
    formulas: [{ formula: 'ΔU = Q - W', meaning: 'Q > 0 (recebe calor), W > 0 (realiza trabalho)' }],
    priority: 'alta'
  },
  {
    id: 't_energia_interna_pv',
    code: 'TER-03',
    name: 'Diagramas P-V, trabalho termodinâmico e energia interna de gases ideais',
    nucleus: 'termodinamica',
    description: 'Leitura de diagramas P-V, cálculo de trabalho pela área e variação da energia interna via Δ(PV) = nRΔT.',
    subtopics: ['Trabalho como área no diagrama P-V', 'Relação ΔU = n·Cv·ΔT', 'Equivalência 1 kPa·L = 1 J'],
    editalType: 'expresso',
    relation2023: 'Cálculo de trabalho isobárico (W = P·ΔV) ou isotérmico conceitual.',
    relation2026: 'Cobrada com alta integração na Q59 (compressão de N2 em diagrama P-V pedindo ΔU, com a área como distrator!).',
    relatedQuestions2026: [59],
    prerequisites: ['Equação de Clapeyron e 1ª Lei'],
    formulas: [{ formula: 'ΔU = (n·Cv / n·R) · (P2V2 - P1V1)', meaning: 'Atalho direto para gás ideal em diagrama P-V' }],
    priority: 'alta'
  },
  {
    id: 't_ciclo_carnot',
    code: 'TER-04',
    name: 'Segunda Lei da Termodinâmica, entropia e Ciclo de Carnot',
    nucleus: 'termodinamica',
    description: 'Máquinas térmicas, rendimento máximo teórico de Carnot e leitura de diagrama T-S.',
    subtopics: ['Diagrama Temperatura × Entropia (T-S)', 'Rendimento η = 1 - Tc/Th', 'Limites físicos da 2ª Lei'],
    editalType: 'expresso',
    relation2023: 'Aplicação direta de η = 1 - Tc/Th com temperaturas dadas em texto.',
    relation2026: 'Cobrada na Q57 por meio da leitura de diagrama T-S de motor diesel de bomba em terminal.',
    relatedQuestions2026: [57],
    prerequisites: ['Escala Kelvin e 1ª Lei'],
    formulas: [{ formula: 'η_max = 1 - (Tc / Th)', meaning: 'Temperaturas obrigatoriamente em Kelvin (K)' }],
    priority: 'alta'
  },
  {
    id: 't_calorimetria_dilatacao',
    code: 'TER-05',
    name: 'Calorimetria, mudanças de fase e dilatação térmica em dutos',
    nucleus: 'termodinamica',
    description: 'Calor sensível (Q = mcΔT), calor latente (Q = mL) e dilatação linear/volumétrica de tubulações e produtos.',
    subtopics: ['Calor sensível vs latente', 'Equilíbrio térmico', 'Dilatação térmica linear em dutos (α)'],
    editalType: 'expresso',
    relation2023: 'Cálculos tradicionais de calorimetria ou dilatação linear de barras/tubos.',
    relation2026: 'Não caiu questão isolada em 2026.3, mas integra raciocínio de temperatura, vaporização e dilatação.',
    relatedQuestions2026: [],
    prerequisites: ['Escalas termométricas'],
    formulas: [{ formula: 'ΔL = L0 · α · ΔT  ;  Q = m·c·ΔT', meaning: 'Dilatação linear e calor sensível' }],
    priority: 'complementacao'
  },

  // ELETRICIDADE E ELETROMAGNETISMO (5 tópicos)
  {
    id: 'e_eletrostatica',
    code: 'ELE-01',
    name: 'Eletrostática: processos de eletrização e cargas elétricas',
    nucleus: 'eletricidade',
    description: 'Eletrização por atrito, contato e indução; aterramento e risco de descarga eletrostática em terminais.',
    subtopics: ['Atrito (corpos neutros isolantes)', 'Contato e redistribuição', 'Indução e polarização'],
    editalType: 'expresso',
    relation2023: 'Definições conceituais de eletrização e Lei de Coulomb.',
    relation2026: 'Cobrada na Q51 (eletrização por atrito entre isolantes).',
    relatedQuestions2026: [51],
    prerequisites: ['Estrutura elétrica da matéria'],
    formulas: [{ formula: 'Q = n · e', meaning: 'Quantização da carga elétrica (e = 1,6 × 10^-19 C)' }],
    priority: 'media'
  },
  {
    id: 'e_corrente_eletrica',
    code: 'ELE-02',
    name: 'Corrente elétrica média, carga elétrica e condutores',
    nucleus: 'eletricidade',
    description: 'Definição de corrente média (i = ΔQ/Δt), sentido convencional e cálculo ponderado em múltiplos intervalos.',
    subtopics: ['Corrente contínua e média', 'Unidade Ampère (C/s)', 'Soma de cargas em intervalos consecutivos'],
    editalType: 'expresso',
    relation2023: 'Cálculo direto de i = Q/t em intervalo único.',
    relation2026: 'Cobrada na Q54 com dois intervalos de durações distintas (2,0 s e 3,0 s) para testar média ponderada no tempo.',
    relatedQuestions2026: [54],
    prerequisites: ['Aritmética básica'],
    formulas: [{ formula: 'i_m = ΔQ_total / Δt_total', meaning: 'Nunca fazer média aritmética simples das correntes se Δt forem diferentes' }],
    priority: 'media'
  },
  {
    id: 'e_lei_ohm',
    code: 'ELE-03',
    name: 'Leis de Ohm, circuitos elétricos e potência dissipada',
    nucleus: 'eletricidade',
    description: 'Resistor ôhmico (U = R·I), associação em série/paralelo e potência elétrica em motores e aquecedores.',
    subtopics: ['1ª Lei de Ohm (U = R·I)', '2ª Lei de Ohm (resistividade)', 'Potência elétrica P = U·I = R·I²'],
    editalType: 'expresso',
    relation2023: 'Cálculo de resistência equivalente e corrente em circuitos simples.',
    relation2026: 'Cobrada na Q52 (proporcionalidade entre ddp e corrente em resistor ôhmico a temperatura constante).',
    relatedQuestions2026: [52],
    prerequisites: ['Corrente elétrica'],
    formulas: [{ formula: 'U = R · I  ;  P = U · I', meaning: 'Para R constante, I é diretamente proporcional a U' }],
    priority: 'alta'
  },
  {
    id: 'e_magnetismo_lorentz',
    code: 'ELE-04',
    name: 'Campo magnético e força magnética sobre cargas (Lorentz)',
    nucleus: 'eletricidade',
    description: 'Interação de cargas móveis e correntes com campo magnético (F = |q|vBsenθ) e indução eletromagnética.',
    subtopics: ['Força magnética F = |q|vBsenθ', 'Regra da mão direita / trajetória circular', 'Indução de Faraday-Lenz'],
    editalType: 'expresso',
    relation2023: 'Identificação de linhas de campo ou cálculo simples de força magnética.',
    relation2026: 'Cobrada na Q55 utilizando contexto geofísico da Anomalia Magnética do Atlântico Sul (AMAS).',
    relatedQuestions2026: [55],
    prerequisites: ['Vetores e carga elétrica'],
    formulas: [{ formula: 'F = |q| · v · B · sen(θ)', meaning: 'Proporcional ao módulo do campo B quando θ = 90°' }],
    priority: 'media'
  },
  {
    id: 'e_espectro_ondas',
    code: 'ELE-05',
    name: 'Ondas eletromagnéticas e aplicações industriais (END)',
    nucleus: 'eletricidade',
    description: 'Regiões do espectro eletromagnético (rádio, micro-ondas, IV, visível, UV, raios-X, gama) e ensaios não destrutivos.',
    subtopics: ['Frequência, comprimento de onda e energia', 'Produção e uso industrial de Raios-X', 'Inspeção radiográfica de soldas em dutos'],
    editalType: 'expresso',
    relation2023: 'Ordenação básica do espectro eletromagnético.',
    relation2026: 'Cobrada na Q56 aplicada à inspeção radiográfica de soldas em dutos metálicos.',
    relatedQuestions2026: [56],
    prerequisites: ['Conceito de onda e frequência'],
    formulas: [{ formula: 'c = λ · f', meaning: 'Relação velocidade da luz, comprimento e frequência' }],
    priority: 'complementacao'
  },

  // EQUIPAMENTOS, TUBULAÇÕES E BOMBAS (4 tópicos)
  {
    id: 'eq_bombas_tipos',
    code: 'EQP-01',
    name: 'Classificação de bombas: centrífugas vs deslocamento positivo',
    nucleus: 'equipamentos',
    description: 'Princípios de funcionamento, curva característica H×Q e comportamento de vazão diante da contrapressão.',
    subtopics: ['Bombas centrífugas (dinâmicas)', 'Bombas volumétricas (alternativas e rotativas)', 'Influência da pressão na vazão'],
    editalType: 'expresso',
    relation2023: 'Identificação direta de bomba volumétrica rotativa.',
    relation2026: 'Integrada em Q43 (bomba de deslocamento positivo mantém 260 m³/h constantes) e Q45 (recirculação mínima de bomba centrífuga).',
    relatedQuestions2026: [43, 45],
    prerequisites: ['Vazão e pressão'],
    formulas: [{ formula: 'Deslocamento positivo: Q ≈ constante (independe de ΔP)', meaning: 'Por isso exige válvula de alívio na descarga!' }],
    priority: 'alta'
  },
  {
    id: 'eq_bombas_cavitacao_npsh',
    code: 'EQP-02',
    name: 'Cavitação, NPSH disponível e NPSH requerido',
    nucleus: 'equipamentos',
    description: 'Formação e colapso de bolhas de vapor na sucção, sintomas operacionais, danos ao rotor e aumento do NPSHd.',
    subtopics: ['Diferença NPSHd × NPSHr', 'Sintomas: ruído de pedregulhos, vibração, queda de vazão', 'Ações para elevar o NPSHd'],
    editalType: 'expresso',
    relation2023: 'Definição conceitual do fenômeno de cavitação.',
    relation2026: 'Questão emblemática Q60: diagnóstico completo a partir de sintomas de campo e escolha da medida corretiva.',
    relatedQuestions2026: [60],
    prerequisites: ['Pressão de vapor e perda de carga'],
    formulas: [{ formula: 'NPSHd = (P_tanque/γ) + H_s - h_f(sucção) - (P_v/γ)', meaning: 'Condição sem cavitação: NPSHd > NPSHr' }],
    priority: 'alta'
  },
  {
    id: 'eq_tubulacoes_valvulas',
    code: 'EQP-03',
    name: 'Tubulações, manifolds, válvulas industriais e acessórios',
    nucleus: 'equipamentos',
    description: 'Válvulas de bloqueio, controle, retenção e segurança; componentes de manifolds e linhas de dutos.',
    subtopics: ['Válvulas de bloqueio (gaveta/esfera) vs regulagem (globo)', 'Válvulas de retenção e alívio (PSV)', 'Manifolds de recebimento e expedição'],
    editalType: 'expresso',
    relation2023: 'Função básica de tipos de válvulas e conexões.',
    relation2026: 'Presente no cenário da Q45 (FV-3110), Q46 (bloqueio SIS) e Q58 (manifold com redução, curvas e válvula de controle).',
    relatedQuestions2026: [45, 46, 58],
    prerequisites: ['Perda de carga localizada'],
    formulas: [],
    priority: 'alta'
  },
  {
    id: 'eq_tanques_dutos',
    code: 'EQP-04',
    name: 'Tanques de armazenamento, pigging e integridade de dutos',
    nucleus: 'equipamentos',
    description: 'Operação de tanques atmosféricos/teto flutuante, recepção de bateladas, limpeza de dutos (PIG) e inspeção.',
    subtopics: ['Tanques de armazenamento e sistemas de recebimento', 'Inspeção de soldas (END/radiografia)', 'Proteção anticorrosiva e monitoramento'],
    editalType: 'correlato',
    relation2023: 'Noções operacionais de terminais e faixas de dutos.',
    relation2026: 'Contexto recorrente nas questões Q22, Q24, Q42, Q43, Q46, Q56 e Q58.',
    relatedQuestions2026: [22, 24, 42, 43, 46, 56, 58],
    prerequisites: ['Mecânica dos fluidos e materiais'],
    formulas: [],
    priority: 'complementacao'
  },

  // SEGURANÇA, MEIO AMBIENTE E SAÚDE (3 tópicos)
  {
    id: 's_residuos_compatibilidade',
    code: 'SMS-01',
    name: 'Gerenciamento, segregação e compatibilidade de resíduos industriais',
    nucleus: 'sms',
    description: 'Classificação de resíduos (perigosos/inertes), segregação segura antes da estocagem e incompatibilidade química.',
    subtopics: ['Critérios de segregação por periculosidade', 'Incompatibilidade química no armazenamento', 'Classificação NBR 10004'],
    editalType: 'expresso',
    relation2023: 'Conceitos gerais de coleta seletiva e descarte ambiental.',
    relation2026: 'Cobrada diretamente na Q53 (critério seguro de separação de resíduos de manutenção).',
    relatedQuestions2026: [53],
    prerequisites: ['Funções químicas básicas'],
    formulas: [],
    priority: 'alta'
  },
  {
    id: 's_emergencias_quimicas',
    code: 'SMS-02',
    name: 'Atendimento a vazamentos químicos e proteção contra sobrepressão',
    nucleus: 'sms',
    description: 'Contenção e neutralização de produtos perigosos, FISPQ/FDS e camadas de segurança de processo.',
    subtopics: ['Neutralização segura de ácidos/bases', 'Prevenção de sobrepressão em dutos (SIS)', 'Prevenção de incêndio/explosão e aterramento'],
    editalType: 'correlato',
    relation2023: 'Normas regulamentadoras e EPIs básicos.',
    relation2026: 'Integrada em Q22 (vazamento de H2SO4 em duto), Q46 (SIS na estação EB-04) e Q51 (eletrostática).',
    relatedQuestions2026: [22, 46, 51],
    prerequisites: ['Reações de neutralização e instrumentação'],
    formulas: [],
    priority: 'media'
  },
  {
    id: 's_nr_seguranca_trabalho',
    code: 'SMS-03',
    name: 'Normas regulamentadoras (NR-10, NR-13, NR-20, NR-33, NR-35)',
    nucleus: 'sms',
    description: 'Requisitos de segurança com eletricidade, vasos de pressão/tubulações, inflamáveis, espaços confinados e altura.',
    subtopics: ['NR-20 (inflamáveis e combustíveis)', 'NR-13 (caldeiras, vasos e tubulações)', 'NR-10, NR-33 e Permissão de Trabalho (PT)'],
    editalType: 'expresso',
    relation2023: 'Identificação direta de objetivos de NRs e classes de incêndio.',
    relation2026: 'Não houve questão literal de número de NR na Prova 14 de 2026.3, mas permanece no edital como conteúdo de complementação estratégica.',
    relatedQuestions2026: [],
    prerequisites: ['Riscos operacionais básicos'],
    formulas: [],
    priority: 'complementacao'
  }
];
