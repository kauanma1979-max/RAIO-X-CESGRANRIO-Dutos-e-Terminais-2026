import { StickyNote } from '../types';

export const STICKY_NOTES: StickyNote[] = [
  // === AS 11 PEGADINHAS QUE MAIS PODEM CUSTAR PONTOS (Seção 8) ===
  {
    id: 'trap_01',
    type: 'vermelho',
    nucleus: 'quimica',
    subject: 'Soluções Aquosas',
    title: 'Dissolução × Dissociação × Ionização',
    summary: 'NaCl em água sofre dissociação (íons já existiam); sacarose sofre dissolução molecular; HCl sofre ionização (forma íons novos).',
    fullExplanation:
      'Dissolução é a dispersão física de um soluto no solvente (ocorre com qualquer solução). Dissociação iônica ocorre quando um sólido iônico (como NaCl) se separa em seus íons pré-existentes e é solvatado pela água. Ionização ocorre quando moléculas neutras (como HCl) reagem com a água formando íons que não existiam antes.',
    distractorExplanation:
      'Como visto na Q23 de 2026.3, a banca cria alternativas incorretas dizendo que "o NaCl permanece como molécula neutra" ou que "a sacarose sofre dissociação e conduz eletricidade".',
    relatedQuestionNumber: 23,
    isSpecialTrap: true
  },
  {
    id: 'trap_02',
    type: 'vermelho',
    nucleus: 'quimica',
    subject: 'Estrutura Atômica',
    title: 'Isótopos × Isóbaros × Isótonos',
    summary: 'IsóTopos = mesmo nº de Prótons (Z); IsóBaros = mesma massa (A); IsótoNos = mesmo nº de Nêutrons (N).',
    fullExplanation:
      'Use a letra mnemônica: isóToPos (P = prótons), isóBArOs (A = número de massa), isótoNos (N = nêutrons). Lembre que A = Z + N. Em íons, prótons e nêutrons NÃO mudam — apenas os elétrons!',
    distractorExplanation:
      'A banca constrói distratores afirmando que íons se formam por transferência de prótons (Q21, alternativas B e C) ou invertendo A e Z na leitura da Tabela Periódica (Q26).',
    relatedQuestionNumber: 21,
    isSpecialTrap: true
  },
  {
    id: 'trap_03',
    type: 'vermelho',
    nucleus: 'quimica',
    subject: 'Refino de Petróleo',
    title: 'Destilação Fracionada × Craqueamento Catalítico',
    summary: 'Destilação é separação FÍSICA por ponto de ebulição; Craqueamento é reação QUÍMICA de quebra de moléculas pesadas.',
    fullExplanation:
      'Na destilação fracionada, o petróleo bruto é aquecido e separado em cortes (gás, nafta, querosene, diesel, resíduo) sem quebrar ligações químicas. No craqueamento catalítico (FCC), frações pesadas de menor valor são quebradas sob temperatura, pressão e catalisador em moléculas menores (GLP, gasolina).',
    distractorExplanation:
      'Na Q33 de 2026.3, a alternativa (C) tenta confundir dizendo que o craqueamento "aumenta a massa molar", e a (D) inverte a ordem dos processos e atribui a destilação à densidade.',
    relatedQuestionNumber: 33,
    isSpecialTrap: true
  },
  {
    id: 'trap_04',
    type: 'vermelho',
    nucleus: 'fluidos',
    subject: 'Hidrostática e Mecânica',
    title: 'Pressão × Força',
    summary: 'Força (N) é grandeza vetorial; Pressão (Pa = N/m²) é força distribuída por área e atua em todas as direções.',
    fullExplanation:
      'A mesma força aplicada sobre uma área 10 vezes menor gera uma pressão 10 vezes maior. Em sistemas hidráulicos (Q35), cuidado ao converter cm² para m² (1 cm² = 10⁻⁴ m²) e Pa para MPa (1 MPa = 10⁶ Pa).',
    distractorExplanation:
      'As alternativas de Q35 e Q40 exploram exatamente erros de conversão entre cm², m² e MPa (0,02; 0,20; 2,00; 20,0; 200,0).',
    relatedQuestionNumber: 35,
    isSpecialTrap: true
  },
  {
    id: 'trap_05',
    type: 'vermelho',
    nucleus: 'fluidos',
    subject: 'Escoamento',
    title: 'Vazão × Volume',
    summary: 'Volume (m³, L) é quantidade estática acumulada; Vazão (m³/h, m³/min) é taxa de escoamento por unidade de tempo.',
    fullExplanation:
      'Um reservatório de 1,8 m³ cheio em 1 hora tem volume igual a 1,8 m³, mas sua vazão em m³/min é 1,8 / 60 = 0,03 m³/min! Sempre confira a unidade de tempo pedida no enunciado.',
    distractorExplanation:
      'Na Q36 de 2026.3, o volume numérico (1,80) e o produto 1,8 × 60 (108,00) estão literalmente entre as alternativas erradas (D e E)!',
    relatedQuestionNumber: 36,
    isSpecialTrap: true
  },
  {
    id: 'trap_06',
    type: 'vermelho',
    nucleus: 'termodinamica',
    subject: 'Termologia',
    title: 'Calor × Temperatura',
    summary: 'Temperatura mede agitação molecular média (estado); Calor é energia térmica em trânsito devido a ΔT.',
    fullExplanation:
      'Corpos não "possuem calor" — eles possuem energia interna (U). Calor (Q) e Trabalho (W) são energias em trânsito. Na 1ª Lei (ΔU = Q - W), U só depende dos estados inicial e final, enquanto Q e W dependem do caminho.',
    distractorExplanation:
      'Na Q50, a alternativa B traz o valor de ΔU (200 J) no lugar de Q (450 J). Na Q59, a alternativa B traz a área do trapézio (trabalho = 3,5 kJ) no lugar de ΔU (10 kJ)!',
    relatedQuestionNumber: 59,
    isSpecialTrap: true
  },
  {
    id: 'trap_07',
    type: 'vermelho',
    nucleus: 'instrumentacao',
    subject: 'Malhas de Controle',
    title: 'Controle Automático × Controle Manual',
    summary: 'Em Automático, o controlador atua na válvula para corrigir desvios; em Manual, a saída (abertura) fica travada pelo operador.',
    fullExplanation:
      'Quando um controlador (ex.: LIC-1205) está em modo MANUAL, ele apenas exibe a variável medida (PV), mas NÃO envia correção automática para a válvula. Se entrar mais produto do que sai num tanque, o nível sobe continuamente até transbordar ou atuar proteção.',
    distractorExplanation:
      'Na Q43 de 2026.3, as alternativas (B) e (E) descrevem exatamente o comportamento de um controlador em AUTOMÁTICO ("oscila em torno do setpoint" / "corrige o desvio"), induzindo o candidato desatento ao erro.',
    relatedQuestionNumber: 43,
    isSpecialTrap: true
  },
  {
    id: 'trap_08',
    type: 'vermelho',
    nucleus: 'instrumentacao',
    subject: 'Norma ANSI/ISA-5.1',
    title: 'Transmissor (FIT) × Controlador (FIC) × Elemento Primário (FE)',
    summary: 'Transmissor mede/envia sinal (T); Indicador mostra valor local/painel (I); Controlador decide e comanda válvula (C).',
    fullExplanation:
      'Na norma ANSI/ISA-5.1, a 1ª letra é a variável (F=Vazão, L=Nível, P=Pressão, T=Temperatura). E=Elemento primário (placa de orifício); I=Indicador; T=Transmissor; C=Controlador; Q=Totalizador/Integrador.',
    distractorExplanation:
      'Na Q42, a banca oferece FE-2103, FIC-2103 e FQI-2103 como distratores plausíveis para quem confunde "indicar valor instantâneo e transmitir" com totalizar (Q) ou controlar (C).',
    relatedQuestionNumber: 42,
    isSpecialTrap: true
  },
  {
    id: 'trap_09',
    type: 'vermelho',
    nucleus: 'instrumentacao',
    subject: 'Válvulas de Controle',
    title: 'Fail Open (Ar-para-Fechar) × Fail Close (Ar-para-Abrir)',
    summary: 'Sem ar comprimido, a mola vence! Fail Open significa que o ar FECHA a válvula e a mola ABRE na falha.',
    fullExplanation:
      'Pense no estado sem energia pneumática: o que a mola faz quando o ar acaba? Se o processo exige caminho aberto na falta de ar (como linha de recirculação mínima de bomba centrífuga), a mola deve abrir → Fail Open → ação ar-para-fechar.',
    distractorExplanation:
      'Na Q45 de 2026.3, muitos candidatos associam "abrir" com "ar-para-abrir", quando na verdade é o oposto: ar-para-abrir fecha na falta de ar (Fail Close)!',
    relatedQuestionNumber: 45,
    isSpecialTrap: true
  },
  {
    id: 'trap_10',
    type: 'vermelho',
    nucleus: 'equipamentos',
    subject: 'Bombas Centrífugas',
    title: 'NPSH Disponível × NPSH Requerido',
    summary: 'NPSHd depende da INSTALAÇÃO (sucção); NPSHr depende da BOMBA (fabricante/rotação). Evita cavitação se NPSHd > NPSHr.',
    fullExplanation:
      'O NPSH disponível (NPSHd) é calculado pela linha de sucção: aumenta quando sobe a pressão/nível no tanque, reduz a perda de carga na sucção ou baixa a temperatura do fluido. O NPSH requerido (NPSHr) cresce com a vazão e com a rotação da bomba.',
    distractorExplanation:
      'Na Q60, aumentar a rotação (A) eleva o NPSHr e piora a cavitação; estrangular válvula na sucção (C) aumenta a perda de carga e reduz o NPSHd, destruindo ainda mais o rotor!',
    relatedQuestionNumber: 60,
    isSpecialTrap: true
  },
  {
    id: 'trap_11',
    type: 'vermelho',
    nucleus: 'fluidos',
    subject: 'Escoamento em Dutos',
    title: 'Perda de Carga Distribuída × Perda Localizada',
    summary: 'Distribuída = atrito contínuo ao longo do tubo reto (L/D); Localizada = turbulência em válvulas, curvas, reduções e tês (ΣK).',
    fullExplanation:
      'Em dutos longos (dezenas ou centenas de km) com poucas válvulas, a perda distribuída representa quase toda a queda de pressão. Já em trechos curtos de estações e manifolds cheios de conexões e válvulas de controle, a perda localizada predomina.',
    distractorExplanation:
      'Na Q58, a alternativa (E) tenta enganar dizendo que trechos curtos têm perda localizada "inexistente", quando na verdade válvulas de controle e curvas de 90° concentram grande dissipação de energia.',
    relatedQuestionNumber: 58,
    isSpecialTrap: true
  },

  // === STICKY NOTES AMARELOS — PONTO DE OURO ===
  {
    id: 'gold_01',
    type: 'amarelo',
    nucleus: 'quimica',
    subject: 'Estequiometria e Pureza',
    title: 'Pureza comercial sempre exige massa MAIOR de reagente',
    summary: 'Se o reagente tem 90% de pureza, divida a massa pura necessária por 0,90 — nunca multiplique!',
    fullExplanation:
      'Quando precisamos de 840 g de NaHCO3 puro para neutralizar um vazamento e o produto comercial só contém 90% do princípio ativo, precisaremos comprar mais de 840 g: 840 / 0,90 = 933 g. Multiplicar por 0,90 daria 756 g (distrator A da Q22), insuficiente para neutralizar o ácido.',
    relatedQuestionNumber: 22
  },
  {
    id: 'gold_02',
    type: 'amarelo',
    nucleus: 'mecanica_resmat',
    subject: 'Flexão em Vigas',
    title: 'Na borda externa de uma viga fletida, o cisalhamento τ é ZERO',
    summary: 'Na fibra superior ou inferior, a tensão normal σ é máxima e a tensão cisalhante transversal τ = 0.',
    fullExplanation:
      'Pela fórmula de Jourawski (τ = V·Q / (I·b)), Q é o momento estático da área além do ponto analisado. Na superfície externa (fibra superior), não há área acima dela, logo Q = 0 e τ = 0. O cisalhamento máximo ocorre na linha neutra (onde σ = 0).',
    relatedQuestionNumber: 41
  },
  {
    id: 'gold_03',
    type: 'amarelo',
    nucleus: 'instrumentacao',
    subject: 'Algarismos Significativos',
    title: 'Zeros à esquerda não contam; zeros à direita após vírgula CONTAM',
    summary: 'Em L = 0,02040 m, os dois primeiros zeros apenas posicionam a vírgula; 2, 0, 4 e 0 são 4 algarismos significativos.',
    fullExplanation:
      'Reescreva em notação científica: 0,02040 m = 2,040 × 10^-2 m. Fica imediato enxergar que existem exatamente 4 algarismos significativos. O zero final à direita indica a resolução do instrumento de medição.',
    relatedQuestionNumber: 47
  },
  {
    id: 'gold_04',
    type: 'amarelo',
    nucleus: 'instrumentacao',
    subject: 'Segurança Funcional (SIS)',
    title: 'Por que separar integralmente controle (BPCS) e proteção (SIS)?',
    summary: 'Para eliminar modo de falha comum por compartilhamento que derrubaria controle e proteção juntos.',
    fullExplanation:
      'Se a malha de controle e o intertravamento de segurança usassem o mesmo transmissor de pressão, o travamento desse único transmissor faria o controle abrir a válvula erradamente E impediria o SIS de enxergar a sobrepressão. Separar sensores, lógica, fiação e válvulas suprime esse ponto único de falha.',
    relatedQuestionNumber: 46
  },

  // === STICKY NOTES VERDES — FÓRMULA ESSENCIAL ===
  {
    id: 'form_01',
    type: 'verde',
    nucleus: 'instrumentacao',
    subject: 'Laço 4–20 mA',
    title: 'Conversão Linear 4–20 mA com Zero Vivo',
    summary: 'PV = LRV + [(I - 4) / 16] · (URV - LRV)',
    fullExplanation:
      'Variáveis: I = corrente medida em mA (4 a 20); LRV = valor inferior de faixa; URV = valor superior de faixa; Span = URV - LRV. Atenção: nunca divida I por 20! Subtraia sempre 4 mA (zero vivo) e divida por 16 mA.',
    relatedQuestionNumber: 44
  },
  {
    id: 'form_02',
    type: 'verde',
    nucleus: 'termodinamica',
    subject: 'Ciclo de Carnot',
    title: 'Rendimento Máximo Teórico de Carnot',
    summary: 'η = 1 − (Tc / Th)  [com Tc e Th em Kelvin!]',
    fullExplanation:
      'Variáveis: Tc = temperatura absoluta da fonte fria (K); Th = temperatura absoluta da fonte quente (K). Se a questão fornecer em °C, some 273 antes de dividir. Nunca calcule Tc/Th como resposta final (1 − Tc/Th é o rendimento).',
    relatedQuestionNumber: 57
  },
  {
    id: 'form_03',
    type: 'verde',
    nucleus: 'termodinamica',
    subject: 'Gases Ideais e Energia Interna',
    title: 'Atalho P-V para ΔU de Gás Ideal',
    summary: 'ΔU = (n·Cv / n·R) · (P2·V2 − P1·V1)  |  1 kPa · 1 L = 1 J',
    fullExplanation:
      'Como PV = nRT, a variação Δ(PV) = nRΔT. Dividindo por nR você obtém ΔT diretamente sem precisar saber o número de mols isolado. Multiplicando por nCv encontra ΔU em Joules (se P em kPa e V em L).',
    relatedQuestionNumber: 59
  },
  {
    id: 'form_04',
    type: 'verde',
    nucleus: 'mecanica_resmat',
    subject: 'Resistência dos Materiais',
    title: 'Tensão Normal Direta em MPa',
    summary: 'σ (MPa) = Força (N) / Área (mm²) = F / A',
    fullExplanation:
      'Como 1 Pa = 1 N/m² e 1 m² = 10^6 mm², então 1 N/mm² = 10^6 Pa = 1 MPa! Converter os lados da seção para milímetros elimina erros de potência de 10. Exemplo Q40: 1,0 cm × 1,0 cm = 10 mm × 10 mm = 100 mm²; 1.200 N / 100 mm² = 12 MPa.',
    relatedQuestionNumber: 40
  },
  {
    id: 'form_05',
    type: 'verde',
    nucleus: 'quimica',
    subject: 'Equilíbrio Químico',
    title: 'Conversão entre Kp e Kc',
    summary: 'Kp = Kc · (R · T)^Δn   |   Δn = mols gasosos (prod − reag)',
    fullExplanation:
      'Sólidos e líquidos puros NÃO entram no cálculo de Δn nem nas expressões de Kp e Kc! No equilíbrio NH4HS(s) ⇌ H2S(g) + NH3(g) (Q31), Δn = (1 + 1) - 0 = 2.',
    relatedQuestionNumber: 31
  },

  // === STICKY NOTES AZUIS — EXEMPLO INDUSTRIAL ===
  {
    id: 'ind_01',
    type: 'azul',
    nucleus: 'equipamentos',
    subject: 'Operação de Bombas',
    title: 'Por que bombas de deslocamento positivo têm vazão quase fixa?',
    summary: 'Na Q43, a bomba na saída do TQ-12 mantém 260 m³/h independentemente do nível do tanque.',
    fullExplanation:
      'Diferente das bombas centrífugas (cuja vazão cai quando aumenta a contrapressão), bombas de deslocamento positivo (engrenagens, parafusos, pistões) deslocam um volume geométrico fixo por rotação. Por isso, nunca devem operar contra válvula fechada na descarga sem válvula de alívio.',
    relatedQuestionNumber: 43
  },
  {
    id: 'ind_02',
    type: 'azul',
    nucleus: 'eletricidade',
    subject: 'Integridade de Dutos',
    title: 'Radiografia industrial de soldas circunferenciais em dutos',
    summary: 'Elétrons acelerados contra alvo metálico geram Raios-X para detectar falhas internas em soldas.',
    fullExplanation:
      'Na construção e manutenção de dutos, o ensaio não destrutivo (END) por radiografia utiliza raios-X (ou raios gama) para atravessar a parede de aço da junta soldada e revelar porosidades, trincas ou falta de penetração em filme/detector digital.',
    relatedQuestionNumber: 56
  },
  {
    id: 'ind_03',
    type: 'azul',
    nucleus: 'sms',
    subject: 'Manutenção em Terminais',
    title: 'Segregação de resíduos químicos incompatíveis',
    summary: 'Borra oleosa, solventes, ácidos usados e trapos contaminados exigem separação por compatibilidade.',
    fullExplanation:
      'Antes de enviar resíduos de manutenção para a baia temporária ou destinação final, a equipe de SMS avalia suas características (inflamabilidade, corrosividade, toxicidade) e compatibilidade química para evitar reações exotérmicas, liberação de gases tóxicos ou incêndio.',
    relatedQuestionNumber: 53
  },

  // === STICKY NOTES ROXOS — CONEXÃO ENTRE ASSUNTOS ===
  {
    id: 'conn_01',
    type: 'roxo',
    nucleus: 'equipamentos',
    subject: 'Fluidos + Bombas + Instrumentação',
    title: 'Perda de carga na sucção × Cavitação × Válvula de Recirculação',
    summary: 'Na Q60 a perda de carga na sucção causa cavitação; na Q45 a FV-3110 protege a bomba contra vazão baixa.',
    fullExplanation:
      'A proteção de uma bomba centrífuga envolve duas fronteiras operacionais: à esquerda da curva (vazão muito baixa → recirculação mínima com Fail Open, Q45) e à direita ou sucção restrita (NPSHd < NPSHr → cavitação, Q60). A perda de carga na sucção (Q58/Q60) reduz diretamente o NPSHd.',
    relatedQuestionNumber: 60
  },
  {
    id: 'conn_02',
    type: 'roxo',
    nucleus: 'quimica',
    subject: 'Estequiometria + Gases Ideais',
    title: 'Reagente limitante + Excesso gasoso na Pressão Total',
    summary: 'Em reação completa dentro de vaso fechado (Q29), o gás que sobrou em excesso TAMBÉM exerce pressão!',
    fullExplanation:
      'A pressão total medida pelo manômetro do reator segue a Lei de Dalton: depende da soma de TODOS os mols gasosos finais (produtos gasosos + reagente gasoso que não foi consumido). Esquecer o excesso de O2 altera o valor de n_total em PV = nRT.',
    relatedQuestionNumber: 29
  },

  // === STICKY NOTES LARANJAS — ERRO QUE NÃO POSSO REPETIR (Pré-cadastrados + editáveis pelo aluno) ===
  {
    id: 'err_01',
    type: 'laranja',
    nucleus: 'mecanica_resmat',
    subject: 'Roldanas e Tambores',
    title: 'Ignorar dados geométricos que não afetam a cinemática',
    summary: 'Na Q34, o raio da roldana móvel (25 cm) é distrator: apenas o raio do tambor (20 cm) define a velocidade do cabo.',
    fullExplanation:
      'Em um sistema de tambor + cabo + roldana móvel ideal, a velocidade linear do cabo é ditada exclusivamente pelo tambor motor (v_cabo = ω · r_tambor). O diâmetro da polia apenas faz o cabo contornar a roda sem alterar a velocidade linear.',
    relatedQuestionNumber: 34
  },
  {
    id: 'err_02',
    type: 'laranja',
    nucleus: 'eletricidade',
    subject: 'Corrente Média',
    title: 'Fazer média aritmética das correntes quando os tempos são diferentes',
    summary: 'Na Q54, (4 A + 6 A)/2 = 5,0 A está ERRADO porque os intervalos são 2,0 s e 3,0 s!',
    fullExplanation:
      'Corrente elétrica média é sempre ΔQ_total / Δt_total = (8 + 18) / (2 + 3) = 26 / 5 = 5,2 A. Só se faz média simples das intensidades se os intervalos de tempo forem exatamente iguais.',
    relatedQuestionNumber: 54
  }
];
