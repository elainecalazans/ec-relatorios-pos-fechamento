const _link=document.createElement("link");_link.rel="stylesheet";_link.href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@500;600;700;800&display=swap";document.head.appendChild(_link);
const T={brandPink:"#f25461",brandPinkSoft:"#fde7ea",brandBlue:"#0171e4",textPrimary:"#18181b",textSecondary:"#52525b",border:"#e4e4e7",borderStrong:"#d4d4d8",surface:"#ffffff",surfaceMuted:"#f7f7f8",sidebarBg:"#141414",success:"#16a34a",danger:"#dc2626"};
const FONT="'Nunito Sans', sans-serif";
const brl=v=>v==null?"—":new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(v);
const brlNeg=v=>`-${brl(v)}`;
const n2=v=>(v==null||isNaN(v))?"—":Number(v).toFixed(2).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g,".");
const n9=v=>(v==null||isNaN(v))?"—":Number(v).toFixed(9).replace(".",",");
const n13=v=>(v==null||isNaN(v))?"—":Number(v).toFixed(13).replace(".",",");
const fmtRef=v=>{if(!v||v==="-")return"-";const n=parseFloat(v);return isNaN(n)?v:n.toFixed(1);};
function LogoBHub({ size=13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 99.11 100.21" fill="none" style={{ display:"inline-block", verticalAlign:"middle", marginRight:4 }}>
      <rect width="99.11" height="100.21" rx="10" fill="#0f1726"/>
      <path fill="#ffffff" d="M28.91,75.57c-1.02,1.04-2.37,1.55-3.71,1.55s-2.69-.52-3.71-1.55l-6.14-6.21-6.14-6.21c-1.02-1.04-1.54-2.39-1.54-3.76s.51-2.72,1.54-3.75l8-8.09,8-8.09,9.86,9.97,9.86,9.97-8,8.09-8,8.09h0ZM29.73,34.97l7.94-8.02,7.94-8.02c1.06-1.07,2.45-1.61,3.85-1.61s2.78.54,3.85,1.61l7.94,8.02,7.94,8.02-9.86,9.97-9.86,9.97-9.86-9.97-9.86-9.97h-.02ZM89.72,62.95l-6.35,6.42-6.35,6.42c-.97.98-2.24,1.47-3.51,1.47s-2.54-.49-3.51-1.47l-8.11-8.2-8.11-8.2,9.86-9.97,9.86-9.97,8.11,8.2,8.11,8.2c.97.98,1.45,2.26,1.45,3.55s-.48,2.57-1.45,3.55l.02-.02Z"/>
    </svg>
  );
}
function InfoBlock({rows}){return(<div style={{background:T.surfaceMuted,border:`1px solid ${T.border}`,borderRadius:8,padding:"10px 14px",fontSize:10,marginBottom:12}}>{rows.map((r,i)=>(<div key={i} style={{marginBottom:i<rows.length-1?4:0}}><span style={{color:T.textSecondary}}>{r.label}: </span><span style={{color:T.textPrimary,fontWeight:r.bold?700:600}}>{r.value}</span></div>))}</div>);}
function SummaryBlock({items,totalLabel,totalValue}){return(<div style={{padding:"10px 14px",background:T.surfaceMuted,borderRadius:8,border:`1px solid ${T.border}`,fontSize:10}}>{items.map(([l,v])=>(<div key={l} style={{display:"flex",justifyContent:"space-between",padding:"3px 0",borderBottom:`1px solid ${T.border}`}}><span style={{color:T.textSecondary}}>{l}</span><span style={{color:T.textPrimary,fontWeight:600}}>{v}</span></div>))}{totalLabel&&(<div style={{display:"flex",justifyContent:"space-between",marginTop:10,paddingTop:8,borderTop:`2px solid ${T.borderStrong}`}}><span style={{fontWeight:700,fontSize:11,color:T.textPrimary}}>{totalLabel}</span><span style={{fontWeight:700,fontSize:13,color:T.textPrimary}}>{totalValue}</span></div>)}</div>);}
function TotalBanner({label,value}){return(<div style={{background:T.brandPinkSoft,border:`1.5px solid ${T.brandPink}`,borderRadius:8,padding:"10px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}><span style={{fontSize:11,fontWeight:700,color:T.brandPink}}>{label}</span><span style={{fontSize:14,fontWeight:700,color:T.brandPink}}>{value}</span></div>);}
function TabelaSimples({cols,rows,paginate=false,rowsPerPage=30}){const pages=[];if(paginate&&rows.length>rowsPerPage){for(let i=0;i<rows.length;i+=rowsPerPage)pages.push(rows.slice(i,i+rowsPerPage));}else{pages.push(rows);}return(<div>{pages.map((pageRows,pIdx)=>(<div key={pIdx}><div style={{borderRadius:10,overflow:"hidden",border:`1px solid ${T.border}`,marginBottom:12}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}><thead><tr style={{background:T.brandPink}}>{cols.map((c,i)=>(<th key={i} style={{padding:"7px 10px",textAlign:c.align||"left",fontSize:9,fontWeight:800,textTransform:"uppercase",letterSpacing:"0.05em",color:"#fff",width:c.width}}>{c.label}</th>))}</tr></thead><tbody>{pageRows.map((row,ri)=>(<tr key={ri} style={{background:ri%2===0?T.surface:T.surfaceMuted}}>{cols.map((c,ci)=>(<td key={ci} style={{padding:"6px 10px",textAlign:c.align||"left",color:row.bold?T.textPrimary:T.textSecondary,fontWeight:row.bold?700:(c.align==="right"?600:500),paddingLeft:ci===0&&row.nivel?10+row.nivel*14:10,borderBottom:`1px solid ${T.border}`}}>{c.fmt?c.fmt(row):row[c.key]}</td>))}</tr>))}</tbody></table></div></div>))}</div>);}

function Cabecalho({meta,doc}){return(<div style={{background:"#fff",borderBottom:`2px solid ${T.borderStrong}`,padding:"16px 24px 12px",fontFamily:FONT}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}><div style={{display:"flex",alignItems:"center",gap:10}}><div style={{width:36,height:36}}><LogoBHub size={36}/></div><div><div style={{fontSize:13,fontWeight:800,color:T.textPrimary}}>BHub</div><div style={{fontSize:10,fontWeight:500,color:T.textSecondary}}>{doc.motor}</div></div></div><div style={{fontSize:15,fontWeight:800,color:T.textPrimary,textAlign:"right",textTransform:"uppercase"}}>{doc.titulo}</div></div><div style={{borderTop:`1px solid ${T.border}`,marginBottom:10}}/><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"3px 24px",fontSize:10,fontWeight:500}}>{meta.empresa&&<span style={{color:T.textSecondary}}>Empresa: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.empresa}</strong></span>}{meta.cnpj&&<span style={{color:T.textSecondary,textAlign:"right"}}>CNPJ: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.cnpj}</strong></span>}{meta.tipoCalculo&&<span style={{color:T.textSecondary}}>Tipo: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.tipoCalculo}</strong></span>}{meta.competencia&&<span style={{color:T.textSecondary,textAlign:"right"}}>Competência: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.competencia}</strong></span>}{meta.periodo&&<span style={{color:T.textSecondary}}>Período: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.periodo}</strong></span>}{meta.emissao&&<span style={{color:T.textSecondary,textAlign:meta.periodo?"right":"left"}}>Emissão: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.emissao}</strong></span>}</div></div>);}
function Rodape({meta}){return(<div style={{borderTop:`1px solid ${T.border}`,padding:"8px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",fontFamily:FONT,fontSize:9,fontWeight:500,color:T.textSecondary}}><span style={{display:"flex",alignItems:"center",gap:4}}><LogoBHub size={12}/>powered by <strong style={{color:T.textPrimary,marginLeft:3,fontWeight:800}}>BHub</strong></span><span style={{fontWeight:700}}>Página {meta.pagina||1} de {meta.totalPaginas||1}</span></div>);}
function DocShell({meta,doc,children}){return(<div style={{minHeight:"100vh",background:"#f0f0f2",fontFamily:FONT,padding:"28px 20px"}}><div style={{maxWidth:900,margin:"0 auto 12px",display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:13,fontWeight:800,color:T.textPrimary}}>{doc.titulo}</span></div><div style={{maxWidth:900,margin:"0 auto",background:T.surface,borderRadius:10,boxShadow:"0 2px 16px rgba(0,0,0,0.08)",overflow:"hidden"}}><Cabecalho meta={meta} doc={doc}/>{children}<Rodape meta={meta}/></div></div>);}


