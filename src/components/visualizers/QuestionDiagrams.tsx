import React from 'react';
import { OfficialQuestion2026 } from '../../types';

/**
 * Renderiza diagramas técnicos fiéis às figuras das questões Q34, Q35, Q38, Q39, Q40/Q41, Q57 e Q59 da Prova 14 (2026.3).
 */
export const QuestionDiagram: React.FC<{ type?: OfficialQuestion2026['visualType'] }> = ({ type }) => {
  if (!type || type === 'none') return null;

  if (type === 'roldanas') {
    return (
      <svg viewBox="0 0 360 190" className="w-full max-w-md mx-auto bg-white border border-slate-200 rounded-lg p-2">
        <text x="14" y="20" className="text-[11px] font-semibold fill-slate-700">Esquema Q34 — Tambor + Roldanas</text>
        {/* Suporte superior */}
        <line x1="20" y1="32" x2="155" y2="32" stroke="#334155" strokeWidth="3" />
        <line x1="40" y1="32" x2="40" y2="105" stroke="#0F172A" strokeWidth="2" />
        {/* Roldana móvel */}
        <circle cx="65" cy="105" r="25" fill="#E2E8F0" stroke="#0E4D64" strokeWidth="2.5" />
        <circle cx="65" cy="105" r="4" fill="#0E4D64" />
        <text x="12" y="138" className="text-[10px] fill-slate-600">R_móvel = 25 cm</text>
        {/* Carga P */}
        <line x1="65" y1="105" x2="65" y2="142" stroke="#334155" strokeWidth="2" />
        <rect x="45" y="142" width="40" height="30" rx="3" fill="#0B192C" />
        <text x="65" y="161" textAnchor="middle" className="text-[12px] font-bold fill-white">P</text>
        {/* Cabo subindo até roldana fixa */}
        <line x1="90" y1="105" x2="90" y2="55" stroke="#0F172A" strokeWidth="2" />
        <circle cx="105" cy="55" r="15" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
        <circle cx="105" cy="55" r="3" fill="#334155" />
        <text x="105" y="25" textAnchor="middle" className="text-[10px] fill-slate-600">Roldana fixa</text>
        {/* Cabo até tambor */}
        <line x1="105" y1="40" x2="255" y2="40" stroke="#0F172A" strokeWidth="2" />
        {/* Tambor */}
        <circle cx="255" cy="65" r="25" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
        <circle cx="255" cy="65" r="5" fill="#0284C7" />
        <path d="M 278 46 A 28 28 0 0 1 280 82" fill="none" stroke="#DC2626" strokeWidth="2" markerEnd="url(#arrowRed)" />
        <text x="255" y="110" textAnchor="middle" className="text-[10px] font-semibold fill-[#0284C7]">Tambor (r = 20 cm)</text>
        <text x="255" y="125" textAnchor="middle" className="text-[10px] font-semibold fill-red-700">ω = 10 rad/s</text>
        <defs>
          <marker id="arrowRed" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#DC2626" />
          </marker>
        </defs>
      </svg>
    );
  }

  if (type === 'pistao') {
    return (
      <svg viewBox="0 0 340 165" className="w-full max-w-md mx-auto bg-white border border-slate-200 rounded-lg p-2">
        <text x="14" y="18" className="text-[11px] font-semibold fill-slate-700">Esquema Q35 — Sistema Hidráulico</text>
        <rect x="110" y="30" width="80" height="34" rx="2" fill="#475569" />
        <text x="150" y="51" textAnchor="middle" className="text-[11px] font-bold fill-white">Carga P = 2000 N</text>
        <rect x="143" y="64" width="14" height="34" fill="#94A3B8" />
        <rect x="115" y="96" width="70" height="10" fill="#0B192C" />
        <rect x="110" y="90" width="80" height="50" fill="none" stroke="#334155" strokeWidth="2" />
        <rect x="112" y="106" width="76" height="32" fill="#0284C7" fillOpacity="0.25" />
        <line x1="190" y1="125" x2="290" y2="125" stroke="#0284C7" strokeWidth="6" />
        <text x="240" y="114" textAnchor="middle" className="text-[10px] fill-[#0E4D64] font-semibold">Linha hidráulica</text>
        <text x="150" y="154" textAnchor="middle" className="text-[10px] fill-slate-600">Área do pistão A = 100 cm²</text>
      </svg>
    );
  }

  if (type === 'rampa') {
    return (
      <svg viewBox="0 0 340 160" className="w-full max-w-md mx-auto bg-white border border-slate-200 rounded-lg p-2">
        <text x="14" y="18" className="text-[11px] font-semibold fill-slate-700">Esquema Q38 — Plano Inclinado 30°</text>
        <line x1="40" y1="138" x2="300" y2="138" stroke="#334155" strokeWidth="2" />
        <line x1="40" y1="138" x2="260" y2="38" stroke="#334155" strokeWidth="2.5" />
        <g transform="translate(130, 82) rotate(-24.5)">
          <rect x="-28" y="-22" width="56" height="22" rx="3" fill="#0E4D64" />
          <text x="0" y="-8" textAnchor="middle" className="text-[10px] fill-white font-semibold">100 kg</text>
          <line x1="28" y1="-11" x2="88" y2="-11" stroke="#DC2626" strokeWidth="2.5" />
          <text x="58" y="-17" textAnchor="middle" className="text-[10px] fill-red-700 font-bold">F = 700 N</text>
        </g>
        <text x="92" y="130" className="text-[11px] font-semibold fill-slate-700">30°</text>
      </svg>
    );
  }

  if (type === 'cabos') {
    return (
      <svg viewBox="0 0 300 165" className="w-full max-w-sm mx-auto bg-white border border-slate-200 rounded-lg p-2">
        <text x="14" y="18" className="text-[11px] font-semibold fill-slate-700">Esquema Q39 — Cabos a 90°</text>
        <line x1="150" y1="90" x2="90" y2="36" stroke="#0E4D64" strokeWidth="2.5" />
        <line x1="150" y1="90" x2="215" y2="42" stroke="#0284C7" strokeWidth="2.5" />
        <path d="M 135 76 A 18 18 0 0 1 165 78" fill="none" stroke="#334155" strokeWidth="1.5" />
        <text x="150" y="65" textAnchor="middle" className="text-[10px] font-semibold fill-slate-700">90°</text>
        <text x="72" y="34" className="text-[11px] font-bold fill-[#0E4D64]">F2 = 400 N</text>
        <text x="195" y="36" className="text-[11px] font-bold fill-[#0284C7]">F1 = 300 N</text>
        <line x1="150" y1="90" x2="150" y2="115" stroke="#334155" strokeWidth="2" />
        <rect x="128" y="115" width="44" height="32" rx="3" fill="#0B192C" />
        <text x="150" y="135" textAnchor="middle" className="text-[12px] font-bold fill-white">P</text>
      </svg>
    );
  }

  if (type === 'viga') {
    return (
      <svg viewBox="0 0 340 165" className="w-full max-w-md mx-auto bg-white border border-slate-200 rounded-lg p-2">
        <text x="14" y="18" className="text-[11px] font-semibold fill-slate-700">Esquema Q40/Q41 — Peça Prismática (1 cm × 1 cm, L = 1 m)</text>
        <line x1="170" y1="30" x2="170" y2="145" stroke="#94A3B8" strokeDasharray="3 3" />
        <rect x="65" y="72" width="210" height="26" fill="#CBD5E1" stroke="#334155" strokeWidth="1.8" />
        <rect x="165" y="72" width="10" height="26" fill="#0E4D64" fillOpacity="0.35" stroke="#0E4D64" />
        <text x="170" y="128" textAnchor="middle" className="text-[10px] fill-[#0E4D64] font-semibold">Seção Transversal Média (1,0 cm × 1,0 cm)</text>
        <line x1="65" y1="85" x2="30" y2="85" stroke="#DC2626" strokeWidth="2" />
        <line x1="275" y1="85" x2="310" y2="85" stroke="#DC2626" strokeWidth="2" />
        <text x="28" y="76" className="text-[10px] fill-red-700 font-semibold">F (axial Q40)</text>
        <line x1="170" y1="38" x2="170" y2="68" stroke="#D97706" strokeWidth="2.5" />
        <text x="180" y="48" className="text-[10px] fill-amber-700 font-semibold">F (-y Q41)</text>
      </svg>
    );
  }

  if (type === 'carnot') {
    return (
      <svg viewBox="0 0 340 185" className="w-full max-w-md mx-auto bg-white border border-slate-200 rounded-lg p-2">
        <text x="14" y="18" className="text-[11px] font-semibold fill-slate-700">Diagrama T-S Q57 — Ciclo de Carnot</text>
        <line x1="68" y1="30" x2="68" y2="152" stroke="#334155" strokeWidth="1.5" />
        <line x1="68" y1="152" x2="310" y2="152" stroke="#334155" strokeWidth="1.5" />
        <rect x="125" y="48" width="130" height="72" fill="#0E4D64" fillOpacity="0.16" stroke="#0E4D64" strokeWidth="2.5" />
        <text x="115" y="44" className="text-[10px] font-bold fill-slate-800">1</text>
        <text x="260" y="44" className="text-[10px] font-bold fill-slate-800">2</text>
        <text x="260" y="132" className="text-[10px] font-bold fill-slate-800">3</text>
        <text x="115" y="132" className="text-[10px] font-bold fill-slate-800">4</text>
        <text x="62" y="52" textAnchor="end" className="text-[10px] font-mono fill-red-700">Th = 900 K</text>
        <text x="62" y="124" textAnchor="end" className="text-[10px] font-mono fill-[#0284C7]">Tc = 300 K</text>
        <text x="125" y="166" textAnchor="middle" className="text-[10px] font-mono fill-slate-600">S1 = 1,0</text>
        <text x="255" y="166" textAnchor="middle" className="text-[10px] font-mono fill-slate-600">S2 = 3,0</text>
        <text x="190" y="179" textAnchor="middle" className="text-[10px] fill-slate-500">Entropia S (kJ/K)</text>
      </svg>
    );
  }

  if (type === 'pv') {
    return (
      <svg viewBox="0 0 340 185" className="w-full max-w-md mx-auto bg-white border border-slate-200 rounded-lg p-2">
        <text x="14" y="18" className="text-[11px] font-semibold fill-slate-700">Diagrama P-V Q59 — Compressão de N2</text>
        <line x1="65" y1="30" x2="65" y2="150" stroke="#334155" strokeWidth="1.5" />
        <line x1="65" y1="150" x2="310" y2="150" stroke="#334155" strokeWidth="1.5" />
        <line x1="165" y1="48" x2="245" y2="114" stroke="#0E4D64" strokeWidth="3" />
        <circle cx="245" cy="114" r="4.5" fill="#0284C7" />
        <circle cx="165" cy="48" r="4.5" fill="#DC2626" />
        <line x1="65" y1="48" x2="165" y2="48" stroke="#94A3B8" strokeDasharray="3 3" />
        <line x1="65" y1="114" x2="245" y2="114" stroke="#94A3B8" strokeDasharray="3 3" />
        <line x1="165" y1="48" x2="165" y2="150" stroke="#94A3B8" strokeDasharray="3 3" />
        <line x1="245" y1="114" x2="245" y2="150" stroke="#94A3B8" strokeDasharray="3 3" />
        <text x="60" y="52" textAnchor="end" className="text-[10px] font-mono fill-red-700">P2 = 500</text>
        <text x="60" y="118" textAnchor="end" className="text-[10px] font-mono fill-[#0284C7]">P1 = 200</text>
        <text x="165" y="164" textAnchor="middle" className="text-[10px] font-mono fill-slate-700">V2 = 20 L</text>
        <text x="245" y="164" textAnchor="middle" className="text-[10px] font-mono fill-slate-700">V1 = 30 L</text>
        <text x="256" y="116" className="text-[10px] font-bold fill-slate-800">1 (Inicial)</text>
        <text x="155" y="42" textAnchor="end" className="text-[10px] font-bold fill-slate-800">2 (Final)</text>
      </svg>
    );
  }

  return null;
};
