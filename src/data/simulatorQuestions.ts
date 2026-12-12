import { SimulatorQuestion } from '../types';

/**
 * QUESTÕES INÉDITAS NO ESTILO CESGRANRIO (Seção 10):
 * Reproduzem as características pedagógicas observadas em 2023 e 2026 sem alegar serem questões oficiais.
 * Contém 3 modos:
 * - '2023': diretas, reconhecimento conceitual e cálculos delimitados
 * - '2026': contextualizadas, condições operacionais, diagnóstico e tomada de decisão
 * - 'evolutivo': sequência gradual do conceito direto até a situação-problema integrada
 */
export const SIMULATOR_QUESTIONS: SimulatorQuestion[] = [
  // ==================== MODO 2023 (Diretas e Delimitadas) ====================
  {
    id: 'sim_2023_01',
    mode: '2023',
    nucleus: 'equipamentos',
    topicId: 'eq_bombas_tipos',
    difficulty: 'Básico',
    skillEvaluated: 'Reconhecimento de equipamentos rotativos',
    skills: ['conhecimentoTeorico'],
    stem: 'Uma bomba industrial promove o deslocamento de óleo lubrificante viscoso pelo engrenamento de dois rotores dentados dentro de uma carcaça justa, aprisionando o fluido entre os dentes e a parede e transportando-o da sucção para a descarga sem força centrífuga. Esse equipamento é classificado como uma bomba:',
    alternatives: [
      'centrífuga radial de simples estágio.',
      'axial de fluxo misto.',
      'volumétrica rotativa de engrenagens.',
      'alternativa de diafragma duplo.',
      'regenerativa de turbina periférica.'
    ],
    correctIndex: 2,
    commentedSolution: [
      'Bombas que aprisionam um volume fixo de líquido entre elementos rotativos (engrenagens, lóbulos, palhetas, parafusos) e o deslocam positivamente para a descarga são bombas volumétricas (ou de deslocamento positivo) rotativas.',
      'No caso descrito (dois rotores dentados engrenados), trata-se especificamente da bomba de engrenagens, muito usada para óleos viscosos.'
    ],
    alternativeAnalysis: [
      'A) Bombas centrífugas radiais usam impelidor giratório que transfere energia cinética, não aprisionam volume entre dentes.',
      'B) Bombas axiais funcionam como hélice para grandes vazões e baixas alturas.',
      'C) Correta: bomba volumétrica rotativa de engrenagens.',
      'D) Bombas alternativas usam pistão, êmbolo ou diafragma com movimento vai-e-vem.',
      'E) Bombas periféricas são turbomáquinas dinâmicas.'
    ],
    trapUsed: 'Confundir bombas rotativas (deslocamento positivo com movimento circular) com bombas dinâmicas/centrífugas (que também giram, mas não aprisionam volume).',
    knowledgeToReview: 'Classificação geral de bombas (EQP-01).'
  },
  {
    id: 'sim_2023_02',
    mode: '2023',
    nucleus: 'instrumentacao',
    topicId: 'i_metrologia_si',
    difficulty: 'Básico',
    skillEvaluated: 'Propriedades metrológicas',
    skills: ['conhecimentoTeorico'],
    stem: 'Em um laboratório de calibração de um terminal, um manômetro padrão é submetido cinco vezes seguidas exatamente à mesma pressão de 500,0 kPa. As leituras registradas foram: 482,1 kPa; 482,0 kPa; 482,2 kPa; 482,1 kPa e 482,0 kPa. Considerando esses resultados, conclui-se que o instrumento apresenta:',
    alternatives: [
      'alta exatidão e baixa precisão.',
      'alta precisão (repetibilidade) e baixa exatidão.',
      'alta exatidão e alta precisão.',
      'baixa precisão e erro aleatório elevado.',
      'ausência total de erro sistemático.'
    ],
    correctIndex: 1,
    commentedSolution: [
      'Precisão (repetibilidade) refere-se à proximidade entre medições repetidas nas mesmas condições: todas estão entre 482,0 e 482,2 kPa (dispersão mínima = alta precisão).',
      'Exatidão refere-se à proximidade em relação ao valor verdadeiro convencional (500,0 kPa): há um desvio sistemático de cerca de -18 kPa (= baixa exatidão).'
    ],
    alternativeAnalysis: [
      'A, C) Incorretas: está longe do valor verdadeiro (500,0 kPa), logo não tem alta exatidão.',
      'B) Correta: leituras muito agrupadas (alta precisão), porém deslocadas do valor real (baixa exatidão).',
      'D) Incorreta: erro aleatório é muito pequeno (0,2 kPa de amplitude).',
      'E) Incorreta: há um erro sistemático evidente de aproximadamente -18 kPa.'
    ],
    trapUsed: 'No dia a dia usa-se "precisão" como sinônimo de "exatidão", mas em metrologia são conceitos distintos.',
    knowledgeToReview: 'Conceitos metrológicos de exatidão, precisão e erro sistemático (INS-01).'
  },
  {
    id: 'sim_2023_03',
    mode: '2023',
    nucleus: 'fluidos',
    topicId: 'f_vazao_continuidade',
    difficulty: 'Intermediário',
    skillEvaluated: 'Equação da continuidade em redução de diâmetro',
    skills: ['aplicacaoFormulas'],
    stem: 'Um líquido incompressível escoa em regime permanente por uma tubulação horizontal cujo diâmetro interno reduz-se de 20 cm (seção 1) para 10 cm (seção 2). Se a velocidade média na seção 1 é igual a 1,5 m/s, a velocidade média do fluido na seção 2, em m/s, é:',
    alternatives: ['0,375', '0,75', '3,0', '6,0', '12,0'],
    correctIndex: 3,
    commentedSolution: [
      'Pela Equação da Continuidade para fluido incompressível: A1 · v1 = A2 · v2.',
      'Como a área circular é proporcional ao quadrado do diâmetro (A = π·D²/4), reduzir o diâmetro à metade (20 cm → 10 cm) reduz a área a 1/4 da inicial.',
      'Logo, a velocidade quadruplica: v2 = 4 × 1,5 = 6,0 m/s.'
    ],
    alternativeAnalysis: [
      'A, B) Diminuíram a velocidade na redução, violando conservação de massa.',
      'C) 3,0 m/s: dobrou a velocidade usando proporção linear com o diâmetro (esqueceu que a área depende de D²!).',
      'D) 6,0 m/s: resposta correta.',
      'E) 12,0 m/s: erro de fator 2.'
    ],
    trapUsed: 'Usar proporção linear D1/D2 = 2 em vez da relação quadrática de área (D1/D2)² = 4.',
    knowledgeToReview: 'Equação da Continuidade e relação área-diâmetro (FLU-02).'
  },
  {
    id: 'sim_2023_04',
    mode: '2023',
    nucleus: 'quimica',
    topicId: 'q_concentracao',
    difficulty: 'Básico',
    skillEvaluated: 'Cálculo de diluição de soluções',
    skills: ['aplicacaoFormulas'],
    stem: 'Em um laboratório de controle de qualidade, deseja-se preparar 500 mL de solução aquosa de ácido clorídrico (HCl) com concentração 0,40 mol/L a partir de uma solução estoque de HCl 2,0 mol/L. O volume da solução estoque necessário, em mL, é igual a:',
    alternatives: ['50', '100', '125', '200', '250'],
    correctIndex: 1,
    commentedSolution: [
      'Na diluição, o número de mols do soluto permanece constante: M1 · V1 = M2 · V2.',
      '2,0 · V1 = 0,40 · 500 → 2,0 · V1 = 200 → V1 = 100 mL.'
    ],
    alternativeAnalysis: [
      'A, C, D, E) Erros aritméticos na aplicação de M1·V1 = M2·V2.'
    ],
    trapUsed: 'Inverter M1 e M2 ou dividir o volume final pelo fator errado.',
    knowledgeToReview: 'Diluição de soluções (QUI-07).'
  },
  {
    id: 'sim_2023_05',
    mode: '2023',
    nucleus: 'mecanica_resmat',
    topicId: 'm_resmat_tensao_normal',
    difficulty: 'Intermediário',
    skillEvaluated: 'Lei de Hooke e tensão normal',
    skills: ['aplicacaoFormulas'],
    stem: 'Uma barra cilíndrica de aço de área transversal igual a 200 mm² e módulo de elasticidade E = 200 GPa é submetida a uma força axial de tração de 40 kN. A tensão normal atuante na barra, em MPa, é:',
    alternatives: ['20', '50', '100', '200', '400'],
    correctIndex: 3,
    commentedSolution: [
      'Use o atalho 1 MPa = 1 N/mm².',
      'F = 40 kN = 40.000 N ; A = 200 mm².',
      'σ = 40.000 / 200 = 200 MPa (o módulo E = 200 GPa não é necessário para achar a tensão, apenas para a deformação ε).'
    ],
    alternativeAnalysis: [
      'A, B, C, E) Erros de conversão de kN para N ou uso indevido do dado extra E = 200 GPa.'
    ],
    trapUsed: 'Inclusão do módulo de elasticidade E como dado desnecessário para o cálculo de σ = F/A.',
    knowledgeToReview: 'Tensão normal média (MEC-04).'
  },
  {
    id: 'sim_2023_06',
    mode: '2023',
    nucleus: 'termodinamica',
    topicId: 't_calorimetria_dilatacao',
    difficulty: 'Básico',
    skillEvaluated: 'Dilatação térmica linear em dutos',
    skills: ['aplicacaoFormulas'],
    stem: 'Um trecho retilíneo de tubulação de aço carbono com 50 m de comprimento a 20 °C sofre aquecimento solar até atingir 60 °C. Adotando o coeficiente de dilatação linear do aço como α = 1,2 × 10⁻⁵ °C⁻¹, o aumento de comprimento desse trecho, em mm, é igual a:',
    alternatives: ['12', '24', '36', '48', '240'],
    correctIndex: 1,
    commentedSolution: [
      'ΔL = L0 · α · ΔT = 50 m × (1,2 × 10⁻⁵ °C⁻¹) × (60 - 20) °C.',
      'ΔL = 50 × 1,2 × 10⁻⁵ × 40 = 2.400 × 10⁻⁵ m = 0,024 m = 24 mm.'
    ],
    alternativeAnalysis: [
      'A) 12 mm: erro usando ΔT = 20 °C em vez de 40 °C.',
      'C) 36 mm: erro usando T_final = 60 °C sem subtrair T_inicial.',
      'D) 48 mm: erro de fator 2.',
      'E) 240 mm: erro de conversão de metros para milímetros.'
    ],
    trapUsed: 'Usar a temperatura final (60 °C) no lugar da variação ΔT = 40 °C ou errar a conversão m → mm.',
    knowledgeToReview: 'Dilatação térmica linear (TER-05).'
  },
  {
    id: 'sim_2023_07',
    mode: '2023',
    nucleus: 'eletricidade',
    topicId: 'e_lei_ohm',
    difficulty: 'Intermediário',
    skillEvaluated: 'Potência elétrica e 1ª Lei de Ohm',
    skills: ['aplicacaoFormulas'],
    stem: 'Um aquecedor elétrico de traço térmico instalado em uma válvula opera sob tensão constante de 220 V com resistência ôhmica de 44 Ω. A corrente elétrica e a potência dissipada são, respectivamente:',
    alternatives: [
      '0,2 A e 44 W',
      '5,0 A e 1.100 W',
      '5,0 A e 2.200 W',
      '10,0 A e 2.200 W',
      '20,0 A e 4.400 W'
    ],
    correctIndex: 1,
    commentedSolution: [
      'Pela 1ª Lei de Ohm: I = U / R = 220 / 44 = 5,0 A.',
      'Potência dissipada: P = U · I = 220 × 5,0 = 1.100 W.'
    ],
    alternativeAnalysis: [
      'A) Inverteu U/R fazendo R/U.',
      'B) Correta: 5,0 A e 1.100 W.',
      'C, D, E) Erros multiplicando por 2 ou errando a divisão.'
    ],
    trapUsed: 'Confusão algébrica entre I = U/R e R/U ou erro no cálculo de P = U·I.',
    knowledgeToReview: 'Leis de Ohm e potência elétrica (ELE-03).'
  },

  // ==================== MODO 2026 (Contextualizadas e Decisão Operacional) ====================
  {
    id: 'sim_2026_01',
    mode: '2026',
    nucleus: 'equipamentos',
    topicId: 'eq_bombas_cavitacao_npsh',
    difficulty: 'Avançado',
    skillEvaluated: 'Diagnóstico de cavitação e análise do NPSHd',
    skills: ['diagnosticoOperacional', 'raciocinioMultiEtapas', 'analiseAlternativas'],
    stem: 'Em um terminal aquaviário, uma bomba centrífuga P-102 transfere gasolina leve de um tanque atmosférico para a esfera de expedição. Durante uma tarde de verão muito quente, o operador nota oscilação severa no amperímetro do motor, queda na pressão de descarga e ruído metálico intermitente na voluta semelhante ao choque de pedras. Ao inspecionar o alinhamento, verifica-se que o filtro cesto da linha de sucção apresenta diferencial de pressão elevado por incrustação e o nível do tanque está próximo ao mínimo operacional. Considerando os princípios hidráulicos envolvidos, a intervenção imediata e tecnicamente coerente para eliminar o fenômeno observado é:',
    alternatives: [
      'aumentar a frequência do inversor de frequência do motor da bomba para compensar a queda de pressão na descarga.',
      'estrangular gradualmente a válvula de bloqueio da sucção para estabilizar a coluna líquida na entrada do rotor.',
      'limpar o filtro cesto da sucção e, se possível, elevar o nível do tanque para aumentar o NPSH disponível.',
      'abrir totalmente uma derivação de ar na carcaça para aliviar o excesso de gás acumulado na descarga.',
      'fechar parcialmente a válvula de alívio térmica da sucção para elevar a temperatura e reduzir a viscosidade.'
    ],
    correctIndex: 2,
    commentedSolution: [
      'Os sintomas (oscilação de corrente, queda de descarga, ruído de pedras) somados a fluido volátil quente (↑ Pv), nível baixo (↓ zs) e filtro sujo na sucção (↑ hf_sucção) apontam claramente para CAVITAÇÃO (NPSHd < NPSHr).',
      'Limpar o filtro cesto reduz a perda de carga na sucção (↓ hf_sucção) e elevar o nível do tanque aumenta a carga estática (↑ zs), elevando diretamente o NPSH disponível.'
    ],
    alternativeAnalysis: [
      'A) Aumentar a frequência/rotação eleva o NPSH requerido pela bomba, agravando severamente a cavitação.',
      'B) Estrangular a sucção aumenta ainda mais a perda de carga na sucção e reduz o NPSHd.',
      'C) Correta: atua exatamente nas duas causas que reduzem o NPSHd (filtro obstruído e nível baixo).',
      'D) Abrir entrada de ar na sucção provoca perda de escorva e entrada de ar no rotor.',
      'E) Elevar a temperatura aumenta a pressão de vapor Pv do combustível, reduzindo ainda mais o NPSHd!'
    ],
    trapUsed: 'Propor aumento de rotação (inversor) ou aquecimento para "melhorar o escoamento", ações que pioram a cavitação.',
    knowledgeToReview: 'Equação do NPSHd e mitigação de cavitação (EQP-02).'
  },
  {
    id: 'sim_2026_02',
    mode: '2026',
    nucleus: 'instrumentacao',
    topicId: 'i_valvulas_falha_segura',
    difficulty: 'Avançado',
    skillEvaluated: 'Especificação de falha segura e ação de malha',
    skills: ['diagnosticoOperacional', 'interpretacaoEnunciados', 'analiseAlternativas'],
    stem: 'Em um sistema de recebimento de GLP em esfera pressurizada, uma válvula pneumática de corte de emergência XV-401 (atuador mola-diafragma) protege o equipamento contra transbordamento, enquanto a válvula PV-402 controla o alívio de vapor para o sistema de tocha (flare) em caso de sobrepressão. Por critério de segurança funcional, na falta total de ar de instrumento, a XV-401 deve bloquear imediatamente a entrada de GLP e a PV-402 deve liberar o alívio para o flare, sem uso de acumuladores externos. As ações corretas para XV-401 e PV-402 são, respectivamente:',
    alternatives: [
      'XV-401: Fail Close (ar-para-abrir) ; PV-402: Fail Open (ar-para-fechar).',
      'XV-401: Fail Open (ar-para-fechar) ; PV-402: Fail Close (ar-para-abrir).',
      'XV-401: Fail Close (ar-para-fechar) ; PV-402: Fail Open (ar-para-abrir).',
      'XV-401: Fail Last (trava pneumática) ; PV-402: Fail Open (ar-para-fechar).',
      'Ambas devem ser Fail Close (ar-para-abrir) para isolar a esfera do flare.'
    ],
    correctIndex: 0,
    commentedSolution: [
      'Sem ar de instrumento, a mola leva a válvula à posição de falha segura.',
      'XV-401 precisa FECHAR na falta de ar (Fail Close) → logo o ar atua abrindo a válvula (ação ar-para-abrir).',
      'PV-402 precisa ABRIR na falta de ar (Fail Open) para despressurizar ao flare → logo o ar atua fechando a válvula (ação ar-para-fechar).'
    ],
    alternativeAnalysis: [
      'A) Correta: XV-401 = Fail Close (ar-para-abrir) e PV-402 = Fail Open (ar-para-fechar).',
      'B) Inverte as posições seguras (deixaria GLP entrando e flare fechado!).',
      'C) Associa errado "Fail Close" com "ar-para-fechar" e "Fail Open" com "ar-para-abrir".',
      'D) Fail Last exige dispositivo de retenção/acumulador e não leva ao estado seguro.',
      'E) Fechar a válvula de alívio ao flare gera risco catastrófico de sobrepressão.'
    ],
    trapUsed: 'Associação linguística falsa entre "Fail Open" e "ar-para-abrir" (quando na verdade Fail Open = ar-para-fechar).',
    knowledgeToReview: 'Válvulas pneumáticas mola-diafragma e falha segura (INS-05).'
  },
  {
    id: 'sim_2026_03',
    mode: '2026',
    nucleus: 'instrumentacao',
    topicId: 'i_sinal_4_20ma',
    difficulty: 'Intermediário',
    skillEvaluated: 'Leitura de laço 4–20 mA com LRV não nulo e identificação de falha',
    skills: ['aplicacaoFormulas', 'identificacaoDados'],
    stem: 'O transmissor de pressão diferencial PDT-305 instalado em um filtro de oleoduto foi calibrado na faixa de −50 kPa a +350 kPa com sinal linear de saída de 4 mA a 20 mA. Durante inspeção de rotina, um técnico mede 10,0 mA no circuito com um miliamperímetro de precisão. A pressão diferencial medida pelo PDT-305 nesse instante, em kPa, é:',
    alternatives: ['100', '125', '150', '175', '200'],
    correctIndex: 0,
    commentedSolution: [
      'LRV = -50 kPa ; URV = +350 kPa → Span = 350 - (-50) = 400 kPa.',
      'Fração da corrente: f = (10,0 - 4) / (20 - 4) = 6,0 / 16 = 0,375 (37,5%).',
      'PV = -50 + 0,375 × 400 = -50 + 150 = +100 kPa.'
    ],
    alternativeAnalysis: [
      'A) 100 kPa: resposta correta.',
      'B, D, E) Erros ao usar span = 350 kPa ou usar 0–20 mA (10/20 = 50%).',
      'C) 150 kPa: esqueceu de somar o LRV negativo (-50 kPa)!'
    ],
    trapUsed: 'Faixa com LRV negativo (-50 kPa): exige calcular span = URV - LRV = 400 kPa e partir de -50 kPa.',
    knowledgeToReview: 'Conversão de sinal 4–20 mA com LRV ≠ 0 (INS-03).'
  },
  {
    id: 'sim_2026_04',
    mode: '2026',
    nucleus: 'quimica',
    topicId: 'q_gases_estequiometria',
    difficulty: 'Avançado',
    skillEvaluated: 'Estequiometria com pureza e pressão de gases residuais',
    skills: ['raciocinioMultiEtapas', 'aplicacaoFormulas', 'identificacaoDados'],
    stem: 'Em um ensaio laboratorial fechado de 8,2 L mantido a 127 °C, reage-se completamente 200 g de carbonato de cálcio impuro (CaCO3, MM = 100 g/mol) com excesso de HCl(aq), segundo: CaCO3(s) + 2 HCl(aq) → CaCl2(aq) + H2O(l) + CO2(g). Sabendo-se que a amostra sólida possuía 75% de pureza (m/m) e que todo o CO2 formado ocupou o volume gasoso disponível comportando-se idealmente (R = 0,082 atm·L/(mol·K)), a pressão parcial de CO2 medida no vaso é:',
    alternatives: ['4,0 atm', '6,0 atm', '8,0 atm', '10,0 atm', '12,0 atm'],
    correctIndex: 1,
    commentedSolution: [
      'Massa pura de CaCO3 = 200 g × 0,75 = 150 g.',
      'Mols de CaCO3 = 150 / 100 = 1,5 mol → gera 1,5 mol de CO2(g).',
      'Temperatura absoluta: T = 127 + 273 = 400 K.',
      'P = (n·R·T) / V = (1,5 × 0,082 × 400) / 8,2 = (1,5 × 32,8) / 8,2 = 1,5 × 4 = 6,0 atm.'
    ],
    alternativeAnalysis: [
      'A, D, E) Erros de conversão de temperatura (usar 127 K) ou de pureza.',
      'B) 6,0 atm: resposta correta.',
      'C) 8,0 atm: cálculo feito ignorando os 75% de pureza (usou 2,0 mols de CaCO3).'
    ],
    trapUsed: 'Esquecer a pureza de 75% (que gera exatamente 8,0 atm na letra C!) ou não converter 127 °C para 400 K.',
    knowledgeToReview: 'Estequiometria + pureza + Clapeyron (QUI-05 e QUI-08).'
  },
  {
    id: 'sim_2026_05',
    mode: '2026',
    nucleus: 'fluidos',
    topicId: 'f_perdas_carga',
    difficulty: 'Intermediário',
    skillEvaluated: 'Análise comparativa de perdas de carga em sistemas dutoviários',
    skills: ['interpretacaoEnunciados', 'diagnosticoOperacional'],
    stem: 'Um engenheiro analisa a queda de pressão total entre a saída da bomba principal de um terminal e o tanque recebedor localizado a 45 km de distância. O trajeto compreende: Segmento I — 12 m de manifold na saída da bomba contendo válvula de retenção, válvula de controle modulante, dois tês e três curvas de 90°; Segmento II — 45 km de duto enterrado retilíneo de aço de 16 polegadas com apenas duas válvulas de bloqueio tipo esfera passagem plena totalmente abertas. As perdas de carga predominantes nos Segmentos I e II são, respectivamente:',
    alternatives: [
      'distribuída e localizada.',
      'localizada e distribuída.',
      'localizada em ambos os segmentos.',
      'distribuída em ambos os segmentos.',
      'desprezível no Segmento I e localizada no Segmento II.'
    ],
    correctIndex: 1,
    commentedSolution: [
      'No Segmento I (12 m de manifold repleto de acessórios, retenção, válvula de controle, tês e curvas), a dissipação por turbulência localizada (ΣK·v²/2g) supera largamente o atrito nos poucos metros retos.',
      'No Segmento II (45 km retilíneos e válvulas esfera passagem plena abertas com K mínimo), a relação L/D domina e a perda de carga distribuída responde pela quase totalidade da queda de pressão.'
    ],
    alternativeAnalysis: [
      'A) Inverte os segmentos.',
      'B) Correta: localizada no Segmento I e distribuída no Segmento II.',
      'C, D) Ignoram a mudança física radical entre manifold curto e duto longo.',
      'E) Válvula de controle modulante em manifold nunca gera perda desprezível!'
    ],
    trapUsed: 'Troca da ordem dos segmentos no enunciado (aqui o manifold vem primeiro como Segmento I e o duto vem depois como Segmento II).',
    knowledgeToReview: 'Perda de carga distribuída e localizada (FLU-04).'
  },
  {
    id: 'sim_2026_06',
    mode: '2026',
    nucleus: 'instrumentacao',
    topicId: 'i_malha_manual_auto',
    difficulty: 'Avançado',
    skillEvaluated: 'Dinâmica de malha fechada vs manual em tanque',
    skills: ['diagnosticoOperacional', 'interpretacaoEnunciados', 'analiseAlternativas'],
    stem: 'Um vaso separador V-10 opera com nível controlado pelo LIC-104 em modo automático, mantendo equilíbrio entre entrada (180 m³/h) e saída pela válvula LV-104 (180 m³/h). Por falha de comunicação com o posicionador, o painelista passa o LIC-104 para modo manual mantendo a abertura atual de 45%. Minutos depois, uma mudança operacional reduz a vazão de entrada para 150 m³/h, enquanto a válvula de saída permanece em 45% (com ΔP praticamente constante nos primeiros minutos). Nesse intervalo inicial, o nível do vaso V-10:',
    alternatives: [
      'permanece constante no setpoint porque a abertura da LV-104 não foi alterada.',
      'sobe continuamente porque o controlador em manual fechou a válvula de saída.',
      'cai continuamente porque a vazão de saída supera a de entrada e não há correção automática do controlador.',
      'estabiliza rapidamente porque o LIC-104 reduz a abertura da LV-104 ao detectar queda de nível.',
      'oscila em torno do valor de referência conforme o tempo integral ajustado.'
    ],
    correctIndex: 2,
    commentedSolution: [
      'Em modo manual, a abertura da LV-104 fica fixa em 45% → vazão de saída permanece em ~180 m³/h.',
      'Como a entrada caiu para 150 m³/h, o balanço de massa fica negativo: Q_in - Q_out = 150 - 180 = -30 m³/h.',
      'Como o LIC-104 está em manual, ele NÃO fecha a válvula para corrigir o desvio: logo o nível cai continuamente!'
    ],
    alternativeAnalysis: [
      'A) Confunde abertura fixa com nível fixo — só haveria nível fixo se Q_in = Q_out.',
      'B) A vazão de saída continua maior que a de entrada, logo o nível cai, não sobe.',
      'C) Correta.',
      'D, E) Descrevem comportamento do controlador em modo AUTOMÁTICO.'
    ],
    trapUsed: 'Alternativas D e E descrevem perfeitamente um controlador em automático para testar se o candidato percebeu a transferência para manual.',
    knowledgeToReview: 'Controle Manual × Automático (INS-04).'
  },
  {
    id: 'sim_2026_07',
    mode: '2026',
    nucleus: 'termodinamica',
    topicId: 't_energia_interna_pv',
    difficulty: 'Avançado',
    skillEvaluated: 'Leitura de diagrama P-V e função de estado ΔU',
    skills: ['raciocinioMultiEtapas', 'aplicacaoFormulas', 'identificacaoDados'],
    stem: 'Em um ensaio de bancada com gás hélio ideal (para o qual n·R = 16 J/K e n·Cv = 24 J/K), o gás expande em linha reta no diagrama P-V do estado inicial 1 (P1 = 400 kPa, V1 = 10 L) até o estado final 2 (P2 = 200 kPa, V2 = 30 L). Nessas condições, o trabalho realizado pelo gás e a variação da energia interna ΔU são, respectivamente:',
    alternatives: [
      'W = +6,0 kJ e ΔU = +3,0 kJ',
      'W = +3,0 kJ e ΔU = +6,0 kJ',
      'W = +2,0 kJ e ΔU = −3,0 kJ',
      'W = +6,0 kJ e ΔU = −3,0 kJ',
      'W = −6,0 kJ e ΔU = +3,0 kJ'
    ],
    correctIndex: 0,
    commentedSolution: [
      '1) Trabalho W = área sob a reta no gráfico P-V (como V2 > V1, expansão → W > 0). Área do trapézio = [(400 + 200)/2] × (30 - 10) = 300 kPa × 20 L = 6.000 J = +6,0 kJ.',
      '2) Variação da energia interna ΔU: P1V1 = 400 × 10 = 4.000 J ; P2V2 = 200 × 30 = 6.000 J. Logo Δ(PV) = n·R·ΔT = +2.000 J → ΔT = 2.000 / 16 = +125 K.',
      '3) ΔU = n·Cv·ΔT = 24 × 125 = +3.000 J = +3,0 kJ.'
    ],
    alternativeAnalysis: [
      'A) Correta: W = +6,0 kJ (área) e ΔU = +3,0 kJ.',
      'B) Inverte W e ΔU.',
      'C, D, E) Erros de sinal na expansão (W > 0) ou no Δ(PV).'
    ],
    trapUsed: 'Inversão entre W (área do trapézio) e ΔU (diferença P2V2 - P1V1) e troca de sinais.',
    knowledgeToReview: 'Diagrama P-V, trabalho e energia interna (TER-03).'
  },
  {
    id: 'sim_2026_08',
    mode: '2026',
    nucleus: 'instrumentacao',
    topicId: 'i_sis_seguranca_funcional',
    difficulty: 'Avançado',
    skillEvaluated: 'Arquitetura de segurança funcional BPCS × SIS',
    skills: ['interpretacaoEnunciados', 'diagnosticoOperacional', 'analiseAlternativas'],
    stem: 'Durante revisão de projeto de uma estação de bombeamento intermediária de oleoduto, propôs-se economizar cabeamento compartilhando o mesmo transmissor de pressão PT-501 tanto para a malha regulatória de pressão (PIC-501) quanto para o trip de alta-alta pressão do Sistema Instrumentado de Segurança (SIS). A engenharia de segurança rejeitou a proposta exigindo sensores, resolvedores lógicos e válvulas dedicadas para o SIS. A justificativa técnica fundamental dessa exigência é:',
    alternatives: [
      'garantir que o SIS assuma o controle modulante da estação caso o controlador PID falhe.',
      'evitar que uma única falha no sensor compartilhado incapacite simultaneamente o controle normal e a camada de proteção contra sobrepressão.',
      'permitir que transmissores do SIS operem sem calibração periódica.',
      'reduzir a perda de carga hidráulica na saída da bomba principal.',
      'eliminar a necessidade de válvulas de alívio mecânicas em toda a linha.'
    ],
    correctIndex: 1,
    commentedSolution: [
      'Compartilhar um componente entre a camada de controle básico (BPCS) e o SIS cria um modo de falha comum por compartilhamento.',
      'Por exemplo, se o PT-501 congelar a leitura em valor baixo falso, o PIC-501 abrirá mais a válvula/acelerará a bomba gerando sobrepressão E o SIS também receberá o valor baixo falso e deixará de atuar!'
    ],
    alternativeAnalysis: [
      'A) SIS não realiza controle modulante de processo.',
      'B) Correta: evita que falha de componente comum derrube regulação e proteção ao mesmo tempo.',
      'C, D, E) Afirmações tecnicamente falsas.'
    ],
    trapUsed: 'Sugerir que o SIS "assume o controle" quando o BPCS falha (distrator clássico também presente na Q46).',
    knowledgeToReview: 'Independência BPCS × SIS (INS-06).'
  },

  // ==================== MODO EVOLUTIVO (2 Trilhas de 3 Estágios: 2023 → Transição → 2026) ====================
  // Trilha 1: Bombas e Mecânica dos Fluidos (Estágio 1 -> 2 -> 3)
  {
    id: 'sim_evo_1_1',
    mode: 'evolutivo',
    evolutionStage: 1,
    nucleus: 'fluidos',
    topicId: 'f_hidrostatica_pressao',
    difficulty: 'Básico',
    skillEvaluated: 'Conceito base: pressão e vaporização na sucção',
    skills: ['conhecimentoTeorico'],
    stem: '[Trilha Evolutiva 1 · Estágio 1/3 — Base Conceitual] Em uma tubulação de sucção de bomba centrífuga, ocorre vaporização local do líquido bombeado quando a pressão estática absoluta no ponto cai abaixo da:',
    alternatives: [
      'pressão atmosférica local.',
      'pressão de descarga nominal da bomba.',
      'pressão de vapor do líquido na temperatura de operação.',
      'pressão hidrostática do tanque de destino.',
      'tensão de escoamento do aço da tubulação.'
    ],
    correctIndex: 2,
    commentedSolution: [
      'A condição física para formação de bolhas de vapor (ebulição a frio / cavitação) é a pressão estática do fluido tornar-se menor ou igual à sua pressão de vapor (Pv) na temperatura em que se encontra.'
    ],
    alternativeAnalysis: [
      'A) Líquidos podem operar abaixo da pressão atmosférica sem ferver, desde que ainda acima de Pv.',
      'B, D, E) Grandezas sem relação com a mudança de fase líquido → vapor.',
      'C) Correta: pressão de vapor Pv.'
    ],
    trapUsed: 'Confundir pressão atmosférica com pressão de vapor.',
    knowledgeToReview: 'Fundamentos de cavitação e pressão de vapor (EQP-02).'
  },
  {
    id: 'sim_evo_1_2',
    mode: 'evolutivo',
    evolutionStage: 2,
    nucleus: 'equipamentos',
    topicId: 'eq_bombas_cavitacao_npsh',
    difficulty: 'Intermediário',
    skillEvaluated: 'Aplicação direta da equação do NPSH disponível',
    skills: ['aplicacaoFormulas', 'identificacaoDados'],
    stem: '[Trilha Evolutiva 1 · Estágio 2/3 — Cálculo Delimitado] Uma bomba centrífuga capta água de um tanque aberto onde a pressão atmosférica equivale a 10,0 mca. O nível de água está 3,0 m acima do eixo da bomba (sucção afogada), a perda de carga na linha de sucção é 1,5 mca e a pressão de vapor da água nessa temperatura equivale a 0,5 mca. O NPSH disponível dessa instalação, em metros, é:',
    alternatives: ['5,0', '8,0', '11,0', '12,0', '15,0'],
    correctIndex: 2,
    commentedSolution: [
      'NPSHd = (Patm/γ) + zs − hf_sucção − (Pv/γ).',
      'NPSHd = 10,0 + 3,0 − 1,5 − 0,5 = 11,0 m.'
    ],
    alternativeAnalysis: [
      'A) 5,0 m: subtraiu zs em vez de somar (tratou sucção afogada como negativa).',
      'B) 8,0 m: erro de sinal ou omissão de parcela.',
      'C) 11,0 m: resposta correta.',
      'D) 12,0 m: esqueceu de subtrair Pv (ou somou Pv).',
      'E) 15,0 m: somou todas as parcelas.'
    ],
    trapUsed: 'Inverter o sinal da sucção positiva (afogada) ou esquecer de subtrair Pv.',
    knowledgeToReview: 'Cálculo de NPSHd (EQP-02).'
  },
  {
    id: 'sim_evo_1_3',
    mode: 'evolutivo',
    evolutionStage: 3,
    nucleus: 'equipamentos',
    topicId: 'eq_bombas_cavitacao_npsh',
    difficulty: 'Avançado',
    skillEvaluated: 'Integração operacional: perda localizada + NPSHd + diagnóstico',
    skills: ['diagnosticoOperacional', 'raciocinioMultiEtapas', 'analiseAlternativas'],
    stem: '[Trilha Evolutiva 1 · Estágio 3/3 — Padrão 2026] Na instalação da etapa anterior (NPSHd = 11,0 m), a bomba tem NPSHr = 4,5 m na vazão nominal. Após substituição emergencial de um trecho da sucção por tubulação de menor diâmetro com duas curvas fechadas adicionais e aquecimento do produto armazenado, a perda de carga na sucção saltou de 1,5 m para 7,5 m e a pressão de vapor subiu de 0,5 m para 2,5 m. O operador relata ruído intenso de pedregulhos e queda brusca de vazão. Avaliando o cenário, verifica-se que:',
    alternatives: [
      'o NPSHd passou para 3,0 m (< NPSHr), confirmando cavitação, que deve ser corrigida restaurando o diâmetro original da sucção e resfriando o fluido.',
      'o NPSHd passou para 7,0 m (> NPSHr), descartando cavitação e indicando falha mecânica no acoplamento.',
      'o NPSHr da bomba caiu para 3,0 m por conta do menor diâmetro, mantendo a operação estável.',
      'a solução mais eficaz é fechar parcialmente a válvula da sucção para diminuir o atrito do fluido.',
      'aumentar a rotação do rotor resolverá o problema ao elevar o NPSHd da tubulação.'
    ],
    correctIndex: 0,
    commentedSolution: [
      'Recalculando o NPSHd com os novos parâmetros: NPSHd = 10,0 + 3,0 − 7,5 − 2,5 = 3,0 m.',
      'Como NPSHd (3,0 m) < NPSHr (4,5 m), ocorre cavitação severa (ruído de pedregulhos + queda de vazão).',
      'A correção exige reduzir perda de carga na sucção (voltar ao diâmetro maior / menos curvas) e reduzir Pv (resfriar o fluido).'
    ],
    alternativeAnalysis: [
      'A) Correta: integra o cálculo do novo NPSHd = 3,0 m com a comparação ao NPSHr e a ação corretiva.',
      'B) Erro de cálculo do novo NPSHd.',
      'C) NPSHr depende da bomba, não cai com redução de tubo na sucção.',
      'D) Fechar válvula na sucção aumenta ainda mais hf_sucção.',
      'E) Aumentar rotação aumenta o NPSHr, não o NPSHd.'
    ],
    trapUsed: 'Misturar efeito sobre NPSHd e sobre NPSHr e incluir cálculos incorretos de balanço hidráulico.',
    knowledgeToReview: 'Diagnóstico integrado de cavitação (EQP-02 + FLU-04).'
  },

  // Trilha 2: Instrumentação e Termodinâmica/Química (Estágio 1 -> 2 -> 3)
  {
    id: 'sim_evo_2_1',
    mode: 'evolutivo',
    evolutionStage: 1,
    nucleus: 'instrumentacao',
    topicId: 'i_isa51_tag',
    difficulty: 'Básico',
    skillEvaluated: 'Leitura direta de TAG ANSI/ISA-5.1',
    skills: ['conhecimentoTeorico'],
    stem: '[Trilha Evolutiva 2 · Estágio 1/3 — Base Conceitual] Conforme a norma ANSI/ISA-5.1, em um fluxograma de processo industrial, o instrumento identificado pelo TAG TIT-102 desempenha a função de:',
    alternatives: [
      'controlar e registrar vazão.',
      'indicar e transmitir temperatura.',
      'totalizar e alarmar pressão.',
      'atuar válvula de bloqueio de nível.',
      'medir pressão diferencial com elemento primário.'
    ],
    correctIndex: 1,
    commentedSolution: [
      '1ª letra T = Temperature (Temperatura).',
      '2ª letra I = Indicating (Indicação).',
      '3ª letra T = Transmitting (Transmissão).'
    ],
    alternativeAnalysis: [
      'A, C, D, E) Variáveis ou funções incompatíveis com T-I-T.'
    ],
    trapUsed: 'Confundir a primeira letra T (Temperatura) com a última letra T (Transmissor).',
    knowledgeToReview: 'Norma ANSI/ISA-5.1 (INS-02).'
  },
  {
    id: 'sim_evo_2_2',
    mode: 'evolutivo',
    evolutionStage: 2,
    nucleus: 'instrumentacao',
    topicId: 'i_sinal_4_20ma',
    difficulty: 'Intermediário',
    skillEvaluated: 'Conversão 4–20 mA aplicada ao TIT-102',
    skills: ['aplicacaoFormulas', 'identificacaoDados'],
    stem: '[Trilha Evolutiva 2 · Estágio 2/3 — Cálculo Delimitado] O instrumento TIT-102 do estágio anterior foi configurado para faixa de 0 °C a 200 °C com saída linear de 4 a 20 mA. Ao realizar uma leitura de campo, o técnico encontra 16,0 mA no laço. A temperatura medida pelo TIT-102 é:',
    alternatives: ['120 °C', '140 °C', '150 °C', '160 °C', '180 °C'],
    correctIndex: 2,
    commentedSolution: [
      'Fração da faixa: f = (16,0 - 4) / (20 - 4) = 12 / 16 = 0,75 (75%).',
      'T = 0 + 0,75 × 200 = 150 °C.'
    ],
    alternativeAnalysis: [
      'A, B, E) Erros aritméticos.',
      'C) 150 °C: resposta correta.',
      'D) 160 °C: erro ao dividir 16/20 = 0,80 (esqueceu do zero vivo de 4 mA).'
    ],
    trapUsed: 'Usar base 0–20 mA (16/20 = 80% → 160 °C) na letra D.',
    knowledgeToReview: 'Escala 4–20 mA (INS-03).'
  },
  {
    id: 'sim_evo_2_3',
    mode: 'evolutivo',
    evolutionStage: 3,
    nucleus: 'termodinamica',
    topicId: 't_ciclo_carnot',
    difficulty: 'Avançado',
    skillEvaluated: 'Integração Instrumentação (4–20 mA) + Termodinâmica (Carnot em Kelvin)',
    skills: ['raciocinioMultiEtapas', 'aplicacaoFormulas', 'interpretacaoEnunciados'],
    stem: '[Trilha Evolutiva 2 · Estágio 3/3 — Padrão 2026] O TIT-102 (0 °C a 200 °C, 4–20 mA) monitora a fonte fria de um sistema térmico experimental que opera segundo um Ciclo de Carnot ideal, cuja fonte quente está a 727 °C. Quando o laço do TIT-102 registra 10,16 mA (que corresponde a exatamente 38,5% da faixa, ou seja, 77 °C), o rendimento térmico máximo teórico do ciclo é mais próximo de:',
    alternatives: ['10,6%', '35,0%', '65,0%', '75,0%', '89,4%'],
    correctIndex: 2,
    commentedSolution: [
      '1) Confirme a temperatura da fonte fria: f = (10,16 - 4)/16 = 6,16/16 = 0,385 → Tc = 0,385 × 200 = 77 °C.',
      '2) Converta AMBAS as temperaturas para Kelvin: Tc = 77 + 273 = 350 K ; Th = 727 + 273 = 1.000 K.',
      '3) Aplique Carnot: η = 1 − (350 / 1.000) = 1 − 0,35 = 0,65 = 65,0%.'
    ],
    alternativeAnalysis: [
      'A, E) Calculou em Celsius sem converter para Kelvin (77 / 727 = 10,6% e 1 - 10,6% = 89,4%)!',
      'B) 35,0%: calculou Tc/Th (350/1000) em vez de 1 - Tc/Th.',
      'C) 65,0%: resposta correta.',
      'D) Valor aleatório.'
    ],
    trapUsed: 'Dupla armadilha clássica da banca: usar °C em vez de Kelvin (gera 89,4% na E!) e esquecer o "1 −" (gera 35,0% na B!).',
    knowledgeToReview: 'Conversão 4–20 mA + Rendimento de Carnot (INS-03 + TER-04).'
  }
];
