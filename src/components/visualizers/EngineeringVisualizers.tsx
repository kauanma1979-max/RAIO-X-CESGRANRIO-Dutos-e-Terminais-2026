import React, { useState } from 'react';
import { VisualizerId } from '../../types';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';

/**
 * Simuladores didáticos interativos (Seção 14):
 * - Bomba centrífuga, cavitação e NPSH
 * - Escoamento em dutos e perdas de carga (distribuída vs localizada)
 * - Malha de controle 4-20 mA, modo Manual/Automático e Fail Open / Fail Close
 * - Termodinâmica (Carnot T-S + P-V)
 * - Resistência dos materiais (Tensão na flexão de viga)
 * - Química (Estequiometria com pureza & limitante)
 * - Eletricidade (Corrente ponderada & Força magnética)
 * - SMS (Compatibilidade de resíduos)
 */
export const EngineeringVisualizer: React.FC<{ id: VisualizerId }> = ({ id }) => {
  switch (id) {
    case 'pump_npsh':
      return <PumpNpshVisualizer />;
    case 'pipe_losses':
      return <PipeLossesVisualizer />;
    case 'control_loop':
      return <ControlLoopVisualizer />;
    case 'thermo_carnot':
      return <ThermoCarnotVisualizer />;
    case 'beam_stress':
      return <BeamStressVisualizer />;
    case 'chem_stoich':
      return <ChemStoichVisualizer />;
    case 'electric_em':
      return <ElectricEmVisualizer />;
    case 'sms_compat':
      return <SmsCompatVisualizer />;
  }
};

