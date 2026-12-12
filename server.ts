import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_PROMPT_MESTRE = `Você é um elaborador especializado de questões técnicas da Fundação CESGRANRIO para concursos de nível médio/técnico da Petrobras e Transpetro (Ênfase: Dutos e Terminais).
Sua missão é gerar questões INÉDITAS de Conhecimentos Específicos (Q21–Q60) reproduzindo integralmente o nível de exigência, a construção dos enunciados e o raciocínio aplicado na Prova 14 — TRANSPETRO 2026.3 — Ênfase 4: Dutos e Terminais.

REGRAS OBRIGATÓRIAS:
1. NÃO copie questões da Prova 14 nem faça troca superficial de números/nomes. Crie cenários industriais genuinamente novos (terminais marítimos, oleodutos, gasodutos, manifolds, estações de bombeamento, parques de tanques, inspeção radiográfica, tratamento de efluentes/água, sistemas de controle e segurança).
2. ENUNCIADOS CONTEXTUALIZADOS E CONSISTENTES:
   - Inclua descrição de instalação industrial, operação normal, alteração operacional ou falha, restrições constantes, dados numéricos com unidades reais, condições de contorno e comando final preciso.
   - Sem enchimento artificial e sem ambiguidades. A dificuldade deve vir do raciocínio exigido, nunca de redação confusa.
   - Extensão conforme meta solicitada: Médio (70–110 palavras), Longo (110–170 palavras), Muito Longo (170–230 palavras), ou Misto (20%/50%/30%).
3. MODELOS DE CONSTRUÇÃO:
   - Modelo A: Situação operacional com múltiplas condições e previsão de comportamento.
   - Modelo B: Diagnóstico de falha (equipamento, sintomas, evidências, causa raiz vs sintoma).
   - Modelo C: Cálculo em etapas (conversão de unidades, organização de dados, cálculo e interpretação).
   - Modelo D: Interpretação operacional de diagrama/fluxograma/malha descrito no enunciado.
   - Modelo E: Comparação técnica de duas condições/instalações/procedimentos.
4. ALTERNATIVAS (A, B, C, D, E):
   - Exatamente 5 alternativas plausíveis, extensão e estrutura semelhantes (evitar que a correta seja sistematicamente a mais longa).
   - Distribuir o gabarito (correctIndex 0..4) de forma variada e não previsível entre as questões geradas.
   - Cada distrator deve representar um erro real (fórmula certa com dado errado, erro de conversão cm²→m² ou °C→K, confusão manual vs automático, sintoma vs causa, perda distribuída vs localizada, NPSHd vs NPSHr, pressão absoluta vs manométrica, ignorar pureza ou excesso).
5. AUDITORIA INTERNA ANTES DE RETORNAR:
   - Verifique consistência física e numérica de todos os cálculos (use constantes usuais claras quando necessário no enunciado, como g = 10 m/s² ou 9,8 m/s², massas molares, R).
   - Garanta unicidade da resposta correta e coerência com o programa técnico de Dutos e Terminais.
6. Idioma: Português (Brasil) formal técnico de prova CESGRANRIO.`;

