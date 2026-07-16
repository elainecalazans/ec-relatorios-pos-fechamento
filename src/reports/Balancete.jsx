import { useState } from "react";
const _link=document.createElement("link");_link.rel="stylesheet";_link.href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@500;600;700;800;900&display=swap";document.head.appendChild(_link);
const T={brandPink:"#f25461",brandPinkSoft:"#fde7ea",brandBlue:"#0171e4",textPrimary:"#18181b",textSecondary:"#52525b",border:"#e4e4e7",borderStrong:"#d4d4d8",surface:"#ffffff",surfaceMuted:"#f7f7f8",sidebarBg:"#141414",success:"#16a34a",danger:"#dc2626"};
const FONT="'Nunito Sans', sans-serif";
const n2=v=>(v==null||isNaN(v))?"—":Number(v).toFixed(2).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g,".");
function LogoBHub({ size=13 }) {
return (
<svg width={size} height={size} viewBox="0 0 99.11 100.21" fill="none" style={{ display:"inline-block", verticalAlign:"middle", marginRight:4 }}>
<rect width="99.11" height="100.21" rx="10" fill="#0f1726"/>
<path fill="#ffffff" d="M28.91,75.57c-1.02,1.04-2.37,1.55-3.71,1.55s-2.69-.52-3.71-1.55l-6.14-6.21-6.14-6.21c-1.02-1.04-1.54-2.39-1.54-3.76s.51-2.72,1.54-3.75l8-8.09,8-8.09,9.86,9.97,9.86,9.97-8,8.09-8,8.09h0ZM29.73,34.97l7.94-8.02,7.94-8.02c1.06-1.07,2.45-1.61,3.85-1.61s2.78.54,3.85,1.61l7.94,8.02,7.94,8.02-9.86,9.97-9.86,9.97-9.86-9.97-9.86-9.97h-.02ZM89.72,62.95l-6.35,6.42-6.35,6.42c-.97.98-2.24,1.47-3.51,1.47s-2.54-.49-3.51-1.47l-8.11-8.2-8.11-8.2,9.86-9.97,9.86-9.97,8.11,8.2,8.11,8.2c.97.98,1.45,2.26,1.45,3.55s-.48,2.57-1.45,3.55l.02-.02Z"/>
</svg>
);
}
function A4Page({children}){
return(
<div style={{background:T.surface,width:"100%",maxWidth:900,minHeight:1100,margin:"0 auto 40px",boxShadow:"0 4px 16px rgba(0,0,0,0.08)",display:"flex",flexDirection:"column"}}>
{children}
</div>
);
}
function TabelaSimples({cols,rows}){
return(
<div style={{borderRadius:10,overflow:"hidden",border:`1px solid ${T.border}`,marginBottom:12}}>
<table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}>
<thead>
<tr style={{background:T.brandPink}}>
{cols.map((c,i)=>(
<th key={i} style={{padding:"7px 10px",textAlign:c.align||"left",fontSize:9,fontWeight:800,textTransform:"uppercase",letterSpacing:"0.05em",color:"#fff",width:c.width}}>{c.label}</th>
))}
</tr>
</thead>
<tbody>
{rows.map((row,ri)=>(
<tr key={ri} style={{background:ri%2===0?T.surface:T.surfaceMuted}}>
{cols.map((c,ci)=>(
<td key={ci} style={{padding:"6px 10px",textAlign:c.align||"left",color:row.bold?T.textPrimary:T.textSecondary,fontWeight:row.bold?800:(c.align==="right"?700:500),borderBottom:`1px solid ${T.border}`}}>{c.fmt?c.fmt(row):row[c.key]}</td>
))}
</tr>
))}
</tbody>
</table>
</div>
);
}
function Cabecalho({meta,doc}){
return(
<div style={{background:"#fff",borderBottom:`2px solid ${T.borderStrong}`,padding:"16px 24px 12px",fontFamily:FONT}}>
<div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
<div style={{display:"flex",alignItems:"center",gap:10}}>
<div style={{width:36,height:36}}><LogoBHub size={36}/></div>
<div>
<div style={{fontSize:13,fontWeight:800,color:T.textPrimary}}>BHub</div>
<div style={{fontSize:10,fontWeight:500,color:T.textSecondary}}>{doc.motor}</div>
</div>
</div>
<div style={{fontSize:15,fontWeight:800,color:T.textPrimary,textAlign:"right",textTransform:"uppercase"}}>{doc.titulo}</div>
</div>
<div style={{borderTop:`1px solid ${T.border}`,marginBottom:10}}/>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"3px 24px",fontSize:10,fontWeight:500}}>
<span style={{color:T.textSecondary}}>Empresa: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.empresa}</strong></span>
<span style={{color:T.textSecondary,textAlign:"right"}}>CNPJ: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.cnpj}</strong></span>
<span style={{color:T.textSecondary}}>Período: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.periodo}</strong></span>
<span style={{color:T.textSecondary,textAlign:"right"}}>Emissão: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.emissao}</strong></span>
</div>
</div>
);
}
function Rodape({meta}){
return(
<div style={{borderTop:`1px solid ${T.border}`,padding:"10px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",fontFamily:FONT,fontSize:9,fontWeight:500,color:T.textSecondary,marginTop:"auto"}}>
<span style={{display:"flex",alignItems:"center",gap:4}}><LogoBHub size={12}/> powered by <strong style={{color:T.textPrimary,marginLeft:3,fontWeight:800}}>BHub</strong></span>
<span style={{fontWeight:700}}>Página {meta.pagina||1} de {meta.totalPaginas||1}</span>
</div>
);
}

