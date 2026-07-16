import React, { useState } from "react";
const _link=document.createElement("link");_link.rel="stylesheet";_link.href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@500;600;700;800;900&display=swap";document.head.appendChild(_link);
const T={brandPink:"#f25461",brandPinkSoft:"#fde7ea",brandBlue:"#0171e4",textPrimary:"#18181b",textSecondary:"#52525b",border:"#e4e4e7",borderStrong:"#d4d4d8",surface:"#ffffff",surfaceMuted:"#f7f7f8",sidebarBg:"#141414",success:"#16a34a",danger:"#dc2626"};
const FONT="'Nunito Sans', sans-serif";
const brl=v=>v==null?"—":new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(v);

function LogoBHub({ size=13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 99.11 100.21" fill="none" style={{ display:"inline-block", verticalAlign:"middle", marginRight:4 }}>
      <rect width="99.11" height="100.21" rx="10" fill="#0f1726"/>
      <path fill="#ffffff" d="M28.91,75.57c-1.02,1.04-2.37,1.55-3.71,1.55s-2.69-.52-3.71-1.55l-6.14-6.21-6.14-6.21c-1.02-1.04-1.54-2.39-1.54-3.76s.51-2.72,1.54-3.75l8-8.09,8-8.09,9.86,9.97,9.86,9.97-8,8.09-8,8.09h0ZM29.73,34.97l7.94-8.02,7.94-8.02c1.06-1.07,2.45-1.61,3.85-1.61s2.78.54,3.85,1.61l7.94,8.02,7.94,8.02-9.86,9.97-9.86,9.97-9.86-9.97-9.86-9.97h-.02ZM89.72,62.95l-6.35,6.42-6.35,6.42c-.97.98-2.24,1.47-3.51,1.47s-2.54-.49-3.51-1.47l-8.11-8.2-8.11-8.2,9.86-9.97,9.86-9.97,8.11,8.2,8.11,8.2c.97.98,1.45,2.26,1.45,3.55s-.48,2.57-1.45,3.55l.02-.02Z"/>
    </svg>
  );
}

function Cabecalho({ meta, doc }) {
  return (
    <div style={{ background:"#fff", borderBottom:`2px solid ${T.borderStrong}`, padding:"16px 24px 12px", fontFamily:FONT }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:36, height:36 }}><LogoBHub size={36} /></div>
          <div>
            <div style={{ fontSize:13, fontWeight:800, color:T.textPrimary }}>BHub</div>
            <div style={{ fontSize:10, fontWeight:500, color:T.textSecondary }}>{doc.motor}</div>
          </div>
        </div>
        <div style={{ fontSize:15, fontWeight:800, color:T.textPrimary, textAlign:"right", textTransform:"uppercase" }}>{doc.titulo}</div>
      </div>
      <div style={{ borderTop:`1px solid ${T.border}`, marginBottom:10 }} />
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3px 24px", fontSize:10, fontWeight:500 }}>
        {meta.empresa && <span style={{ color:T.textSecondary }}>Empresa: <strong style={{ color:T.textPrimary, fontWeight:700 }}>{meta.empresa}</strong></span>}
        {meta.cnpj && <span style={{ color:T.textSecondary, textAlign:"right" }}>CNPJ: <strong style={{ color:T.textPrimary, fontWeight:700 }}>{meta.cnpj}</strong></span>}
        {meta.periodo && <span style={{ color:T.textSecondary }}>Período: <strong style={{ color:T.textPrimary, fontWeight:700 }}>{meta.periodo}</strong></span>}
        {meta.emissao && <span style={{ color:T.textSecondary, textAlign:"right" }}>Emissão: <strong style={{ color:T.textPrimary, fontWeight:700 }}>{meta.emissao}</strong></span>}
      </div>
    </div>
  );
}

function Rodape({ meta }) {
  return (
    <div style={{ borderTop:`1px solid ${T.border}`, padding:"10px 24px", display:"flex", justifyContent:"space-between", alignItems:"center", fontFamily:FONT, fontSize:9, fontWeight:500, color:T.textSecondary, marginTop:"auto" }}>
      <span style={{ display:"flex", alignItems:"center", gap:4 }}>
        <LogoBHub size={12} /> powered by <strong style={{ color:T.textPrimary, marginLeft:3, fontWeight:800 }}>BHub</strong>
      </span>
      <span style={{ fontWeight:700 }}>Página {meta.pagina || 1} de {meta.totalPaginas || 1}</span>
    </div>
  );
}

function DocShell({ meta, doc, children }) {
  return (
    <div style={{ minHeight:"100vh", background:"#f0f0f2", fontFamily:FONT, padding:"28px 20px" }}>
      <div style={{ maxWidth:900, margin:"0 auto 12px" }}>
        <span style={{ fontSize:13, fontWeight:700, color:T.textPrimary }}>{doc.titulo}</span>
      </div>
      <div style={{ maxWidth:900, minHeight:1100, margin:"0 auto", background:T.surface, borderRadius:10, boxShadow:"0 2px 16px rgba(0,0,0,0.08)", overflow:"hidden", display:"flex", flexDirection:"column" }}>
        <Cabecalho meta={meta} doc={doc} />
        <div style={{ flex:1 }}>{children}</div>
        <Rodape meta={meta} />
      </div>
    </div>
  );
}

