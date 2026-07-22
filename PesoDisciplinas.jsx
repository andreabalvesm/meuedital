import React from "react";
import { PieChart, CheckCircle2, Star, ClipboardCheck, Info } from "lucide-react";

const criticas = [
  {
    nome: "Arquitetura de Desenvolvimento (PDPJ-BR)",
    pts: 37,
    pct: "25%",
    cor: "#8b5cf6",
    barCor: "bg-violet-500",
  },
  {
    nome: "Serviços e Gerenciamento de Redes",
    pts: 35,
    pct: "23.6%",
    cor: "#22c55e",
    barCor: "bg-green-500",
  },
];

const graduais = [
  { num: "03", nome: "Banco de Dados", pts: 13, pct: "8.8%", barCor: "bg-blue-500" },
  { num: "04", nome: "Segurança da Informação", pts: 13, pct: "8.8%", barCor: "bg-orange-400" },
  { num: "05", nome: "DevOps e DevSecOps", pts: 10, pct: "6.8%", barCor: "bg-rose-400" },
  { num: "06", nome: "Sistemas Operacionais", pts: 9, pct: "6.1%", barCor: "bg-purple-300" },
];

export default function PesoDisciplinas() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-sm border border-slate-100 p-7">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center">
                <PieChart className="w-4 h-4 text-violet-500" strokeWidth={2.5} />
              </div>
              <h1 className="text-[15px] font-semibold text-slate-800">
                Peso das disciplinas na prova
              </h1>
            </div>
            <p className="text-[12px] text-slate-400 mt-1 ml-9">
              Peso = <span className="text-violet-400">soma do peso dos assuntos</span>{" "}
              <span className="text-slate-300">·</span>{" "}
              <span className="text-rose-300">soma do edital</span>
            </p>
          </div>

          <span className="flex items-center gap-1.5 text-[12px] font-medium text-violet-600 bg-violet-50 rounded-full px-3 py-1.5 whitespace-nowrap">
            <CheckCircle2 className="w-3.5 h-3.5 fill-violet-500 text-white" />
            13 disciplinas • 148 pts no total
          </span>
        </div>

        <div className="h-px bg-slate-100 mb-5" />

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Foco altamente crítico */}
          <div>
            <div className="flex items-center gap-1.5 mb-3">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-[11px] font-semibold tracking-wide text-slate-400">
                FOCO ALTAMENTE CRÍTICO
              </span>
            </div>

            <div className="space-y-3">
              {criticas.map((item) => (
                <div
                  key={item.nome}
                  className="relative rounded-lg border border-slate-100 bg-slate-50/60 pl-4 pr-4 py-3 overflow-hidden"
                >
                  <span
                    className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg"
                    style={{ backgroundColor: item.cor }}
                  />
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] font-medium text-slate-700">
                      {item.nome}
                    </span>
                    <span className="text-[12px] text-slate-500 whitespace-nowrap ml-2">
                      <span className="font-semibold text-slate-800">{item.pts}</span> pts (
                      {item.pct})
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.barCor}`}
                      style={{ width: item.pct }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2 mt-4 text-[12px] text-slate-400">
              <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <p>
                Focar em Arquitetura e Redes garante quase metade da pontuação geral da sua
                prova.
              </p>
            </div>
          </div>

          {/* Foco gradual */}
          <div>
            <div className="flex items-center gap-1.5 mb-3">
              <ClipboardCheck className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-[11px] font-semibold tracking-wide text-slate-400">
                FOCO GRADUAL
              </span>
            </div>

            <div className="space-y-4">
              {graduais.map((item) => (
                <div key={item.num}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[13px] text-slate-600">
                      <span className="text-slate-400 font-medium mr-2">{item.num}</span>
                      {item.nome}
                    </span>
                    <span className="text-[12px] text-slate-500 whitespace-nowrap ml-2">
                      <span className="font-semibold text-slate-700">{item.pts}</span>pts (
                      {item.pct})
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.barCor}`}
                      style={{ width: item.pct }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