const META={empresa:"STORERAISER TECNOLOGIA LTDA",cnpj:"40.168.889/0001-35",periodo:"01/01/2025 a 31/12/2025",emissao:"31/12/2025 23:59:59",pagina:1,totalPaginas:1};
const DOC={titulo:"BALANCETE DE VERIFICAÇÃO",motor:"Motor Contábil"};
const LINHAS=[
{cod:"1",desc:"ATIVO",sAnt:1811992.64,deb:8215180.50,cred:7820705.83,sAtual:2206467.31,nat:"D",bold:true,nivel:0},
{cod:"1.1",desc:"ATIVO CIRCULANTE",sAnt:1811992.64,deb:8215180.50,cred:7820705.83,sAtual:2206467.31,nat:"D",nivel:1},
{cod:"1.1.01",desc:"Disponível",sAnt:826821.32,deb:4284693.10,cred:4504791.42,sAtual:606723.00,nat:"D",nivel:2},
{cod:"1.1.02",desc:"Clientes",sAnt:106208.33,deb:3239808.16,cred:3187643.21,sAtual:158373.28,nat:"D",nivel:2},
{cod:"1.1.03",desc:"Outros Créditos",sAnt:878962.99,deb:690679.24,cred:128271.20,sAtual:1441371.03,nat:"D",nivel:2},
{cod:"2",desc:"PASSIVO",sAnt:1811992.64,deb:3896295.85,cred:3920594.23,sAtual:1836291.02,nat:"C",bold:true,nivel:0},
{cod:"2.1",desc:"PASSIVO CIRCULANTE",sAnt:48059.00,deb:3012519.56,cred:3036817.94,sAtual:72357.38,nat:"C",nivel:1},
{cod:"2.1.01",desc:"Obrigações Trabalhistas",sAnt:310.64,deb:40416.20,cred:40439.52,sAtual:333.96,nat:"C",nivel:2},
{cod:"2.1.02",desc:"Fornecedores",sAnt:27305.13,deb:2059379.11,cred:2065702.02,sAtual:33628.04,nat:"C",nivel:2},
{cod:"2.1.04",desc:"Obrigações Tributárias",sAnt:20443.23,deb:502839.55,cred:520791.70,sAtual:38395.38,nat:"C",nivel:2},
{cod:"2.2",desc:"PASSIVO LONGO PRAZO",sAnt:2409999.98,deb:0,cred:256800.00,sAtual:2666799.98,nat:"C",nivel:1},
{cod:"2.3",desc:"PATRIMÔNIO LÍQUIDO",sAnt:646066.34,deb:883776.29,cred:626976.29,sAtual:902866.34,nat:"D",nivel:1},
{cod:"3",desc:"RECEITAS",sAnt:0,deb:566574.95,cred:3190949.73,sAtual:2624374.78,nat:"C",bold:true,nivel:0},
{cod:"3.1.01",desc:"Receita Bruta de Vendas",sAnt:0,deb:47623.33,cred:3190673.85,sAtual:3143050.52,nat:"C",nivel:2},
{cod:"3.1.02",desc:"(-) Deduções",sAnt:0,deb:518675.74,cred:0,sAtual:518675.74,nat:"D",nivel:2},
{cod:"4",desc:"CUSTOS E DESPESAS",sAnt:0,deb:2648955.10,cred:394756.61,sAtual:2254198.49,nat:"D",bold:true,nivel:0},
{cod:"4.1",desc:"Custos",sAnt:0,deb:1400895.15,cred:23800.36,sAtual:1377094.79,nat:"D",nivel:1},
{cod:"4.2.01",desc:"Despesas Comerciais",sAnt:0,deb:80105.24,cred:275.88,sAtual:79829.36,nat:"D",nivel:2},
{cod:"4.2.02",desc:"Despesas Administrativas",sAnt:0,deb:1157951.35,cred:283392.79,sAtual:874558.56,nat:"D",nivel:2},
{cod:"4.2.04",desc:"Resultado Financeiro",sAnt:0,deb:2282.16,cred:85135.45,sAtual:82853.29,nat:"C",nivel:2},
];
export default function Balancete(){
const cols=[
{label:"Código",key:"cod",width:"10%"},
{label:"Descrição",key:"desc",width:"30%"},
{label:"Saldo Ant.",align:"right",width:"15%",fmt:r=>n2(r.sAnt)+" "+r.nat},
{label:"Débito",align:"right",width:"13%",fmt:r=>n2(r.deb)},
{label:"Crédito",align:"right",width:"13%",fmt:r=>n2(r.cred)},
{label:"Saldo Atual",align:"right",width:"19%",fmt:r=>n2(r.sAtual)+" "+r.nat},
];
return(
<div style={{minHeight:"100vh",background:"#ebebed",fontFamily:FONT,padding:"40px 20px"}}>
<A4Page>
<Cabecalho meta={META} doc={DOC}/>
<div style={{padding:"24px"}}>
<TabelaSimples cols={cols} rows={LINHAS}/>
</div>
<Rodape meta={META}/>
</A4Page>
</div>
);
}
