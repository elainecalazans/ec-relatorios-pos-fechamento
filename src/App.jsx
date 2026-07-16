import React from "react";
import { HashRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import DRE from "./reports/DRE.jsx";
import Balancete from "./reports/Balancete.jsx";
import BalancoPatrimonial from "./reports/BalancoPatrimonial.jsx";
import Razao from "./reports/Razao.jsx";

const RELATORIOS = [
  {
    slug: "dre",
    icon: "📈",
    titulo: "DRE — Demonstração do Resultado",
    desc: "Estrutura hierárquica com subtotais, resultado financeiro e apuração do lucro líquido do exercício.",
  },
  {
    slug: "balancete",
    icon: "📋",
    titulo: "Balancete de Verificação",
    desc: "Saldo anterior, movimentações de débito e crédito e saldo atual por conta contábil.",
  },
  {
    slug: "balanco-patrimonial",
    icon: "⚖️",
    titulo: "Balanço Patrimonial",
    desc: "Composição de Ativo, Passivo e Patrimônio Líquido, com níveis de conta e natureza (D/C).",
  },
  {
    slug: "razao",
    icon: "📖",
    titulo: "Livro Razão",
    desc: "Lançamentos detalhados de uma conta contábil, com saldo inicial, movimentações e totais do período.",
  },
];

function ReportPage({ titulo, children }) {
  return (
    <div>
      <div className="report-topbar">
        <Link to="/">
          <span aria-hidden="true">←</span> Voltar aos protótipos
        </Link>
        <span>{titulo}</span>
      </div>
      {children}
    </div>
  );
}

function Hub() {
  return (
    <div className="hub">
      <div className="hub-eyebrow">BHub · Modelos de Relatórios</div>
      <h1>Protótipos de Relatórios Contábeis</h1>
      <p className="hub-sub">
        Acesse abaixo cada modelo de relatório para avaliação. Todos os
        exemplos seguem o style guide vigente: logo oficial da BHub,
        tipografia Nunito Sans e paleta de cores padrão.
      </p>
      <div className="hub-note">
        Esta página reúne os quatro relatórios enviados para revisão
        (DRE, Balancete, Balanço Patrimonial e Livro Razão). Use os cards
        abaixo para abrir cada um e indicar se falta algum ajuste ou
        informação adicional.
      </div>

      <div className="section-label">Relatórios para Avaliação</div>
      <div className="areas">
        {RELATORIOS.map((r) => (
          <Link className="card" key={r.slug} to={`/${r.slug}`}>
            <div className="ic">{r.icon}</div>
            <div className="t">{r.titulo}</div>
            <div className="d">{r.desc}</div>
            <div className="tag">
              Abrir relatório <span aria-hidden="true">→</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Hub />} />
        <Route
          path="/dre"
          element={
            <ReportPage titulo="DRE — Demonstração do Resultado">
              <DRE />
            </ReportPage>
          }
        />
        <Route
          path="/balancete"
          element={
            <ReportPage titulo="Balancete de Verificação">
              <Balancete />
            </ReportPage>
          }
        />
        <Route
          path="/balanco-patrimonial"
          element={
            <ReportPage titulo="Balanço Patrimonial">
              <BalancoPatrimonial />
            </ReportPage>
          }
        />
        <Route
          path="/razao"
          element={
            <ReportPage titulo="Livro Razão">
              <Razao />
            </ReportPage>
          }
        />
      </Routes>
    </HashRouter>
  );
}
