import { OFFICIAL_QUESTIONS_2026 } from './questions2026';
import { GENERAL_QUESTIONS_2026 } from './generalQuestions2026';
import { ExamChargingMechanism, ExamQuestionAnalysis, OfficialQuestion2026 } from '../types';

function inferChargingMechanism(q: OfficialQuestion2026): ExamChargingMechanism {
  if (q.visualType && q.visualType !== 'none') {
    return 'Interpretação de diagramas';
  }
  if (q.number === 43 || q.number === 45 || q.number === 46 || q.number === 53 || q.number === 60) {
    return 'Tomada de decisão operacional';
  }
  if (q.cognitiveProfile === 'integrada') {
    return 'Raciocínio em várias etapas';
  }
  if (q.number === 24 || q.number === 36 || q.number === 44 || q.number === 48 || q.number === 50 || q.number === 54) {
    return 'Aplicação direta de fórmulas';
  }
  return 'Reconhecimento de conceitos';
}

function inferDifficulty(q: OfficialQuestion2026): ExamQuestionAnalysis['estimatedDifficulty'] {
  if (q.number === 29 || q.number === 41 || q.number === 43 || q.number === 45 || q.number === 46 || q.number === 59) {
    return 'Muito difícil';
  }
  if (q.cognitiveProfile === 'integrada') return 'Difícil';
  if (q.cognitiveProfile === 'contextualizada') return 'Intermediária';
  return 'Básica';
}

function inferConsistencyFlag(q: OfficialQuestion2026): string | undefined {
  if (q.number === 26) {
    return 'Inconsistência documental no caderno impresso: a 1ª e a 3ª condições repetem "I e III" ("I e III são isótopos" e "I e III são isótonos"), omitindo vínculo explícito direto de N para o nuclídeo II. Conferir gabarito oficial publicado pela CESGRANRIO.';
  }
  if (q.number === 29) {
    return 'Inconsistência documental no quadro de Dados: o caderno imprime "1 °C = 273 K" (em vez de T(K) = t(°C) + 273) e massa 16,6 g de etanol gera 0,3609 mol (arredondamento conduz a 15,7 atm). Conferir gabarito oficial publicado pela CESGRANRIO.';
  }
  return undefined;
}

export const ALL_60_QUESTIONS_2026: ExamQuestionAnalysis[] = [
  ...GENERAL_QUESTIONS_2026,
  ...OFFICIAL_QUESTIONS_2026.map((q): ExamQuestionAnalysis => {
    const chargingType = inferChargingMechanism(q);
    return {
      number: q.number,
      discipline: 'Conhecimentos Específicos',
      specificNucleus: q.nucleus,
      subject: q.title,
      subsubject: q.topicId,
      estimatedDifficulty: inferDifficulty(q),
      chargingType,
      statement: q.statement,
      givenData: q.givenData,
      alternatives: q.alternatives,
      referenceAnswerIndex: q.correctIndex,
      centralConcept: q.knowledgeTested,
      whatBancaDemands:
        q.cognitiveProfile === 'integrada'
          ? 'Leitura atenta do cenário industrial, extração de múltiplas condições e encadeamento de cálculos ou conceitos.'
          : q.cognitiveProfile === 'contextualizada'
          ? 'Interpretação do contexto operacional de dutos/terminais antes da aplicação conceitual ou numérica.'
          : 'Reconhecimento preciso de definições, propriedades ou leitura direta de grandeza.',
      resolutionMethod: q.formulaOrConcept,
      applicableFormula: q.formulaOrConcept,
      stepByStep: q.stepByStep,
      technicalInterpretation: q.operationalContext,
      trap: q.distractorAnalysis.join(' | '),
      commonError: q.distractorAnalysis[0] || 'Não detalhado na análise original.',
      crossTopicRelations:
        q.cognitiveProfile === 'integrada'
          ? 'Integra múltiplos tópicos do edital (ver passos da resolução e Núcleo temático associado).'
          : 'Não detalhado na análise original.',
      studyStrategy:
        'Resolver primeiro o enunciado destacando dados numéricos e condições operacionais; depois auditar cada distrator eliminado.',
      consistencyFlag: inferConsistencyFlag(q) || q.documentaryNote,
      visualType: q.visualType,
    };
  }),
];