const META = {
  empresa: "STORERAISER TECNOLOGIA LTDA",
  cnpj: "40.168.889/0001-35",
  periodo: "01/01/2025 a 31/12/2025",
  emissao: "31/12/2025 00:00:00",
  pagina: 1,
  totalPaginas: 1
};
const DOC = { titulo:"BALANÇO PATRIMONIAL", motor:"Motor Contábil" };

const ATIVO=[
  {desc:"ATIVO",val:2206467.31,nat:"D",nivel:0,bold:true},{desc:"ATIVO CIRCULANTE",val:2206467.31,nat:"D",nivel:1,bold:true},
  {desc:"Disponível",val:606723.00,nat:"D",nivel:2},{desc:"Caixa Econômica Federal",val:1191.40,nat:"D",nivel:3},
  {desc:"Banco Cora",val:47974.48,nat:"D",nivel:3},{desc:"PayPal",val:100.00,nat:"D",nivel:3},
  {desc:"Aplicações Financeiras",val:557457.12,nat:"D",nivel:3},{desc:"Clientes",val:158373.28,nat:"D",nivel:2},
  {desc:"Outros Créditos",val:1441371.03,nat:"D",nivel:2},{desc:"Empréstimos a Sócios",val:1436130.86,nat:"D",nivel:3},
  {desc:"Adiantamento a Fornecedores",val:3496.33,nat:"D",nivel:3},{desc:"Simples Nacional a Compensar",val:1743.84,nat:"D",nivel:3},
];
const PASSIVO=[
  {desc:"PASSIVO",val:2206467.31,nat:"C",nivel:0,bold:true},{desc:"PASSIVO CIRCULANTE",val:72357.38,nat:"C",nivel:1,bold:true},
  {desc:"Obrigações Trabalhistas",val:333.96,nat:"C",nivel:2},{desc:"INSS a Recolher",val:333.96,nat:"C",nivel:3},
  {desc:"Fornecedores",val:33628.04,nat:"C",nivel:2},{desc:"Obrigações Tributárias",val:38395.38,nat:"C",nivel:2},
  {desc:"Simples Nacional a Recolher",val:38395.38,nat:"C",nivel:3},
  {desc:"PASSIVO EXIGÍVEL LONGO PRAZO",val:2666799.98,nat:"C",nivel:1,bold:true},{desc:"Investidor Anjo",val:2666799.98,nat:"C",nivel:2},
  {desc:"PATRIMÔNIO LÍQUIDO",val:532690.05,nat:"D",nivel:1,bold:true},{desc:"Capital Social",val:1000.00,nat:"C",nivel:2},
  {desc:"(-) Prejuízos Acumulados",val:533690.05,nat:"D",nivel:2},
];

export default function Balanco() {
  const secoes = [
    { label:"ATIVO", linhas:ATIVO },
    { label:"PASSIVO + PATRIMÔNIO LÍQUIDO", linhas:PASSIVO }
  ];

  return (
    <DocShell meta={META} doc={DOC}>
      <div style={{ padding:"16px 24px" }}>
        <div style={{ borderRadius:10, overflow:"hidden", border:`1px solid ${T.border}` }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:11 }}>
            <thead>
              <tr style={{ background:T.brandPink }}>
                <th style={{ padding:"8px 14px", textAlign:"left", fontSize:10, fontWeight:800, textTransform:"uppercase", color:"#fff" }}>Descrição</th>
                <th style={{ padding:"8px 14px", textAlign:"right", fontSize:10, fontWeight:800, textTransform:"uppercase", color:"#fff", width:"26%" }}>Saldo Atual</th>
              </tr>
            </thead>
            <tbody>
              {secoes.map((sec, si) => (
                <React.Fragment key={"sec"+si}>
                  <tr>
                    <td colSpan={2} style={{
                      padding:"8px 14px",
                      fontWeight:800,
                      fontSize:11,
                      color:T.textPrimary,
                      background:T.brandPinkSoft,
                      borderBottom:`2px solid ${T.brandPink}`,
                      borderTop: si>0 ? `2px solid ${T.borderStrong}` : "none"
                    }}>
                      {sec.label}
                    </td>
                  </tr>
                  {sec.linhas.map((r, i) => (
                    <tr key={si+"-"+i} style={{ background: i%2===0 ? T.surface : T.surfaceMuted }}>
                      <td style={{
                        padding: r.bold ? "8px 14px" : "5px 14px",
                        paddingLeft: 14 + r.nivel*14,
                        fontSize: r.bold ? 11 : 10,
                        fontWeight: r.bold ? 800 : 500,
                        color: T.textPrimary,
                        borderBottom:`1px solid ${T.border}`
                      }}>
                        {r.desc}
                      </td>
                      <td style={{
                        padding: r.bold ? "8px 14px" : "5px 14px",
                        textAlign:"right",
                        fontSize: r.bold ? 11 : 10,
                        fontWeight: r.bold ? 800 : 600,
                        color: T.textPrimary,
                        borderBottom:`1px solid ${T.border}`
                      }}>
                        {brl(Math.abs(r.val))} <span style={{ fontSize:9, color:T.textSecondary, marginLeft:4, fontWeight:700 }}>{r.nat}</span>
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DocShell>
  );
}