const META={empresa:"STORERAISER TECNOLOGIA LTDA",cnpj:"40.168.889/0001-35",periodo:"01/01/2025 a 31/12/2025",emissao:"31/12/2025 00:00:00",pagina:1,totalPaginas:1};
const DOC={titulo:"DRE — DEMONSTRAÇÃO DO RESULTADO",motor:"Motor Contábil"};
const LINHAS=[
  {desc:"RECEITA BRUTA",val:3143050.52,nivel:0,bold:true,total:true},
  {desc:"Receita de Prestação de Serviços",val:null,nivel:1},
  {desc:"Serviços Prestados",val:3143050.52,nivel:2},
  {desc:"(-) DEDUÇÕES DA RECEITA BRUTA",val:-518675.74,nivel:0,bold:true},
  {desc:"(-) Simples Nacional",val:-518675.74,nivel:1},
  {desc:"RECEITA LÍQUIDA",val:2624374.78,nivel:0,bold:true,total:true},
  {desc:"CUSTOS",val:-1377094.79,nivel:0,bold:true},
  {desc:"Serviços Prestados por Terceiros",val:-1377094.79,nivel:1},
  {desc:"LUCRO BRUTO",val:1247279.99,nivel:0,bold:true,total:true},
  {desc:"DESPESAS OPERACIONAIS",val:-959956.99,nivel:0,bold:true},
  {desc:"Despesas com Vendas",val:-79829.36,nivel:1,bold:true},
  {desc:"Despesa com Divulgação",val:-61134.65,nivel:2,bold:true},
  {desc:"Despesa com Marketing",val:-61134.65,nivel:3},
  {desc:"Despesa com Viagens",val:-18694.71,nivel:2,bold:true},
  {desc:"Hospedagem",val:-3535.52,nivel:3},
  {desc:"Passagens e Locomoções",val:-12145.94,nivel:3},{desc:"Refeições",val:-3013.25,nivel:3},
  {desc:"Despesas Administrativas",val:-880127.63,nivel:1,bold:true},
  {desc:"Despesa com Pessoal",val:-81805.30,nivel:2,bold:true},
  {desc:"Uniforme",val:-2112.00,nivel:3},{desc:"Pró-labore",val:-36432.00,nivel:3},
  {desc:"Assistência Médica",val:-43261.30,nivel:3},
  {desc:"Despesas com Ocupação e Utilidades",val:-3955.00,nivel:2,bold:true},
  {desc:"Aluguel",val:-3955.00,nivel:3},
  {desc:"Material de Escritório",val:-882.16,nivel:2},{desc:"Licença de Software",val:-258218.97,nivel:2},
  {desc:"Assessoria Jurídica",val:-10707.56,nivel:2},{desc:"Assessoria Contábil",val:-32182.36,nivel:2},
  {desc:"Serviços de Consultoria",val:-18.13,nivel:2},
  {desc:"Serviços de Terceiros - PJ",val:-485640.74,nivel:2},
  {desc:"Correios e Similares",val:-517.75,nivel:2},{desc:"Serviços Gráficos",val:-630.59,nivel:2},
  {desc:"Despesas Tributárias",val:-5569.07,nivel:2,bold:true},
  {desc:"Impostos Não Recuperáveis",val:-3975.60,nivel:3},{desc:"IOF",val:-1432.11,nivel:3},
  {desc:"Outros Tributos e Taxas",val:-161.36,nivel:3},
  {desc:"RESULTADO FINANCEIRO",val:82853.29,nivel:0,bold:true,total:true},
  {desc:"Despesas Financeiras",val:-2143.49,nivel:1,bold:true},
  {desc:"Despesas Bancárias",val:-2136.47,nivel:2},{desc:"Juros Passivos",val:-7.01,nivel:2},
  {desc:"Receitas Financeiras",val:84996.78,nivel:1,bold:true},
  {desc:"Aplicações Financeiras",val:80170.59,nivel:2},{desc:"Juros Ativos",val:2497.76,nivel:2},
  {desc:"Multas Ativas",val:2139.75,nivel:2},{desc:"Descontos Obtidos",val:188.68,nivel:2},
  {desc:"RESULTADO OPERACIONAL",val:370176.29,nivel:0,bold:true,total:true},
  {desc:"LUCRO LÍQUIDO DO EXERCÍCIO",val:370176.29,nivel:0,bold:true,total:true},
];
export default function DRE(){
  return(
    <DocShell meta={META} doc={DOC}>
      <div style={{padding:"16px 24px"}}>
        <div style={{borderRadius:10,overflow:"hidden",border:`1px solid ${T.border}`}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
            <thead><tr style={{background:T.brandPink}}><th style={{padding:"8px 14px",textAlign:"left",fontSize:10,fontWeight:800,textTransform:"uppercase",color:"#fff"}}>Descrição</th><th style={{padding:"8px 14px",textAlign:"right",fontSize:10,fontWeight:800,textTransform:"uppercase",color:"#fff",width:"26%"}}>Saldo Atual</th></tr></thead>
            <tbody>{LINHAS.map((r,i)=>(<tr key={i} style={{background:r.total?T.surfaceMuted:(i%2===0?T.surface:T.surfaceMuted)}}><td style={{padding:r.total?"9px 14px":"5px 14px",paddingLeft:14+r.nivel*16,fontSize:r.total?11:10,fontWeight:r.bold?700:500,color:T.textPrimary,borderBottom:`1px solid ${T.border}`,borderTop:r.total?`2px solid ${T.borderStrong}`:"none"}}>{r.desc}</td><td style={{padding:r.total?"9px 14px":"5px 14px",textAlign:"right",fontSize:r.total?12:10,fontWeight:r.bold?700:600,color:T.textPrimary,borderBottom:`1px solid ${T.border}`,borderTop:r.total?`2px solid ${T.borderStrong}`:"none"}}>{r.val!=null?(r.val<0?`(${brl(-r.val)})`:brl(r.val)):""}</td></tr>))}</tbody>
          </table>
        </div>
      </div>
    </DocShell>
  );
}