export const CESGRANRIO_2026_DNA = {
  observedFeatures: [
    'Contextualização industrial em terminais, oleodutos, tanques e estações de bombeamento',
    'Enunciados técnicos extensos com dados distribuídos ao longo do texto',
    'Presença simultânea de múltiplas condições operacionais e restrições de contorno',
    'Exigência de interpretação física/química do fenômeno antes de aplicar fórmulas',
    'Integração coerente entre subdisciplinas (ex.: estequiometria + gases, vazão + modo manual)',
    'Diagnóstico de causa raiz em falhas de campo (ex.: cavitação, atuação Fail Open)',
    'Interpretação operacional de diagramas (T-S, P-V, gráficos estatísticos, forças, geometria)',
    'Conversão rigorosa de unidades (cm²→m², °C→K, m³/h, MPa, mA)',
    'Distratores tecnicamente próximos construídos sobre erros reais de cálculo ou conceito',
    'Tomada de decisão técnica diferenciando eliminação de causa vs tratamento de sintoma',
    'Convivência de questões diretas conceituais ao lado de problemas operacionais densos',
  ],
  mechanisms: [
    {
      name: 'Reconhecimento de conceitos',
      count: ALL_60_QUESTIONS_2026.filter((q) => q.chargingType === 'Reconhecimento de conceitos').length,
      description: 'Identificação precisa de propriedades, funções químicas, gramática, classificação ou grandezas.',
    },
    {
      name: 'Aplicação direta de fórmulas',
      count: ALL_60_QUESTIONS_2026.filter((q) => q.chargingType === 'Aplicação direta de fórmulas').length,
      description: 'Substituição correta com atenção às unidades e conversão de escalas.',
    },
    {
      name: 'Interpretação de diagramas',
      count: ALL_60_QUESTIONS_2026.filter((q) => q.chargingType === 'Interpretação de diagramas').length,
      description: 'Leitura técnica de diagramas P-V, T-S, gráficos de colunas, esquemas de forças e figuras.',
    },
    {
      name: 'Raciocínio em várias etapas',
      count: ALL_60_QUESTIONS_2026.filter((q) => q.chargingType === 'Raciocínio em várias etapas').length,
      description: 'Encadeamento de 2 ou mais leis/cálculos (reagente limitante + Clapeyron, tronco de cone, juros compostos).',
    },
    {
      name: 'Tomada de decisão operacional',
      count: ALL_60_QUESTIONS_2026.filter((q) => q.chargingType === 'Tomada de decisão operacional').length,
      description: 'Análise de malha manual, falha segura (ATC), independência de SIS, segregação SMS e NPSH em campo.',
    },
  ],
};

export interface ThematicModule12 {
  id: string;
  name: string;
  questionNumbers: number[];
  essentialConcepts: string[];
  formulas: string[];
  examples: string;
  traps: string[];
  attentionPoints: string[];
  crossRelations: string;
}

