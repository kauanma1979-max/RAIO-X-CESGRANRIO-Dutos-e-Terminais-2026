import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Gauge, Waves } from 'lucide-react';

export const InteractiveSimulators4to20AndNpsh: React.FC = () => {
  // Simulador 4–20 mA
  const [lrv, setLrv] = useState<number>(200);
  const [urv, setUrv] = useState<number>(1200);
  const [unit, setUnit] = useState<string>('kPa');
  const [currentMa, setCurrentMa] = useState<number>(13.6);

  const span = urv - lrv;
  const fraction = (currentMa - 4) / 16;
  const clampedPct = Math.max(0, Math.min(100, fraction * 100));
  const calculatedPv = lrv + fraction * span;
  const outOfRange = currentMa < 4 || currentMa > 20;

  // Simulador de NPSH
  const [fluidDensity, setFluidDensity] = useState<number>(850); // kg/m³ (ex.: diesel/óleo leve)
  const [surfacePressureKpa, setSurfacePressureKpa] = useState<number>(101.3); // kPa abs
  const [staticHeightM, setStaticHeightM] = useState<number>(3.0); // m (positivo = tanque acima)
  const [vaporPressureKpa, setVaporPressureKpa] = useState<number>(12.0); // kPa abs
  const [suctionLossM, setSuctionLossM] = useState<number>(1.8); // mca
  const [npshrM, setNpshrM] = useState<number>(4.2); // mca

  const g = 9.81;
  const gamma = fluidDensity * g; // N/m³
  const pSupHead = (surfacePressureKpa * 1000) / gamma;
  const pVapHead = (vaporPressureKpa * 1000) / gamma;
  const npshd = pSupHead + staticHeightM - suctionLossM - pVapHead;
  const margin = npshd - npshrM;
  const isCavitating = npshd <= npshrM;
  const isMarginal = !isCavitating && margin < 0.6;

  return (
    <div className="space-y-6">
      {/* Simulador 4-20 mA */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-start gap-2.5">
            <Gauge className="w-5 h-5 text-[#0E4D64] mt-0.5 shrink-0" />
            <div>
              <h2 className="font-display font-bold text-lg text-[#0B192C]">
                Simulador Interativo 4–20 mA (Padrão Q44 / ANSI-ISA)
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Configure a faixa de medição (LRV e URV), informe a corrente elétrica medida no laço e acompanhe a posição do sinal, fórmula e desenvolvimento matemático.
              </p>
            </div>
          </div>
          {outOfRange && (
            <div className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-3 py-1.5 rounded-md">
              Corrente fora da faixa linear (4–20 mA)
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <label className="block space-y-1 text-xs">
                <span className="font-semibold text-slate-700">Faixa Inferior (LRV)</span>
                <input
                  type="number"
                  step="any"
                  value={lrv}
                  onChange={(e) => setLrv(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono text-sm"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="font-semibold text-slate-700">Faixa Superior (URV)</span>
                <input
                  type="number"
                  step="any"
                  value={urv}
                  onChange={(e) => setUrv(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono text-sm"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="font-semibold text-slate-700">Unidade</span>
                <input
                  type="text"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono text-sm"
                />
              </label>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">Corrente medida no laço (mA)</span>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="24"
                  value={currentMa}
                  onChange={(e) => setCurrentMa(Number(e.target.value))}
                  className="w-24 px-2.5 py-1 border border-slate-300 rounded font-mono font-bold text-right text-[#0E4D64]"
                />
              </div>
              <input
                type="range"
                min="4"
                max="20"
                step="0.2"
                value={Math.max(4, Math.min(20, currentMa))}
                onChange={(e) => setCurrentMa(Number(e.target.value))}
                className="w-full accent-[#0E4D64]"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500">
                <span>4 mA (0% = {lrv} {unit})</span>
                <span>12 mA (50%)</span>
                <span>20 mA (100% = {urv} {unit})</span>
              </div>
            </div>

            {/* Visual Span Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium text-slate-700">
                <span>Posição do sinal na faixa de medição</span>
                <span className="font-mono font-semibold text-[#0E4D64] tabular-nums">
                  {(fraction * 100).toFixed(1)}% do Span
                </span>
              </div>
              <div className="h-4 bg-slate-100 border border-slate-200 rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-[#0E4D64] transition-all"
                  style={{ width: `${clampedPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="bg-[#0B192C] text-white rounded-xl p-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-300">Variável de Processo Calculada (PV)</div>
                <div className="text-[11px] text-sky-300 font-mono mt-0.5">
                  Span = {urv} − ({lrv}) = {span} {unit}
                </div>
              </div>
              <div className="font-mono text-2xl font-bold text-sky-300 tabular-nums">
                {calculatedPv.toFixed(2)} {unit}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
              <div className="font-mono font-semibold text-[#0E4D64]">FÓRMULA E DESENVOLVIMENTO</div>
              <div className="font-mono bg-white border border-slate-200 rounded p-2 text-slate-900">
                PV = LRV + [(I − 4) / 16] × (URV − LRV)
              </div>
              <ol className="space-y-1 text-slate-700 font-mono">
                <li>1. Fração da faixa = ({currentMa.toFixed(2)} − 4) / (20 − 4) = {(currentMa - 4).toFixed(2)} / 16 = {fraction.toFixed(4)}</li>
                <li>2. Acréscimo sobre LRV = {fraction.toFixed(4)} × ({urv} − {lrv}) = {(fraction * span).toFixed(2)} {unit}</li>
                <li>3. PV = {lrv} + {(fraction * span).toFixed(2)} = <strong>{calculatedPv.toFixed(2)} {unit}</strong></li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Simulador de NPSH */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-start gap-2.5">
            <Waves className="w-5 h-5 text-[#0E4D64] mt-0.5 shrink-0" />
            <div>
              <h2 className="font-display font-bold text-lg text-[#0B192C]">
                Simulador Físico de NPSH Disponível e Cavitação (Padrão Q60)
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Explore rigorosamente como pressão na superfície, altura estática de sucção, pressão de vapor e perda de carga determinam o NPSHd em metros de coluna de fluido.
              </p>
            </div>
          </div>

          <div
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md border ${
              isCavitating
                ? 'bg-red-50 text-red-800 border-red-200'
                : isMarginal
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-emerald-50 text-emerald-800 border-emerald-200'
            }`}
          >
            {isCavitating ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
            <span>
              {isCavitating
                ? 'CAVITAÇÃO ATIVA (NPSHd ≤ NPSHr)'
                : isMarginal
                ? 'MARGEM CRÍTICA (< 0,6 m)'
                : 'OPERAÇÃO SEGURA (NPSHd > NPSHr)'}
            </span>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700 leading-relaxed">
          <strong>Hipóteses físicas e unidades adotadas:</strong> Escoamento incompressível em regime permanente com g = 9,81 m/s² e peso específico γ = ρ · g. Todas as pressões são informadas em <strong>kPa absolutos</strong> e convertidas em altura de coluna do próprio fluido bombeado (m de produto = 1000 · P[kPa] / (ρ · g)). Altura estática z_s positiva indica tanque acima da linha de centro da bomba (sucção afogada).
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-700">Pressão na superfície (P_sup abs)</span>
                <span className="font-mono font-bold text-[#0E4D64]">{surfacePressureKpa.toFixed(1)} kPa</span>
              </div>
              <input
                type="range"
                min="60"
                max="250"
                step="1"
                value={surfacePressureKpa}
                onChange={(e) => setSurfacePressureKpa(Number(e.target.value))}
                className="w-full accent-[#0E4D64]"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-700">Altura estática de sucção (z_s)</span>
                <span className="font-mono font-bold text-[#0E4D64]">{staticHeightM.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min="-4.0"
                max="8.0"
                step="0.5"
                value={staticHeightM}
                onChange={(e) => setStaticHeightM(Number(e.target.value))}
                className="w-full accent-[#0E4D64]"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-700">Pressão de vapor do fluido (P_v abs)</span>
                <span className="font-mono font-bold text-amber-700">{vaporPressureKpa.toFixed(1)} kPa</span>
              </div>
              <input
                type="range"
                min="1"
                max="95"
                step="1"
                value={vaporPressureKpa}
                onChange={(e) => setVaporPressureKpa(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-700">Perda na linha de sucção (h_f,suc)</span>
                <span className="font-mono font-bold text-red-700">{suctionLossM.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="10.0"
                step="0.2"
                value={suctionLossM}
                onChange={(e) => setSuctionLossM(Number(e.target.value))}
                className="w-full accent-red-600"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-700">Massa específica do fluido (ρ)</span>
                <span className="font-mono font-bold text-slate-800">{fluidDensity} kg/m³</span>
              </div>
              <input
                type="range"
                min="650"
                max="1200"
                step="25"
                value={fluidDensity}
                onChange={(e) => setFluidDensity(Number(e.target.value))}
                className="w-full accent-slate-700"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-700">NPSH requerido da bomba (NPSHr)</span>
                <span className="font-mono font-bold text-amber-700">{npshrM.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min="1.5"
                max="8.0"
                step="0.1"
                value={npshrM}
                onChange={(e) => setNpshrM(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
            </label>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-[#0B192C] text-white rounded-xl p-3.5">
                <div className="text-[11px] text-slate-300">NPSH Disponível</div>
                <div className="font-mono text-2xl font-bold text-sky-300 tabular-nums mt-1">
                  {npshd.toFixed(2)} m
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                <div className="text-[11px] text-slate-500">NPSH Requerido</div>
                <div className="font-mono text-2xl font-bold text-amber-700 tabular-nums mt-1">
                  {npshrM.toFixed(2)} m
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                <div className="text-[11px] text-slate-500">Margem (Disp − Req)</div>
                <div
                  className={`font-mono text-2xl font-bold tabular-nums mt-1 ${
                    margin > 0 ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {margin > 0 ? `+${margin.toFixed(2)}` : margin.toFixed(2)} m
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
              <div className="font-mono font-semibold text-[#0E4D64]">
                DESENVOLVIMENTO FÍSICO (NPSHd = P_sup/γ + z_s − h_f,suc − P_v/γ)
              </div>
              <div className="font-mono space-y-1 text-slate-800">
                <div>• Carga de pressão na superfície: {pSupHead.toFixed(2)} m</div>
                <div>• Altura estática (z_s): {staticHeightM >= 0 ? `+${staticHeightM.toFixed(2)}` : staticHeightM.toFixed(2)} m</div>
                <div>• Carga de vapor do produto (−P_v/γ): −{pVapHead.toFixed(2)} m</div>
                <div>• Perda de carga na linha de sucção (−h_f,suc): −{suctionLossM.toFixed(2)} m</div>
                <div className="pt-1 border-t border-slate-200 font-bold text-[#0B192C]">
                  Resultado: NPSHd = {npshd.toFixed(2)} m de fluido
                </div>
              </div>
              <p className="text-slate-700 leading-relaxed pt-1">
                {isCavitating
                  ? 'Interpretação operacional: a pressão absoluta na entrada do rotor cai abaixo da pressão de vapor. Ocorrem bolhas de vapor e implosão violenta nas pás (erosão e ruído de pedregulhos). Ação corretiva na causa: desobstruir filtro/válvula na sucção (reduzir h_f,suc), elevar nível z_s ou resfriar o produto (reduzir P_v).'
                  : isMarginal
                  ? 'Interpretação operacional: o NPSHd supera o NPSHr por margem estreita (< 0,6 m). Pequenos aumentos de temperatura ambiente ou obstrução parcial do filtro de sucção levarão a bomba à cavitação.'
                  : 'Interpretação operacional: a pressão disponível na entrada do impelidor garante escoamento monofásico líquido sem vaporização.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