const NUCLEUS_GUIDES: Record<string, { nucleus: string; guide: string }> = {
  equilibrado: {
    nucleus: 'equilibrado',
    guide:
      'Distribua equilibradamente entre os 8 núcleos de Dutos e Terminais (Química/Físico-Química, Mecânica/Resistência dos Materiais, Mecânica dos Fluidos, Instrumentação/Controle ISA-5.1, Termologia/Termodinâmica, Eletricidade/Magnetismo/Radiação, Equipamentos/Tubulações/Bombas, SMS).',
  },
  todas: {
    nucleus: 'equilibrado',
    guide:
      'Distribua equilibradamente entre todas as disciplinas específicas de Dutos e Terminais (Química, Mecânica, Hidráulica, Instrumentação e Controle, Metrologia, Termodinâmica, Eletricidade, Magnetismo e Radiação, Escoamento e Bombas).',
  },
  quimica: {
    nucleus: 'quimica',
    guide:
      'Química e Físico-Química (Q21–Q33): estrutura atômica/íons, ligações, dissociação/ionização, soluções/% massa/densidade/molaridade, estequiometria com pureza e reagente limitante, gases ideais, oxirredução/Nox, equilíbrio químico, química orgânica, separação de misturas, destilação fracionada e craqueamento catalítico em contexto de dutos, neutralização de vazamentos e tratamento químico.',
  },
  mecanica: {
    nucleus: 'mecanica_resmat',
    guide:
      'Mecânica e Resistência dos Materiais (Q34, Q38–Q41): cinemática, rotação e velocidade linear (v = ω·r), roldanas/talhas, equilíbrio estático, plano inclinado, torque, tensão normal (σ = F/A), cisalhamento (τ), flexão e torção em suportes metálicos e guindastes.',
  },
  mecanica_resmat: {
    nucleus: 'mecanica_resmat',
    guide:
      'Mecânica e Resistência dos Materiais (Q34–Q41): cinemática, rotação e velocidade linear (v = ω·r), sistemas de roldanas/talhas, equilíbrio estático, decomposição de forças em plano inclinado, torque, tensão normal (σ = F/A), cisalhamento (τ), flexão de vigas e torção em suportes metálicos e guindastes.',
  },
  hidraulica: {
    nucleus: 'fluidos',
    guide:
      'Hidráulica e Sistemas Fluidomecânicos (Q35, Q36, Q48): princípio de Pascal em pistões hidráulicos, prensa hidráulica, hidrostática e manometria, vazão volumétrica e preenchimento de reservatórios.',
  },
  fluidos: {
    nucleus: 'fluidos',
    guide:
      'Mecânica dos Fluidos (Q35, Q36, Q48, Q58): princípio de Pascal/pistões hidráulicos, hidrostática e manometria, vazão volumétrica e continuidade, equação de Bernoulli e perdas de carga distribuídas vs localizadas em oleodutos longos e manifolds.',
  },
  instrumentacao: {
    nucleus: 'instrumentacao',
    guide:
      'Instrumentação e Controle (Q42–Q46): TAGs ANSI/ISA-5.1, transmissores, sinais 4–20 mA e interpolação linear, malha aberta vs fechada, controlador Manual vs Automático, válvulas mola-diafragma Fail Open (ATC) e Fail Close (ATO), separação entre BPCS e Sistema Instrumentado de Segurança (SIS).',
  },
  metrologia: {
    nucleus: 'instrumentacao',
    guide:
      'Metrologia Industrial (Q37, Q47): algarismos significativos, zeros à esquerda vs à direita, unidades SI (hertz, pressão, vazão), exatidão vs repetibilidade, incerteza e resolução de medição em campo.',
  },
  termodinamica: {
    nucleus: 'termodinamica',
    guide:
      'Termologia e Termodinâmica (Q49, Q50, Q57, Q59): condução, convecção e radiação térmica em dutos/tanques, 1ª Lei da Termodinâmica (ΔU = Q - W), diagramas P-V, máquinas térmicas e Ciclo de Carnot em diagrama T-S com temperaturas absolutas em Kelvin.',
  },
  eletricidade: {
    nucleus: 'eletricidade',
    guide:
      'Eletricidade Aplicada (Q51, Q52, Q54): eletrização por atrito/contato/indução e aterramento em carga de inflamáveis, corrente elétrica média em intervalos distintos, Lei de Ohm e potência elétrica em circuitos industriais.',
  },
  magnetismo_radiacao: {
    nucleus: 'eletricidade',
    guide:
      'Magnetismo e Radiação Eletromagnética (Q55, Q56): campo magnético e força magnética em cargas/condutores (F = |q|vB sen θ), inspeção radiográfica industrial de soldas em dutos com raios X e atenuação no espectro eletromagnético.',
  },
  escoamento_bombas: {
    nucleus: 'equipamentos',
    guide:
      'Escoamento e Bombas (Q58, Q60): perda de carga distribuída em oleodutos longos vs localizada em manifolds/válvulas/reduções, classificação de bombas centrífugas e volumétricas, NPSHd vs NPSHr, diagnóstico de cavitação e ações corretivas na linha de sucção.',
  },
  equipamentos: {
    nucleus: 'equipamentos',
    guide:
      'Equipamentos, Tubulações e Bombas (Q60 e transversais): classificação de bombas centrífugas vs deslocamento positivo, válvulas industriais (gaveta, globo, esfera, retenção), NPSH disponível vs NPSH requerido, diagnóstico de cavitação e intervenções corretivas na sucção.',
  },
  sms: {
    nucleus: 'sms',
    guide:
      'Segurança, Meio Ambiente e Saúde (Q53 e transversais): segregação e compatibilidade química de resíduos industriais, atmosferas explosivas, contenção de derrames, permissões de trabalho e proteção radiológica/química.',
  },
};

const VALID_NUCLEI = new Set([
  'quimica',
  'mecanica_resmat',
  'fluidos',
  'instrumentacao',
  'termodinamica',
  'eletricidade',
  'equipamentos',
  'sms',
]);