export const THEMATIC_MODULES_12: ThematicModule12[] = [
  {
    id: 'mod12_portugues',
    name: 'Português',
    questionNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    essentialConcepts: [
      'Compreensão de texto expositivo e finalidade comunicativa',
      'Coesão referencial (pronome relativo) e sequencial (conjunções causais)',
      'Concordância nominal e verbal (voz passiva sintética com "se")',
      'Pontuação sintática (proibição de vírgula entre sujeito e verbo) e Novo Acordo Ortográfico',
    ],
    formulas: ['VTD + "se" + Sujeito Paciente Plural → Verbo no Plural (tingem-se os jeans)'],
    examples: 'Q1–Q10 sobre o texto "Do guarda-roupa ao meio ambiente: qual o impacto ambiental do jeans?".',
    traps: ['Confundir impacto do descarte com impacto da fabricação (Q3)', 'Hífen pré-Acordo Ortográfico (Q10)'],
    attentionPoints: ['Circular a restrição exata do comando antes de olhar as alternativas.'],
    crossRelations: 'Base direta para interpretação de enunciados extensos das questões 21 a 60.',
  },
  {
    id: 'mod12_matematica',
    name: 'Matemática',
    questionNumbers: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    essentialConcepts: [
      'Frações sucessivas sobre o resto e regra de três composta por vazão unitária',
      'Decaimento exponencial (meia-vida fracionária) e equivalência de capitais em juros compostos',
      'Semelhança de áreas (k²) e volumes em tronco de cone (h/2)',
      'Árvore de probabilidade condicional e conversão de gráficos',
    ],
    formulas: [
      'h(t) = h0 · (1/2)^t',
      'S = P/(1+i) + P/(1+i)²',
      'V_tronco = (π·H/3)·(R² + R·r + r²)',
    ],
    examples: 'Q14 (torneiras e tanques de 4.000 L), Q19 (transferência entre 3 caixas), Q20 (tronco de cone).',
    traps: ['Usar média aritmética em função exponencial (Q13)', 'Esquecer de multiplicar pela probabilidade do ramo 1/2 (Q19)'],
    attentionPoints: ['Conferir sempre se a questão pede o valor parcial (ex.: metade superior na Q20) ou total.'],
    crossRelations: 'Sustenta conversões, proporcionalidade de áreas/vazões (Q36, Q40) e raciocínio multietapas.',
  },
  {
    id: 'mod12_quimica',
    name: 'Química',
    questionNumbers: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33],
    essentialConcepts: [
      'Formação de íons, dissociação vs dissolução, nuclídeos e Tabela Periódica',
      'Concentração % m/m + densidade → molaridade; pureza e reagente limitante com PV = nRT',
      'Oxirredução (ΔNox), equilíbrio químico (Kp → Kc) e separação/refino de petróleo',
    ],
    formulas: [
      'M = (% · d · 10) / MM',
      'PV = nRT ; Kp = Kc · (RT)^Δn',
      'm_comercial = m_pura / pureza',
    ],
    examples: 'Q22 (neutralização com NaHCO3 90%), Q24 (NaOH 20% d=1,20), Q29 (etanol + O2 limitante).',
    traps: ['Multiplicar pela pureza em vez de dividir (Q22)', 'Esquecer O2 em excesso na pressão total (Q29)'],
    attentionPoints: ['Q26 e Q29 apresentam inconsistências tipográficas no caderno impresso — conferir gabarito oficial.'],
    crossRelations: 'Conecta-se a Gases/Termodinâmica (Q59), Separação e SMS (Q53).',
  },
  {
    id: 'mod12_mecanica',
    name: 'Mecânica e sistemas hidráulicos',
    questionNumbers: [34, 35, 38, 39, 40, 41],
    essentialConcepts: [
      'Roldana móvel (redução de velocidade e força à metade), velocidade tangencial v = ω·r',
      'Princípio de Pascal em pistão hidráulico, plano inclinado sem atrito e soma vetorial 90°',
      'Tensão normal axial (σ = F/A) e flexão em viga biapoiada (compressão vs cisalhamento)',
    ],
    formulas: [
      'v_carga = (ω · r_tambor) / 2',
      'P = F / A (1 MPa = 10⁶ Pa = 1 N/mm²)',
      'F_res = m·a = F_cabo - P·sen(θ)',
    ],
    examples: 'Q34 (tambor r=20 cm + roldana móvel), Q35 (pistão 100 cm²), Q40/Q41 (peça 1 cm × 1 cm).',
    traps: ['Esquecer divisão por 2 na roldana móvel (Q34)', 'Errar potência de 10 na conversão cm² → m² (Q35, Q40)'],
    attentionPoints: ['Na fibra extrema da viga fletida (Q41), tensão cisalhante transversal é nula e domina apenas a normal.'],
    crossRelations: 'Base para integridade estrutural de dutos, suportes e máquinas de elevação.',
  },
  {
    id: 'mod12_instrumentacao',
    name: 'Instrumentação e controle',
    questionNumbers: [42, 43, 44, 45, 46],
    essentialConcepts: [
      'Nomenclatura funcional ANSI/ISA-5.1 (TAGs FIT, LIC, FV)',
      'Sinal analógico 4–20 mA com interpolação linear para LRV/URV',
      'Comportamento de tanque em modo MANUAL vs AUTOMÁTICO',
      'Válvulas mola-diafragma Fail Open (ATC) e Fail Close (ATO) e independência de SIS vs BPCS',
    ],
    formulas: ['PV = LRV + ((I - 4) / 16) · (URV - LRV)'],
    examples: 'Q42 (FIT-2103), Q43 (tanque TQ-12 em manual), Q44 (13,6 mA → 800 kPa), Q45 (FV-3110 Fail Open).',
    traps: ['Confundir ação ar-para-fechar com falha fechada', 'Achar que controlador em MANUAL corrige desvio de nível'],
    attentionPoints: ['A ação da mola define a posição na falha sem ar; a pressão de ar vence a mola na direção oposta.'],
    crossRelations: 'Integração direta com Balanço de Vazões (Q36) e Segurança Operacional.',
  },
  {
    id: 'mod12_metrologia',
    name: 'Metrologia',
    questionNumbers: [37, 47],
    essentialConcepts: [
      'Unidades derivadas do Sistema Internacional (hertz = s⁻¹ = ciclos por segundo)',
      'Contagem rigorosa de algarismos significativos (zeros à esquerda vs zeros à direita após vírgula)',
    ],
    formulas: ['1 Hz = 1 s⁻¹ ; L = 0,02040 m → 4 algarismos significativos (2, 0, 4, 0)'],
    examples: 'Q37 (definição de Hz) e Q47 (0,02040 m).',
    traps: ['Contar zeros à esquerda antes do primeiro dígito não nulo ou ignorar zero final após vírgula.'],
    attentionPoints: ['Zeros à direita da parte decimal indicam resolução instrumental e SÃO significativos.'],
    crossRelations: 'Fundamenta leitura de instrumentos e arredondamentos em cálculos químicos e térmicos.',
  },
  {
    id: 'mod12_fluidos',
    name: 'Fluidos',
    questionNumbers: [35, 36, 48, 58],
    essentialConcepts: [
      'Vazão volumétrica Q = V / t e conversão m³/h ↔ m³/min',
      'Equação manométrica/barométrica ΔP = ρ · g · Δh para variação de altitude',
      'Classificação de perdas de carga em escoamentos internos',
    ],
    formulas: ['Q = V / t', 'ΔP = ρ · g · Δh', 'Δh_f = f·(L/D)·(v²/2g) + ΣK·(v²/2g)'],
    examples: 'Q36 (tanque 1,8 m³ em 1 h → 0,03 m³/min), Q48 (barômetro entre entrada e terraço → 40 m).',
    traps: ['Deixar vazão em m³/h (1,80) quando a questão pede m³/min (0,03)', 'Erro de fator 10 em 10⁵ Pa'],
    attentionPoints: ['Checar sempre a unidade temporal e espacial exigida no comando final.'],
    crossRelations: 'Conecta hidrostática à linha de sucção de bombas (NPSHd na Q60).',
  },
  {
    id: 'mod12_termodinamica',
    name: 'Termodinâmica',
    questionNumbers: [49, 50, 57, 59],
    essentialConcepts: [
      'Mecanismos de transferência de calor: condução, convecção e radiação',
      '1ª Lei da Termodinâmica: ΔU = Q - W (função de estado independente do caminho)',
      'Ciclo de Carnot em diagrama T-S e rendimento máximo com temperaturas em Kelvin',
      'Cálculo de ΔU = n·Cv·ΔT combinando diagrama P-V e Lei dos Gases Ideais (PV = nRT)',
    ],
    formulas: [
      'ΔU = Q - W',
      'η_Carnot = 1 - Tc / Th (em Kelvin)',
      'ΔU = (n·Cv / n·R) · (P2V2 - P1V1)',
    ],
    examples: 'Q50 (processos I e II entre mesmos estados), Q57 (Carnot 900 K / 300 K → 66,7%), Q59 (compressão N2 → +10 kJ).',
    traps: ['Calcular Tc/Th = 33,3% no lugar de 1 - Tc/Th = 66,7% (Q57)', 'Usar sinal trocado na 1ª Lei'],
    attentionPoints: ['Energia interna U depende exclusivamente do estado (P·V), nunca do caminho do processo.'],
    crossRelations: 'Liga máquinas térmicas, gases ideais (Q29) e transferência de calor em dutos aquecidos.',
  },
  {
    id: 'mod12_eletricidade',
    name: 'Eletricidade',
    questionNumbers: [51, 52, 54],
    essentialConcepts: [
      'Processos de eletrização (atrito, contato e indução)',
      'Lei de Ohm em resistores ôhmicos a temperatura constante (V = R·I)',
      'Corrente elétrica média em intervalos sucessivos: I_m = ΔQ_total / Δt_total',
    ],
    formulas: ['V = R · I', 'I_média = (Q1 + Q2) / (t1 + t2)'],
    examples: 'Q51 (eletrização por atrito), Q52 (proporcionalidade V e I), Q54 ((8+18)/(2+3) = 5,2 A).',
    traps: ['Calcular média aritmética simples das correntes parciais (4,0 e 6,0 → 5,0 A) na Q54 em vez de dividir carga total por tempo total (5,2 A).'],
    attentionPoints: ['Corrente média NÃO é média das correntes se os intervalos de tempo forem diferentes!'],
    crossRelations: 'Base para aterramento de caminhões-tanque e laços de corrente 4–20 mA.',
  },
  {
    id: 'mod12_magnetismo',
    name: 'Magnetismo',
    questionNumbers: [55],
    essentialConcepts: [
      'Força magnética sobre carga em movimento (Fórmula de Lorentz)',
      'Proporcionalidade direta entre módulo da força e intensidade do campo magnético B',
    ],
    formulas: ['F_mag = |q| · v · B · sen(θ)'],
    examples: 'Q55 (comparação de partícula na Anomalia Magnética do Atlântico Sul — AMAS vs área adjacente).',
    traps: ['Achar que na AMAS o campo é nulo (E) ou que velocidade perpendicular torna a força independente de B (B).'],
    attentionPoints: ['Anomalia reduz o módulo de B em comparação à vizinhança, não o anula.'],
    crossRelations: 'Princípio de sensores magnéticos, motores elétricos e ensaios não destrutivos eletromagnéticos.',
  },
  {
    id: 'mod12_radiacao',
    name: 'Radiação',
    questionNumbers: [56],
    essentialConcepts: [
      'Espectro eletromagnético e geração de raios X por desaceleração de elétrons em alvo metálico',
      'Atenuação diferenciada em ensaios radiográficos não destrutivos (END) de soldas em dutos',
    ],
    formulas: ['Aplicação qualitativa de atenuação em soldas metálicas (Raios X de alta energia).'],
    examples: 'Q56 (inspeção radiográfica de soldas em dutos metálicos).',
    traps: ['Confundir raios X com ultravioleta ou infravermelho.'],
    attentionPoints: ['Inspeção de soldas exige radiação ionizante penetrante produzida por tubo de elétrons (raios X).'],
    crossRelations: 'Relaciona-se a SMS (proteção radiológica em campo) e integridade de dutos.',
  },
  {
    id: 'mod12_escoamento_bombas',
    name: 'Escoamento e bombas',
    questionNumbers: [58, 60],
    essentialConcepts: [
      'Perda de carga distribuída (longos dutos retilíneos) vs localizada (manifolds, válvulas, curvas, reduções)',
      'NPSH disponível (sistema de sucção) vs NPSH requerido (curva do fabricante)',
      'Diagnóstico de cavitação e intervenção na causa raiz (reduzir perda de carga na sucção)',
    ],
    formulas: ['NPSHd = P_atm/γ + z_s - h_f,suc - P_v/γ'],
    examples: 'Q58 (oleoduto 120 km vs manifold de recebimento), Q60 (cavitação com ruído de pedregulhos e erosão no rotor).',
    traps: ['Estrangular válvula na sucção (agrava cavitação!)', 'Aumentar rotação (eleva NPSHr!)', 'Atuar na descarga em vez da sucção'],
    attentionPoints: ['Só intervenções a montante (linha de sucção/tanque/temperatura) aumentam o NPSHd.'],
    crossRelations: 'Integra Mecânica dos Fluidos (Q48), Instrumentação (Q45) e Manutenção Industrial.',
  },
];