const PumpNpshVisualizer: React.FC = () => {
  const [tankLevel, setTankLevel] = useState(3.5); // m
  const [suctionLoss, setSuctionLoss] = useState(1.5); // mca
  const [vaporHead, setVaporHead] = useState(1.2); // mca
  const [rpmFactor, setRpmFactor] = useState(1.0); // 0.8 to 1.3

  const patmHead = 10.3;
  const npshd = Number((patmHead + tankLevel - suctionLoss - vaporHead).toFixed(2));
  const npshr = Number((4.5 * rpmFactor * rpmFactor).toFixed(2));
  const isCavitating = npshd <= npshr;
  const margin = Number((npshd - npshr).toFixed(2));

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
        <div>
          <h4 className="font-display font-semibold text-slate-900 text-base">
            Simulador Interativo: Bomba Centrífuga, Cavitação e NPSH
          </h4>
          <p className="text-xs text-slate-500">
            Altere altura do tanque, perda de carga na sucção, temperatura (Pv) e rotação para observar a margem de cavitação.
          </p>
        </div>
        <div
          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md border ${
            isCavitating
              ? 'bg-red-50 text-red-700 border-red-200'
              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
          }`}
        >
          {isCavitating ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
          <span>{isCavitating ? 'CAVITAÇÃO ATIVA (NPSHd ≤ NPSHr)' : 'OPERAÇÃO ESTÁVEL (NPSHd > NPSHr)'}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Interactive Canvas */}
        <div className="lg:col-span-7 bg-[#0B192C] rounded-lg p-4 text-white">
          <svg viewBox="0 0 460 220" className="w-full">
            {/* Tanque */}
            <rect x="24" y="34" width="100" height="145" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
            <rect
              x="26"
              y={177 - tankLevel * 18}
              width="96"
              height={tankLevel * 18}
              fill="#0284C7"
              fillOpacity="0.6"
            />
            <text x="74" y="25" textAnchor="middle" className="text-[10px] fill-slate-300">
              Tanque (zs = +{tankLevel.toFixed(1)} m)
            </text>

            {/* Tubulação de sucção */}
            <path d="M 124 162 L 260 162" stroke="#94A3B8" strokeWidth="14" fill="none" />
            <path
              d="M 124 162 L 260 162"
              stroke={isCavitating ? '#EF4444' : '#38BDF8'}
              strokeWidth="8"
              strokeDasharray="10 6"
              fill="none"
            />

            {/* Válvula / Filtro na sucção (representa perda de carga) */}
            <rect
              x="175"
              y="148"
              width="28"
              height="28"
              rx="3"
              fill={suctionLoss > 5 ? '#DC2626' : '#0E4D64'}
              stroke="#E2E8F0"
              strokeWidth="1.5"
            />
            <text x="189" y="192" textAnchor="middle" className="text-[10px] fill-slate-300">
              hf sucção: {suctionLoss.toFixed(1)} m
            </text>

            {/* Bomba centrífuga (Voluta + Rotor) */}
            <circle cx="295" cy="152" r="36" fill="#1E293B" stroke={isCavitating ? '#EF4444' : '#38BDF8'} strokeWidth="3" />
            <circle cx="295" cy="152" r="18" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5 4" />
            <circle cx="295" cy="152" r="5" fill="#F8FAFC" />

            {/* Bolhas de cavitação se NPSHd <= NPSHr */}
            {isCavitating && (
              <g>
                <circle cx="272" cy="156" r="3" fill="#FCA5A5" />
                <circle cx="282" cy="144" r="4" fill="#EF4444" />
                <circle cx="295" cy="138" r="3.5" fill="#FCA5A5" />
                <circle cx="308" cy="147" r="4.5" fill="#EF4444" />
                <circle cx="288" cy="164" r="3" fill="#FCA5A5" />
                <text x="295" y="205" textAnchor="middle" className="text-[10px] fill-red-300 font-semibold">
                  Bolhas implodindo nas pás (ruído de pedregulhos)
                </text>
              </g>
            )}
            {!isCavitating && (
              <text x="295" y="205" textAnchor="middle" className="text-[10px] fill-emerald-300 font-semibold">
                Pressão no rotor &gt; Pv (sem bolhas)
              </text>
            )}

            {/* Descarga */}
            <path d="M 326 135 L 326 42 L 420 42" stroke="#94A3B8" strokeWidth="12" fill="none" />
            <path d="M 326 135 L 326 42 L 420 42" stroke="#38BDF8" strokeWidth="6" fill="none" />
            <text x="380" y="30" textAnchor="middle" className="text-[10px] fill-slate-300">
              Descarga
            </text>

            {/* Barra comparativa NPSHd vs NPSHr */}
            <rect x="360" y="75" width="84" height="105" rx="6" fill="#0F172A" stroke="#334155" />
            <text x="402" y="92" textAnchor="middle" className="text-[9px] fill-slate-300 font-mono">NPSHd × NPSHr</text>
            <rect x="376" y={160 - Math.max(0, Math.min(npshd, 14)) * 4} width="18" height={Math.max(4, Math.min(npshd, 14) * 4)} fill="#38BDF8" />
            <rect x="410" y={160 - Math.max(0, Math.min(npshr, 14)) * 4} width="18" height={Math.max(4, Math.min(npshr, 14) * 4)} fill="#F59E0B" />
            <text x="385" y="173" textAnchor="middle" className="text-[9px] fill-sky-300 font-mono">Disp</text>
            <text x="419" y="173" textAnchor="middle" className="text-[9px] fill-amber-300 font-mono">Req</text>
          </svg>
        </div>

        {/* Sliders */}
        <div className="lg:col-span-5 space-y-4">
          <div className="grid grid-cols-3 gap-2 text-center bg-slate-50 border border-slate-200 rounded-lg p-3">
            <div>
              <div className="text-[11px] text-slate-500">NPSHd</div>
              <div className="font-mono font-semibold text-base text-[#0E4D64] tabular-nums">{npshd} m</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">NPSHr</div>
              <div className="font-mono font-semibold text-base text-amber-700 tabular-nums">{npshr} m</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">Margem</div>
              <div className={`font-mono font-semibold text-base tabular-nums ${margin > 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                {margin > 0 ? `+${margin}` : margin} m
              </div>
            </div>
          </div>

          <label className="block text-xs text-slate-700">
            <div className="flex justify-between mb-1">
              <span>Nível do tanque (zs)</span>
              <span className="font-mono font-semibold">{tankLevel.toFixed(1)} m</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="6.0"
              step="0.5"
              value={tankLevel}
              onChange={(e) => setTankLevel(Number(e.target.value))}
              className="w-full accent-[#0E4D64]"
            />
          </label>

          <label className="block text-xs text-slate-700">
            <div className="flex justify-between mb-1">
              <span>Perda de carga na sucção (hf_suc) — Q60</span>
              <span className="font-mono font-semibold">{suctionLoss.toFixed(1)} mca</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="10.0"
              step="0.5"
              value={suctionLoss}
              onChange={(e) => setSuctionLoss(Number(e.target.value))}
              className="w-full accent-[#DC2626]"
            />
          </label>

          <label className="block text-xs text-slate-700">
            <div className="flex justify-between mb-1">
              <span>Pressão de vapor do produto (Pv/γ)</span>
              <span className="font-mono font-semibold">{vaporHead.toFixed(1)} mca</span>
            </div>
            <input
              type="range"
              min="0.3"
              max="6.0"
              step="0.3"
              value={vaporHead}
              onChange={(e) => setVaporHead(Number(e.target.value))}
              className="w-full accent-amber-600"
            />
          </label>

          <label className="block text-xs text-slate-700">
            <div className="flex justify-between mb-1">
              <span>Fator de rotação do motor (altera NPSHr)</span>
              <span className="font-mono font-semibold">{Math.round(rpmFactor * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.8"
              max="1.4"
              step="0.1"
              value={rpmFactor}
              onChange={(e) => setRpmFactor(Number(e.target.value))}
              className="w-full accent-slate-700"
            />
          </label>
        </div>
      </div>
    </div>
  );
};

const PipeLossesVisualizer: React.FC = () => {
  const [segment, setSegment] = useState<'A' | 'B'>('A');
  const [velocity, setVelocity] = useState(2.2); // m/s

  // Trecho A: L = 120.000 m, D = 0.5 m, f = 0.018, 2 válvulas esfera (K = 0.1)
  // Trecho B: L = 12 m, D = 0.5 m, f = 0.018, válvula controle (K=10) + redução (K=0.5) + 2 curvas 90° (K=1.8)
  const g = 9.81;
  const vHead = (velocity * velocity) / (2 * g);
  const f = 0.018;
  const D = 0.5;
  const length = segment === 'A' ? 120000 : 12;
  const sumK = segment === 'A' ? 0.4 : 12.3;

  const distLoss = f * (length / D) * vHead;
  const localLoss = sumK * vHead;
  const total = distLoss + localLoss;
  const distPct = total > 0 ? (distLoss / total) * 100 : 0;
  const localPct = total > 0 ? (localLoss / total) * 100 : 0;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
        <div>
          <h4 className="font-display font-semibold text-slate-900 text-base">
            Simulador Q58: Perda de Carga Distribuída × Localizada
          </h4>
          <p className="text-xs text-slate-500">
            Compare o Trecho A (oleoduto enterrado de 120 km) com o Trecho B (manifold de recebimento com acessórios).
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            onClick={() => setSegment('A')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              segment === 'A' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Trecho A (Oleoduto 120 km)
          </button>
          <button
            onClick={() => setSegment('B')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              segment === 'B' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Trecho B (Manifold 12 m)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 bg-[#0B192C] rounded-lg p-4 text-white">
          <svg viewBox="0 0 460 175" className="w-full">
            {segment === 'A' ? (
              <>
                <text x="16" y="24" className="text-[11px] fill-sky-300 font-semibold">
                  Trecho A: 120 km retilíneo (L/D = 240.000) · Poucas válvulas espaçadas
                </text>
                <line x1="25" y1="88" x2="435" y2="88" stroke="#38BDF8" strokeWidth="14" />
                <line x1="25" y1="88" x2="435" y2="88" stroke="#0284C7" strokeWidth="6" strokeDasharray="12 8" />
                <rect x="150" y="75" width="14" height="26" fill="#F59E0B" rx="2" />
                <rect x="320" y="75" width="14" height="26" fill="#F59E0B" rx="2" />
                <text x="230" y="130" textAnchor="middle" className="text-[11px] fill-slate-300">
                  Atrito contínuo ao longo da parede interna domina {distPct.toFixed(2)}% da perda
                </text>
              </>
            ) : (
              <>
                <text x="16" y="24" className="text-[11px] fill-amber-300 font-semibold">
                  Trecho B: Manifold curto (12 m) · Válvula controle + Redução + 2 Curvas 90°
                </text>
                <path d="M 30 115 L 155 115 L 155 62 L 295 62 L 295 115 L 425 115" stroke="#38BDF8" strokeWidth="12" fill="none" />
                <circle cx="95" cy="115" r="14" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
                <text x="95" y="145" textAnchor="middle" className="text-[9px] fill-red-300">Válvula Controle</text>
                <polygon points="215,52 245,56 245,68 215,72" fill="#F59E0B" />
                <text x="230" y="44" textAnchor="middle" className="text-[9px] fill-amber-300">Redução</text>
                <text x="155" y="48" textAnchor="middle" className="text-[9px] fill-sky-300">Curva 90°</text>
                <text x="295" y="48" textAnchor="middle" className="text-[9px] fill-sky-300">Curva 90°</text>
                <text x="230" y="164" textAnchor="middle" className="text-[11px] fill-slate-300">
                  Turbulência nas singularidades domina {localPct.toFixed(1)}% da perda
                </text>
              </>
            )}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <label className="block text-xs text-slate-700">
            <div className="flex justify-between mb-1">
              <span>Velocidade de escoamento (v)</span>
              <span className="font-mono font-semibold">{velocity.toFixed(1)} m/s</span>
            </div>
            <input
              type="range"
              min="0.8"
              max="3.5"
              step="0.1"
              value={velocity}
              onChange={(e) => setVelocity(Number(e.target.value))}
              className="w-full accent-[#0E4D64]"
            />
          </label>

          <div className="space-y-2.5 text-xs">
            <div>
              <div className="flex justify-between mb-1 font-medium text-slate-700">
                <span>Perda Distribuída (hf)</span>
                <span className="font-mono tabular-nums">{distLoss.toFixed(2)} mca ({distPct.toFixed(1)}%)</span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#0284C7]" style={{ width: `${distPct}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1 font-medium text-slate-700">
                <span>Perda Localizada (hL)</span>
                <span className="font-mono tabular-nums">{localLoss.toFixed(2)} mca ({localPct.toFixed(1)}%)</span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-600" style={{ width: `${localPct}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ControlLoopVisualizer: React.FC = () => {
  const [currentMa, setCurrentMa] = useState(13.6);
  const [controllerMode, setControllerMode] = useState<'MANUAL' | 'AUTO'>('MANUAL');
  const [airSupply, setAirSupply] = useState(true);
  const [valveType, setValveType] = useState<'FO' | 'FC'>('FO');

  // 4-20 mA -> 200 to 1200 kPa (Q44)
  const frac = (currentMa - 4) / 16;
  const pressureKpa = Math.round(200 + frac * 1000);

  // Valve state when air is cut
  const valvePositionText = airSupply
    ? 'Modulando pelo controlador (ar OK)'
    : valveType === 'FO'
    ? '100% ABERTA pela mola (Fail Open · ar-para-fechar)'
    : '0% FECHADA pela mola (Fail Close · ar-para-abrir)';

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-6">
      <div className="border-b border-slate-100 pb-3">
        <h4 className="font-display font-semibold text-slate-900 text-base">
          Bancada de Instrumentação: Conversor 4–20 mA, Modo Manual/Auto e Falha Segura
        </h4>
        <p className="text-xs text-slate-500">
          Reproduz em tempo real os cenários operacionais das questões Q43, Q44 e Q45 da Prova 14.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 4-20 mA Calibrator (Q44) */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-slate-800">1. Laço 4–20 mA (Q44: 200 a 1.200 kPa)</span>
            <span className="font-mono text-xs text-[#0E4D64] font-semibold tabular-nums">
              {Math.round(frac * 100)}% do Span
            </span>
          </div>
          <label className="block text-xs text-slate-700">
            <div className="flex justify-between mb-1">
              <span>Corrente medida no laço (mA)</span>
              <span className="font-mono font-bold text-[#0E4D64] tabular-nums">{currentMa.toFixed(1)} mA</span>
            </div>
            <input
              type="range"
              min="4.0"
              max="20.0"
              step="0.4"
              value={currentMa}
              onChange={(e) => setCurrentMa(Number(e.target.value))}
              className="w-full accent-[#0E4D64]"
            />
          </label>
          <div className="bg-[#0B192C] text-white rounded-md p-3 flex items-center justify-between">
            <span className="text-xs text-slate-300">Pressão manométrica calculada:</span>
            <span className="font-mono text-lg font-bold text-sky-300 tabular-nums">{pressureKpa} kPa</span>
          </div>
        </div>

        {/* Fail Safe & Manual vs Auto (Q43 / Q45) */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-800">2. Malha LIC-1205 & Válvula Mola-Diafragma</span>
            <div className="flex items-center gap-1 bg-white border border-slate-200 rounded p-0.5">
              <button
                onClick={() => setControllerMode('MANUAL')}
                className={`px-2 py-1 text-[11px] font-semibold rounded ${
                  controllerMode === 'MANUAL' ? 'bg-amber-600 text-white' : 'text-slate-600'
                }`}
              >
                Modo MANUAL
              </button>
              <button
                onClick={() => setControllerMode('AUTO')}
                className={`px-2 py-1 text-[11px] font-semibold rounded ${
                  controllerMode === 'AUTO' ? 'bg-emerald-600 text-white' : 'text-slate-600'
                }`}
              >
                Modo AUTO
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {controllerMode === 'MANUAL'
              ? 'Q43 — Em MANUAL, a abertura da LV-1205 fica travada. Com entrada (320 m³/h) > saída (260 m³/h), o nível do tanque SOBE CONTINUAMENTE.'
              : 'Em AUTOMÁTICO, o LIC-1205 detecta o aumento do nível e fecha progressivamente a LV-1205 para retornar ao setpoint.'}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              onClick={() => setAirSupply((v) => !v)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                airSupply ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              {airSupply ? 'Simular Perda de Ar de Instrumento' : 'Restaurar Ar de Instrumento'}
            </button>
            <button
              onClick={() => setValveType((t) => (t === 'FO' ? 'FC' : 'FO'))}
              className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
            >
              Tipo: {valveType === 'FO' ? 'Fail Open (ATC)' : 'Fail Close (ATO)'}
            </button>
          </div>
          <div
            className={`text-xs font-medium px-3 py-2 rounded border ${
              airSupply
                ? 'bg-white border-slate-200 text-slate-700'
                : valveType === 'FO'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            Estado da válvula FV-3110: {valvePositionText}
          </div>
        </div>
      </div>
    </div>
  );
};

const ThermoCarnotVisualizer: React.FC = () => {
  const [th, setTh] = useState(900);
  const [tc, setTc] = useState(300);

  const validTc = Math.min(tc, th - 50);
  const efficiency = ((1 - validTc / th) * 100).toFixed(1);
  const deltaS = 2.0; // S2 - S1 = 2.0 kJ/K
  const workKj = Math.round((th - validTc) * deltaS);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="border-b border-slate-100 pb-3 mb-4">
        <h4 className="font-display font-semibold text-slate-900 text-base">
          Laboratório Termodinâmico: Diagrama T-S de Carnot (Q57)
        </h4>
        <p className="text-xs text-slate-500">
          Ajuste as temperaturas absolutas Th e Tc para ver como a área do ciclo (trabalho líquido) e o rendimento mudam.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 bg-[#0B192C] rounded-lg p-4">
          <svg viewBox="0 0 340 190" className="w-full">
            <line x1="55" y1="20" x2="55" y2="160" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="55" y1="160" x2="310" y2="160" stroke="#94A3B8" strokeWidth="1.5" />
            {(() => {
              const yTop = 150 - (th / 1200) * 115;
              const yBot = 150 - (validTc / 1200) * 115;
              return (
                <>
                  <rect
                    x="110"
                    y={yTop}
                    width="140"
                    height={Math.max(8, yBot - yTop)}
                    fill="#38BDF8"
                    fillOpacity="0.28"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                  />
                  <text x="50" y={yTop + 4} textAnchor="end" className="text-[10px] font-mono fill-amber-300">
                    {th} K
                  </text>
                  <text x="50" y={yBot + 4} textAnchor="end" className="text-[10px] font-mono fill-sky-300">
                    {validTc} K
                  </text>
                  <text x="180" y={(yTop + yBot) / 2 + 4} textAnchor="middle" className="text-[11px] font-mono fill-white font-semibold">
                    W_liq = {workKj} kJ
                  </text>
                </>
              );
            })()}
            <text x="180" y="178" textAnchor="middle" className="text-[10px] fill-slate-400">
              ΔS = 2,0 kJ/K (S1=1,0 → S2=3,0)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-2 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-3">
            <div>
              <div className="text-xs text-slate-500">Rendimento Máximo (η)</div>
              <div className="font-mono text-2xl font-bold text-[#0E4D64] tabular-nums">{efficiency}%</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Pegadinha Tc/Th</div>
              <div className="font-mono text-lg font-semibold text-red-600 tabular-nums">
                {((validTc / th) * 100).toFixed(1)}% (ERRADO!)
              </div>
            </div>
          </div>

          <label className="block text-xs text-slate-700">
            <div className="flex justify-between mb-1">
              <span>Fonte Quente (Th)</span>
              <span className="font-mono font-semibold">{th} K</span>
            </div>
            <input
              type="range"
              min="500"
              max="1200"
              step="50"
              value={th}
              onChange={(e) => setTh(Number(e.target.value))}
              className="w-full accent-amber-600"
            />
          </label>

          <label className="block text-xs text-slate-700">
            <div className="flex justify-between mb-1">
              <span>Fonte Fria (Tc)</span>
              <span className="font-mono font-semibold">{validTc} K</span>
            </div>
            <input
              type="range"
              min="200"
              max="800"
              step="25"
              value={validTc}
              onChange={(e) => setTc(Number(e.target.value))}
              className="w-full accent-[#0284C7]"
            />
          </label>
        </div>
      </div>
    </div>
  );
};

const BeamStressVisualizer: React.FC = () => {
  const [loadDown, setLoadDown] = useState(true);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
        <div>
          <h4 className="font-display font-semibold text-slate-900 text-base">
            Visualizador Q41: Tensões na Seção Transversal sob Flexão
          </h4>
          <p className="text-xs text-slate-500">
            Observe por que a fibra superior sofre compressão máxima e tensão cisalhante nula.
          </p>
        </div>
        <button
          onClick={() => setLoadDown((v) => !v)}
          className="px-3 py-1.5 text-xs font-semibold bg-[#0E4D64] text-white rounded-md hover:bg-[#0B3B4E] transition-colors flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Inverter Sentido da Força ({loadDown ? 'Para Baixo -y' : 'Para Cima +y'})
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 320 155" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2">
          {/* Viga curvada */}
          <path
            d={loadDown ? 'M 35 62 Q 160 95 285 62' : 'M 35 82 Q 160 49 285 82'}
            fill="none"
            stroke="#0B192C"
            strokeWidth="16"
          />
          {/* Apoios */}
          <polygon points="35,90 25,110 45,110" fill="#475569" />
          <polygon points="285,90 275,110 295,110" fill="#475569" />
          {/* Seta de carga */}
          <line
            x1="160"
            y1={loadDown ? 18 : 132}
            x2="160"
            y2={loadDown ? 58 : 88}
            stroke="#DC2626"
            strokeWidth="3"
          />
          <text x="160" y={loadDown ? 14 : 146} textAnchor="middle" className="text-[11px] font-bold fill-red-700">
            Força F ({loadDown ? '-y' : '+y'})
          </text>
          <text x="160" y={loadDown ? 128 : 26} textAnchor="middle" className="text-[10px] fill-slate-700">
            Fibra superior: {loadDown ? 'COMPRESSÃO (encurta)' : 'TRAÇÃO (alonga)'}
          </text>
        </svg>

        <div className="space-y-2 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-4">
          <div className="font-semibold text-slate-900">Perfil na Seção Transversal:</div>
          <p>
            • <strong>Fibra Extrema Superior:</strong>{' '}
            {loadDown ? 'Tensão Normal de Compressão máxima' : 'Tensão Normal de Tração máxima'};{' '}
            <strong>Cisalhamento τ = 0</strong> (pois Q = 0 na borda livre).
          </p>
          <p>
            • <strong>Linha Neutra (centro):</strong> Tensão Normal σ = 0; Cisalhamento τ é máximo.
          </p>
          <p>
            • <strong>Fibra Extrema Inferior:</strong>{' '}
            {loadDown ? 'Tensão Normal de Tração máxima' : 'Tensão Normal de Compressão máxima'}; Cisalhamento τ = 0.
          </p>
        </div>
      </div>
    </div>
  );
};

const ChemStoichVisualizer: React.FC = () => {
  const [purity, setPurity] = useState(90);
  const acidMass = 490;
  const pureBaseNeeded = (acidMass / 98) * 2 * 84; // 840 g
  const commercialNeeded = pureBaseNeeded / (purity / 100);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="border-b border-slate-100 pb-3 mb-4">
        <h4 className="font-display font-semibold text-slate-900 text-base">
          Simulador Q22: Neutralização de Vazamento com Pureza Comercial
        </h4>
        <p className="text-xs text-slate-500">
          2 NaHCO₃(s) + H₂SO₄(aq) → Na₂SO₄ + 2 CO₂ + 2 H₂O (490 g de H₂SO₄ puro derramado).
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <label className="block text-xs text-slate-700">
          <div className="flex justify-between mb-1">
            <span>Pureza do NaHCO₃ comercial (% m/m)</span>
            <span className="font-mono font-bold text-[#0E4D64]">{purity}%</span>
          </div>
          <input
            type="range"
            min="50"
            max="100"
            step="5"
            value={purity}
            onChange={(e) => setPurity(Number(e.target.value))}
            className="w-full accent-[#0E4D64]"
          />
          <p className="mt-2 text-slate-500">
            Quanto menor a pureza do produto comercial, MAIOR a massa total necessária para entregar 840 g puros de NaHCO₃.
          </p>
        </label>
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
            <div className="text-[11px] text-slate-500">NaHCO₃ Puro</div>
            <div className="font-mono text-lg font-bold text-slate-800">{pureBaseNeeded} g</div>
          </div>
          <div className="bg-[#0B192C] text-white rounded-lg p-3">
            <div className="text-[11px] text-slate-300">Comercial Necessário</div>
            <div className="font-mono text-lg font-bold text-emerald-300">{commercialNeeded.toFixed(0)} g</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ElectricEmVisualizer: React.FC = () => {
  const [bRatio, setBRatio] = useState(0.6); // 0.3 to 1.0 of adjacent field
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="border-b border-slate-100 pb-3 mb-4">
        <h4 className="font-display font-semibold text-slate-900 text-base">
          Simulador Q55: Força Magnética × Intensidade do Campo (AMAS)
        </h4>
        <p className="text-xs text-slate-500">
          Com carga q e velocidade v⊥B constantes, o módulo da força magnética F = |q|·v·B é diretamente proporcional a B.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <label className="block text-xs text-slate-700">
          <div className="flex justify-between mb-1">
            <span>Campo na AMAS em relação à área adjacente</span>
            <span className="font-mono font-bold text-indigo-700">{Math.round(bRatio * 100)}% de B</span>
          </div>
          <input
            type="range"
            min="0.3"
            max="1.0"
            step="0.1"
            value={bRatio}
            onChange={(e) => setBRatio(Number(e.target.value))}
            className="w-full accent-indigo-700"
          />
        </label>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span>Força na área adjacente (100% B)</span>
            <span className="font-mono font-semibold">100% F₀</span>
          </div>
          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-700 w-full" />
          </div>
          <div className="flex justify-between">
            <span>Força na AMAS ({Math.round(bRatio * 100)}% B)</span>
            <span className="font-mono font-semibold">{Math.round(bRatio * 100)}% F₀ (Menor)</span>
          </div>
          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-sky-500" style={{ width: `${bRatio * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const SmsCompatVisualizer: React.FC = () => {
  const [pair, setPair] = useState<'ok' | 'danger'>('danger');
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
        <div>
          <h4 className="font-display font-semibold text-slate-900 text-base">
            Matriz de Segregação Segura de Resíduos (Q53)
          </h4>
          <p className="text-xs text-slate-500">
            Avalie características e compatibilidade química antes do armazenamento temporário.
          </p>
        </div>
        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setPair('danger')}
            className={`px-3 py-1 text-xs font-medium rounded-md ${
              pair === 'danger' ? 'bg-white text-red-700 shadow-sm' : 'text-slate-600'
            }`}
          >
            Resíduos Incompatíveis
          </button>
          <button
            onClick={() => setPair('ok')}
            className={`px-3 py-1 text-xs font-medium rounded-md ${
              pair === 'ok' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'
            }`}
          >
            Segregação Segura
          </button>
        </div>
      </div>
      <div
        className={`p-4 rounded-lg border text-xs leading-relaxed ${
          pair === 'danger'
            ? 'bg-red-50 border-red-200 text-red-900'
            : 'bg-emerald-50 border-emerald-200 text-emerald-900'
        }`}
      >
        {pair === 'danger'
          ? 'RISCO DE INCOMPATIBILIDADE: Armazenar ácido sulfúrico residual junto a bases fortes concentradas, sulfetos ou solventes inflamáveis gera calor intenso, liberação de gases tóxicos (ex.: H₂S) ou risco de incêndio.'
          : 'SEGREGAÇÃO CONFORME (Q53): Separação prévia por características (corrosivo, inflamável, tóxico, inerte) e compatibilidade química em tambores rotulados e bacias de contenção dedicadas.'}
      </div>
    </div>
  );
};
