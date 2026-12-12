import React, { useState } from 'react';
import { OFFICIAL_QUESTIONS_2026 } from '../../data/questions2026';
import { NUCLEI_META, SYLLABUS_TOPICS } from '../../data/nucleiAndSyllabus';
import { TabId } from '../../types';
import { ArrowRight, BookOpen, Compass, Info } from 'lucide-react';

interface Props {
  onNavigate: (tab: TabId) => void;
}

export const OverviewTab: React.FC<Props> = ({ onNavigate }) => {
  const [chartView, setChartView] = useState<'grupos' | 'perfil' | 'competencias' | 'teoria_pratica' | 'comparacao'>('grupos');

  // Fato documental exato extraído das 40 questões da Prova 14 (2026.3)
  const total2026 = OFFICIAL_QUESTIONS_2026.length; // 40
  const profileCounts = {
    direta: OFFICIAL_QUESTIONS_2026.filter((q) => q.cognitiveProfile === 'direta').length,
    contextualizada: OFFICIAL_QUESTIONS_2026.filter((q) => q.cognitiveProfile === 'contextualizada').length,
    integrada: OFFICIAL_QUESTIONS_2026.filter((q) => q.cognitiveProfile === 'integrada').length,
  };

  const fiveQuestions = [
    {
      q: '1. O que a banca cobrava em 2023?',
      tag: 'Interpretação pedagógica',
      a: 'Na referência comparativa da Prova 2 (2023.1), predominavam enunciados mais curtos e delimitados, focados em reconhecer conceitos, identificar equipamentos (como bomba volumétrica rotativa) e aplicar fórmulas diretas.',
    },
    {
      q: '2. O que passou a exigir em 2026?',
      tag: 'Fato documental (Prova 14)',
      a: 'Na Prova 14 (2026.3), observa-se forte contextualização operacional em dutos e terminais: TAG ANSI/ISA-5.1, tanque em modo manual (Q43), válvula Fail Open (Q45), separação BPCS×SIS (Q46), perdas em oleoduto×manifold (Q58) e cavitação/NPSHd (Q60).',
    },
    {
      q: '3. Quais conteúdos permaneceram iguais?',
      tag: 'Fato documental',
      a: 'A base científica continua sendo a mesma: os 38 tópicos estruturantes de Química, Mecânica, Fluidos, Instrumentação, Termodinâmica, Eletricidade, Equipamentos e SMS. Questões diretas seguem presentes (ex.: Q27, Q35, Q37, Q47, Q50, Q52).',
    },
    {
      q: '4. Como transformou conteúdos tradicionais em situações-problema?',
      tag: 'Interpretação pedagógica',
      a: 'Inseriu os conceitos dentro de ocorrências reais (vazamento de ácido Q22, limpeza com NaOH Q24, leitura de laço 4–20 mA Q44, ensaio P-V de nitrogênio Q59), adicionando dados distratores e alternativas tecnicamente plausíveis.',
    },
    {
      q: '5. Como estudar para o padrão 2026?',
      tag: 'Recomendação de estudo',
      a: 'Dominar o fundamento teórico (padrão 2023) e evoluir para leitura de fluxogramas, seleção de dados relevantes, análise de falha segura e resolução em múltiplas etapas usando a Biblioteca, o Laboratório e o Simulador.',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero / Editorial Overview Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            <div>
              <div className="text-xs font-medium text-[#0E4D64] tracking-wide mb-2">
                Análise Comparativa Exclusiva de Conhecimentos Específicos · Questões 21 a 60
              </div>
              <h1 className="font-display text-2xl lg:text-3xl font-bold text-[#0B192C] leading-tight">
                Da teoria à aplicação operacional em Dutos e Terminais
              </h1>
              <p className="mt-3 text-sm lg:text-base text-slate-600 leading-relaxed max-w-2xl">
                Esta plataforma analisa a evolução da cobrança da CESGRANRIO entre a{' '}
                <strong className="text-slate-800">Transpetro 2023.1 (Prova 2 · Ênfase 2)</strong> e a{' '}
                <strong className="text-slate-800">Transpetro 2026.3 (Prova 14 · Ênfase 4)</strong>, com todas as 40
                questões específicas oficiais de 2026.3 auditadas questão a questão.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onNavigate('comparison')}
                className="px-4 py-2.5 text-sm font-semibold bg-[#0B192C] text-white rounded-lg hover:bg-[#0E4D64] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                Explorar Comparativo 2023 × 2026
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('lab')}
                className="px-4 py-2.5 text-sm font-semibold bg-white text-[#0B192C] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Compass className="w-4 h-4 text-[#0E4D64]" />
                Desmontar Questões no Laboratório
              </button>
            </div>
          </div>

          {/* Quadro O QUE VOCÊ PRECISA ENTENDER */}
          <div className="lg:col-span-5 bg-[#0B192C] text-white rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold text-sky-300 uppercase tracking-wider mb-2">
                O que você precisa entender
              </div>
              <p className="text-base lg:text-lg font-display font-semibold leading-snug text-white">
                A principal mudança observada não foi uma ampliação radical do edital, mas uma transformação na maneira de cobrar os conhecimentos.
              </p>
              <p className="mt-3 text-xs text-slate-300 leading-relaxed">
                Não se trata de uma regra absoluta — existem questões diretas em ambas as provas. Contudo, em 2026.3, parte relevante das questões exige interpretar cenários industriais, filtrar dados relevantes e tomar decisões operacionais corretas.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-700/70 flex items-center justify-between text-xs text-slate-300">
              <span>Fato documental + Interpretação pedagógica</span>
              <button
                onClick={() => onNavigate('library')}
                className="text-sky-300 hover:text-white font-semibold inline-flex items-center gap-1"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Ir para Biblioteca
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Indicadores Principais (5 KPIs em linha cheia) */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
          { label: 'Provas Analisadas', value: '2', sub: '2023.1 (P2) e 2026.3 (P14)' },
          { label: 'Questões Específicas', value: '80', sub: 'Escopo comparativo (Q21–Q60)' },
          { label: 'Questões em 2023.1', value: '40', sub: 'Referência comparativa base' },
          { label: 'Questões em 2026.3', value: `${total2026}`, sub: '100% auditadas no acervo' },
          { label: 'Tópicos Programáticos', value: `${SYLLABUS_TOPICS.length}`, sub: 'Mapeados por edital e núcleo' },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500 font-medium">{kpi.label}</div>
            <div className="mt-1 font-display text-2xl font-bold text-[#0B192C] tabular-nums">{kpi.value}</div>
            <div className="mt-1 text-[11px] text-slate-500">{kpi.sub}</div>
          </div>
        ))}
      </section>

      {/* Síntese Visual 2023 vs 2026 */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-lg font-bold text-[#0B192C]">Padrão Observado em 2023</h2>
            <span className="text-xs text-slate-500">Prova 2 · Ênfase 2</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed mb-4">
            Reconhecer conceitos, identificar fórmulas, interpretar informações e resolver cálculos mais delimitados.
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
            <div>• Enunciados mais enxutos e objetivos</div>
            <div>• Identificação direta de equipamentos</div>
            <div>• Cálculos em 1 ou 2 passos</div>
            <div>• Menor densidade de dados distratores</div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-lg font-bold text-[#0E4D64]">Padrão Observado em 2026</h2>
            <span className="text-xs text-slate-500">Prova 14 · Ênfase 4 (Q21–Q60)</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed mb-4">
            Interpretar situações industriais, selecionar informações relevantes, compreender condições operacionais, combinar conhecimentos e tomar decisões técnicas.
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs text-slate-600 bg-sky-50/50 border border-sky-200/70 rounded-lg p-3.5">
            <div>• Cenários de terminais e dutos reais</div>
            <div>• Diagnóstico de falhas e segurança (SIS)</div>
            <div>• Integração entre disciplinas</div>
            <div>• Alternativas plausíveis para quem só decora</div>
          </div>
        </div>
      </section>

      {/* Painel de Gráficos Interativos (A a E) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-100">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B192C]">
              Painel Analítico Interativo (A–E)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Dados quantitativos auditados exclusivamente das 40 questões reais de 2026.3 anexadas, sem estatísticas inventadas para 2023.1.
            </p>
          </div>
          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
            {[
              { id: 'grupos', label: 'A. Grandes Grupos (2026)' },
              { id: 'comparacao', label: 'B. Comparação 2023 × 2026' },
              { id: 'perfil', label: 'C. Forma de Cobrança' },
              { id: 'teoria_pratica', label: 'D. Teoria × Aplicação' },
              { id: 'competencias', label: 'E. Competências Exigidas' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setChartView(tab.id as typeof chartView)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  chartView === tab.id ? 'bg-white text-[#0B192C] shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {chartView === 'grupos' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
              <Info className="w-4 h-4 text-[#0E4D64] shrink-0" />
              <span>
                <strong>Fato documental (Prova 14 · 2026.3):</strong> Distribuição exata das 40 questões específicas (Q21 a Q60) pelos 8 núcleos temáticos.
              </span>
            </div>
            <div className="space-y-3">
              {NUCLEI_META.map((n) => {
                const count = n.questions2026.length;
                const pct = ((count / total2026) * 100).toFixed(1);
                return (
                  <div key={n.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                    <div className="col-span-12 sm:col-span-4 font-medium text-slate-800 truncate">{n.name}</div>
                    <div className="col-span-9 sm:col-span-6 h-5 bg-slate-100 rounded overflow-hidden">
                      <div
                        className="h-full transition-all duration-300 rounded-r"
                        style={{ width: `${(count / 14) * 100}%`, backgroundColor: n.color }}
                      />
                    </div>
                    <div className="col-span-3 sm:col-span-2 text-right font-mono text-slate-700 tabular-nums">
                      {count} q ({pct}%)
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {chartView === 'comparacao' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-slate-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              <Info className="w-4 h-4 text-amber-700 shrink-0" />
              <span>
                <strong>Fidelidade documental:</strong> Como o caderno completo de 2023.1 não foi anexado neste ambiente, comparamos os padrões qualitativos documentados sem inventar contagens numéricas para 2023.1.
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 pr-4 font-semibold">Núcleo</th>
                    <th className="py-2.5 pr-4 font-semibold">Qtd. 2026.3</th>
                    <th className="py-2.5 pr-4 font-semibold">Foco 2023 (Referência)</th>
                    <th className="py-2.5 font-semibold">Evolução em 2026.3 (Fato Documental)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {NUCLEI_META.map((n) => (
                    <tr key={n.id} className="hover:bg-slate-50/70">
                      <td className="py-2.5 pr-4 font-semibold text-slate-900">{n.shortName}</td>
                      <td className="py-2.5 pr-4 font-mono tabular-nums text-[#0E4D64] font-semibold">
                        {n.questions2026.length} ({n.questions2026.map((q) => `Q${q}`).join(', ')})
                      </td>
                      <td className="py-2.5 pr-4 text-slate-600">{n.summary2023.replace('Referência comparativa: ', '')}</td>
                      <td className="py-2.5 text-slate-700">{n.exampleComparison}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {chartView === 'perfil' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                label: 'Questões Diretas / Conceituais',
                count: profileCounts.direta,
                desc: 'Definições, grandezas SI, cálculos em etapa única (ex.: Q26, Q27, Q28, Q30, Q35, Q36, Q37, Q38, Q39, Q40, Q47, Q50, Q51, Q52, Q54).',
                color: '#64748B',
              },
              {
                label: 'Contextualizadas em Cenário',
                count: profileCounts.contextualizada,
                desc: 'Conceitos inseridos em contexto de duto, terminal, laboratório ou processo (ex.: Q21, Q23, Q24, Q25, Q32, Q33, Q34, Q41, Q42, Q44, Q48, Q49, Q53, Q55, Q56, Q57, Q58).',
                color: '#0284C7',
              },
              {
                label: 'Integradas / Decisão Operacional',
                count: profileCounts.integrada,
                desc: 'Combinam múltiplos passos ou exigem diagnóstico de operação/segurança (Q22, Q29, Q31, Q43, Q45, Q46, Q59, Q60).',
                color: '#0E4D64',
              },
            ].map((item) => (
              <div key={item.label} className="border border-slate-200 rounded-lg p-4 space-y-2">
                <div className="text-xs font-medium text-slate-500">{item.label}</div>
                <div className="font-display text-2xl font-bold tabular-nums" style={{ color: item.color }}>
                  {item.count} questões ({((item.count / total2026) * 100).toFixed(1)}%)
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full"
                    style={{ width: `${(item.count / total2026) * 100}%`, backgroundColor: item.color }}
                  />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        )}

        {chartView === 'teoria_pratica' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
              <h3 className="font-display font-semibold text-slate-900">
                Relação entre Conhecimento Teórico e Aplicação Prática
              </h3>
              <p>
                A auditoria da Prova 14 (2026.3) confirma que <strong>memorizar fórmulas sem compreender o fenômeno é insuficiente</strong>. Mesmo questões de base puramente física (como tensão em viga Q41 ou energia interna Q59) trazem armadilhas conceituais.
              </p>
              <p>
                Simultaneamente, <strong>abandonar os fundamentos básicos é erro fatal</strong>: 15 das 40 questões de 2026.3 ainda dependem de aplicação direta e ágil de leis fundamentais (Ohm, Stevin, Pascal, Carnot, isótopos, algarismos significativos).
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
              {[
                { label: 'Base Teórica Pura (Leis, unidades, definições)', val: '37,5% (15/40)' },
                { label: 'Teoria Aplicada a Cenário Técnico', val: '42,5% (17/40)' },
                { label: 'Diagnóstico Operacional & Integração Multi-Etapas', val: '20,0% (8/40)' },
              ].map((row) => (
                <div key={row.label} className="flex justify-between items-center text-xs py-2 border-b border-slate-200 last:border-0">
                  <span className="font-medium text-slate-800">{row.label}</span>
                  <span className="font-mono font-semibold text-[#0E4D64] tabular-nums">{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {chartView === 'competencias' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                name: 'Leitura Operacional & P&ID',
                examples: 'Q42, Q43, Q45, Q46',
                detail: 'Interpretar TAGs ISA-5.1, modos Manual/Auto, Fail Safe e arquitetura SIS.',
              },
              {
                name: 'Seleção de Dados Relevantes',
                examples: 'Q34, Q40, Q57, Q59',
                detail: 'Descartar raios, entropias ou áreas que servem apenas de distratores.',
              },
              {
                name: 'Integração de Modelos',
                examples: 'Q22, Q29, Q31, Q59',
                detail: 'Combinar pureza/limitante com gases ideais ou diagrama P-V com 1ª Lei.',
              },
              {
                name: 'Diagnóstico de Campo',
                examples: 'Q24, Q32, Q53, Q58, Q60',
                detail: 'Associar sintomas de bomba (cavitação) ou perfil de duto/manifold à ação corretiva.',
              },
            ].map((c) => (
              <div key={c.name} className="border border-slate-200 rounded-lg p-4 space-y-2">
                <div className="text-xs font-mono text-[#0E4D64] font-semibold">{c.examples}</div>
                <div className="font-display font-semibold text-sm text-slate-900">{c.name}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{c.detail}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* As 5 Perguntas Centrais */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-[#0B192C]">
          As 5 Perguntas que Respondem à Evolução da CESGRANRIO
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {fiveQuestions.map((item) => (
            <div key={item.q} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <div className="text-[11px] font-medium text-[#0E4D64]">{item.tag}</div>
              <h3 className="font-display font-semibold text-sm text-slate-900">{item.q}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