const VALID_SKILLS = new Set([
  'conhecimentoTeorico',
  'interpretacaoEnunciados',
  'identificacaoDados',
  'aplicacaoFormulas',
  'raciocinioMultiEtapas',
  'diagnosticoOperacional',
  'analiseAlternativas',
]);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/generate-questions', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error:
          'GEMINI_API_KEY não configurada no ambiente do servidor. Configure o segredo em Settings > Secrets para gerar questões inéditas.',
      });
      return;
    }

    const {
      quantity = 2,
      nucleus = 'equilibrado',
      topicFocus = '',
      modelType = 'misto',
      lengthProfile = 'misto',
      difficultyProfile = 'misto',
      chargingType = 'mista',
      trainingMode = 'simulado',
      avoidTopics = [],
    } = req.body ?? {};

    const count = Math.max(1, Math.min(10, Number(quantity) || 2));
    const selectedGuide =
      typeof nucleus === 'string' && NUCLEUS_GUIDES[nucleus]
        ? NUCLEUS_GUIDES[nucleus]
        : NUCLEUS_GUIDES.equilibrado;

    const lengthInstruction =
      lengthProfile === 'medio' || lengthProfile === 'media'
        ? 'Todos os enunciados com extensão média (aprox. 70 a 110 palavras).'
        : lengthProfile === 'longo' || lengthProfile === 'longa'
        ? 'Todos os enunciados longos (aprox. 110 a 170 palavras).'
        : lengthProfile === 'muito_longo' || lengthProfile === 'muito_longa'
        ? 'Todos os enunciados muito longos (aprox. 170 a 230 palavras).'
        : 'Distribua a extensão seguindo a meta editorial: ~20% médios (70-110 palavras), ~50% longos (110-170 palavras), ~30% muito longos (170-230 palavras).';

    const difficultyInstruction =
      difficultyProfile === 'intermediaria'
        ? 'Dificuldade: todas intermediárias.'
        : difficultyProfile === 'dificil'
        ? 'Dificuldade: todas difíceis.'
        : difficultyProfile === 'muito_dificil'
        ? 'Dificuldade: todas muito difíceis (combinando múltiplos conceitos).'
        : 'Distribuição de dificuldade: ~20% intermediárias, ~50% difíceis, ~30% muito difíceis.';

    const chargingInstruction =
      chargingType === 'mista'
        ? 'Tipo de cobrança: varie entre conceitual, cálculo em etapas, interpretação, diagnóstico operacional, integração de assuntos e leitura de diagramas.'
        : `Tipo de cobrança prioritário: ${String(chargingType)}.`;

    const modelInstruction =
      modelType === 'misto'
        ? 'Varie livremente entre os Modelos A (situação operacional), B (diagnóstico de falha), C (cálculo em etapas), D (leitura de diagrama/malha) e E (comparação de condições).'
        : `Construa os enunciados seguindo prioritariamente o ${modelType}.`;

    const avoidNote =
      Array.isArray(avoidTopics) && avoidTopics.length > 0
        ? `- Evite repetir os cenários/assuntos já gerados recentemente: ${avoidTopics.slice(0, 12).join('; ')}.`
        : '';

    const userPrompt = `Gere exatamente ${count} questão(ões) inédita(s) de alta exigência no padrão CESGRANRIO (Transpetro 2026.3 — Dutos e Terminais).

Parâmetros da geração:
- Escopo temático: ${selectedGuide.guide}
${topicFocus ? `- Foco específico solicitado pelo candidato: ${String(topicFocus).slice(0, 200)}` : ''}
- ${modelInstruction}
- ${chargingInstruction}
- Modo de treinamento alvo: ${String(trainingMode)}
- ${lengthInstruction}
- ${difficultyInstruction}
${avoidNote}

Para cada questão:
- Escolha um "nucleus" válido dentre: quimica, mecanica_resmat, fluidos, instrumentacao, termodinamica, eletricidade, equipamentos, sms.${selectedGuide.nucleus !== 'equilibrado' ? ` (Prefira "${selectedGuide.nucleus}")` : ''}
- Escolha de 2 a 4 "skills" válidas dentre: conhecimentoTeorico, interpretacaoEnunciados, identificacaoDados, aplicacaoFormulas, raciocinioMultiEtapas, diagnosticoOperacional, analiseAlternativas.
- Forneça exatamente 5 alternativas em "alternatives" (sem prefixo "(A)" dentro do texto de cada alternativa, apenas o texto da opção).
- Indique o índice correto (0 a 4) em "correctIndex" e garanta que "distractorReasons" tenha exatamente 5 entradas explicando A, B, C, D e E.
- Realize a auditoria interna de cálculos, unidades e unicidade do gabarito antes de responder.`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: userPrompt,
        config: {
          systemInstruction: SYSTEM_PROMPT_MESTRE,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                nucleus: { type: Type.STRING },
                discipline: { type: Type.STRING },
                subject: { type: Type.STRING },
                subsubject: { type: Type.STRING },
                difficulty: { type: Type.STRING },
                modelUsed: { type: Type.STRING },
                mainSkill: { type: Type.STRING },
                skills: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                statement: { type: Type.STRING },
                alternatives: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                correctIndex: { type: Type.INTEGER },
                technicalJustification: { type: Type.STRING },
                stepByStepResolution: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                distractorReasons: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                centralConcept: { type: Type.STRING },
                relatedConcepts: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                syllabusReference: { type: Type.STRING },
                reasoningType: { type: Type.STRING },
                approximateWordCount: { type: Type.INTEGER },
                trapUsed: { type: Type.STRING },
                auditSummary: { type: Type.STRING },
              },
              required: [
                'nucleus',
                'discipline',
                'subject',
                'subsubject',
                'difficulty',
                'modelUsed',
                'mainSkill',
                'skills',
                'statement',
                'alternatives',
                'correctIndex',
                'technicalJustification',
                'stepByStepResolution',
                'distractorReasons',
                'centralConcept',
                'relatedConcepts',
                'syllabusReference',
                'reasoningType',
                'approximateWordCount',
                'trapUsed',
                'auditSummary',
              ],
            },
          },
        },
      });

      const rawText = (response.text ?? '[]').trim();
      const parsed = JSON.parse(rawText);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        res.status(502).json({
          error: 'O modelo retornou uma resposta vazia ou fora do esquema esperado. Tente novamente.',
        });
        return;
      }

      const now = Date.now();
      const normalized = parsed.map((q: Record<string, unknown>, idx: number) => {
        const nuc = typeof q.nucleus === 'string' && VALID_NUCLEI.has(q.nucleus) ? q.nucleus : 'equipamentos';
        const rawDiff = String(q.difficulty || 'difícil').toLowerCase();
        const difficulty = rawDiff.includes('muito')
          ? 'muito difícil'
          : rawDiff.includes('inter')
          ? 'intermediária'
          : 'difícil';
        const alts = Array.isArray(q.alternatives) ? q.alternatives.slice(0, 5).map(String) : [];
        const cIdx = Math.max(0, Math.min(alts.length - 1, Number(q.correctIndex) || 0));
        const skills = Array.isArray(q.skills)
          ? q.skills.map(String).filter((s) => VALID_SKILLS.has(s))
          : [];
        const statement = String(q.statement || '');
        const computedWords = statement.trim().split(/\s+/).filter(Boolean).length;

        return {
          id: `gen_${now}_${idx}`,
          nucleus: nuc,
          discipline: String(q.discipline || 'Conhecimentos Específicos'),
          subject: String(q.subject || 'Operação de Dutos e Terminais'),
          subsubject: String(q.subsubject || 'Aplicação Operacional'),
          difficulty,
          modelUsed: String(q.modelUsed || 'Modelo A'),
          mainSkill: String(q.mainSkill || 'Interpretação e diagnóstico técnico'),
          skills: skills.length > 0 ? skills : ['interpretacaoEnunciados', 'diagnosticoOperacional'],
          statement,
          alternatives: alts,
          correctIndex: cIdx,
          technicalJustification: String(q.technicalJustification || ''),
          stepByStepResolution: Array.isArray(q.stepByStepResolution)
            ? q.stepByStepResolution.map(String)
            : [],
          distractorReasons: Array.isArray(q.distractorReasons)
            ? q.distractorReasons.map(String)
            : [],
          centralConcept: String(q.centralConcept || ''),
          relatedConcepts: Array.isArray(q.relatedConcepts) ? q.relatedConcepts.map(String) : [],
          syllabusReference: String(q.syllabusReference || 'Edital Transpetro — Dutos e Terminais'),
          reasoningType: String(q.reasoningType || 'Multietapa contextualizado'),
          approximateWordCount: computedWords || Number(q.approximateWordCount) || 120,
          trapUsed: String(q.trapUsed || ''),
          auditSummary: String(q.auditSummary || 'Auditoria de conteúdo, cálculo e distratores concluída.'),
          createdAt: now + idx,
        };
      });

      res.json({ questions: normalized });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido ao chamar o modelo.';
      const statusCode =
        message.includes('403') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 429
          : message.includes('400') || message.includes('API_KEY_INVALID')
          ? 400
          : 500;
      res.status(statusCode).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
