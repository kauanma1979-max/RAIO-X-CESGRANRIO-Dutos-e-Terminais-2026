import { KnowledgeModule } from '../types';

export const KNOWLEDGE_MODULES: KnowledgeModule[] = [
  {
    id: 'mod_quimica',
    nucleus: 'quimica',
    title: 'Química e Físico-Química Aplicada a Dutos e Terminais',
    subtitle: 'Estequiometria operacional, soluções, equilíbrio químico, gases e processos de refino',
    visualizerId: 'chem_stoich',
    fundamentals: [
      {
        heading: '1. Da estrutura elétrica da matéria às reações de neutralização',
        body: 'Átomos neutros possuem número de prótons igual ao de elétrons. Íons formam-se exclusivamente por ganho (ânions) ou perda (cátions) de elétrons. Em soluções aquosas, compostos iônicos como NaCl sofrem dissociação e solvatação, enquanto substâncias moleculares como sacarose ou etanol sofrem dissolução sem liberar íons.',
        keyTakeaway: 'Reações ácido-base e presença de CO2/CaO em presença de água explicam processos de corrosão e neutralização em faixas de dutos.'
      },
      {
        heading: '2. Estequiometria com pureza, reagente limitante e gases',
        body: 'Na operação industrial, reagentes raramente têm 100% de pureza. Ao neutralizar um ácido derramado com bicarbonato comercial a 90%, calcula-se primeiro a massa pura estequiométrica e divide-se por 0,90. Em reações gasosas fechadas, determina-se primeiro o limitante e soma-se o excesso gasoso aos produtos em PV = nRT.',
        keyTakeaway: 'Pureza < 100% aumenta a massa comercial necessária; excesso gasoso que sobra também exerce pressão total!'
      }
    ],
    practicalApplications: [
      {
        scenario: 'Neutralização de vazamento ácido em faixa de duto',
        equipment: 'Contenção e aplicação de NaHCO3 comercial',
        explanation: 'Exige balancear 2 NaHCO3 : 1 H2SO4 e corrigir pela pureza do produto comercial para não faltar agente neutralizante (Q22).'
      },
      {
        scenario: 'Limpeza química (desengraxe) de equipamentos em terminal',
        equipment: 'Solução aquosa de NaOH 20% (m/m)',
        explanation: 'A conversão da concentração comercial (% massa e densidade) para mol/L orienta dosagem e controle de efluentes (Q24).'
      }
    ],
    cesgranrioExamples: [
      {
        year: '2023',
        reference: 'Perfil comparativo 2023.1',
        description: 'Questões delimitadas pedindo diretamente classificação de cadeia carbônica, cálculo simples de mols ou identificação de função inorgânica.',
        cognitiveDemand: 'Reconhecimento conceitual e cálculo em etapa única.'
      },
      {
        year: '2026',
        reference: 'Prova 14 (Q22, Q24, Q29, Q31, Q32, Q33)',
        description: 'Integração de estequiometria com reagente limitante + Clapeyron (Q29), pureza comercial em vazamento (Q22) e separação de resíduo industrial água+acetona+sólido (Q32).',
        cognitiveDemand: 'Modelagem química em múltiplas etapas e aplicação operacional.'
      }
    ],
    attentionPoints: [
      {
        trap: 'Multiplicar pela pureza em vez de dividir',
        whyItHappens: 'Em vazamentos (Q22), o aluno calcula 840 g de NaHCO3 puro e faz 840 × 0,90 = 756 g (alternativa A).',
        howToAvoid: 'Pergunte sempre: se o saco só tem 90% do produto útil, preciso pegar MAIS ou MENOS pó comercial? Sempre MAIS (dividir por 0,90).'
      },
      {
        trap: 'Esquecer reagente gasoso em excesso na pressão total',
        whyItHappens: 'Na Q29, 16,6 g de etanol não consomem todos os 38,4 g de O2.',
        howToAvoid: 'Calcule os mols iniciais de TODOS os reagentes antes de calcular os mols finais de gases.'
      }
    ],
    formulas: [
      {
        name: 'Molaridade a partir de % m/m e densidade',
        expression: 'M = (1000 · d · τ) / MM',
        units: 'd em g/mL, τ decimal (ex.: 0,20), MM em g/mol → M em mol/L',
        variables: 'd = densidade; τ = título em massa; MM = massa molar',
        workedExample: 'Q24: NaOH 20% m/m, d = 1,20 g/mL, MM = 40 → M = (1000 × 1,20 × 0,20) / 40 = 6,0 mol/L.'
      },
      {
        name: 'Relação Kp e Kc',
        expression: 'Kp = Kc · (R · T)^Δn',
        units: 'R = 0,082 atm·L/(mol·K), T em Kelvin',
        variables: 'Δn = mols gasosos dos produtos − mols gasosos dos reagentes (ignorar sólidos)',
        workedExample: 'Q31: NH4HS(s) ⇌ H2S(g) + NH3(g), Ptotal = 0,80 atm → P_parcial = 0,40 atm → Kp = 0,16; Δn = 2; RT = 40 → Kc = 0,16 / 1600 = 1×10⁻⁴.'
      }
    ],
    trainingQuestions: [
      {
        id: 't_qui_1',
        level: 'basico',
        stem: 'Ao dissolver cloreto de sódio (NaCl) e sacarose (C12H22O11) em recipientes distintos contendo água pura, observa-se respectivamente:',
        alternatives: [
          'dissolução molecular para o NaCl e ionização para a sacarose.',
          'dissociação iônica com solvatação para o NaCl e dissolução molecular para a sacarose.',
          'reação química irreversível em ambos os recipientes.',
          'formação de cátions de sacarose em solução.',
          'precipitação imediata do NaCl por ser sólido iônico.'
        ],
        correctIndex: 1,
        explanation: 'Compostos iônicos sólidos (NaCl) separam seus íons pré-existentes (dissociação + solvatação). A sacarose é molecular e apenas dispersa moléculas neutras (dissolução).',
        skills: ['conhecimentoTeorico']
      },
      {
        id: 't_qui_2',
        level: 'intermediario',
        stem: 'Uma solução aquosa de KOH (MM = 56 g/mol) utilizada em laboratório apresenta 28% (m/m) e densidade 1,20 g/mL. Sua concentração molar, em mol/L, é:',
        alternatives: ['3,0', '5,0', '6,0', '7,2', '12,0'],
        correctIndex: 2,
        explanation: 'Em 1 L (1.200 g de solução), há 0,28 × 1.200 = 336 g de KOH. Dividindo por 56 g/mol: 336 / 56 = 6,0 mol/L.',
        skills: ['aplicacaoFormulas', 'identificacaoDados']
      },
      {
        id: 't_qui_3',
        level: 'avancado',
        stem: 'Para neutralizar 196 g de H2SO4 (MM = 98 g/mol) derramados em uma bacia de contenção, utiliza-se NaOH comercial (MM = 40 g/mol) com 80% de pureza (m/m). Sabendo que 2 NaOH + H2SO4 → Na2SO4 + 2 H2O, a massa de NaOH comercial necessária é:',
        alternatives: ['128 g', '160 g', '200 g', '250 g', '320 g'],
        correctIndex: 2,
        explanation: 'n(H2SO4) = 196/98 = 2 mol → precisa 4 mol NaOH puro = 160 g. Com 80% de pureza: 160 / 0,80 = 200 g de NaOH comercial.',
        skills: ['raciocinioMultiEtapas', 'diagnosticoOperacional']
      }
    ]
  },
  {
    id: 'mod_mecanica',
    nucleus: 'mecanica_resmat',
    title: 'Mecânica e Resistência dos Materiais',
    subtitle: 'Polias, dinâmica em rampas, composição de forças, tensão normal e flexão em vigas',
    visualizerId: 'beam_stress',
    fundamentals: [
      {
        heading: '1. Cinemática de transmissão e vantagem de roldanas',
        body: 'Quando um cabo é enrolado em um tambor de raio r girando a ω rad/s, a velocidade linear do cabo é v_cabo = ω · r. Se esse cabo passa por N roldanas móveis ideais sustentando uma carga, a carga sobe com velocidade reduzida por 2^N (para 1 roldana móvel, metade da velocidade do cabo).',
        keyTakeaway: 'O raio de uma roldana intermediária livre NÃO altera a velocidade linear do cabo.'
      },
      {
        heading: '2. Tensão Normal vs Tensão Cisalhante na Flexão',
        body: 'Sob tração axial pura, σ = F/A é uniforme na seção. Já em uma viga biapoiada submetida a carga transversal para baixo, ocorre momento fletor: as fibras superiores encurtam (compressão) e as inferiores alongam (tração). Pelas equações de equilíbrio da seção (Jourawski), na borda externa superior o cisalhamento transversal é nulo.',
        keyTakeaway: 'Fibra extrema superior de viga biapoiada sob carga para baixo: tensão normal de compressão máxima e cisalhamento nulo!'
      }
    ],
    practicalApplications: [
      {
        scenario: 'Içamento de válvulas pesadas em manutenção de terminal',
        equipment: 'Talhas com roldana móvel e eslingas angulares',
        explanation: 'Determinar esforço nos cabos (vetorial, Q39) e velocidade de içamento (Q34) garante operação dentro da carga admissível.'
      },
      {
        scenario: 'Vãos livres de tubulações sobre dormentes (pipe rack)',
        equipment: 'Trecho de duto biapoiado entre suportes',
        explanation: 'O peso próprio e do fluido fletem o tubo: a geratriz superior entra em compressão e a inferior em tração (Q41).'
      }
    ],
    cesgranrioExamples: [
      {
        year: '2023',
        reference: 'Perfil comparativo 2023.1',
        description: 'Cálculo direto de força resultante, torque ou tensão normal em barra tracionada.',
        cognitiveDemand: 'Aplicação direta de fórmula.'
      },
      {
        year: '2026',
        reference: 'Prova 14 (Q34, Q40, Q41)',
        description: 'Mesmo mantendo Q38–Q40 diretas, a Q34 inclui dado geométrico distrator (raio da roldana móvel) e a Q41 cobra conhecimento fino sobre tensão cisalhante nula nas fibras superiores.',
        cognitiveDemand: 'Filtragem de dados e compreensão física de tensões.'
      }
    ],
    attentionPoints: [
      {
        trap: 'Usar o raio da roldana móvel na conta v = ω·r',
        whyItHappens: 'O enunciado da Q34 informa "raio do tambor 20 cm e raio da roldana móvel 25 cm".',
        howToAvoid: 'Identifique quem está girando com velocidade angular ω dada: apenas o tambor está motorizado!'
      },
      {
        trap: 'Achar que existe cisalhamento longitudinal na fibra superior da viga',
        whyItHappens: 'Candidatos associam carga transversal à presença simultânea de flexão e cisalhamento em todos os pontos da seção.',
        howToAvoid: 'Lembre do perfil parabólico de τ(y): máximo na linha neutra (centro) e ZERO nas faces superior e inferior!'
      }
    ],
    formulas: [
      {
        name: 'Tensão Normal Média em MPa',
        expression: 'σ = F / A   (1 MPa = 1 N/mm²)',
        units: 'F em Newtons (N), A em mm² → σ em MPa',
        variables: 'F = força axial normal; A = área da seção transversal',
        workedExample: 'Q40: F = 1,2 kN = 1.200 N ; Seção 1 cm × 1 cm = 100 mm² → σ = 1.200 / 100 = 12,00 MPa.'
      },
      {
        name: 'Acoplamento Tambor + 1 Roldana Móvel',
        expression: 'v_carga = (ω · r_tambor) / 2',
        units: 'ω em rad/s, r em cm → v em cm/s',
        variables: 'ω = velocidade angular do tambor; r_tambor = raio do tambor',
        workedExample: 'Q34: v_cabo = 10 × 20 = 200 cm/s ; com 1 roldana móvel → v_carga = 200 / 2 = 100 cm/s.'
      }
    ],
    trainingQuestions: [
      {
        id: 't_mec_1',
        level: 'basico',
        stem: 'Dois cabos perpendiculares entre si sustentam em equilíbrio um equipamento. Sabendo que as trações medidas são 600 N e 800 N, o peso do equipamento é:',
        alternatives: ['700 N', '1.000 N', '1.200 N', '1.400 N', '1.600 N'],
        correctIndex: 1,
        explanation: 'Triângulo pitagórico 6-8-10: P = √(600² + 800²) = 1.000 N.',
        skills: ['aplicacaoFormulas']
      },
      {
        id: 't_mec_2',
        level: 'intermediario',
        stem: 'Uma haste metálica quadrada de 2,0 cm × 2,0 cm suporta uma carga axial de tração de 4,8 kN. A tensão normal média na seção é:',
        alternatives: ['1,2 MPa', '4,8 MPa', '12,0 MPa', '24,0 MPa', '120,0 MPa'],
        correctIndex: 2,
        explanation: 'A = 20 mm × 20 mm = 400 mm². F = 4.800 N. σ = 4.800 / 400 = 12,0 MPa.',
        skills: ['aplicacaoFormulas', 'identificacaoDados']
      },
      {
        id: 't_mec_3',
        level: 'avancado',
        stem: 'Em um duto biapoiado sobre dois dormentes e carregado verticalmente para baixo pelo próprio peso e pelo fluido interno, na geratriz externa superior da seção média atua:',
        alternatives: [
          'tensão normal de tração e cisalhamento máximo.',
          'tensão normal de compressão, apenas (sem cisalhamento transversal).',
          'apenas tensão cisalhante máxima.',
          'tensão normal nula e cisalhamento máximo.',
          'tensão normal de tração, apenas.'
        ],
        correctIndex: 1,
        explanation: 'Na flexão para baixo, a geratriz superior é comprimida (tensão normal de compressão) e, por estar na borda livre externa (Q = 0), a tensão cisalhante transversal é zero.',
        skills: ['conhecimentoTeorico', 'raciocinioMultiEtapas']
      }
    ]
  },
  {
    id: 'mod_fluidos',
    nucleus: 'fluidos',
    title: 'Mecânica dos Fluidos e Escoamento em Dutos',
    subtitle: 'Hidrostática, vazão contínua, Teorema de Stevin e perdas de carga distribuída e localizada',
    visualizerId: 'pipe_losses',
    fundamentals: [
      {
        heading: '1. Hidrostática, Pascal e Stevin',
        body: 'A pressão em um ponto estático cresce com a profundidade conforme ΔP = ρ·g·Δh (Teorema de Stevin). Já em prensas e pistões hidráulicos (Pascal), a pressão aplicada p = F/A transmite-se integralmente ao fluido incompressível.',
        keyTakeaway: 'Unidade crítica: 1 MPa = 10⁶ Pa = 10⁶ N/m². Sempre converta cm² para m² dividindo por 10.000!'
      },
      {
        heading: '2. Perda de Carga Distribuída × Localizada',
        body: 'Ao escoar por uma tubulação real, o fluido perde energia mecânica de duas formas: (1) por atrito contínuo ao longo das paredes retas — Perda Distribuída (hf = f·(L/D)·v²/2g); e (2) por turbulência gerada em válvulas, curvas, reduções e tês — Perda Localizada (hL = ΣK·v²/2g).',
        keyTakeaway: 'Em dutos longos (km), domina a distribuída. Em manifolds curtos cheios de acessórios, domina a localizada.'
      }
    ],
    practicalApplications: [
      {
        scenario: 'Oleoduto tronco de 120 km entre dois terminais',
        equipment: 'Linha enterrada retilínea com poucas válvulas de bloqueio',
        explanation: 'A relação L/D é altíssima, tornando o atrito contínuo na parede (perda distribuída) o fator dominante da queda de pressão (Q58).'
      },
      {
        scenario: 'Manifold de recebimento em terminal de armazenamento',
        equipment: 'Trecho curto com válvula de controle, redução e curvas de 90°',
        explanation: 'O comprimento reto é pequeno, mas as singularidades geram turbulência intensa — predomina perda localizada (Q58).'
      }
    ],
    cesgranrioExamples: [
      {
        year: '2023',
        reference: 'Perfil comparativo 2023.1',
        description: 'Aplicação direta de pressão hidrostática, continuidade Q = A·v ou cálculo de vazão simples.',
        cognitiveDemand: 'Cálculo delimitado.'
      },
      {
        year: '2026',
        reference: 'Prova 14 (Q35, Q36, Q48, Q58)',
        description: 'Mantém cálculos delimitados rápidos (Q35, Q36, Q48) e avança para análise hidráulica comparativa de oleoduto × manifold na Q58.',
        cognitiveDemand: 'Interpretação física de instalações reais.'
      }
    ],
    attentionPoints: [
      {
        trap: 'Confundir m³/h com m³/min na vazão',
        whyItHappens: 'Na Q36, o volume calculado é 1,8 m³ em 1 hora; 1,80 está na letra D como armadilha.',
        howToAvoid: 'Circule a unidade pedida na pergunta final ("em m³/min") antes de fazer a conta!'
      },
      {
        trap: 'Achar que trechos curtos têm perda localizada desprezível',
        whyItHappens: 'O nome em inglês "minor losses" induz candidatos a pensar que são sempre pequenas.',
        howToAvoid: 'Em manifolds e estações de bombeamento, válvulas de controle e curvas respondem pela maior parte da perda!'
      }
    ],
    formulas: [
      {
        name: 'Perda de Carga Distribuída (Darcy-Weisbach)',
        expression: 'hf = f · (L / D) · (v² / 2g)',
        units: 'L e D em m, v em m/s, g em m/s² → hf em metros de coluna de fluido (mca)',
        variables: 'f = fator de atrito; L = comprimento; D = diâmetro interno; v = velocidade média',
        workedExample: 'Se L = 120.000 m e D = 0,5 m, L/D = 240.000 — fator dominante em dutos longos (Q58).'
      },
      {
        name: 'Teorema de Stevin',
        expression: 'ΔP = ρ · g · Δh',
        units: 'ρ em kg/m³, g em m/s², Δh em m → ΔP em Pa',
        variables: 'ρ = massa específica do fluido; Δh = desnível vertical',
        workedExample: 'Q48: ΔP = 480 Pa, ρ = 1,20 kg/m³, g = 10 m/s² → Δh = 480 / 12 = 40 m.'
      }
    ],
    trainingQuestions: [
      {
        id: 't_flu_1',
        level: 'basico',
        stem: 'Um tanque prismático de 2,0 m × 1,5 m × 2,0 m é preenchido completamente em 30 minutos. A vazão volumétrica média em m³/min é:',
        alternatives: ['0,10', '0,20', '0,50', '6,00', '12,00'],
        correctIndex: 1,
        explanation: 'Volume = 2,0 × 1,5 × 2,0 = 6,0 m³. Tempo = 30 min. Q = 6,0 / 30 = 0,20 m³/min.',
        skills: ['aplicacaoFormulas']
      },
      {
        id: 't_flu_2',
        level: 'intermediario',
        stem: 'Um atuador hidráulico possui pistão de área 50 cm² e precisa sustentar uma carga de 15 kN. A pressão hidráulica necessária, em MPa, é:',
        alternatives: ['0,30', '1,50', '3,00', '30,00', '300,00'],
        correctIndex: 2,
        explanation: 'A = 50 cm² = 50 × 10⁻⁴ m² = 0,005 m². F = 15.000 N. p = 15.000 / 0,005 = 3.000.000 Pa = 3,00 MPa.',
        skills: ['aplicacaoFormulas', 'identificacaoDados']
      },
      {
        id: 't_flu_3',
        level: 'avancado',
        stem: 'Comparando o escoamento de óleo diesel em um oleoduto retilíneo de 80 km e na saída da estação de bombeamento através de um cabeçote curto com duas válvulas de controle e quatro cotovelos de 90°, predominam respectivamente:',
        alternatives: [
          'perda localizada e perda distribuída.',
          'perda distribuída e perda localizada.',
          'perda distribuída em ambos os trechos.',
          'perda localizada em ambos os trechos.',
          'perda distribuída no duto e nula no cabeçote.'
        ],
        correctIndex: 1,
        explanation: 'No trecho longo retilíneo domina o atrito distribuído (L/D elevado); no cabeçote curto repleto de válvulas e curvas domina a perda localizada.',
        skills: ['diagnosticoOperacional', 'interpretacaoEnunciados']
      }
    ]
  },
  {
    id: 'mod_instrumentacao',
    nucleus: 'instrumentacao',
    title: 'Instrumentação, Medição, Controle e SIS',
    subtitle: 'Norma ANSI/ISA-5.1, sinal 4–20 mA, malhas manual/automático, falha segura e BPCS × SIS',
    visualizerId: 'control_loop',
    fundamentals: [
      {
        heading: '1. Codificação ANSI/ISA-5.1 e Sinal 4–20 mA',
        body: 'Um TAG funcional reúne 1ª letra (variável medida: F=Vazão, L=Nível, P=Pressão, T=Temperatura) e letras seguintes (funções: I=Indicar, T=Transmitir, C=Controlar, E=Elemento primário). Transmissores eletrônicos padrão operam de 4 a 20 mA (zero vivo em 4 mA), com span de 16 mA.',
        keyTakeaway: 'A localização no fluxograma (símbolo circular com ou sem linha) NÃO altera o TAG funcional (Q42)!'
      },
      {
        heading: '2. Modos de Controle, Falha Segura (FO/FC) e Independência SIS',
        body: 'Em modo Manual, a saída do controlador para a válvula permanece travada: o sistema não corrige desvios de nível ou pressão. Em válvulas mola-diafragma, na perda do ar a mola vence: Fail Open (FO) exige ação ar-para-fechar; Fail Close (FC) exige ação ar-para-abrir. Já o SIS deve ser fisicamente separado do BPCS para eliminar falhas comuns por compartilhamento.',
        keyTakeaway: 'Controle (BPCS) regula o processo; Segurança (SIS) leva ao estado seguro quando limites críticos são ultrapassados.'
      }
    ],
    practicalApplications: [
      {
        scenario: 'Tanque TQ-12 com LIC-1205 transferido para Manual',
        equipment: 'Válvula LV-1205 fixa + entrada 320 m³/h > saída 260 m³/h',
        explanation: 'Sem atuação automática, o saldo positivo (+60 m³/h) eleva o nível continuamente (Q43).'
      },
      {
        scenario: 'Proteção de vazão mínima na bomba P-31',
        equipment: 'Válvula pneumática de recirculação FV-3110',
        explanation: 'Se faltar ar comprimido, a bomba não pode ficar sem recirculação: especifica-se Fail Open (ação ar-para-fechar) (Q45).'
      }
    ],
    cesgranrioExamples: [
      {
        year: '2023',
        reference: 'Perfil comparativo 2023.1',
        description: 'Reconhecimento direto de instrumentos de medição, termos metrológicos (exatidão/precisão) ou significado de siglas simples.',
        cognitiveDemand: 'Memória técnica e reconhecimento.'
      },
      {
        year: '2026',
        reference: 'Prova 14 (Q42 a Q46)',
        description: 'Cenários industriais completos de terminal e estação de bloqueio envolvendo leitura de P&ID, conversão 4–20 mA, comportamento dinâmico em manual, falha segura sem fonte auxiliar e arquitetura BPCS × SIS.',
        cognitiveDemand: 'Raciocínio sistêmico de sala de controle e segurança funcional.'
      }
    ],
    attentionPoints: [
      {
        trap: 'Confundir Ar-para-Abrir com Fail Open',
        whyItHappens: 'A expressão "ar-para-abrir" parece significar "vai abrir na falha", quando significa o oposto!',
        howToAvoid: 'Traduza assim: "O ar serve para ABRIR; se acabar o ar, a mola FECHA (Fail Close)". Logo, para Fail Open, precisa ser "Ar-para-Fechar"!'
      },
      {
        trap: 'Ignorar o zero vivo de 4 mA na conta de corrente',
        whyItHappens: 'Dividir 13,6 por 20 mA em vez de fazer (13,6 - 4) / (20 - 4) gera o distrator 880 kPa na Q44!',
        howToAvoid: 'Use sempre a fração (I - 4) / 16 e lembre de somar o LRV no final.'
      }
    ],
    formulas: [
      {
        name: 'Conversão Universal 4–20 mA',
        expression: 'PV = LRV + [(I − 4) / 16] · (URV − LRV)',
        units: 'I em mA; LRV, URV e PV na mesma unidade de engenharia (ex.: kPa)',
        variables: 'LRV = limite inferior da faixa; URV = limite superior da faixa',
        workedExample: 'Q44: LRV = 200 kPa, URV = 1.200 kPa, I = 13,6 mA → PV = 200 + [(13,6 - 4)/16] × 1.000 = 200 + 0,6 × 1.000 = 800 kPa.'
      }
    ],
    trainingQuestions: [
      {
        id: 't_ins_1',
        level: 'basico',
        stem: 'Quantos algarismos significativos possui a medição de espessura de parede de duto registrada como e = 0,00850 m?',
        alternatives: ['2', '3', '4', '5', '6'],
        correctIndex: 1,
        explanation: 'Os três zeros à esquerda apenas posicionam a vírgula. Os dígitos 8, 5 e o zero final à direita são significativos: 3 algarismos significativos.',
        skills: ['conhecimentoTeorico']
      },
      {
        id: 't_ins_2',
        level: 'intermediario',
        stem: 'Um transmissor de nível 4–20 mA foi calibrado de 1,0 m (LRV) a 9,0 m (URV). Se a corrente medida no painel for 8,0 mA, o nível indicado é:',
        alternatives: ['2,0 m', '2,5 m', '3,0 m', '3,2 m', '4,0 m'],
        correctIndex: 2,
        explanation: 'f = (8 - 4)/16 = 0,25. Span = 9 - 1 = 8 m. Nível = 1,0 + 0,25 × 8,0 = 3,0 m.',
        skills: ['aplicacaoFormulas', 'identificacaoDados']
      },
      {
        id: 't_ins_3',
        level: 'avancado',
        stem: 'Em uma linha de carregamento de GLP, uma válvula de bloqueio de emergência ESDV deve interromper imediatamente o fluxo caso ocorra falta de ar de instrumento, sem depender de reservatório auxiliar. A configuração correta é:',
        alternatives: [
          'Fail Open, ação ar-para-fechar.',
          'Fail Close, ação ar-para-abrir.',
          'Fail Last, com trava pneumática.',
          'Fail Close, ação ar-para-fechar.',
          'Fail Open, ação ar-para-abrir.'
        ],
        correctIndex: 1,
        explanation: 'Para fechar na perda de ar (Fail Close), a mola empurra a válvula para fechamento; logo, o ar comprimido precisa atuar abrindo a válvula (ação ar-para-abrir).',
        skills: ['diagnosticoOperacional', 'analiseAlternativas']
      }
    ]
  },
  {
    id: 'mod_termodinamica',
    nucleus: 'termodinamica',
    title: 'Termologia e Termodinâmica Industrial',
    subtitle: 'Transferência de calor, 1ª Lei (ΔU = Q − W), Ciclo de Carnot (T-S) e diagramas P-V',
    visualizerId: 'thermo_carnot',
    fundamentals: [
      {
        heading: '1. Transferência de Calor e 1ª Lei da Termodinâmica',
        body: 'Condução ocorre em meios materiais sem transporte macroscópico de massa (paredes de dutos); convecção ocorre em fluidos com movimento por diferença de densidade ou bombeamento; radiação propaga-se via ondas eletromagnéticas. Na 1ª Lei (ΔU = Q - W), a energia interna U é função de estado.',
        keyTakeaway: 'Dois processos diferentes entre os mesmos estados inicial e final possuem exatamente o mesmo ΔU!'
      },
      {
        heading: '2. Ciclo de Carnot (T-S) e Energia Interna em Diagrama P-V',
        body: 'O rendimento máximo teórico entre duas fontes térmicas é η = 1 - Tc/Th (em Kelvin). Em um gás ideal, sempre que o diagrama P-V fornece P1, V1, P2, V2 e n·R e n·Cv, pode-se calcular ΔU diretamente por Δ(PV) sem precisar calcular o trabalho (área)!',
        keyTakeaway: 'Cuidado com a conversão kPa·L: 1 kPa × 1 L = 10³ Pa × 10⁻³ m³ = 1 Joule!'
      }
    ],
    practicalApplications: [
      {
        scenario: 'Referência teórica para motores diesel de bombeamento',
        equipment: 'Ciclo de Carnot em diagrama Temperatura × Entropia (T-S)',
        explanation: 'Permite calcular o teto termodinâmico de eficiência entre a temperatura de combustão e a temperatura ambiente (Q57).'
      },
      {
        scenario: 'Isolamento térmico de dutos de óleos viscosos aquecidos',
        equipment: 'Parede metálica + revestimento isolante térmico',
        explanation: 'Reduz perdas por condução na parede, convecção para o ar/solo e radiação superficial (Q49).'
      }
    ],
    cesgranrioExamples: [
      {
        year: '2023',
        reference: 'Perfil comparativo 2023.1',
        description: 'Cálculo direto de Q = m·c·ΔT, rendimento de Carnot em texto ou definição dos processos de troca térmica.',
        cognitiveDemand: 'Aplicação direta de fórmulas.'
      },
      {
        year: '2026',
        reference: 'Prova 14 (Q49, Q50, Q57, Q59)',
        description: 'Extração de dados em gráficos T-S (Q57) e P-V (Q59), onde a banca inclui dados extras (entropias ou área trapezoidal) que servem de distrator para quem não domina função de estado.',
        cognitiveDemand: 'Leitura gráfica e integração de Clapeyron + 1ª Lei.'
      }
    ],
    attentionPoints: [
      {
        trap: 'Calcular a área sob a curva P-V quando a pergunta pede ΔU',
        whyItHappens: 'Na Q59, a área do trapézio dá 3,5 kJ (alternativa B!), levando o candidato apressado ao erro.',
        howToAvoid: 'Área no gráfico P-V é TRABALHO (W), não ΔU! Para ΔU, use apenas os pontos extremos (P2V2 - P1V1).'
      },
      {
        trap: 'Esquecer de subtrair Tc/Th de 1 no rendimento de Carnot',
        whyItHappens: '300 / 900 = 33,3% aparece na letra A da Q57 antes do resultado real 66,7% (letra C).',
        howToAvoid: 'Lembre: quanto MAIOR a diferença entre Th e Tc, maior o rendimento!'
      }
    ],
    formulas: [
      {
        name: 'Rendimento de Carnot',
        expression: 'η = 1 − (Tc / Th)',
        units: 'Tc e Th obrigatoriamente em Kelvin (K)',
        variables: 'Tc = temperatura da fonte fria; Th = temperatura da fonte quente',
        workedExample: 'Q57: Th = 900 K, Tc = 300 K → η = 1 - 300/900 = 0,667 = 66,7%.'
      },
      {
        name: 'Variação da Energia Interna via P-V',
        expression: 'ΔU = (n·Cv / n·R) · (P2V2 − P1V1)',
        units: 'P em kPa, V em L → P·V em Joules (J)',
        variables: 'n·Cv e n·R fornecidos no enunciado',
        workedExample: 'Q59: P1V1 = 200×30 = 6.000 J; P2V2 = 500×20 = 10.000 J; Δ(PV) = 4.000 J; ΔU = (50/20)×4.000 = 10.000 J = 10 kJ.'
      }
    ],
    trainingQuestions: [
      {
        id: 't_ter_1',
        level: 'basico',
        stem: 'Em um processo isobárico, um gás recebe 500 J de calor e realiza 180 J de trabalho sobre o meio. A variação da energia interna ΔU é:',
        alternatives: ['+680 J', '+320 J', '−320 J', '+180 J', '−680 J'],
        correctIndex: 1,
        explanation: 'ΔU = Q − W = (+500) − (+180) = +320 J.',
        skills: ['aplicacaoFormulas']
      },
      {
        id: 't_ter_2',
        level: 'intermediario',
        stem: 'Uma máquina térmica opera idealmente segundo Carnot entre 27 °C e 327 °C. Seu rendimento máximo teórico é:',
        alternatives: ['8,3%', '25,0%', '50,0%', '75,0%', '91,7%'],
        correctIndex: 2,
        explanation: 'Converta para Kelvin! Tc = 27 + 273 = 300 K; Th = 327 + 273 = 600 K. η = 1 - 300/600 = 50,0%.',
        skills: ['aplicacaoFormulas', 'identificacaoDados']
      },
      {
        id: 't_ter_3',
        level: 'avancado',
        stem: 'Um gás ideal (nR = 10 J/K, nCv = 25 J/K) passa do estado A (100 kPa, 40 L) ao estado B (300 kPa, 20 L). A variação da energia interna ΔU desse gás foi de:',
        alternatives: ['−5,0 kJ', '+2,0 kJ', '+4,0 kJ', '+5,0 kJ', '+10,0 kJ'],
        correctIndex: 3,
        explanation: 'P_A·V_A = 4.000 J; P_B·V_B = 6.000 J. Δ(PV) = 2.000 J → ΔT = 2.000/10 = 200 K. ΔU = 25 × 200 = 5.000 J = +5,0 kJ.',
        skills: ['raciocinioMultiEtapas', 'aplicacaoFormulas']
      }
    ]
  },
  {
    id: 'mod_eletricidade',
    nucleus: 'eletricidade',
    title: 'Eletricidade, Eletromagnetismo e Ondas',
    subtitle: 'Eletrostática, 1ª Lei de Ohm, corrente elétrica média, força magnética e raios-X',
    visualizerId: 'electric_em',
    fundamentals: [
      {
        heading: '1. Eletrização, Corrente Média e Lei de Ohm',
        body: 'Corpos isolantes neutros atritados transferem elétrons (eletrização por atrito). Em condutores, a corrente média é a razão entre a carga total que atravessa a seção e o intervalo total de tempo (i_m = ΔQ_total / Δt_total). Em resistores ôhmicos a temperatura constante, U e I são diretamente proporcionais.',
        keyTakeaway: 'Em terminais de combustíveis, o atrito do fluido ou de roupas gera cargas eletrostáticas — por isso o aterramento é obrigatório!'
      },
      {
        heading: '2. Força Magnética e Espectro Eletromagnético',
        body: 'Uma carga elétrica q movendo-se com velocidade v perpendicular a um campo magnético B sofre força de módulo F = |q|·v·B. No espectro eletromagnético, elétrons acelerados contra alvo metálico geram Raios-X, utilizados na radiografia industrial de soldas de dutos.',
        keyTakeaway: 'Quanto menor o campo B local (como na AMAS), menor a força magnética sobre cargas em movimento perpendicular.'
      }
    ],
    practicalApplications: [
      {
        scenario: 'Inspeção radiográfica de soldas em dutos metálicos',
        equipment: 'Tubo de Raios-X industrial e detector radiográfico',
        explanation: 'Raios-X atravessam a parede metálica e são atenuados em graus distintos por porosidades ou trincas internas (Q56).'
      },
      {
        scenario: 'Prevenção de centelhamento por eletrização por atrito',
        equipment: 'Caminhões-tanque, mangotes e vasos com aterramento equipotencial',
        explanation: 'Evita que cargas geradas por atrito se acumulem e provoquem descarga eletrostática em atmosfera inflamável (Q51).'
      }
    ],
    cesgranrioExamples: [
      {
        year: '2023',
        reference: 'Perfil comparativo 2023.1',
        description: 'Circuito simples com associação de resistores ou conceitos isolados de eletrostática/magnetismo.',
        cognitiveDemand: 'Aplicação direta.'
      },
      {
        year: '2026',
        reference: 'Prova 14 (Q51, Q52, Q54, Q55, Q56)',
        description: 'Contextualização com fenômenos reais: inspeção radiográfica de dutos (Q56), AMAS geofísica (Q55) e corrente ponderada em dois intervalos (Q54).',
        cognitiveDemand: 'Interpretação física aplicada e cálculo ponderado.'
      }
    ],
    attentionPoints: [
      {
        trap: 'Fazer média simples de duas correntes com tempos diferentes',
        whyItHappens: 'Na Q54, I1 = 4 A (2 s) e I2 = 6 A (3 s); a média simples dá 5,0 A (letra B), mas a correta é 26/5 = 5,2 A!',
        howToAvoid: 'Sempre some todas as cargas primeiro e divida pelo tempo total.'
      }
    ],
    formulas: [
      {
        name: 'Corrente Elétrica Média',
        expression: 'i_m = ΔQ_total / Δt_total',
        units: 'ΔQ em Coulombs (C), Δt em segundos (s) → i_m em Ampères (A)',
        variables: 'ΔQ_total = soma das cargas no mesmo sentido',
        workedExample: 'Q54: (8,0 + 18) C / (2,0 + 3,0) s = 26 / 5,0 = 5,2 A.'
      },
      {
        name: 'Força Magnética (Lorentz)',
        expression: 'F = |q| · v · B · sen(θ)',
        units: 'q em C, v em m/s, B em Tesla (T) → F em N',
        variables: 'θ = ângulo entre velocidade v e campo magnético B',
        workedExample: 'Q55: Com v ⊥ B (sen 90° = 1), F é diretamente proporcional a B. Campo menor na AMAS → força menor.'
      }
    ],
    trainingQuestions: [
      {
        id: 't_ele_1',
        level: 'basico',
        stem: 'Ao dobrar a tensão aplicada sobre um resistor ôhmico mantido à temperatura constante, a corrente elétrica que o atravessa:',
        alternatives: ['cai à metade.', 'permanece igual.', 'dobra.', 'quadruplica.', 'reduz-se a zero.'],
        correctIndex: 2,
        explanation: 'Pela 1ª Lei de Ohm (I = U/R), com R constante, I varia na mesma proporção que U.',
        skills: ['conhecimentoTeorico']
      },
      {
        id: 't_ele_2',
        level: 'intermediario',
        stem: 'Por um cabo passam 12 C nos primeiros 4,0 s e 28 C nos 6,0 s seguintes, no mesmo sentido. A corrente média no intervalo total de 10 s é:',
        alternatives: ['3,0 A', '3,8 A', '4,0 A', '4,7 A', '7,7 A'],
        correctIndex: 2,
        explanation: 'ΔQ_total = 12 + 28 = 40 C. Δt_total = 4 + 6 = 10 s. i_m = 40 / 10 = 4,0 A.',
        skills: ['aplicacaoFormulas']
      },
      {
        id: 't_ele_3',
        level: 'avancado',
        stem: 'Durante o ensaio não destrutivo de uma junta soldada em oleoduto, feixes de elétrons acelerados colidem contra um alvo metálico gerando radiação penetrante. Essa radiação e a razão física do seu uso são:',
        alternatives: [
          'infravermelho, por aquecer apenas a superfície externa.',
          'raios-X, por apresentarem alta frequência e penetração suficiente para revelar descontinuidades internas em metais.',
          'micro-ondas, por ressonância magnética no aço carbono.',
          'ultravioleta, para visualização direta sem filme ou detector.',
          'ondas de rádio, para medir a espessura por efeito Doppler.'
        ],
        correctIndex: 1,
        explanation: 'Elétrons acelerados contra alvo metálico produzem Raios-X, capazes de atravessar o aço e revelar descontinuidades internas por atenuação diferencial.',
        skills: ['conhecimentoTeorico', 'diagnosticoOperacional']
      }
    ]
  },
  {
    id: 'mod_equipamentos',
    nucleus: 'equipamentos',
    title: 'Equipamentos, Tubulações e Bombas',
    subtitle: 'Bombas centrífugas vs volumétricas, cavitação, NPSHd × NPSHr e manifolds',
    visualizerId: 'pump_npsh',
    fundamentals: [
      {
        heading: '1. Bombas Centrífugas vs Bombas de Deslocamento Positivo',
        body: 'Bombas centrífugas transferem energia cinética por meio de um rotor giratório; sua vazão varia inversamente com a altura manométrica (contrapressão) do sistema. Bombas de deslocamento positivo (rotativas de engrenagem/parafuso ou alternativas) aprisionam volumes fixos por ciclo, mantendo vazão quase constante independentemente da altura de nível ou contrapressão.',
        keyTakeaway: 'Nunca estrangule ou feche a descarga de uma bomba de deslocamento positivo sem válvula de alívio!'
      },
      {
        heading: '2. Cavitação e Equação do NPSH Disponível',
        body: 'Cavitação ocorre quando a pressão estática na entrada do rotor cai abaixo da pressão de vapor (Pv) do líquido naquela temperatura: formam-se bolhas de vapor que implodem violentamente na zona de alta pressão do rotor, causando erosão (pitting), vibração, queda de vazão e som típico de "pedregulhos". Para evitar cavitação, o NPSH disponível (instalação) deve superar o NPSH requerido (bomba).',
        keyTakeaway: 'Para elevar o NPSHd: reduza a perda de carga na sucção, eleve o nível/pressão no tanque ou resfrie o fluido.'
      }
    ],
    practicalApplications: [
      {
        scenario: 'Diagnóstico de bomba centrífuga com ruído de pedregulhos e erosão no rotor',
        equipment: 'Bomba centrífuga de transferência succionando de tanque de terminal',
        explanation: 'Identificar o fenômeno (cavitação) e atuar na causa: reduzir perda de carga na linha de sucção (abrir totalmente válvula de sucção, limpar filtro Y/cesta, usar diâmetro maior) (Q60).'
      },
      {
        scenario: 'Retirada de produto de tanque TQ-12 por bomba de deslocamento positivo',
        equipment: 'Bomba volumétrica de rotação constante',
        explanation: 'Mantém 260 m³/h constantes mesmo com variação de nível no tanque (Q43).'
      }
    ],
    cesgranrioExamples: [
      {
        year: '2023',
        reference: 'Perfil comparativo 2023.1',
        description: 'Identificação visual ou conceitual de bomba volumétrica rotativa e tipos básicos de bombas/válvulas.',
        cognitiveDemand: 'Reconhecimento de equipamento.'
      },
      {
        year: '2026',
        reference: 'Prova 14 (Q60 + Q43 + Q45 + Q58)',
        description: 'Cenário completo de manutenção: operador relata queda de vazão, ruído de pedregulhos e vibração → técnico detecta erosão no rotor → candidato deve escolher a ação que eleva o NPSHd.',
        cognitiveDemand: 'Diagnóstico operacional e tomada de decisão.'
      }
    ],
    attentionPoints: [
      {
        trap: 'Estrangular a válvula de sucção ou aumentar a rotação da bomba para tentar corrigir cavitação',
        whyItHappens: 'Candidatos pensam "se a vazão caiu, vou acelerar a bomba" ou confundem controle na descarga com controle na sucção.',
        howToAvoid: 'Acelerar a bomba aumenta a velocidade na entrada do rotor e SOBE o NPSHr (piora cavitação!). Fechar válvula na sucção aumenta hf_sucção e DERRUBA o NPSHd!'
      }
    ],
    formulas: [
      {
        name: 'NPSH Disponível (sucção positiva / afogada)',
        expression: 'NPSHd = (P_tanque / γ) + z_s − h_f(sucção) − (P_v / γ)',
        units: 'Todas as parcelas em metros de coluna de líquido (m)',
        variables: 'P_tanque = pressão no topo do tanque; z_s = altura estática de sucção; h_f(sucção) = perda de carga na linha de sucção; P_v = pressão de vapor',
        workedExample: 'Q60: Reduzir h_f(sucção) reduz o termo negativo e aumenta diretamente o NPSHd.'
      }
    ],
    trainingQuestions: [
      {
        id: 't_eqp_1',
        level: 'basico',
        stem: 'O ruído semelhante a "pedregulhos" ou areia dentro da carcaça de uma bomba centrífuga, acompanhado de vibração e erosão nas pás do rotor, caracteriza o fenômeno de:',
        alternatives: ['golpe de aríete.', 'cavitação.', 'corrosão galvânica.', 'desbalanceamento térmico.', 'escoamento laminar.'],
        correctIndex: 1,
        explanation: 'A implosão das bolhas de vapor ao atingir zonas de alta pressão do rotor gera ruído característico de pedregulhos, vibração e erosão (pitting).',
        skills: ['conhecimentoTeorico']
      },
      {
        id: 't_eqp_2',
        level: 'intermediario',
        stem: 'Qual característica operacional distingue uma bomba de deslocamento positivo (em rotação constante) de uma bomba centrífuga diante do aumento moderado da pressão de descarga?',
        alternatives: [
          'A bomba centrífuga mantém vazão rigorosamente constante.',
          'A bomba de deslocamento positivo zera a vazão imediatamente.',
          'A bomba de deslocamento positivo mantém vazão praticamente constante independente da contrapressão.',
          'A bomba centrífuga apresenta pressão ilimitada se a descarga fechar.',
          'Ambas obedecem exatamente à mesma curva H×Q parabólica.'
        ],
        correctIndex: 2,
        explanation: 'Bombas volumétricas (deslocamento positivo) entregam volume quase constante por rotação, razão pela qual precisam de válvula de alívio contra bloqueio na descarga.',
        skills: ['conhecimentoTeorico', 'diagnosticoOperacional']
      },
      {
        id: 't_eqp_3',
        level: 'avancado',
        stem: 'Em um terminal, uma bomba centrífuga transfere nafta aquecida e apresenta início de cavitação. Qual combinação de ações eleva o NPSH disponível?',
        alternatives: [
          'Aumentar a rotação do motor e fechar parcialmente a válvula da sucção.',
          'Limpar o filtro obstruído da linha de sucção e reduzir a temperatura de bombeamento da nafta.',
          'Reduzir o diâmetro da tubulação de sucção e baixar o nível do tanque.',
          'Instalar válvula de alívio na descarga e aumentar a rotação.',
          'Substituir o rotor por um de maior NPSH requerido.'
        ],
        correctIndex: 1,
        explanation: 'Limpar o filtro reduz a perda de carga na sucção (↓ hf_sucção → ↑ NPSHd) e resfriar a nafta reduz sua pressão de vapor (↓ Pv → ↑ NPSHd).',
        skills: ['diagnosticoOperacional', 'raciocinioMultiEtapas']
      }
    ]
  },
  {
    id: 'mod_sms',
    nucleus: 'sms',
    title: 'Segurança, Meio Ambiente e Saúde (SMS)',
    subtitle: 'Segregação de resíduos por compatibilidade, emergências químicas e segurança de processo',
    visualizerId: 'sms_compat',
    fundamentals: [
      {
        heading: '1. Segregação Segura de Resíduos Industriais',
        body: 'Resíduos gerados em manutenção (borras, solventes, ácidos/bases gastos, panos contaminados) nunca devem ser misturados indiscriminadamente. Antes do armazenamento, o critério técnico prioritário é avaliar suas características (periculosidade: inflamável, corrosivo, reativo, tóxico) e sua compatibilidade química.',
        keyTakeaway: 'Misturar resíduos incompatíveis pode gerar reação exotérmica, gases tóxicos ou explosão no armazenamento!'
      },
      {
        heading: '2. Atendimento a Emergências e Camadas de Proteção',
        body: 'Em vazamentos químicos (Q22), aplica-se contenção e agente neutralizante compatível em quantidade suficiente (considerando pureza). Em dutos pressurizados (Q46), a proteção contra sobrepressão depende de camadas independentes (BPCS + SIS).',
        keyTakeaway: 'O SMS na CESGRANRIO 2026 aparece integrado às decisões químicas e de instrumentação de processo.'
      }
    ],
    practicalApplications: [
      {
        scenario: 'Parada de manutenção gerando resíduos sólidos e líquidos diversos',
        equipment: 'Baia de armazenamento temporário de resíduos',
        explanation: 'Segregação segundo características e matriz de incompatibilidade química antes da estocagem (Q53).'
      },
      {
        scenario: 'Derramamento de ácido sulfúrico em trecho de duto',
        equipment: 'Kit de emergência ambiental com NaHCO3',
        explanation: 'Neutralização segura com bicarbonato (sem gerar calor excessivo nem respingos fortes como soda cáustica concentrada) (Q22).'
      }
    ],
    cesgranrioExamples: [
      {
        year: '2023',
        reference: 'Perfil comparativo 2023.1',
        description: 'Questões diretas de EPI, classes de incêndio ou definições de normas regulamentadoras.',
        cognitiveDemand: 'Memorização normativa.'
      },
      {
        year: '2026',
        reference: 'Prova 14 (Q53 + interfaces em Q22, Q46, Q51)',
        description: 'Avalia o critério crítico de segurança na segregação de resíduos (Q53) e conecta química/instrumentação à prevenção de acidentes.',
        cognitiveDemand: 'Julgamento técnico de segurança operacional.'
      }
    ],
    attentionPoints: [
      {
        trap: 'Escolher critérios logísticos em questões de segurança',
        whyItHappens: 'Na Q53, alternativas falam em "áreas onde foram gerados", "distâncias de coleta" ou "frequências de retirada".',
        howToAvoid: 'Quando a pergunta enfatizar "de forma segura", priorize sempre risco intrínseco (periculosidade e compatibilidade química).'
      }
    ],
    formulas: [
      {
        name: 'Matriz de Segregação Segura',
        expression: 'Segregação = f(Periculosidade CRETIF, Incompatibilidade Química)',
        units: 'Critério qualitativo (ABNT NBR 10004 / NR-20 / FDS)',
        variables: 'Corrosividade, Reatividade, Explosividade, Toxicidade, Inflamabilidade',
        workedExample: 'Q53: Ácidos não podem ser estocados junto a cianetos ou sulfetos (risco de gás tóxico) nem oxidantes junto a inflamáveis.'
      }
    ],
    trainingQuestions: [
      {
        id: 't_sms_1',
        level: 'basico',
        stem: 'Antes de armazenar diferentes resíduos gerados numa manutenção de terminal, o critério prioritário para garantir segurança é considerar:',
        alternatives: [
          'a distância até a portaria.',
          'as características e a compatibilidade química dos resíduos.',
          'a cor dos uniformes da equipe de manutenção.',
          'apenas o volume semanal produzido.',
          'a ordem alfabética dos equipamentos.'
        ],
        correctIndex: 1,
        explanation: 'Características de periculosidade e compatibilidade química previnem reações indesejadas durante a armazenagem.',
        skills: ['conhecimentoTeorico']
      },
      {
        id: 't_sms_2',
        level: 'intermediario',
        stem: 'Por que o Sistema Instrumentado de Segurança (SIS) de uma estação de bloqueio não deve compartilhar o transmissor de pressão com a malha de controle normal?',
        alternatives: [
          'Para aumentar a resolução do visor do operador.',
          'Para permitir que o SIS assuma o controle proporcional diário.',
          'Para suprimir o modo de falha em que um único componente comum incapacite simultaneamente regulação e proteção.',
          'Porque transmissores de segurança não usam sinal elétrico.',
          'Apenas para economizar cabos em campo.'
        ],
        correctIndex: 2,
        explanation: 'A independência física elimina ponto único de falha comum por compartilhamento entre BPCS e SIS (Q46).',
        skills: ['diagnosticoOperacional']
      },
      {
        id: 't_sms_3',
        level: 'avancado',
        stem: 'Em uma frente de manutenção em duto de derivados, foram gerados trapos embebidos em solvente inflamável, resíduo ácido de decapagem e resíduo alcalino de limpeza. A conduta correta antes da destinação é:',
        alternatives: [
          'unir ácido e álcali no mesmo tambor para economizar espaço e juntar com os trapos.',
          'segregar os resíduos por características de inflamabilidade/corrosividade e incompatibilidade química em recipientes compatíveis e rotulados.',
          'descartar segundo a distância entre o duto e o almoxarifado.',
          'misturar apenas os líquidos mantendo sólidos separados por cor.',
          'aguardar a frequência mensal de coleta para então classificar.'
        ],
        correctIndex: 1,
        explanation: 'Ácidos e bases fortes reagem exotermicamente, e solventes inflamáveis exigem segregação específica contra fontes de calor/ignição.',
        skills: ['diagnosticoOperacional', 'analiseAlternativas']
      }
    ]
  }
];
