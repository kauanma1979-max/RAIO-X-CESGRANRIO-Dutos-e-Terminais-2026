import { OfficialQuestion2026 } from '../types';

/**
 * FATO DOCUMENTAL INTEGRAL:
 * Todas as 40 questões específicas (Q21 a Q60) da Prova 14 — Ênfase 4: Dutos e Terminais
 * Processo Seletivo TRANSPETRO/PSP/TERRA/NÍVEL MÉDIO-2026.3 (11 de agosto de 2026).
 * Extraídas diretamente do caderno oficial anexado ao projeto.
 */
export const OFFICIAL_QUESTIONS_2026: OfficialQuestion2026[] = [
  {
    number: 21,
    nucleus: 'quimica',
    topicId: 'q_estrutura_atomica',
    title: 'Formação dos íons Na+ e Cl- em meios corrosivos',
    cognitiveProfile: 'contextualizada',
    statement:
      'A estabilidade de materiais metálicos em diferentes meios químicos é relevante para a avaliação de sistemas de transporte e armazenamento, uma vez que a presença de espécies eletricamente carregadas estão associadas a diversos processos químicos. Nesse contexto, considere a formação dos íons Na+ e Cl-. Com base na natureza elétrica da matéria e na formação de espécies iônicas, verifica-se que, na formação desses íons,',
    alternatives: [
      'Na+ e Cl- apresentam cargas de mesmo sinal, pois ambos são formados a partir de átomos eletricamente neutros.',
      'a formação dos íons Na+ e Cl- ocorre pela transferência de prótons entre os átomos, mantendo inalterado o número de elétrons.',
      'a formação de Na+ e Cl- ocorre sem transferência de elétrons, pois a carga elétrica dos átomos é modificada pela alteração do número de prótons.',
      'o átomo de sódio transforma-se em Na+ ao perder um elétron, enquanto o átomo de cloro transforma-se em Cl- ao receber um elétron.',
      'o átomo de sódio transforma-se em Na+ ao receber um elétron, enquanto o átomo de cloro transforma-se em Cl- ao perder um elétron.'
    ],
    correctIndex: 3,
    operationalContext:
      'Avaliação da estabilidade de dutos e tanques metálicos expostos a meios salinos/eletrolíticos contendo espécies iônicas.',
    importantData: ['Íon Na+ (cátion monovalente)', 'Íon Cl- (ânion monovalente)', 'Natureza elétrica da matéria'],
    knowledgeTested: 'Formação de íons (cátions e ânions) por transferência de elétrons.',
    formulaOrConcept: 'Cátion (+) = perda de e- ; Ânion (-) = ganho de e-. Prótons permanecem fixos no núcleo.',
    stepByStep: [
      '1. Identifique que reações químicas comuns envolvem apenas elétrons da eletrosfera; prótons no núcleo não são transferidos.',
      '2. O sódio (Na) é neutro inicialmente (p = e-). Para ficar com carga +1 (Na+), precisa perder 1 carga negativa (1 elétron).',
      '3. O cloro (Cl) é neutro inicialmente. Para ficar com carga -1 (Cl-), precisa ganhar 1 carga negativa (1 elétron).'
    ],
    distractorAnalysis: [
      'A) Incorreta: Na+ é positivo e Cl- é negativo, logo têm sinais opostos.',
      'B) Incorreta: íons não se formam por transferência de prótons (isso alteraria o elemento químico).',
      'C) Incorreta: exatamente o oposto — há transferência de elétrons sem alterar prótons.',
      'D) Correta: Na perde 1 elétron (vira Na+) e Cl recebe 1 elétron (vira Cl-).',
      'E) Incorreta: inverte quem perde e quem recebe elétron (pegadinha de sinal).'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'A estabilidade de materiais metálicos em diferentes meios químicos é relevante para a avaliação de sistemas de transporte e armazenamento, uma vez que a presença de espécies eletricamente carregadas estão associadas a diversos processos químicos.',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'considere a formação dos íons Na+ e Cl-.',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'Com base na natureza elétrica da matéria e na formação de espécies iônicas, verifica-se que, na formação desses íons,',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 22,
    nucleus: 'quimica',
    topicId: 'q_estequiometria',
    title: 'Neutralização de vazamento de H2SO4 com NaHCO3 comercial (90% pureza)',
    cognitiveProfile: 'integrada',
    statement:
      'Em uma ocorrência de vazamento de ácido sulfúrico (H2SO4) em certo trecho de duto, foi utilizado bicarbonato de sódio (NaHCO3) para neutralizar o ácido, segundo a reação química representada pela seguinte equação balanceada: 2 NaHCO3(s) + H2SO4(aq) → Na2SO4(aq) + 2 CO2(g) + 2 H2O(l). Nesse vazamento, foram derramados 490 g de ácido sulfúrico puro, e o bicarbonato de sódio comercial utilizado apresentava 90% de pureza (m/m). Considerando-se esse cenário, a massa mínima, em gramas, do bicarbonato de sódio comercial necessária para reagir completamente com o ácido é',
    givenData: 'M_H = 1; M_C = 12; M_O = 16; M_Na = 23; M_S = 32 g/mol',
    alternatives: ['756', '840', '933', '985', '1.120'],
    correctIndex: 2,
    operationalContext:
      'Atendimento a emergência química em faixa de duto: neutralização de derramamento de ácido sulfúrico com reagente comercial impuro.',
    importantData: [
      'Equação: 2 NaHCO3 : 1 H2SO4',
      'Massa de H2SO4 puro = 490 g',
      'Pureza do NaHCO3 comercial = 90% (m/m)'
    ],
    knowledgeTested: 'Estequiometria de reação química com fator de pureza de reagente.',
    formulaOrConcept: 'n = m / M ; Massa comercial = Massa pura / Pureza',
    stepByStep: [
      '1. Calcule as massas molares: M(H2SO4) = 2(1) + 32 + 4(16) = 98 g/mol; M(NaHCO3) = 23 + 1 + 12 + 3(16) = 84 g/mol.',
      '2. Calcule o número de mols de H2SO4: n = 490 / 98 = 5 mols.',
      '3. Pela estequiometria (2:1), são necessários 2 × 5 = 10 mols de NaHCO3 puro.',
      '4. Massa pura de NaHCO3 = 10 × 84 = 840 g.',
      '5. Como o reagente comercial tem apenas 90% de pureza: m_comercial = 840 / 0,90 = 933,3 g ≈ 933 g.'
    ],
    distractorAnalysis: [
      'A) 756 g: erro clássico de multiplicar 840 × 0,90 em vez de dividir por 0,90!',
      'B) 840 g: massa de NaHCO3 puro, ignorando os 90% de pureza do produto comercial.',
      'C) 933 g: resposta correta (840 / 0,90).',
      'D) 985 g: erro de massa molar ou arredondamento inadequado.',
      'E) 1.120 g: erro de proporção ou fator de pureza.'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'Em uma ocorrência de vazamento de ácido sulfúrico (H2SO4) em certo trecho de duto, foi utilizado bicarbonato de sódio (NaHCO3) para neutralizar o ácido',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Dados Numéricos',
        text: '2 NaHCO3 + H2SO4 → ... | 490 g de ácido sulfúrico puro | 90% de pureza (m/m)',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Palavra-Chave',
        text: 'bicarbonato de sódio comercial',
        colorClass: 'bg-rose-50 text-rose-900 border-rose-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'a massa mínima, em gramas, do bicarbonato de sódio comercial necessária para reagir completamente com o ácido é',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 23,
    nucleus: 'quimica',
    topicId: 'q_solucoes_dissociacao',
    title: 'Dissociação de NaCl vs dissolução molecular de sacarose e etanol',
    cognitiveProfile: 'contextualizada',
    statement:
      'A água é empregada em diferentes operações industriais e, em determinadas situações, substâncias iônicas ou moleculares são adicionadas a ela, formando soluções aquosas que apresentam propriedades distintas em relação à água pura. Com base nesse contexto, considere três sistemas homogêneos aquosos preparados pela adição das seguintes substâncias: I - Cloreto de sódio (NaCl); II - Sacarose (C12H22O11); III - Etanol (C2H5OH). Com relação aos sistemas formados, constata-se que,',
    alternatives: [
      'no sistema I, o NaCl permanece predominantemente na forma de moléculas neutras, enquanto, no sistema II, ocorre dissociação da sacarose.',
      'no sistema I, a dissociação do NaCl em água envolve a separação dos íons presentes no sólido e sua solvatação, enquanto, no sistema II, ocorre dissolução da sacarose.',
      'no sistema II, a dissolução da sacarose produz íons responsáveis pela condução de corrente elétrica, enquanto, no sistema III ocorre, necessariamente, uma reação química irreversível entre etanol e água.',
      'nos três sistemas, a água atua como soluto, pois é a substância responsável pela dissolução dos demais componentes.',
      'nos três sistemas, ocorre uma reação química entre a água e o soluto, com formação de novas substâncias responsáveis pelas propriedades das soluções.'
    ],
    correctIndex: 1,
    operationalContext: 'Preparo de soluções aquosas industriais com solutos iônicos e moleculares.',
    importantData: ['I: NaCl (composto iônico)', 'II: C12H22O11 (molecular)', 'III: C2H5OH (molecular)'],
    knowledgeTested: 'Diferença entre dissociação iônica (solvatação de íons) e dissolução molecular.',
    formulaOrConcept: 'Composto iônico em água → dissocia em íons solvatados (conduz eletricidade). Composto molecular como sacarose/etanol → dissolve sem gerar íons.',
    stepByStep: [
      '1. Classifique cada soluto: NaCl é sólido iônico (retículo de íons Na+ e Cl-). Sacarose e etanol são substâncias moleculares.',
      '2. Ao dissolver NaCl em água, ocorre dissociação iônica: os íons já existentes se separam e são envolvidos por moléculas de água (solvatação).',
      '3. Ao dissolver sacarose ou etanol em água, as moléculas neutras se dispersam (dissolução molecular), sem formar íons.'
    ],
    distractorAnalysis: [
      'A) Incorreta: inverte os processos (NaCl não forma moléculas neutras e sacarose não sofre dissociação).',
      'B) Correta: descreve exatamente a dissociação + solvatação no NaCl e a dissolução molecular na sacarose.',
      'C) Incorreta: sacarose é não-eletrólito (não gera íons) e etanol com água é mistura física, não reação irreversível.',
      'D) Incorreta: a água é o solvente, não o soluto.',
      'E) Incorreta: dissolução é fenômeno físico, não reação química com formação de novas substâncias.'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'A água é empregada em diferentes operações industriais e, em determinadas situações, substâncias iônicas ou moleculares são adicionadas a ela',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'I - Cloreto de sódio (NaCl) · II - Sacarose (C12H22O11) · III - Etanol (C2H5OH)',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'Com relação aos sistemas formados, constata-se que,',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 24,
    nucleus: 'quimica',
    topicId: 'q_concentracao',
    title: 'Concentração molar (mol/L) de NaOH para limpeza química de equipamentos',
    cognitiveProfile: 'contextualizada',
    statement:
      'Uma solução aquosa de hidróxido de sódio (NaOH) é utilizada em uma operação de limpeza química de equipamentos de um terminal. A solução apresenta 20% (m/m) de NaOH e densidade igual a 1,20 g mL-1. A concentração dessa solução, em mol L-1, é de',
    givenData: 'M_NaOH = 40 g/mol',
    alternatives: ['3,0', '4,0', '5,0', '6,0', '8,0'],
    correctIndex: 3,
    operationalContext: 'Preparo de solução alcalina de NaOH para limpeza química (decapagem/desengraxe) em terminal.',
    importantData: ['Título em massa = 20% (0,20)', 'Densidade d = 1,20 g/mL = 1.200 g/L', 'M(NaOH) = 40 g/mol'],
    knowledgeTested: 'Conversão entre título em massa (% m/m), densidade e concentração em quantidade de matéria (mol/L).',
    formulaOrConcept: 'M = (1000 · d · τ) / MM  ou  em 1 L (1.200 g de solução): m_soluto = 0,20 × 1.200 = 240 g → n = 240 / 40 = 6,0 mol/L',
    stepByStep: [
      '1. Tome como base 1 L (1.000 mL) de solução.',
      '2. Massa da solução em 1 L: m_sol = d × V = 1,20 g/mL × 1.000 mL = 1.200 g.',
      '3. Massa de NaOH puro (20% m/m): m_NaOH = 0,20 × 1.200 = 240 g.',
      '4. Quantidade em mols: n = 240 g / 40 g/mol = 6,0 mols em 1 L → 6,0 mol/L.'
    ],
    distractorAnalysis: [
      'A) 3,0: erro por fator 2.',
      'B) 4,0: erro de cálculo na massa de soluto.',
      'C) 5,0: resultado obtido se o candidato ignorar a densidade (usar d = 1,00 g/mL → 200/40 = 5,0)!',
      'D) 6,0: resposta correta.',
      'E) 8,0: erro de multiplicação.'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'Uma solução aquosa de hidróxido de sódio (NaOH) é utilizada em uma operação de limpeza química de equipamentos de um terminal.',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Dados Numéricos',
        text: '20% (m/m) de NaOH | densidade igual a 1,20 g mL-1 | M_NaOH = 40 g mol-1',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'A concentração dessa solução, em mol L-1, é de',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 25,
    nucleus: 'quimica',
    topicId: 'q_funcoes_inorganicas',
    title: 'Neutralização, óxido básico (CaO) e óxido ácido (CO2)',
    cognitiveProfile: 'contextualizada',
    statement:
      'A presença de água e de diferentes espécies químicas em sistemas de transporte e de armazenamento pode interferir nas características de petróleo e derivados por conta de reações químicas indesejadas. Por isso, o conhecimento das propriedades de ácidos, bases, sais e óxidos é relevante para a compreensão das potenciais transformações químicas na indústria petroquímica. Nesse contexto, analise as seguintes reações: I - HCl(aq) + NaOH(aq) → NaCl(aq) + H2O(l) ; II - CaO(s) + H2O(l) → Ca(OH)2(aq) ; III - CO2(g) + H2O(l) → H2CO3(aq). Considerando-se as transformações apresentadas e as propriedades das funções químicas inorgânicas, verifica-se que, na transformação I, ocorre uma reação',
    alternatives: [
      'entre dois ácidos; na II, o CaO apresenta comportamento de base; e, na III, o CO2 é classificado como sal.',
      'entre dois sais; na II, o CaO é classificado como óxido neutro; e, na III, o CO2 é classificado como ácido.',
      'entre um ácido e um óxido; na II, o CaO é classificado como sal; e, na III, o CO2 apresenta comportamento de óxido básico.',
      'entre uma base e um sal; na II, o CaO apresenta comportamento de óxido ácido; e, na III, o CO2 apresenta comportamento de base.',
      'de neutralização entre um ácido e uma base; na II, o CaO apresenta comportamento de óxido básico; e, na III, o CO2 apresenta comportamento de óxido ácido.'
    ],
    correctIndex: 4,
    operationalContext: 'Controle de acidez, alcalinidade e corrosão em presença de água e gases (como CO2) em dutos e tanques.',
    importantData: ['I: HCl (ácido) + NaOH (base)', 'II: CaO + H2O → Ca(OH)2 (base)', 'III: CO2 + H2O → H2CO3 (ácido carbônico)'],
    knowledgeTested: 'Classificação de funções inorgânicas (ácido, base, sal, óxido básico e óxido ácido).',
    formulaOrConcept: 'Óxido básico + água → base ; Óxido ácido (anidrido) + água → ácido.',
    stepByStep: [
      '1. Reação I: HCl é ácido forte e NaOH é base forte, produzindo sal (NaCl) e água → reação de neutralização ácido-base.',
      '2. Reação II: CaO reage com água formando uma base, Ca(OH)2 → CaO é óxido básico.',
      '3. Reação III: CO2 reage com água formando ácido carbônico (H2CO3) → CO2 é óxido ácido (importante causa de corrosão por CO2 úmido em dutos!).'
    ],
    distractorAnalysis: [
      'A, B, C, D) Incorretas por trocarem as definições de ácido, base, sal, óxido neutro, óxido básico e óxido ácido.',
      'E) Correta: identifica neutralização ácido-base em I, óxido básico em II e óxido ácido em III.'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'A presença de água e de diferentes espécies químicas em sistemas de transporte e de armazenamento pode interferir nas características de petróleo e derivados',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'I - HCl + NaOH → NaCl + H2O · II - CaO + H2O → Ca(OH)2 · III - CO2 + H2O → H2CO3',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'verifica-se que, na transformação I, ocorre uma reação [seguida da classificação em II e III]',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 26,
    nucleus: 'quimica',
    topicId: 'q_tabela_periodica',
    title: 'Nuclídeos (isótopos, isóbaros, isótonos) e posição na Tabela Periódica',
    cognitiveProfile: 'direta',
    statement:
      'Considere três nuclídeos, I, II e III, sendo que: • I e III são isótopos; • II e III são isóbaros; e • I e III são isótonos. Sabe-se que o nuclídeo I possui 26 prótons e número de massa 57, e que o nuclídeo III possui 31 nêutrons. Nesse contexto, o elemento químico correspondente ao nuclídeo II na tabela periódica está localizado no',
    alternatives: [
      '3º período, grupo 5',
      '3º período, grupo 7',
      '3º período, grupo 9',
      '4º período, grupo 6',
      '4º período, grupo 8'
    ],
    correctIndex: 4,
    operationalContext: 'Identificação de elementos químicos metálicos na tabela periódica (anexada ao final da prova).',
    importantData: ['I: Z = 26, A = 57 → N = 31', 'I e III isótopos (Z_III = 26) e III tem 31 nêutrons (A_III = 57)', 'II e III isóbaros (A_II = 57)'],
    knowledgeTested: 'Definições de isótopos (mesmo Z), isóbaros (mesmo A) e isótonos (mesmo N) + consulta à Tabela Periódica.',
    formulaOrConcept: 'A = Z + N. Na Tabela Periódica oficial da prova, Z = 26 (Fe) fica no 4º período, grupo 8.',
    stepByStep: [
      '1. Para o nuclídeo I: Z = 26 e A = 57, logo N = 57 - 26 = 31 nêutrons.',
      '2. Como I e III são isótopos, Z_III = 26. Como III tem 31 nêutrons, A_III = 26 + 31 = 57.',
      '3. Como II e III são isóbaros, A_II = 57. (Observação documental: na 3ª linha do enunciado impresso constou "I e III são isótonos"; caso a intenção fosse indicar igualdade de nêutrons para II, N_II = 31 leva a Z_II = 57 - 31 = 26).',
      '4. Na Tabela Periódica fornecida na prova, o elemento de número atômico 26 (Fe) localiza-se no 4º período, grupo 8.'
    ],
    distractorAnalysis: [
      'A, B, C) 3º período não possui metais de transição (grupos 5, 7 ou 9 só existem a partir do 4º período!).',
      'D) 4º período, grupo 6 corresponde ao Cromo (Z = 24, A ≈ 52).',
      'E) 4º período, grupo 8 corresponde ao Ferro (Z = 26).'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: 'I possui 26 prótons e número de massa 57 | III possui 31 nêutrons',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'I e III são isótopos; II e III são isóbaros; I e III são isótonos',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'o elemento químico correspondente ao nuclídeo II na tabela periódica está localizado no',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ],
    documentaryNote: 'Nota de fidelidade documental: o enunciado impresso na Prova 14 repete "I e III" na primeira e terceira condições ("I e III são isótopos" e "I e III são isótonos"). Na tabela periódica oficial (pág. 17), Z = 26 (Fe) pertence ao 4º período, grupo 8.'
  },
  {
    number: 27,
    nucleus: 'quimica',
    topicId: 'q_organica',
    title: 'Classificação de cadeia carbônica condensada',
    cognitiveProfile: 'direta',
    statement: 'A cadeia carbônica do composto (CH3)3C–(CH2)2–CH=CH2 é classificada como',
    alternatives: [
      'alifática, normal, homogênea e saturada',
      'alifática, ramificada, heterogênea e insaturada',
      'alicíclica, ramificada, heterogênea e saturada',
      'cíclica, normal, homogênea e insaturada',
      'acíclica, ramificada, homogênea e insaturada'
    ],
    correctIndex: 4,
    operationalContext: 'Identificação estrutural de hidrocarbonetos presentes em correntes de petróleo e derivados.',
    importantData: ['Fórmula condensada: (CH3)3C–(CH2)2–CH=CH2', 'Presença de C ligado a 3 metilas (-CH3)', 'Presença de dupla ligação C=C'],
    knowledgeTested: 'Classificação de cadeias carbônicas (aberta/acíclica, ramificada, homogênea, insaturada).',
    formulaOrConcept: 'Acíclica/alifática = cadeia aberta ; Ramificada = possui carbono terciário/quaternário ; Homogênea = sem heteroátomo entre carbonos ; Insaturada = possui ligação dupla ou tripla entre carbonos.',
    stepByStep: [
      '1. Abra a fórmula: o primeiro C está ligado a três grupos CH3 (ramificação: carbono quaternário).',
      '2. Não há anel fechado → cadeia aberta (acíclica ou alifática).',
      '3. Todos os átomos da cadeia principal e ramificações são C e H → homogênea (sem O, N, S entre carbonos).',
      '4. Há uma dupla ligação C=C na ponta → insaturada.'
    ],
    distractorAnalysis: [
      'A) Incorreta: não é normal nem saturada.',
      'B) Incorreta: não é heterogênea (não há heteroátomo).',
      'C) Incorreta: alicíclica significa cadeia fechada não aromática.',
      'D) Incorreta: não é cíclica nem normal.',
      'E) Correta: acíclica, ramificada, homogênea e insaturada.'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: '(CH3)3C–(CH2)2–CH=CH2',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'A cadeia carbônica do composto é classificada como',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 28,
    nucleus: 'quimica',
    topicId: 'q_ligacoes_hibridizacao',
    title: 'Hibridização do átomo central e tipo de ligação no SO2',
    cognitiveProfile: 'direta',
    statement: 'A hibridização do átomo central e o tipo de ligação química presentes na molécula de SO2 são, respectivamente,',
    alternatives: [
      'sp2 e iônica',
      'sp2 e covalente polar',
      'sp3 e iônica',
      'sp3 e covalente polar',
      'sp3 e covalente apolar'
    ],
    correctIndex: 1,
    operationalContext: 'Caracterização eletrônica do dióxido de enxofre (SO2), gás poluente/corrosivo na indústria de óleo e gás.',
    importantData: ['Molécula: SO2', 'Átomo central: Enxofre (S, grupo 16, 6 elétrons de valência)', 'Ligantes: 2 Oxigênios (O)'],
    knowledgeTested: 'Geometria molecular, hibridização sp2 e polaridade de ligações covalentes.',
    formulaOrConcept: 'No SO2, o S forma duas ligações com os oxigênios (2 nuvens ligantes) e possui 1 par de elétrons não ligante = 3 nuvens eletrônicas → hibridização sp2.',
    stepByStep: [
      '1. Enxofre (S) e Oxigênio (O) são ametais com eletronegatividades diferentes → ligação covalente polar.',
      '2. Na estrutura de Lewis do SO2, o átomo central S possui 2 átomos de O ligados e 1 par isolado de elétrons.',
      '3. Total de domínios eletrônicos (nuvens) ao redor do S = 3 → geometria angular e hibridização sp2.'
    ],
    distractorAnalysis: [
      'A) Incorreta: ametais entre si formam ligação covalente, não iônica.',
      'B) Correta: 3 domínios eletrônicos (sp2) e ligação entre ametais diferentes (covalente polar).',
      'C, D, E) Incorretas: sp3 exigiria 4 domínios eletrônicos (como na água H2O ou NH3).'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: 'molécula de SO2',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'A hibridização do átomo central e o tipo de ligação química presentes são, respectivamente,',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 29,
    nucleus: 'quimica',
    topicId: 'q_gases_estequiometria',
    title: 'Combustão de etanol com reagente limitante e cálculo da pressão total',
    cognitiveProfile: 'integrada',
    statement:
      'Considere a combustão de 16,6 g de etanol (C2H5OH) realizada na presença de 38,4 g de O2, segundo a equação apresentada a seguir: C2H5OH(l) + 3 O2(g) → 2 CO2(g) + 3 H2O(g). Nesse processo, os produtos gasosos foram totalmente recolhidos em um recipiente de 4 L, previamente evacuado à temperatura de 125 °C. Admitindo-se reação completa e comportamento ideal dos gases, a pressão total que a mistura de gases exercerá no recipiente, em atm, será mais próximo de',
    givenData: 'M_C2H5OH = 46 g/mol ; M_O2 = 32 g/mol ; R = 0,082 atm·L/(mol·K) ; 1 °C = 273 K',
    alternatives: ['6,9', '9,3', '12,6', '15,7', '18,9'],
    correctIndex: 3,
    operationalContext: 'Análise de combustão em vaso fechado com verificação de reagente limitante e excesso gasoso.',
    importantData: [
      'm(etanol) = 16,6 g (M = 46)',
      'm(O2) = 38,4 g (M = 32)',
      'V = 4 L ; T = 125 + 273 = 398 K'
    ],
    knowledgeTested: 'Integração entre estequiometria com reagente limitante e Equação de Clapeyron (PV = nRT).',
    formulaOrConcept: 'n_total_gasoso = n_CO2 + n_H2O(g) + n_O2_excesso ; P = (n_total · R · T) / V',
    stepByStep: [
      '1. Calcule os mols iniciais: n(etanol) = 16,6 / 46 ≈ 0,3609 mol ; n(O2) = 38,4 / 32 = 1,20 mol.',
      '2. Verifique o limitante (proporção 1:3): 0,3609 mol de etanol consome 3 × 0,3609 = 1,0826 mol de O2. Como há 1,20 mol de O2, o etanol é o limitante e sobra O2 em excesso = 1,20 - 1,0826 = 0,1174 mol.',
      '3. Calcule os mols de produtos gasosos formados: n(CO2) = 2 × 0,3609 = 0,7217 mol ; n(H2O) = 3 × 0,3609 = 1,0826 mol.',
      '4. Some todos os gases presentes no recipiente: n_total = 0,7217 + 1,0826 + 0,1174 = 1,9217 mol.',
      '5. Converta T = 125 + 273 = 398 K e aplique PV = nRT: P = (1,9217 × 0,082 × 398) / 4 ≈ 62,71 / 4 ≈ 15,68 atm ≈ 15,7 atm.'
    ],
    distractorAnalysis: [
      'A, B, C) Valores inferiores obtidos ao esquecer a água gasosa (H2O(g)) ou errar o limitante.',
      'D) 15,7 atm: resposta correta considerando todos os gases presentes (CO2 + H2O(g) + O2 em excesso).',
      'E) 18,9 atm: valor superestimado por erro de estequiometria ou temperatura.'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: '16,6 g de etanol | 38,4 g de O2 | recipiente de 4 L | 125 °C',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'produtos gasosos recolhidos em recipiente previamente evacuado, reação completa, comportamento ideal',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'a pressão total que a mistura de gases exercerá no recipiente, em atm, será mais próximo de',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 30,
    nucleus: 'quimica',
    topicId: 'q_oxirreducao',
    title: 'Balanceamento e variação do Nox na semirreação do iodato (IO3-)',
    cognitiveProfile: 'direta',
    statement:
      'O iodato é uma espécie química que reage, em meio ácido, segundo a equação a seguir, na qual n representa a quantidade, em mol, de elétrons do balanceamento da semirreação: 2 IO3-(aq) + 12 H+(aq) + n e → 6 H2O(l) + I2(aq). Na reação apresentada, observa-se que',
    alternatives: [
      'n é igual a 12.',
      'o IO3- é reduzido.',
      'o Nox do H varia em +2.',
      'o ΔNox do iodo na reação é positivo.',
      'o pH da solução diminui na direção direta.'
    ],
    correctIndex: 1,
    operationalContext: 'Análise de processos de oxirredução (fundamento de eletroquímica e corrosão).',
    importantData: ['2 IO3- + 12 H+ + n e- → 6 H2O + I2', 'Carga à esquerda: 2(-1) + 12(+1) - n = +10 - n', 'Carga à direita: 0'],
    knowledgeTested: 'Número de oxidação (Nox), balanceamento de carga em semirreação e conceito de redução/pH.',
    formulaOrConcept: 'Redução = ganho de elétrons (diminuição do Nox). Balanço de cargas: +10 - n = 0 → n = 10.',
    stepByStep: [
      '1. Calcule o Nox do iodo no IO3-: x + 3(-2) = -1 → x = +5.',
      '2. No produto I2 (substância simples), o Nox do iodo é 0.',
      '3. Como o Nox diminuiu de +5 para 0 (ΔNox = -5), o iodato (IO3-) sofreu REDUÇÃO (ganhou elétrons).',
      '4. Conferindo n pelo balanço de carga: 2(-1) + 12(+1) - n = 0 → n = 10 elétrons. E como H+ é consumido, o pH aumenta.'
    ],
    distractorAnalysis: [
      'A) Incorreta: n = 10, não 12.',
      'B) Correta: Nox do iodo cai de +5 para 0, logo o IO3- é reduzido.',
      'C) Incorreta: Nox do H permanece +1 nos dois lados.',
      'D) Incorreta: ΔNox = 0 - (+5) = -5 (negativo).',
      'E) Incorreta: H+ é consumido, diminuindo a acidez e aumentando o pH.'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: '2 IO3-(aq) + 12 H+(aq) + n e → 6 H2O(l) + I2(aq)',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'Na reação apresentada, observa-se que',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 31,
    nucleus: 'quimica',
    topicId: 'q_equilibrio_quimico',
    title: 'Equilíbrio heterogêneo do NH4HS e cálculo de Kc a partir da pressão total',
    cognitiveProfile: 'integrada',
    statement:
      'A decomposição do sulfeto de amônio ocorre de acordo com a seguinte equação: NH4HS(s) ⇌ H2S(g) + NH3(g). Levando em conta essa reação, considere que, dentro de um reator de 1 L, à temperatura de 488 K, os produtos da reação, em equilíbrio com o reagente, produzem uma pressão total de 0,80 atm, admitindo-se comportamento ideal. Nessas condições, o valor da constante de equilíbrio, Kc, é',
    givenData: 'R = 0,082 atm·L/(mol·K)',
    alternatives: ['1 x 10^-8', '1 x 10^-6', '4 x 10^-6', '1 x 10^-4', '5 x 10^-4'],
    correctIndex: 3,
    operationalContext: 'Equilíbrio sólido-gás com formação de H2S e NH3 em reator fechado.',
    importantData: ['V = 1 L ; T = 488 K', 'P_total = 0,80 atm', 'Proporção gasosa 1 H2S : 1 NH3'],
    knowledgeTested: 'Equilíbrio heterogêneo (sólido não entra em Kc/Kp) e relação Kp = Kc·(RT)^Δn.',
    formulaOrConcept: 'Kp = P(H2S) · P(NH3) = 0,40 × 0,40 = 0,16 ; Kc = Kp / (RT)^2',
    stepByStep: [
      '1. Como H2S e NH3 são formados em proporção molar 1:1 a partir do sólido, suas pressões parciais são iguais: P(H2S) = P(NH3) = 0,80 / 2 = 0,40 atm.',
      '2. Calcule Kp (sólido NH4HS não entra na expressão): Kp = 0,40 × 0,40 = 0,16.',
      '3. Calcule RT = 0,082 × 488 = 40,016 ≈ 40.',
      '4. Como Δn_gas = 2 - 0 = 2: Kc = Kp / (RT)^2 = 0,16 / 40^2 = 0,16 / 1.600 = 1 × 10^-4.'
    ],
    distractorAnalysis: [
      'A, B) Potências incorretas de 10.',
      'C) 4 × 10^-6: erro ao não elevar (RT) ao quadrado ou usar P = 0,80.',
      'D) 1 × 10^-4: resposta correta.',
      'E) 5 × 10^-4: erro de conversão entre Kp e Kc.'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: 'reator de 1 L | T = 488 K | pressão total de 0,80 atm | R = 0,082',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'NH4HS(s) ⇌ H2S(g) + NH3(g) em equilíbrio com o reagente sólido',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'o valor da constante de equilíbrio, Kc, é',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 32,
    nucleus: 'quimica',
    topicId: 'q_separacao_misturas',
    title: 'Separação de resíduo industrial: água + acetona + particulado sólido',
    cognitiveProfile: 'contextualizada',
    statement:
      'Considere um resíduo industrial constituído por uma mistura homogênea de dois solventes, água e acetona, e um corpo de fundo sólido e particulado e não volátil. Para separar os três componentes, devem ser feitas as seguintes operações:',
    alternatives: [
      'separar os solventes por diferença de densidade e coletar as partículas após flotação.',
      'separar o sólido por conta da sua baixa pressão de vapor e filtrar a mistura de solventes.',
      'reagir acetona para precipitá-la e separar a mistura de sólidos por ressolubilização seletiva.',
      'separar o sólido, transformando-o em um gás para ser recolhido, e passar a mistura de solventes por uma membrana semipermeável.',
      'passar a mistura por um meio poroso para reter partículas e separar os solventes em função da diferença nos pontos de ebulição.'
    ],
    correctIndex: 4,
    operationalContext: 'Tratamento e segregação de resíduo líquido-sólido em terminal industrial.',
    importantData: ['Fase líquida homogênea: água + acetona (miscíveis)', 'Fase sólida: particulado não volátil (corpo de fundo)'],
    knowledgeTested: 'Métodos físicos de separação de misturas heterogêneas (filtração) e homogêneas líquido-líquido (destilação).',
    formulaOrConcept: 'Filtração (meio poroso retém sólido) + Destilação fracionada (separa líquidos miscíveis por diferença nos pontos de ebulição).',
    stepByStep: [
      '1. Primeiro separa-se a fase sólida particulada da mistura líquida usando filtração (passagem por meio poroso).',
      '2. Água e acetona formam uma mistura homogênea (miscíveis); portanto, não se separam por densidade (decantação), mas sim por destilação fracionada (diferença de pontos de ebulição: acetona ≈ 56 °C, água = 100 °C).'
    ],
    distractorAnalysis: [
      'A) Incorreta: solventes miscíveis (mistura homogênea) não se separam por diferença de densidade.',
      'B) Incorreta: filtração não separa mistura homogênea de solventes.',
      'C, D) Incorretas: processos quimicamente inviáveis ou inadequados ao enunciado.',
      'E) Correta: filtração (meio poroso) + destilação (diferença nos pontos de ebulição).'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'Considere um resíduo industrial constituído por uma mistura homogênea de dois solventes, água e acetona, e um corpo de fundo sólido e particulado e não volátil.',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'Para separar os três componentes, devem ser feitas as seguintes operações:',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 33,
    nucleus: 'quimica',
    topicId: 'q_petroleo_refino',
    title: 'Destilação fracionada vs Craqueamento catalítico do petróleo',
    cognitiveProfile: 'contextualizada',
    statement:
      'Uma das primeiras etapas do processamento do petróleo é a destilação fracionada. O craqueamento catalítico, por sua vez, é utilizado para aumentar a produção das frações de maior valor econômico. A destilação fracionada e o craqueamento catalítico são, respectivamente, descritos como',
    alternatives: [
      'conversão do petróleo diretamente em gasolina e diesel e remoção do enxofre.',
      'remoção completa do enxofre dos derivados do petróleo e remoção da água e dos sais dissolvidos.',
      'aumento da octanagem da gasolina e conversão dos hidrocarbonetos para aumentar a massa molar dos produtos.',
      'transformação dos hidrocarbonetos mais pesados em mais leves e separação física dos componentes pela diferença de densidade.',
      'separação dos componentes de acordo com a faixa de temperatura de ebulição e quebra dos hidrocarbonetos com temperatura e pressão operacionais.'
    ],
    correctIndex: 4,
    operationalContext: 'Compreensão dos processos de refino primário e conversão que geram derivados transportados por dutos e terminais.',
    importantData: ['Destilação fracionada (processo físico)', 'Craqueamento catalítico (processo químico de quebra molecular)'],
    knowledgeTested: 'Processos fundamentais de refino de petróleo.',
    formulaOrConcept: 'Destilação fracionada = separação física por ponto de ebulição. Craqueamento = quebra de cadeias pesadas em frações mais leves.',
    stepByStep: [
      '1. Destilação fracionada não altera quimicamente as moléculas; separa os cortes do petróleo conforme suas faixas de temperatura de ebulição.',
      '2. Craqueamento catalítico (FCC) quebra moléculas grandes/pesadas (ex.: gasóleo) em moléculas menores e de maior valor (GLP, gasolina) sob temperatura, pressão e catalisador.'
    ],
    distractorAnalysis: [
      'A, B) Confundem com hidrotatamento (dessulfurização) e dessalgação.',
      'C) Incorreta: craqueamento diminui a massa molar das frações pesadas, não aumenta.',
      'D) Incorreta: inverte a ordem (coloca craqueamento primeiro) e erra o princípio da destilação.',
      'E) Correta: define exatamente destilação fracionada (faixa de ebulição) e craqueamento (quebra dos hidrocarbonetos).'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'Uma das primeiras etapas do processamento do petróleo é a destilação fracionada. O craqueamento catalítico, por sua vez, é utilizado para aumentar a produção das frações de maior valor econômico.',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'A destilação fracionada e o craqueamento catalítico são, respectivamente, descritos como',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 34,
    nucleus: 'mecanica_resmat',
    topicId: 'm_cinematica_polias',
    title: 'Velocidade de elevação de carga em sistema tambor + roldana móvel',
    cognitiveProfile: 'contextualizada',
    visualType: 'roldanas',
    statement:
      'Considere um sistema mecânico constituído de duas roldanas, uma móvel e outra fixa, um cabo e um tambor. O raio do tambor é de 20 cm, e o raio da roldana móvel é de 25 cm. Esse sistema é utilizado para elevar uma carga P, conforme mostrado na Figura. Nesse contexto, ao girar a uma velocidade angular de 10 rad/s, a carga será elevada a uma velocidade, em cm/s, de',
    alternatives: ['100', '125', '200', '250', '400'],
    correctIndex: 0,
    operationalContext: 'Cinemática de transmissão por cabo em equipamento de içamento de carga.',
    importantData: ['Raio do tambor r_t = 20 cm', 'Raio da roldana móvel = 25 cm (dado distrator!)', 'ω = 10 rad/s'],
    knowledgeTested: 'Acoplamento entre movimento circular (v = ω·r) e vantagem mecânica de polia móvel (v_carga = v_cabo / 2).',
    formulaOrConcept: 'v_cabo = ω · r_tambor ; Em 1 roldana móvel ideal, v_carga = v_cabo / 2',
    stepByStep: [
      '1. Calcule a velocidade linear com que o cabo é enrolado no tambor: v_cabo = ω × r_tambor = 10 rad/s × 20 cm = 200 cm/s.',
      '2. Atenção ao dado distrator: o raio da roldana móvel (25 cm) NÃO interfere na relação de velocidades de translação do cabo!',
      '3. Como a carga está suspensa por uma roldana móvel (dois trechos de cabo sustentam o bloco), cada 2 cm de cabo puxado elevam a carga em 1 cm: v_carga = 200 / 2 = 100 cm/s.'
    ],
    distractorAnalysis: [
      'A) 100 cm/s: resposta correta.',
      'B) 125 cm/s: pegadinha usando o raio da roldana móvel (10 × 25 / 2).',
      'C) 200 cm/s: pegadinha esquecendo de dividir por 2 pela roldana móvel.',
      'D) 250 cm/s: pegadinha multiplicando ω pelo raio da roldana móvel (10 × 25).',
      'E) 400 cm/s: erro multiplicando por 2 em vez de dividir.'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: 'raio do tambor = 20 cm | raio da roldana móvel = 25 cm | ω = 10 rad/s',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'duas roldanas (uma móvel e outra fixa), um cabo e um tambor elevando carga P',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'a carga será elevada a uma velocidade, em cm/s, de',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 35,
    nucleus: 'fluidos',
    topicId: 'f_hidrostatica_pressao',
    title: 'Pressão necessária no fluido hidráulico de pistão elevador (MPa)',
    cognitiveProfile: 'direta',
    visualType: 'pistao',
    statement:
      'Um sistema hidráulico aciona um pistão de área igual 100 cm² por meio de um fluido hidráulico de modo a suportar uma carga P de 2000 N, conforme mostrado na Figura. A pressão necessária ao fluido para suportar essa carga, expressa em MPa, é de',
    alternatives: ['0,02', '0,20', '2,00', '20,00', '200,00'],
    correctIndex: 1,
    operationalContext: 'Dimensionamento básico de atuador hidráulico linear.',
    importantData: ['Área A = 100 cm² = 100 × 10^-4 m² = 0,01 m²', 'Carga P = 2.000 N'],
    knowledgeTested: 'Definição de pressão (P = F/A) e conversão de unidades (cm² → m² e Pa → MPa).',
    formulaOrConcept: 'p = F / A (em N/m² = Pa) ; 1 MPa = 10^6 Pa',
    stepByStep: [
      '1. Converta a área para m²: 100 cm² = 100 / 10.000 = 0,01 m² (10^-2 m²).',
      '2. Calcule a pressão em Pa: p = 2.000 N / 0,01 m² = 200.000 Pa = 2,0 × 10^5 Pa.',
      '3. Converta para MPa (dividindo por 10^6): p = 200.000 / 1.000.000 = 0,20 MPa.'
    ],
    distractorAnalysis: [
      'A, C, D, E) Erros clássicos de potência de 10 na conversão de cm² para m² ou de Pa para MPa.'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: 'área = 100 cm² | carga P = 2000 N',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Palavra-Chave',
        text: 'expressa em MPa',
        colorClass: 'bg-rose-50 text-rose-900 border-rose-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'A pressão necessária ao fluido para suportar essa carga, expressa em MPa, é de',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 36,
    nucleus: 'fluidos',
    topicId: 'f_vazao_continuidade',
    title: 'Vazão volumétrica de enchimento de reservatório (m³/min)',
    cognitiveProfile: 'direta',
    statement:
      'Um reservatório com 1,8 m de comprimento, 1,0 m de largura e 1,0 m de altura deve ser preenchido com um líquido incompressível durante um período de uma hora. Para atender a essa condição, a vazão de alimentação do líquido, em m³/min, deve ser de',
    alternatives: ['0,01', '0,03', '0,30', '1,80', '108,00'],
    correctIndex: 1,
    operationalContext: 'Cálculo de taxa de enchimento de tanque/reservatório em m³/min.',
    importantData: ['Dimensões: 1,8 m × 1,0 m × 1,0 m → V = 1,8 m³', 'Tempo Δt = 1 hora = 60 minutos'],
    knowledgeTested: 'Vazão volumétrica média (Q = V / Δt) e conversão de tempo (hora para minuto).',
    formulaOrConcept: 'Q = V / Δt',
    stepByStep: [
      '1. Calcule o volume do reservatório: V = 1,8 × 1,0 × 1,0 = 1,8 m³.',
      '2. Converta o tempo para minutos: 1 h = 60 min.',
      '3. Calcule a vazão: Q = 1,8 / 60 = 0,03 m³/min.'
    ],
    distractorAnalysis: [
      'A) 0,01: erro de divisão.',
      'B) 0,03: resposta correta.',
      'C) 0,30: erro de casa decimal (1,8 / 6).',
      'D) 1,80: vazão em m³/h, sem converter para minutos!',
      'E) 108,00: multiplicou 1,8 × 60 em vez de dividir!'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: '1,8 m × 1,0 m × 1,0 m | período de uma hora',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Palavra-Chave',
        text: 'em m³/min',
        colorClass: 'bg-rose-50 text-rose-900 border-rose-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'a vazão de alimentação do líquido, em m³/min, deve ser de',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 37,
    nucleus: 'instrumentacao',
    topicId: 'i_metrologia_si',
    title: 'Equivalência da unidade hertz (Hz) no Sistema Internacional',
    cognitiveProfile: 'direta',
    statement:
      'A frequência é uma grandeza utilizada nos sistemas acústicos, mecânicos vibratórios e elétricos, dentre outros. Sua unidade no Sistema Internacional de Unidades é o hertz (Hz). A unidade hertz equivale a',
    alternatives: [
      'ciclos por segundo',
      'ciclos por minuto',
      'graus por segundo',
      'radianos por segundo',
      'rotações por minuto'
    ],
    correctIndex: 0,
    operationalContext: 'Metrologia e análise de vibrações / sinais elétricos em equipamentos rotativos.',
    importantData: ['Grandeza: Frequência (f)', 'Unidade SI: Hz = s^-1'],
    knowledgeTested: 'Unidades do Sistema Internacional (SI) — definição de hertz.',
    formulaOrConcept: '1 Hz = 1 s^-1 = 1 ciclo por segundo (diferente de rpm ou rad/s).',
    stepByStep: [
      '1. Frequência é o número de oscilações/ciclos por unidade de tempo.',
      '2. Como a unidade base de tempo no SI é o segundo (s), 1 Hz corresponde a 1 ciclo por segundo.'
    ],
    distractorAnalysis: [
      'A) Correta: ciclos por segundo.',
      'B, E) Por minuto (cpm ou rpm): deve ser dividido por 60 para virar Hz.',
      'C, D) Velocidade angular (graus/s ou rad/s: ω = 2πf), não frequência.'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'A frequência é uma grandeza utilizada nos sistemas acústicos, mecânicos vibratórios e elétricos',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'A unidade hertz equivale a',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 38,
    nucleus: 'mecanica_resmat',
    topicId: 'm_dinamica_plano_inclinado',
    title: 'Aceleração de veículo rebocado em rampa inclinada de 30°',
    cognitiveProfile: 'direta',
    visualType: 'rampa',
    statement:
      'Ao rebocar um pequeno veículo de 1.000 N (100 kg) na subida de uma rampa com inclinação de 30°, o cabo utilizado fica sujeito a uma força de 700 N, conforme mostrado na Figura. Considere que apenas o peso do veículo e a inclinação da rampa constituem resistência ao movimento de subida do veículo. A aceleração imposta a esse veículo, em m/s², é de',
    alternatives: ['10,0', '5,0', '4,0', '2,0', '1,0'],
    correctIndex: 3,
    operationalContext: 'Aplicação da 2ª Lei de Newton em plano inclinado.',
    importantData: ['Peso P = 1.000 N ; massa m = 100 kg', 'Ângulo θ = 30° (sen 30° = 0,5)', 'Força de tração F = 700 N'],
    knowledgeTested: 'Decomposição do peso em plano inclinado e Segunda Lei de Newton (F_res = m·a).',
    formulaOrConcept: 'P_x = P · sen(θ) ; F_res = F - P_x = m · a',
    stepByStep: [
      '1. Calcule a componente do peso paralela à rampa (que puxa para baixo): P_x = P · sen(30°) = 1.000 × 0,5 = 500 N.',
      '2. Calcule a força resultante na direção da subida: F_res = 700 N - 500 N = 200 N.',
      '3. Aplique F_res = m · a: 200 = 100 · a → a = 2,0 m/s².'
    ],
    distractorAnalysis: [
      'A) 10,0: gravidade g.',
      'B) 5,0: resultado de P_x / m (500/100), ignorando a força do cabo ou calculando apenas P_x.',
      'C, E) Erros de decomposição trigonométrica ou aritmética.',
      'D) 2,0 m/s²: resposta correta.'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: '1.000 N (100 kg) | inclinação de 30° | força de 700 N',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'apenas o peso e a inclinação da rampa constituem resistência ao movimento de subida',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'A aceleração imposta a esse veículo, em m/s², é de',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 39,
    nucleus: 'mecanica_resmat',
    topicId: 'm_estatica_vetores',
    title: 'Equilíbrio estático com dois cabos perpendiculares (300 N e 400 N)',
    cognitiveProfile: 'direta',
    visualType: 'cabos',
    statement:
      'Na Figura é mostrada a sustentação de uma carga P, realizada por dois cabos perpendiculares entre si. As forças F1 e F2 atuantes nos cabos foram medidas e valem, respectivamente, 300 N e 400 N. Nessa situação, o peso da carga P, em N, é de',
    alternatives: ['350', '400', '450', '500', '700'],
    correctIndex: 3,
    operationalContext: 'Estática de içamento de carga com eslinga a 90°.',
    importantData: ['F1 = 300 N', 'F2 = 400 N', 'Ângulo entre F1 e F2 = 90°'],
    knowledgeTested: 'Soma vetorial de forças perpendiculares e condição de equilíbrio (ΣF = 0).',
    formulaOrConcept: 'P = √(F1² + F2²) (triângulo retângulo 3-4-5)',
    stepByStep: [
      '1. Para manter a carga P em equilíbrio estático, o peso P equilibra a resultante das trações F1 e F2.',
      '2. Como F1 e F2 formam 90° entre si: R = √(300² + 400²) = √(90.000 + 160.000) = √250.000 = 500 N.'
    ],
    distractorAnalysis: [
      'A) 350: média aritmética (pegadinha escalar).',
      'B, C) Valores intermediários sem base vetorial.',
      'D) 500 N: resposta correta.',
      'E) 700 N: soma escalar direta (300 + 400), erro clássico por ignorar a natureza vetorial da força.'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: 'cabos perpendiculares (90°) | F1 = 300 N | F2 = 400 N',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'o peso da carga P, em N, é de',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 40,
    nucleus: 'mecanica_resmat',
    topicId: 'm_resmat_tensao_normal',
    title: 'Tensão normal média de tração em barra prismática (MPa)',
    cognitiveProfile: 'direta',
    visualType: 'viga',
    statement:
      'Na Figura apresentada a seguir, é mostrada a seção transversal média de uma peça prismática de seção transversal de 1,0 cm x 1,0 cm, e comprimento de 1,0 m. O plano xy é um plano de simetria da peça. Considere que essa peça seja submetida a forças axiais de 1,2 kN de tração no centroide das áreas em suas extremidades. Nesse caso, a tensão normal média atuante na seção transversal média da peça, em MPa, será de',
    alternatives: ['0,12', '1,20', '12,00', '120,00', '1.200,00'],
    correctIndex: 2,
    operationalContext: 'Análise de resistência mecânica de tirante/barra estrutural sob carregamento axial.',
    importantData: ['Seção = 1,0 cm × 1,0 cm = 1,0 cm² = 10^-4 m²', 'Comprimento L = 1,0 m (não entra em σ = F/A!)', 'Força axial F = 1,2 kN = 1.200 N'],
    knowledgeTested: 'Tensão normal média (σ = F / A) e conversão entre kN, cm² e MPa.',
    formulaOrConcept: 'σ = F / A ; 1 N/mm² = 1 MPa. Como 1,0 cm × 1,0 cm = 10 mm × 10 mm = 100 mm², σ = 1.200 N / 100 mm² = 12,00 MPa!',
    stepByStep: [
      '1. Converta F para N: 1,2 kN = 1.200 N.',
      '2. Converta a área para mm² (atalho ouro: 1 N/mm² = 1 MPa!) ou para m²: 1,0 cm × 1,0 cm = 100 mm² = 10^-4 m².',
      '3. Calcule σ = 1.200 N / 100 mm² = 12,00 MPa (ou 1.200 / 10^-4 = 12 × 10^6 Pa = 12,00 MPa).'
    ],
    distractorAnalysis: [
      'A, B, D, E) Erros de conversão de unidades entre kN, cm² e MPa (potências de 10).'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: 'seção 1,0 cm × 1,0 cm | comprimento 1,0 m | forças axiais de 1,2 kN de tração',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'a tensão normal média atuante na seção transversal média da peça, em MPa, será de',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 41,
    nucleus: 'mecanica_resmat',
    topicId: 'm_resmat_flexao',
    title: 'Estado de tensões nas fibras superiores de viga biapoiada sob flexão',
    cognitiveProfile: 'contextualizada',
    visualType: 'viga',
    statement:
      'Suponha que essa peça seja biapoiada em suas extremidades e submetida a uma força F transversal à viga atuante na seção transversal média no plano xy, no sentido negativo do eixo y. Nesse cenário, atua nas fibras superiores, na direção longitudinal da peça, uma tensão',
    alternatives: [
      'normal de tração, apenas',
      'normal de compressão, apenas',
      'cisalhante, apenas',
      'normal de tração e uma tensão cisalhante',
      'normal de compressão e uma tensão cisalhante'
    ],
    correctIndex: 1,
    operationalContext: 'Análise estrutural de duto ou viga de suporte biapoiada submetida a carga transversal.',
    importantData: ['Viga biapoiada', 'Força transversal para baixo (-y) no meio do vão', 'Análise especificamente nas FIBRAS SUPERIORES'],
    knowledgeTested: 'Distribuição de tensões normais de flexão e tensão cisalhante transversal (fórmula de Jourawski) ao longo da altura da viga.',
    formulaOrConcept: 'Flexão para baixo → fibras superiores comprimidas (σ_max) e inferiores tracionadas. Na borda externa (fibra superior), o momento estático Q = 0, logo τ_cisalhante = 0!',
    stepByStep: [
      '1. Ao empurrar o centro de uma viga biapoiada para baixo (-y), ela encurva com concavidade para cima (sorriso): a parte superior encurta (compressão) e a inferior estica (tração).',
      '2. Agora o ponto decisivo (pegadinha de nível técnico alto!): existe tensão cisalhante nas fibras superiores?',
      '3. Pela fórmula de cisalhamento em vigas (τ = V·Q / (I·b)), a tensão cisalhante é máxima na linha neutra (centro) e NULA nas superfícies livres superior e inferior (Q = 0). Além disso, na direção longitudinal atua apenas tensão normal.',
      '4. Portanto, nas fibras superiores atua tensão normal de compressão, apenas.'
    ],
    distractorAnalysis: [
      'A, D) Incorretas: para carga no sentido -y, as fibras superiores sofrem compressão (as inferiores sofrem tração).',
      'B) Correta: normal de compressão, apenas (pois na fibra extrema superior τ = 0).',
      'C) Incorreta: confunde com cisalhamento.',
      'E) Principal pegadinha da questão: muitos candidatos lembram que a viga tem cortante V e marcam "compressão + cisalhante", esquecendo que nas fibras superiores extremas o cisalhamento é nulo!'
    ],
    statementSegments: [
      {
        label: 'Condições Operacionais',
        text: 'biapoiada em suas extremidades | força F transversal atuante na seção transversal média no sentido negativo do eixo y',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Palavra-Chave',
        text: 'nas fibras superiores, na direção longitudinal da peça',
        colorClass: 'bg-rose-50 text-rose-900 border-rose-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'atua nas fibras superiores, na direção longitudinal da peça, uma tensão',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 42,
    nucleus: 'instrumentacao',
    topicId: 'i_isa51_tag',
    title: 'Identificação funcional de instrumento conforme norma ANSI/ISA-5.1',
    cognitiveProfile: 'contextualizada',
    statement:
      'No terminal de armazenamento, a malha 2103 mede a vazão na linha de recebimento do tanque TQ-08. A especificação funcional estabelece que o mesmo instrumento deve indicar o valor instantâneo da variável medida e transmitir o sinal correspondente ao sistema de controle. A localização e a acessibilidade do instrumento são indicadas pelo símbolo gráfico no fluxograma e não alteram sua identificação funcional. De acordo com o código de identificação funcional da norma ANSI/ISA-5.1, o TAG que reúne a variável medida e as duas funções especificadas é o',
    alternatives: ['FE-2103', 'FIC-2103', 'FIT-2103', 'FQI-2103', 'PDT-2103'],
    correctIndex: 2,
    operationalContext: 'Leitura de fluxograma de engenharia (P&ID) em linha de recebimento de tanque de terminal.',
    importantData: ['Variável medida: Vazão → F (Flow)', 'Função 1: Indicar valor instantâneo → I (Indicating)', 'Função 2: Transmitir sinal → T (Transmitting)', 'Malha: 2103'],
    knowledgeTested: 'Codificação funcional de instrumentos segundo ANSI/ISA-5.1.',
    formulaOrConcept: '1ª letra = Variável medida (F=Vazão, P=Pressão, L=Nível, T=Temperatura) ; Letras subsequentes = Funções passivas/saída (I=Indicador, T=Transmissor, C=Controlador, E=Elemento primário, Q=Totalizador).',
    stepByStep: [
      '1. Variável medida é Vazão (Flow) → primeira letra F.',
      '2. Precisa indicar o valor instantâneo → letra I (Indicating), não Q (que é integrar/totalizar).',
      '3. Precisa transmitir o sinal ao sistema de controle → letra T (Transmitting), não C (controlador).',
      '4. Juntando com o número da malha 2103: FIT-2103.'
    ],
    distractorAnalysis: [
      'A) FE-2103: Elemento primário de vazão (ex.: placa de orifício), não indica nem transmite.',
      'B) FIC-2103: Controlador indicador de vazão (controla, não é o transmissor).',
      'C) FIT-2103: Flow Indicating Transmitter — resposta correta.',
      'D) FQI-2103: Indicador totalizador de vazão (Q = quantidade/totalização, e falta T).',
      'E) PDT-2103: Transmissor de pressão diferencial (P = Pressure, D = Differential).'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'No terminal de armazenamento, a malha 2103 mede a vazão na linha de recebimento do tanque TQ-08.',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'indicar o valor instantâneo da variável medida e transmitir o sinal correspondente ao sistema de controle',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'De acordo com o código de identificação funcional da norma ANSI/ISA-5.1, o TAG que reúne a variável medida e as duas funções especificadas é o',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 43,
    nucleus: 'instrumentacao',
    topicId: 'i_malha_manual_auto',
    title: 'Comportamento do nível de tanque com controlador LIC em modo manual',
    cognitiveProfile: 'integrada',
    statement:
      'No terminal, o tanque TQ-12 recebe produto de um duto através da válvula de controle LV-1205, comandada pelo controlador indicador de nível LIC-1205. A retirada de produto é feita por bomba de deslocamento positivo de rotação constante, que mantém a vazão de saída em 260 m³/h, independentemente da altura de líquido no tanque. Durante uma manobra de alinhamento, o operador transfere o LIC-1205 para o modo manual e mantém fixa a abertura da LV-1205. Em seguida, uma bomba de reforço eleva a vazão recebida pelo tanque para 320 m³/h. Nos primeiros minutos após essa mudança, antes da atuação de qualquer proteção, a variação da altura de líquido no tanque é pequena diante do diferencial de pressão disponível através da LV-1205, de modo que as vazões de entrada e de saída permanecem, respectivamente, em 320 m³/h e 260 m³/h. Nessas condições e no período dos primeiros minutos após a mudança, constata-se que o nível do tanque TQ-12',
    alternatives: [
      'se estabiliza em patamar superior ao inicial, porque a elevação da altura de líquido aumenta a contrapressão sobre a LV-1205 e reduz a vazão admitida.',
      'oscila em torno do valor de referência, com amplitude determinada pelo ganho ajustado no LIC-1205.',
      'permanece no valor em que se encontrava, porque a abertura da LV-1205 foi mantida constante.',
      'sobe continuamente, porque a diferença positiva entre as vazões de entrada e de saída não é corrigida por ação do controlador em modo manual.',
      'volta ao valor de referência, porque o LIC-1205 corrige o desvio, assim que ele é detectado pelo transmissor de nível.'
    ],
    correctIndex: 3,
    operationalContext: 'Manobra operacional de alinhamento em terminal com tanque integrador, bomba de deslocamento positivo e malha em manual.',
    importantData: [
      'LIC-1205 em MODO MANUAL (abertura fixa)',
      'Vazão de entrada = 320 m³/h',
      'Vazão de saída = 260 m³/h (constante)',
      'Saldo líquido = +60 m³/h'
    ],
    knowledgeTested: 'Diferença entre controle Manual (malha aberta) e Automático + balanço de massa em processo integrador (tanque).',
    formulaOrConcept: 'dV/dt = Q_entrada - Q_saida. Em modo MANUAL, o controlador NÃO atua na válvula para corrigir o erro!',
    stepByStep: [
      '1. Identifique o modo do controlador: LIC-1205 foi transferido para MANUAL — ou seja, a malha está aberta e o controlador não fecha a LV-1205 mesmo quando o nível sobe.',
      '2. Faça o balanço volumétrico nos primeiros minutos: Q_entrada (320 m³/h) > Q_saída (260 m³/h), gerando um acúmulo positivo de +60 m³/h.',
      '3. Como a saída é mantida constante pela bomba de deslocamento positivo e o enunciado informa que a contrapressão pela variação de altura é desprezível nesses minutos, o nível sobe continuamente (processo integrador sem autorregulação!).'
    ],
    distractorAnalysis: [
      'A) Incorreta: o próprio enunciado descartou a influência da altura de líquido sobre o ΔP da válvula nos primeiros minutos.',
      'B, E) Incorretas: descrevem comportamento de controlador em modo AUTOMÁTICO, mas o LIC-1205 está em MANUAL!',
      'C) Incorreta: manter a abertura fixa da válvula não mantém o nível fixo quando a vazão de entrada subiu para 320 m³/h.',
      'D) Correta: acúmulo positivo (+60 m³/h) sem ação corretiva em modo manual faz o nível subir continuamente.'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'No terminal, o tanque TQ-12 recebe produto de um duto através da válvula de controle LV-1205, comandada pelo controlador indicador de nível LIC-1205.',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Palavra-Chave',
        text: 'transfere o LIC-1205 para o modo manual e mantém fixa a abertura da LV-1205',
        colorClass: 'bg-rose-50 text-rose-900 border-rose-200'
      },
      {
        label: 'Dados Numéricos',
        text: 'vazões de entrada e de saída permanecem, respectivamente, em 320 m³/h e 260 m³/h',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'no período dos primeiros minutos após a mudança, constata-se que o nível do tanque TQ-12',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 44,
    nucleus: 'instrumentacao',
    topicId: 'i_sinal_4_20ma',
    title: 'Conversão linear de sinal 4–20 mA em pressão manométrica (kPa)',
    cognitiveProfile: 'contextualizada',
    statement:
      'Na modernização de uma estação de bombeamento, os transmissores pneumáticos de campo foram substituídos por transmissores eletrônicos analógicos a dois fios, com sinal padronizado de 4 mA a 20 mA. O transmissor instalado na descarga da bomba P-04 foi configurado com valor inferior de faixa de 200 kPa e valor superior de faixa de 1.200 kPa, ambos expressos como pressões manométricas, e sua saída varia linearmente com a pressão medida. Durante a operação, o técnico de instrumentação mede, no laço, uma corrente de 13,6 mA. Sendo assim, qual é, em kPa, a pressão manométrica na descarga da bomba correspondente a essa corrente?',
    alternatives: ['600', '800', '880', '975', '1.050'],
    correctIndex: 1,
    operationalContext: 'Diagnóstico em campo por medição de corrente de laço 4–20 mA na descarga da bomba P-04.',
    importantData: ['Faixa de sinal: 4 mA a 20 mA (span = 16 mA)', 'LRV = 200 kPa ; URV = 1.200 kPa (span = 1.000 kPa)', 'Corrente medida = 13,6 mA'],
    knowledgeTested: 'Relação linear de transmissão analógica 4–20 mA (zero vivo, LRV, URV e span).',
    formulaOrConcept: '(I - 4) / (20 - 4) = (PV - LRV) / (URV - LRV)',
    stepByStep: [
      '1. Calcule a fração da faixa de corrente: f = (13,6 - 4) / (20 - 4) = 9,6 / 16 = 0,60 (60% da faixa).',
      '2. Calcule o span de pressão: Span = 1.200 - 200 = 1.000 kPa.',
      '3. Aplique a fração ao span a partir do LRV (200 kPa): P = 200 + 0,60 × 1.000 = 200 + 600 = 800 kPa.'
    ],
    distractorAnalysis: [
      'A) 600 kPa: pegadinha clássica! Calculou 0,60 × 1.000 = 600 kPa, esquecendo de somar o LRV = 200 kPa!',
      'B) 800 kPa: resposta correta.',
      'C) 880 kPa: erro se usar faixa 0–20 mA em vez de 4–20 mA ou erro no span (13,6/20 × 1000 + 200 = 880!). Excelente distrator para quem esquece do zero vivo de 4 mA!',
      'D, E) Erros de interpolação linear.'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'Na modernização de uma estação de bombeamento, os transmissores pneumáticos de campo foram substituídos por transmissores eletrônicos analógicos a dois fios',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Dados Numéricos',
        text: '4 mA a 20 mA | LRV = 200 kPa | URV = 1.200 kPa | corrente medida = 13,6 mA',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'qual é, em kPa, a pressão manométrica na descarga da bomba correspondente a essa corrente?',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 45,
    nucleus: 'instrumentacao',
    topicId: 'i_valvulas_falha_segura',
    title: 'Posição de falha segura (Fail Open / ar-para-fechar) em linha de recirculação',
    cognitiveProfile: 'integrada',
    statement:
      'A bomba centrífuga de transferência P-31 não pode operar abaixo da vazão mínima contínua estável indicada pelo fabricante. A linha de recirculação para o tanque contém a válvula pneumática FV-3110, equipada com atuador mola-diafragma e comandada pelo FIC-3110. A folha de dados exige que, na perda do ar de instrumento, a FV-3110 seja conduzida, a partir de qualquer posição operacional prevista, à posição que mantenha disponível o caminho de recirculação enquanto perdurar a falha, sem depender de fonte auxiliar de energia nem de reservatório pressurizado. Considerando-se o atuador dimensionado para vencer as forças de processo e de atrito previstas ao longo do curso, a ação de falha e a configuração do conjunto atuador-corpo que atendem a esse requisito são:',
    alternatives: [
      'abrir (ação ar-para-fechar), no qual a mola conduz a válvula à abertura ao cessar a pressão pneumática.',
      'continuar modulando durante a autonomia de projeto, com o reservatório de ar dedicado e sem reposição.',
      'deslocar-se para 50% do curso, por ação reversa do posicionador sobre o conjunto mola-diafragma.',
      'fechar (ação ar-para-abrir), no qual a mola conduz a válvula ao fechamento ao cessar a pressão pneumática.',
      'permanecer na posição em que se encontrava, com válvula de bloqueio pneumático que retenha a pressão no atuador.'
    ],
    correctIndex: 0,
    operationalContext: 'Proteção de bomba centrífuga (vazão mínima contínua) por válvula de recirculação com atuador pneumático mola-diafragma.',
    importantData: [
      'Restrição: P-31 não pode operar abaixo da vazão mínima',
      'Requisito: na perda de ar, manter disponível o caminho de recirculação',
      'Restrição adicional: sem fonte auxiliar nem reservatório pressurizado'
    ],
    knowledgeTested: 'Ação de falha segura de válvulas de controle (Fail Open / Air-to-Close vs Fail Close / Air-to-Open).',
    formulaOrConcept: 'Fail Open (FO / Falha Abre) = ação Ar-para-Fechar (ATC): o ar fecha a válvula contra a mola; sem ar, a mola abre a válvula!',
    stepByStep: [
      '1. Entenda o processo: a válvula está na linha de RECIRCULAÇÃO para proteger a bomba P-31 de operar com vazão baixa.',
      '2. Se faltar ar de instrumento, a bomba precisa manter o caminho de recirculação ABERTO (Fail Open) para não aquecer/cavitar.',
      '3. Para a mola abrir a válvula na falta de ar, o ar comprimido precisa atuar fechando a válvula durante a operação normal → ação Ar-para-Fechar (Fail Open).'
    ],
    distractorAnalysis: [
      'A) Correta: Fail Open / ação ar-para-fechar.',
      'B, E) Violam o requisito explícito ("sem depender de fonte auxiliar de energia nem de reservatório pressurizado" e garantir caminho aberto a partir de qualquer posição).',
      'C) Incorreta: sem ar de instrumento, o posicionador não modula para 50%.',
      'D) Incorreta: fechar a recirculação deixaria a bomba bloqueada abaixo da vazão mínima (risco de dano grave!).'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'A bomba centrífuga de transferência P-31 não pode operar abaixo da vazão mínima contínua estável indicada pelo fabricante.',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'linha de recirculação com válvula pneumática FV-3110 mola-diafragma | sem depender de fonte auxiliar nem de reservatório pressurizado',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Palavra-Chave',
        text: 'na perda do ar de instrumento, mantenha disponível o caminho de recirculação',
        colorClass: 'bg-rose-50 text-rose-900 border-rose-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'a ação de falha e a configuração do conjunto atuador-corpo que atendem a esse requisito são:',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 46,
    nucleus: 'instrumentacao',
    topicId: 'i_sis_seguranca_funcional',
    title: 'Independência entre Controle Básico (BPCS) e Sistema Instrumentado de Segurança (SIS)',
    cognitiveProfile: 'integrada',
    statement:
      'Na estação de bloqueio EB-04 de um duto de derivados, a pressão é regulada por uma malha de controle convencional. A proteção contra sobrepressão é atribuída a um sistema instrumentado de segurança, composto de transmissores de pressão próprios, resolvedor lógico de segurança e válvulas de bloqueio de acionamento dedicado, que levam o trecho ao estado seguro quando a pressão ultrapassa o limite de projeto. A especificação do projeto determina cadeias distintas para a regulação e para a proteção, abrangendo sensores, resolvedores lógicos, fiação e elementos finais. Considerando-se apenas falhas causadas pelo compartilhamento de componentes entre as duas cadeias e desconsiderando-se causas comuns que possam afetar ambas, mesmo sem compartilhamento, como eventos ambientais e falhas sistemáticas de projeto, fabricação ou manutenção, verifica-se que, do ponto de vista da segurança funcional, essa separação integral atende diretamente ao objetivo de',
    alternatives: [
      'ampliação da exatidão da medição de pressão no trecho, uma vez que os transmissores dedicados à função de segurança são de classe metrológica superior à dos transmissores de controle.',
      'elevação da disponibilidade da malha de controle de pressão, uma vez que o sistema instrumentado de segurança assume a regulação da variável quando o controlador falha.',
      'estabelecimento da ordem temporal entre a apresentação do alarme de pressão alta e o bloqueio automático, independentemente dos valores de atuação definidos no projeto.',
      'preservação dos registros de atuação em memória distinta da utilizada pelo sistema de controle, mediante o uso de sensores, fiação e elementos finais independentes.',
      'supressão do modo de falha em que um componente comum às duas funções incapacite, em um mesmo evento, a regulação e a proteção do trecho.'
    ],
    correctIndex: 4,
    operationalContext: 'Arquitetura de segurança funcional (camadas de proteção / IEC 61511) em estação de bloqueio de duto.',
    importantData: [
      'Malha de controle convencional (BPCS)',
      'Sistema Instrumentado de Segurança (SIS) com sensores, resolvedor lógico, fiação e válvulas próprios',
      'Separação física e funcional integral'
    ],
    knowledgeTested: 'Princípio da independência entre camadas de proteção (BPCS × SIS) em segurança funcional.',
    formulaOrConcept: 'Independência impede falha simultânea de controle e proteção causada pelo mesmo componente compartilhado (ponto único de falha).',
    stepByStep: [
      '1. Se o controle e a proteção compartilhassem o mesmo transmissor ou a mesma válvula, uma única falha nesse componente faria o controle perder a regulação E impediria a proteção de atuar!',
      '2. Ao separar integralmente sensores, lógica, fiação e elementos finais, elimina-se o modo de falha em que um componente comum incapacita simultaneamente controle e proteção.'
    ],
    distractorAnalysis: [
      'A) Incorreta: separação visa independência/confiabilidade contra falha comum, não classe metrológica superior.',
      'B) Incorreta: SIS NÃO assume regulação de processo; ele atua levando ao estado seguro em emergência.',
      'C) Incorreta: ordem temporal depende dos setpoints (valores de atuação), não da separação física.',
      'D) Incorreta: separação de sensores/fiação/válvulas visa evitar perda simultânea de função de proteção, não apenas memória de registros.',
      'E) Correta: suprime o ponto único de falha que incapacitaria regulação e proteção num mesmo evento.'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'Na estação de bloqueio EB-04 de um duto de derivados, a pressão é regulada por uma malha de controle convencional. A proteção contra sobrepressão é atribuída a um sistema instrumentado de segurança...',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'cadeias distintas para regulação e proteção, abrangendo sensores, resolvedores lógicos, fiação e elementos finais',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'do ponto de vista da segurança funcional, essa separação integral atende diretamente ao objetivo de',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 47,
    nucleus: 'instrumentacao',
    topicId: 'i_algarismos_significativos',
    title: 'Contagem de algarismos significativos em medição (0,02040 m)',
    cognitiveProfile: 'direta',
    statement: 'O comprimento de uma peça foi medido e registrado como L = 0,02040 m. Quantos algarismos significativos possui esse resultado?',
    alternatives: ['2', '3', '4', '5', '6'],
    correctIndex: 2,
    operationalContext: 'Registro metrológico de medição dimensional.',
    importantData: ['Medida: L = 0,02040 m'],
    knowledgeTested: 'Regras de contagem de algarismos significativos.',
    formulaOrConcept: 'Zeros à esquerda NÃO são significativos. Zeros entre algarismos não nulos e zeros à direita após a vírgula SÃO significativos.',
    stepByStep: [
      '1. Em 0,02040 m, os dois zeros iniciais ("0,0") apenas posicionam a vírgula → não são significativos.',
      '2. A partir do primeiro dígito diferente de zero (2), todos os dígitos à direita contam: 2, 0, 4, 0 → 4 algarismos significativos (ou em notação científica: 2,040 × 10^-2 m).'
    ],
    distractorAnalysis: [
      'A) 2: contou apenas 2 e 4.',
      'B) 3: esqueceu o zero final à direita (que indica precisão da medida!).',
      'C) 4: resposta correta.',
      'D, E) Contaram os zeros à esquerda.'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: 'L = 0,02040 m',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'Quantos algarismos significativos possui esse resultado?',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 48,
    nucleus: 'fluidos',
    topicId: 'f_hidrostatica_pressao',
    title: 'Diferença de altitude via barômetro e Teorema de Stevin',
    cognitiveProfile: 'contextualizada',
    statement:
      'A diferença de altitude entre a entrada e o terraço de um edifício foi medida, de forma indireta, utilizando o mesmo barômetro para medir a pressão atmosférica nos dois locais. Na entrada, o instrumento registrou 1,01325 × 10^5 Pa e, no terraço, 1,00845 × 10^5 Pa. Considere que, nesse intervalo, o ar está em equilíbrio e pode ser modelado como um fluido de densidade constante igual a 1,20 kg/m³. A diferença de altitude, em m, entre a entrada e o terraço é igual a',
    givenData: 'g = 10,0 m/s²',
    alternatives: ['4,0', '40', '48', '57,6', '400'],
    correctIndex: 1,
    operationalContext: 'Medição indireta de desnível/altura manométrica por gradiente hidrostático de pressão.',
    importantData: [
      'P_entrada = 1,01325 × 10^5 Pa',
      'P_terraco = 1,00845 × 10^5 Pa',
      'ρ_ar = 1,20 kg/m³ ; g = 10,0 m/s²'
    ],
    knowledgeTested: 'Lei de Stevin (ΔP = ρ · g · Δh).',
    formulaOrConcept: 'ΔP = ρ · g · Δh  →  Δh = ΔP / (ρ · g)',
    stepByStep: [
      '1. Calcule a diferença de pressão: ΔP = (1,01325 - 1,00845) × 10^5 = 0,00480 × 10^5 = 480 Pa.',
      '2. Aplique Stevin: 480 = 1,20 × 10,0 × Δh = 12 · Δh.',
      '3. Δh = 480 / 12 = 40 m.'
    ],
    distractorAnalysis: [
      'A, E) Erros de potência de 10 na subtração de 10^5 Pa.',
      'B) 40 m: resposta correta.',
      'C) 48 m: esqueceu de dividir por 1,20 (fez 480 / 10).',
      'D) 57,6 m: multiplicou 48 × 1,20 em vez de dividir.'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: '1,01325 × 10^5 Pa | 1,00845 × 10^5 Pa | ρ = 1,20 kg/m³ | g = 10,0 m/s²',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'A diferença de altitude, em m, entre a entrada e o terraço é igual a',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 49,
    nucleus: 'termodinamica',
    topicId: 't_transferencia_calor',
    title: 'Mecanismos de transferência de energia térmica (Condução, Convecção e Radiação)',
    cognitiveProfile: 'contextualizada',
    statement:
      'Diferentes mecanismos de transferência de energia térmica estão presentes em processos industriais. Nesse contexto, considere as situações descritas a seguir: I - Em uma parede metálica, a energia térmica é transferida entre regiões a diferentes temperaturas, sem transporte macroscópico de matéria. II - Em um líquido submetido à ação da gravidade, diferenças de temperatura podem produzir diferenças de densidade, provocando o movimento de porções do fluido e, consequentemente, a transferência de energia térmica. III - Uma superfície aquecida emite energia na forma de ondas eletromagnéticas. Os mecanismos de transferência de energia térmica caracterizados em I, II e III são, respectivamente,',
    alternatives: [
      'condução, convecção e radiação',
      'condução, radiação e convecção',
      'convecção, condução e radiação',
      'convecção, radiação e condução',
      'radiação, condução e convecção'
    ],
    correctIndex: 0,
    operationalContext: 'Troca térmica em paredes de dutos, tanques aquecidos e trocadores de calor.',
    importantData: ['I: parede metálica sem transporte de matéria', 'II: movimento de fluido por diferença de densidade', 'III: ondas eletromagnéticas'],
    knowledgeTested: 'Mecanismos de transferência de calor: condução, convecção e radiação.',
    formulaOrConcept: 'Condução (contato/sólidos sem fluxo de massa); Convecção (movimento do fluido); Radiação (ondas eletromagnéticas, dispensa meio material).',
    stepByStep: [
      '1. Parede metálica sem deslocamento macroscópico de matéria = Condução.',
      '2. Líquido com correntes geradas por diferença de densidade = Convecção (natural).',
      '3. Emissão de ondas eletromagnéticas por superfície aquecida = Radiação.'
    ],
    distractorAnalysis: [
      'A) Correta: condução, convecção e radiação.',
      'B, C, D, E) Permutações incorretas da ordem dos três fenômenos.'
    ],
    statementSegments: [
      {
        label: 'Condições Operacionais',
        text: 'I - parede metálica, sem transporte macroscópico | II - líquido, diferenças de densidade e movimento do fluido | III - ondas eletromagnéticas',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'Os mecanismos de transferência de energia térmica caracterizados em I, II e III são, respectivamente,',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 50,
    nucleus: 'termodinamica',
    topicId: 't_primeira_lei',
    title: 'Primeira Lei da Termodinâmica: independência da variação de energia interna (ΔU)',
    cognitiveProfile: 'direta',
    statement:
      'Um sistema fechado contendo um gás pode passar de um estado termodinâmico inicial para o mesmo estado final por dois processos distintos, I e II. No processo I, o sistema recebe 600 J de energia na forma de calor e realiza 400 J de trabalho sobre o meio externo. No processo II, o sistema realiza 250 J de trabalho sobre o meio externo. Adote a convenção em que Q > 0 quando o sistema recebe energia na forma de calor e W > 0 quando o sistema realiza trabalho sobre o meio externo. Considerando-se a Primeira Lei da Termodinâmica, a quantidade de energia, em J, recebida na forma de calor pelo sistema durante o processo II é igual a',
    alternatives: ['50', '200', '250', '450', '850'],
    correctIndex: 3,
    operationalContext: 'Conservação de energia em transformações termodinâmicas de gases em sistema fechado.',
    importantData: ['Mesmos estados inicial e final → ΔU_I = ΔU_II', 'Processo I: Q_I = +600 J ; W_I = +400 J', 'Processo II: W_II = +250 J'],
    knowledgeTested: 'Primeira Lei da Termodinâmica (ΔU = Q - W) e propriedade de função de estado (U).',
    formulaOrConcept: 'ΔU = Q - W. Como a energia interna U é função de estado, ΔU depende apenas dos estados inicial e final, não do caminho.',
    stepByStep: [
      '1. Calcule ΔU no processo I: ΔU_I = Q_I - W_I = 600 - 400 = 200 J.',
      '2. Como o estado inicial e o estado final são os mesmos no processo II: ΔU_II = ΔU_I = 200 J.',
      '3. Aplique no processo II: 200 = Q_II - 250 → Q_II = 200 + 250 = 450 J.'
    ],
    distractorAnalysis: [
      'A) 50: erro de sinal (250 - 200).',
      'B) 200: é o valor de ΔU, não de Q_II!',
      'C) 250: apenas o valor de W_II.',
      'D) 450 J: resposta correta.',
      'E) 850: somou 600 + 250.'
    ],
    statementSegments: [
      {
        label: 'Condições Operacionais',
        text: 'mesmo estado inicial para o mesmo estado final | Q > 0 recebe calor | W > 0 realiza trabalho',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Dados Numéricos',
        text: 'Processo I: Q = 600 J, W = 400 J | Processo II: W = 250 J',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'a quantidade de energia, em J, recebida na forma de calor pelo sistema durante o processo II é igual a',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 51,
    nucleus: 'eletricidade',
    topicId: 'e_eletrostatica',
    title: 'Eletrização por atrito entre materiais isolantes',
    cognitiveProfile: 'direta',
    statement:
      'Enquanto uma criança desce por um escorregador de material isolante, sua roupa desliza em contato com a superfície do brinquedo. Essa interação pode provocar a transferência de elétrons entre os materiais, fazendo com que corpos inicialmente eletricamente neutros adquiram cargas elétricas. O fenômeno descrito é denominado',
    alternatives: [
      'descarga eletrostática',
      'eletrização por atrito',
      'eletrização por contato',
      'eletrização por indução',
      'polarização eletrostática'
    ],
    correctIndex: 1,
    operationalContext: 'Base física para riscos de eletricidade estática em áreas classificadas (aterramento em terminais).',
    importantData: ['Dois corpos inicialmente neutros', 'Deslizamento / fricção entre materiais isolantes', 'Transferência de elétrons'],
    knowledgeTested: 'Processos de eletrização (atrito, contato e indução).',
    formulaOrConcept: 'Eletrização por atrito gera cargas de sinais opostos em corpos inicialmente neutros (típica entre isolantes ou materiais distintos da série triboelétrica).',
    stepByStep: [
      '1. Os corpos começam eletricamente neutros (descarta eletrização por contato, que exige pelo menos um corpo já eletrizado).',
      '2. O deslizamento com fricção promove transferência de elétrons por atrito → eletrização por atrito.'
    ],
    distractorAnalysis: [
      'A) Descarga eletrostática é a passagem brusca de carga acumulada (faísca), não a geração inicial por atrito.',
      'B) Correta: eletrização por atrito.',
      'C, D, E) Outros fenômenos eletrostáticos distintos.'
    ],
    statementSegments: [
      {
        label: 'Condições Operacionais',
        text: 'desliza em contato com a superfície | transferência de elétrons | corpos inicialmente eletricamente neutros',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'O fenômeno descrito é denominado',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 52,
    nucleus: 'eletricidade',
    topicId: 'e_lei_ohm',
    title: 'Proporcionalidade entre tensão e corrente em resistor ôhmico (1ª Lei de Ohm)',
    cognitiveProfile: 'direta',
    statement:
      'Um resistor ôhmico é ligado a um circuito elétrico e mantido à temperatura constante. Ao aumentar a diferença de potencial entre seus terminais, a corrente elétrica que o atravessa',
    alternatives: [
      'diminui de forma inversamente proporcional à diferença de potencial.',
      'diminui na mesma proporção em que a diferença de potencial aumenta.',
      'aumenta em proporção menor que a diferença de potencial.',
      'aumenta na mesma proporção que a diferença de potencial.',
      'permanece constante, pois a resistência elétrica não se altera.'
    ],
    correctIndex: 3,
    operationalContext: 'Comportamento linear de resistores em circuitos de instrumentação e alimentação.',
    importantData: ['Resistor ôhmico (R constante à temperatura constante)', 'Aumento da ddp (U ou V)'],
    knowledgeTested: 'Primeira Lei de Ohm (U = R · I).',
    formulaOrConcept: 'I = U / R. Com R constante, I é diretamente proporcional a U.',
    stepByStep: [
      '1. Pela 1ª Lei de Ohm, para resistor ôhmico a temperatura constante, R = U / I é constante.',
      '2. Logo, se U dobra ou triplica, a corrente I também dobra ou triplica: aumenta na mesma proporção.'
    ],
    distractorAnalysis: [
      'A, B) Incorretas: corrente não diminui quando a tensão aumenta.',
      'C) Incorreta: descreve resistor não ôhmico (ex.: filamento aquecendo), mas o enunciado garante resistor ôhmico e T constante.',
      'D) Correta: aumenta na mesma proporção.',
      'E) Incorreta: quem permanece constante é a resistência, não a corrente.'
    ],
    statementSegments: [
      {
        label: 'Condições Operacionais',
        text: 'resistor ôhmico | mantido à temperatura constante | aumentar a diferença de potencial',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'a corrente elétrica que o atravessa',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 53,
    nucleus: 'sms',
    topicId: 's_residuos_compatibilidade',
    title: 'Critério seguro para segregação de resíduos de manutenção industrial',
    cognitiveProfile: 'contextualizada',
    statement:
      'Uma atividade de manutenção industrial gerou diferentes tipos de resíduos que precisam ser separados antes do armazenamento. Para realizar essa separação de forma segura, devem ser consideradas as',
    alternatives: [
      'áreas da instalação onde foram gerados.',
      'características e a compatibilidade dos resíduos.',
      'distâncias entre os locais de geração e de coleta.',
      'frequências previstas para a retirada dos resíduos.',
      'quantidades de resíduos produzidas.'
    ],
    correctIndex: 1,
    operationalContext: 'Segregação de resíduos sólidos/químicos em paradas e manutenção de dutos e terminais.',
    importantData: ['Diferentes tipos de resíduos', 'Separação antes do armazenamento', 'Critério de segurança'],
    knowledgeTested: 'Gestão ambiental industrial (ABNT NBR 10004 / segregação por compatibilidade química e periculosidade).',
    formulaOrConcept: 'Resíduos incompatíveis (ex.: ácidos e bases, oxidantes e inflamáveis) podem reagir gerando calor, gases tóxicos ou incêndio se armazenados juntos.',
    stepByStep: [
      '1. A separação segura antes da estocagem depende da natureza de cada resíduo (inflamável, corrosivo, tóxico, reativo) e da sua compatibilidade química.',
      '2. Local de geração, distância ou frequência de coleta são critérios logísticos, não de segurança de armazenamento.'
    ],
    distractorAnalysis: [
      'A, C, D, E) Critérios operacionais/logísticos que não garantem segurança contra reações perigosas entre resíduos incompatíveis.',
      'B) Correta: características e compatibilidade dos resíduos.'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'Uma atividade de manutenção industrial gerou diferentes tipos de resíduos que precisam ser separados antes do armazenamento.',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Palavra-Chave',
        text: 'de forma segura',
        colorClass: 'bg-rose-50 text-rose-900 border-rose-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'Para realizar essa separação de forma segura, devem ser consideradas as',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 54,
    nucleus: 'eletricidade',
    topicId: 'e_corrente_eletrica',
    title: 'Cálculo da corrente elétrica média em dois intervalos consecutivos',
    cognitiveProfile: 'direta',
    statement:
      'Um técnico monitora a quantidade de carga elétrica que atravessa uma seção transversal de um fio condutor em determinado intervalo de tempo. Nos primeiros 2,0 s, uma carga de 8,0 C atravessa essa seção em determinado sentido. Nos 3,0 s seguintes, uma carga adicional de 18 C atravessa a mesma seção no mesmo sentido. Considerando-se o intervalo total de 5,0 s, a corrente elétrica média, em A, através dessa seção é igual a',
    alternatives: ['4,0', '5,0', '5,2', '6,0', '10,0'],
    correctIndex: 2,
    operationalContext: 'Medição de carga acumulada e intensidade de corrente elétrica média.',
    importantData: ['ΔQ1 = 8,0 C em Δt1 = 2,0 s', 'ΔQ2 = 18 C em Δt2 = 3,0 s (mesmo sentido)', 'Δt_total = 5,0 s'],
    knowledgeTested: 'Definição de corrente elétrica média (i_m = ΔQ_total / Δt_total).',
    formulaOrConcept: 'i_m = ΔQ_total / Δt_total (1 A = 1 C/s)',
    stepByStep: [
      '1. Some as cargas no mesmo sentido: ΔQ_total = 8,0 + 18 = 26 C.',
      '2. Divida pelo intervalo total de tempo (5,0 s): i_m = 26 / 5,0 = 5,2 A.'
    ],
    distractorAnalysis: [
      'A) 4,0 A: corrente apenas dos primeiros 2 s (8/2).',
      'B) 5,0 A: média simples das correntes (4 + 6)/2 = 5,0 A — pegadinha clássica quando os tempos são diferentes!',
      'C) 5,2 A: resposta correta.',
      'D) 6,0 A: corrente apenas dos 3 s finais (18/3).',
      'E) 10,0 A: somou as duas correntes (4 + 6).'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: '2,0 s → 8,0 C | 3,0 s → 18 C | mesmo sentido | intervalo total 5,0 s',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'a corrente elétrica média, em A, através dessa seção é igual a',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 55,
    nucleus: 'eletricidade',
    topicId: 'e_magnetismo_lorentz',
    title: 'Força magnética sobre carga em movimento na Anomalia Magnética do Atlântico Sul',
    cognitiveProfile: 'contextualizada',
    statement:
      'A Anomalia Magnética do Atlântico Sul (AMAS) é uma região na qual a intensidade do campo magnético terrestre é menor do que em regiões vizinhas situadas em latitudes semelhantes. Considere duas partículas idênticas, com cargas elétricas e velocidades de mesmo módulo, situadas na mesma altitude: uma na AMAS e outra em uma área adjacente. Em ambos os casos, a velocidade da partícula é perpendicular ao campo magnético local. Nessas condições, em comparação com a partícula localizada na área adjacente, a partícula situada na AMAS está sujeita a uma força magnética de módulo',
    alternatives: [
      'igual, porque as partículas possuem cargas e velocidades de mesmo módulo.',
      'independente do módulo do campo, pois as velocidades são perpendiculares ao campo.',
      'maior, porque a menor intensidade do campo aumenta a curvatura da trajetória.',
      'menor, porque o módulo da força magnética é diretamente proporcional ao módulo do campo.',
      'nulo, porque a AMAS corresponde a uma região sem campo magnético terrestre.'
    ],
    correctIndex: 3,
    operationalContext: 'Interpretação física da Força de Lorentz em cenário geofísico.',
    importantData: ['B_AMAS < B_adjacente', '|q| e v idênticos', 'v ⊥ B (sen 90° = 1)'],
    knowledgeTested: 'Módulo da força magnética sobre carga em movimento (F = |q|·v·B·senθ).',
    formulaOrConcept: 'F_mag = |q| · v · B · sen(90°) = |q| · v · B',
    stepByStep: [
      '1. Como v é perpendicular a B em ambos os casos, sen(90°) = 1 e F = |q|·v·B.',
      '2. Como q e v têm o mesmo módulo nas duas situações, F depende diretamente de B.',
      '3. Na AMAS, o campo magnético B é menor (mas não nulo), logo a força magnética é menor.'
    ],
    distractorAnalysis: [
      'A, B) Incorretas: F depende diretamente de B.',
      'C) Incorreta: menor força gera menor aceleração centrípeta e menor curvatura (maior raio R = mv/(qB)).',
      'D) Correta: menor, pois F é diretamente proporcional a B.',
      'E) Incorreta: na AMAS o campo é mais fraco, não zero.'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'A Anomalia Magnética do Atlântico Sul (AMAS) é uma região na qual a intensidade do campo magnético terrestre é menor do que em regiões vizinhas',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'cargas elétricas e velocidades de mesmo módulo | velocidade perpendicular ao campo magnético local',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'em comparação com a partícula localizada na área adjacente, a partícula situada na AMAS está sujeita a uma força magnética de módulo',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 56,
    nucleus: 'eletricidade',
    topicId: 'e_espectro_ondas',
    title: 'Inspeção radiográfica de soldas em dutos metálicos e espectro eletromagnético',
    cognitiveProfile: 'contextualizada',
    statement:
      'Na inspeção radiográfica de soldas em dutos metálicos, um equipamento produz radiação eletromagnética pela interação de elétrons acelerados com um alvo metálico. Essa radiação atravessa o material e é parcialmente atenuada, permitindo identificar possíveis descontinuidades internas. A radiação utilizada nesse procedimento pertence à região do espectro eletromagnético correspondente',
    alternatives: [
      'à micro-onda',
      'à radiação infravermelha',
      'à luz visível',
      'à radiação ultravioleta',
      'aos raios-X'
    ],
    correctIndex: 4,
    operationalContext: 'Ensaio não destrutivo (END) por radiografia industrial em juntas soldadas de dutos.',
    importantData: ['Elétrons acelerados atingindo alvo metálico', 'Radiação penetrante atravessando aço de dutos', 'Inspeção de descontinuidades internas'],
    knowledgeTested: 'Espectro eletromagnético e geração física de raios-X (freamento de elétrons em alvo metálico).',
    formulaOrConcept: 'Elétrons acelerados contra alvo metálico (ânodo de tungstênio) produzem Raios-X (alta frequência e alto poder de penetração em metais).',
    stepByStep: [
      '1. Micro-ondas, infravermelho, luz visível e ultravioleta não possuem energia/penetração suficiente para atravessar paredes metálicas de dutos e formar radiografias.',
      '2. O mecanismo descrito (elétrons acelerados colidindo com alvo metálico) é exatamente a produção de raios-X em tubos de radiografia industrial.'
    ],
    distractorAnalysis: [
      'A, B, C, D) Ondas de menor frequência e sem capacidade de radiografia penetrante em soldas de aço.',
      'E) Correta: raios-X.'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'Na inspeção radiográfica de soldas em dutos metálicos, um equipamento produz radiação eletromagnética pela interação de elétrons acelerados com um alvo metálico.',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'A radiação utilizada nesse procedimento pertence à região do espectro eletromagnético correspondente',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 57,
    nucleus: 'termodinamica',
    topicId: 't_ciclo_carnot',
    title: 'Rendimento térmico máximo do Ciclo de Carnot em diagrama T-S',
    cognitiveProfile: 'contextualizada',
    visualType: 'carnot',
    statement:
      'Um técnico responsável pela manutenção de motores diesel de acionamento de bombas em um terminal está estudando o ciclo de Carnot como referência teórica de rendimento máximo entre duas temperaturas de operação, antes de avaliar o desempenho de máquinas reais. Para isso, ele analisa o diagrama temperatura-entropia (T-S) de um ciclo de Carnot, representado na Figura a seguir (Th = 900 K, Tc = 300 K, S1 = 1,0 kJ/K, S2 = 3,0 kJ/K). Considerando-se os dados do diagrama, o rendimento térmico do ciclo é de, aproximadamente,',
    alternatives: ['33,3%', '50,0%', '66,7%', '75,0%', '100%'],
    correctIndex: 2,
    operationalContext: 'Avaliação teórica de eficiência máxima de motores diesel estacionários de acionamento de bombas.',
    importantData: ['Temperatura da fonte quente Th = 900 K', 'Temperatura da fonte fria Tc = 300 K', 'Entropias S1 = 1,0 kJ/K e S2 = 3,0 kJ/K (úteis para checar Q_q e W_liq)'],
    knowledgeTested: 'Rendimento máximo do Ciclo de Carnot e leitura de diagrama T-S.',
    formulaOrConcept: 'η_Carnot = 1 - (Tc / Th) = (Th - Tc) / Th (temperaturas obrigatoriamente em Kelvin!)',
    stepByStep: [
      '1. Leia as temperaturas no eixo vertical do diagrama T-S: Th = 900 K e Tc = 300 K (já estão em Kelvin!).',
      '2. Aplique a fórmula de Carnot: η = 1 - 300/900 = 1 - 1/3 = 2/3 ≈ 66,7%.',
      '3. Conferência pela área do diagrama T-S: W_líq = (900 - 300) × (3,0 - 1,0) = 1.200 kJ ; Q_quente = 900 × (3,0 - 1,0) = 1.800 kJ → η = 1.200 / 1.800 = 66,7%!'
    ],
    distractorAnalysis: [
      'A) 33,3%: pegadinha clássica! Calculou Tc / Th (300/900) em vez de 1 - Tc / Th!',
      'B, D) Valores sem correspondência com 900 K e 300 K.',
      'C) 66,7%: resposta correta.',
      'E) 100%: impossível pela Segunda Lei da Termodinâmica (exigiria Tc = 0 K).'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'Um técnico responsável pela manutenção de motores diesel de acionamento de bombas em um terminal está estudando o ciclo de Carnot como referência teórica de rendimento máximo',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Dados Numéricos',
        text: 'Th = 900 K | Tc = 300 K | S1 = 1,0 kJ/K | S2 = 3,0 kJ/K',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'Considerando-se os dados do diagrama, o rendimento térmico do ciclo é de, aproximadamente,',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 58,
    nucleus: 'fluidos',
    topicId: 'f_perdas_carga',
    title: 'Perda de carga distribuída (duto 120 km) vs localizada (manifold de recebimento)',
    cognitiveProfile: 'contextualizada',
    statement:
      'As Perdas de Carga em escoamentos internos classificam-se em Perda de Carga Distribuída (major losses) e Perda de Carga Localizada (minor losses). Considere um oleoduto que interliga dois terminais de armazenamento por meio de um trecho A de tubulação enterrada, retilínea e de diâmetro constante, com aproximadamente 120 km de extensão, contendo apenas poucas válvulas de bloqueio espaçadas a cada dezenas de quilômetros ao longo do trajeto. Ao chegar ao terminal de destino, o produto atravessa o manifold de recebimento, onde, em um trecho B de poucos metros, encontra sucessivamente uma válvula de controle, uma redução de diâmetro e duas curvas de 90°, antes de seguir para os tanques de armazenamento. Nos trechos A e B, predominam, respectivamente, as seguintes Perdas de Carga:',
    alternatives: [
      'Distribuída e Distribuída.',
      'Distribuída e Localizada.',
      'Localizada e Distribuída.',
      'Localizada e Localizada.',
      'Distribuída e inexistente, pois trechos curtos não geram perda de carga significativa.'
    ],
    correctIndex: 1,
    operationalContext: 'Análise hidráulica comparativa entre linha tronco de oleoduto (120 km) e manifold de terminal.',
    importantData: [
      'Trecho A: 120 km de tubulação retilínea de diâmetro constante e poucas válvulas',
      'Trecho B: poucos metros de manifold com válvula de controle, redução de diâmetro e duas curvas de 90°'
    ],
    knowledgeTested: 'Distinção física e operacional entre perda de carga distribuída (atrito ao longo do tubo reto) e localizada (acessórios, válvulas, curvas, reduções).',
    formulaOrConcept: 'Distribuída (Darcy-Weisbach): hf = f · (L/D) · (v²/2g) — domina quando L é enorme. Localizada: hL = ΣK · (v²/2g) — domina em trechos curtos cheios de singularidades.',
    stepByStep: [
      '1. No Trecho A (120 km retilíneos e poucas singularidades), o fator L/D é gigantesco; logo, o atrito contínuo na parede (Perda Distribuída) domina amplamente.',
      '2. No Trecho B (poucos metros no manifold), o comprimento reto L é pequeno, porém há elevada concentração de singularidades (válvula de controle, redução, duas curvas de 90°); logo, predomina a Perda Localizada.'
    ],
    distractorAnalysis: [
      'A, C, D) Erram a caracterização física do duto longo vs manifold com singularidades.',
      'B) Correta: Distribuída no trecho A e Localizada no trecho B.',
      'E) Incorreta: trechos curtos com válvulas de controle, reduções e curvas podem gerar perdas localizadas bastante significativas!'
    ],
    statementSegments: [
      {
        label: 'Condições Operacionais',
        text: 'Trecho A: 120 km retilínea, diâmetro constante, poucas válvulas | Trecho B: poucos metros no manifold com válvula de controle, redução e duas curvas de 90°',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'Nos trechos A e B, predominam, respectivamente, as seguintes Perdas de Carga:',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 59,
    nucleus: 'termodinamica',
    topicId: 't_energia_interna_pv',
    title: 'Variação de energia interna (ΔU) de gás ideal a partir do diagrama P-V',
    cognitiveProfile: 'integrada',
    visualType: 'pv',
    statement:
      'Durante um teste de bancada, um pistão comprime nitrogênio confinado em um cilindro. Sensores registraram dinamicamente a pressão e o volume ocupados pelo gás nitrogênio, permitindo construir o diagrama pressão-volume (P-V) apresentado a seguir, no qual estão identificados o estado inicial (1) e o estado final (2) do processo (P1 = 200 kPa, V1 = 30 L; P2 = 500 kPa, V2 = 20 L). Neste teste, o nitrogênio pode ser considerado um gás ideal. Sendo n o número de mols do gás, R a constante universal dos gases e Cv a capacidade térmica molar a volume constante, para esse gás valem n·R = 20 J/K e n·Cv = 50 J/K. Considerando-se os dados do diagrama, a variação da energia interna do gás, em kJ, nesse processo é de',
    alternatives: ['-10', '3,5', '4,0', '10', '14'],
    correctIndex: 3,
    operationalContext: 'Análise termodinâmica de compressão de gás nitrogênio a partir de dados de bancada (diagrama P-V).',
    importantData: [
      'Estado 1: P1 = 200 kPa, V1 = 30 L',
      'Estado 2: P2 = 500 kPa, V2 = 20 L',
      'n·R = 20 J/K ; n·Cv = 50 J/K'
    ],
    knowledgeTested: 'Equação de Clapeyron (PV = nRT) combinada à energia interna de gás ideal (ΔU = n·Cv·ΔT).',
    formulaOrConcept: '1 kPa · 1 L = 1 J (10^3 Pa × 10^-3 m³ = 1 J) !  Δ(PV) = nRΔT  e  ΔU = nCvΔT = (nCv / nR) · (P2V2 - P1V1)',
    stepByStep: [
      '1. Atenção à conversão de unidades ouro: 1 kPa × 1 L = (10³ Pa) × (10⁻³ m³) = 1 Joule!',
      '2. Calcule P1·V1 = 200 × 30 = 6.000 J (6 kJ) e P2·V2 = 500 × 20 = 10.000 J (10 kJ).',
      '3. Como PV = nRT, então n·R·ΔT = P2V2 - P1V1 = 10.000 - 6.000 = 4.000 J.',
      '4. Logo ΔT = 4.000 / (n·R) = 4.000 / 20 = +200 K.',
      '5. Agora calcule ΔU = n·Cv·ΔT = 50 J/K × 200 K = 10.000 J = +10 kJ.'
    ],
    distractorAnalysis: [
      'A) -10 kJ: erro de sinal (fez estado 1 menos estado 2 — atenção à seta no gráfico que vai de 1 para 2!).',
      'B) 3,5 kJ: área sob a curva (trabalho realizado pelo gás = -3,5 kJ ou módulo 3,5 kJ)! Pegadinha clássica para quem calcula a área do trapézio no diagrama P-V em vez de ΔU!',
      'C) 4,0 kJ: valor de Δ(PV), não de ΔU.',
      'D) 10 kJ: resposta correta.',
      'E) 14 kJ: valor aproximado de Q (10 + 3,5 = 13,5 ≈ 14).'
    ],
    statementSegments: [
      {
        label: 'Dados Numéricos',
        text: 'Estado 1: P1 = 200 kPa, V1 = 30 L | Estado 2: P2 = 500 kPa, V2 = 20 L | nR = 20 J/K | nCv = 50 J/K',
        colorClass: 'bg-violet-50 text-violet-900 border-violet-200'
      },
      {
        label: 'Palavra-Chave',
        text: 'variação da energia interna do gás, em kJ',
        colorClass: 'bg-rose-50 text-rose-900 border-rose-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'a variação da energia interna do gás, em kJ, nesse processo é de',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  },
  {
    number: 60,
    nucleus: 'equipamentos',
    topicId: 'eq_bombas_cavitacao_npsh',
    title: 'Diagnóstico de cavitação em bomba centrífuga e elevação do NPSH disponível',
    cognitiveProfile: 'integrada',
    statement:
      'Um técnico de manutenção é acionado após um operador reportar queda repentina de vazão, ruído semelhante a “pedregulhos” na carcaça e vibração fora do padrão em uma bomba centrífuga que succiona produto de um tanque de armazenamento de um terminal. Na inspeção, o técnico constata sinais de erosão nas pás do rotor, compatíveis com cavitação — fenômeno em que a pressão na sucção cai a ponto de provocar a formação de bolhas de vapor no líquido, que colapsam violentamente ao atingir a região de alta pressão do rotor. Diante do quadro descrito, a ação que corrige a causa desse problema elevando o NPSH disponível é',
    alternatives: [
      'aumentar a rotação do motor elétrico de acionamento da bomba.',
      'instalar uma válvula de alívio de segurança na linha de descarga da bomba.',
      'estrangular a válvula de bloqueio posicionada na linha de sucção da bomba.',
      'reduzir a perda de carga na linha de sucção da bomba.',
      'instalar um separador de líquido (vaso knock-out) na linha de sucção.'
    ],
    correctIndex: 3,
    operationalContext: 'Diagnóstico operacional de bomba centrífuga em terminal de armazenamento (sintomas + causa + mitigação).',
    importantData: [
      'Sintomas: queda de vazão, ruído de "pedregulhos", vibração, erosão no rotor',
      'Fenômeno: cavitação (NPSHd < NPSHr)',
      'Objetivo: elevar o NPSH disponível (NPSHd)'
    ],
    knowledgeTested: 'Cavitação em bombas centrífugas e equação do NPSH disponível.',
    formulaOrConcept: 'NPSHd = (Patm / γ) + H_sucção - h_f(sucção) - (Pv / γ). Para aumentar NPSHd: aumentar pressão/nível no tanque, baixar bomba, resfriar fluido ou REDUZIR perda de carga na sucção!',
    stepByStep: [
      '1. Lembre da equação do NPSH disponível: NPSHd = P_tanque/γ + z_sucção - hf_sucção - Pv/γ.',
      '2. Observe cada termo: reduzir a perda de carga na linha de sucção (hf_sucção) diminui o termo subtraído e ELEVA diretamente o NPSHd!',
      '3. Avalie os distratores: aumentar rotação eleva o NPSHr (piora cavitação); estrangular válvula na sucção aumenta hf_sucção (reduz NPSHd e piora muito!); válvula de alívio na descarga não atua na pressão de sucção.'
    ],
    distractorAnalysis: [
      'A) Incorreta: aumentar rotação eleva o NPSH requerido pela bomba, agravando a cavitação!',
      'B) Incorreta: válvula de alívio na descarga protege contra sobrepressão na saída, não aumenta pressão na sucção.',
      'C) Incorreta (armadilha fatal): estrangular a válvula na sucção aumenta a perda de carga na sucção e destrói o NPSHd!',
      'D) Correta: reduzir a perda de carga na linha de sucção eleva diretamente o NPSH disponível.',
      'E) Incorreta: vaso knock-out é usado na sucção de compressores de gás para reter gotículas líquidas, não para elevar NPSHd de bomba centrífuga.'
    ],
    statementSegments: [
      {
        label: 'Contexto',
        text: 'Um técnico de manutenção é acionado após um operador reportar queda repentina de vazão, ruído semelhante a “pedregulhos” na carcaça e vibração fora do padrão em uma bomba centrífuga',
        colorClass: 'bg-sky-50 text-sky-900 border-sky-200'
      },
      {
        label: 'Condições Operacionais',
        text: 'sinais de erosão nas pás do rotor, compatíveis com cavitação — pressão na sucção cai provocando bolhas de vapor',
        colorClass: 'bg-amber-50 text-amber-900 border-amber-200'
      },
      {
        label: 'Palavra-Chave',
        text: 'elevando o NPSH disponível',
        colorClass: 'bg-rose-50 text-rose-900 border-rose-200'
      },
      {
        label: 'Núcleo da Pergunta',
        text: 'a ação que corrige a causa desse problema elevando o NPSH disponível é',
        colorClass: 'bg-emerald-50 text-emerald-900 border-emerald-200'
      }
    ]
  }
];
