const _link=document.createElement("link");_link.rel="stylesheet";_link.href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@500;600;700;800;900&display=swap";document.head.appendChild(_link);
const T={brandPink:"#f25461",brandPinkSoft:"#fde7ea",brandBlue:"#0171e4",textPrimary:"#18181b",textSecondary:"#27272a",border:"#e4e4e7",borderStrong:"#d4d4d8",surface:"#ffffff",surfaceMuted:"#f7f7f8",sidebarBg:"#141414",success:"#16a34a",danger:"#dc2626"};
const FONT="'Nunito Sans', sans-serif";
const brl=v=>v==null?"—":new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(v);
const n2=v=>(v==null||isNaN(v))?"—":Number(v).toFixed(2).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g,".");
function LogoBHub({ size=13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 99.11 100.21" fill="none" style={{ display:"inline-block", verticalAlign:"middle", marginRight:4 }}>
      <rect width="99.11" height="100.21" rx="10" fill="#0f1726"/>
      <path fill="#ffffff" d="M28.91,75.57c-1.02,1.04-2.37,1.55-3.71,1.55s-2.69-.52-3.71-1.55l-6.14-6.21-6.14-6.21c-1.02-1.04-1.54-2.39-1.54-3.76s.51-2.72,1.54-3.75l8-8.09,8-8.09,9.86,9.97,9.86,9.97-8,8.09-8,8.09h0ZM29.73,34.97l7.94-8.02,7.94-8.02c1.06-1.07,2.45-1.61,3.85-1.61s2.78.54,3.85,1.61l7.94,8.02,7.94,8.02-9.86,9.97-9.86,9.97-9.86-9.97-9.86-9.97h-.02ZM89.72,62.95l-6.35,6.42-6.35,6.42c-.97.98-2.24,1.47-3.51,1.47s-2.54-.49-3.51-1.47l-8.11-8.2-8.11-8.2,9.86-9.97,9.86-9.97,8.11,8.2,8.11,8.2c.97.98,1.45,2.26,1.45,3.55s-.48,2.57-1.45,3.55l.02-.02Z"/>
    </svg>
  );
}
function Cabecalho({meta,doc}){return(<div style={{background:"#fff",borderBottom:`2px solid ${T.borderStrong}`,padding:"16px 24px 12px",fontFamily:FONT}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}><div style={{display:"flex",alignItems:"center",gap:10}}><div style={{width:36,height:36}}><LogoBHub size={36}/></div><div><div style={{fontSize:13,fontWeight:800,color:T.textPrimary}}>BHub</div><div style={{fontSize:10,fontWeight:500,color:T.textSecondary}}>{doc.motor}</div></div></div><div style={{fontSize:15,fontWeight:800,color:T.textPrimary,textAlign:"right",textTransform:"uppercase"}}>{doc.titulo}</div></div><div style={{borderTop:`1px solid ${T.border}`,marginBottom:10}}/><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"3px 24px",fontSize:10,fontWeight:500}}>{meta.empresa&&<span style={{color:T.textSecondary}}>Empresa: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.empresa}</strong></span>}{meta.cnpj&&<span style={{color:T.textSecondary,textAlign:"right"}}>CNPJ: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.cnpj}</strong></span>}{meta.tipoCalculo&&<span style={{color:T.textSecondary}}>Tipo: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.tipoCalculo}</strong></span>}{meta.competencia&&<span style={{color:T.textSecondary,textAlign:"right"}}>Competência: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.competencia}</strong></span>}{meta.periodo&&<span style={{color:T.textSecondary}}>Período: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.periodo}</strong></span>}{meta.emissao&&<span style={{color:T.textSecondary,textAlign:meta.periodo?"right":"left"}}>Emissão: <strong style={{color:T.textPrimary,fontWeight:700}}>{meta.emissao}</strong></span>}</div></div>);}
function Rodape({meta}){return(<div style={{borderTop:`1px solid ${T.border}`,padding:"10px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",fontFamily:FONT,fontSize:9,fontWeight:500,color:T.textSecondary}}><span style={{display:"flex",alignItems:"center",gap:4}}><LogoBHub size={12}/>powered by <strong style={{color:T.textPrimary,marginLeft:3,fontWeight:800}}>BHub</strong></span><span style={{fontWeight:700}}>Página {meta.pagina||1} de {meta.totalPaginas||1}</span></div>);}
function DocShell({meta,doc,children}){return(<div style={{minHeight:"100vh",background:"#f0f0f2",fontFamily:FONT,padding:"28px 20px"}}><div style={{maxWidth:900,margin:"0 auto 12px",display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:13,fontWeight:700,color:T.textPrimary}}>{doc.titulo}</span></div><div style={{maxWidth:900,margin:"0 auto",background:T.surface,borderRadius:10,boxShadow:"0 2px 16px rgba(0,0,0,0.08)",overflow:"hidden"}}><Cabecalho meta={meta} doc={doc}/>{children}<Rodape meta={meta}/></div></div>);}


const META={empresa:"STORERAISER TECNOLOGIA LTDA",cnpj:"40.168.889/0001-35",periodo:"01/01/2025 a 31/12/2025",emissao:"31/12/2025 00:00:00",pagina:1,totalPaginas:1};
const DOC={titulo:"LIVRO RAZÃO",motor:"Motor Contábil"};
const RH={conta:"1.1.01.02.00016",desc:"BANCO CORA",saldoAnterior:760823.32,nat:"D",periodo:"01/01/2025 a 31/01/2025"};
const LANC=[
  {data:"03/01/2025",lote:"5247",hist:"Receb. Orthocrin Indústria e Comércio Ltda",deb:7000,cred:null,saldo:767823.32},
  {data:"03/01/2025",lote:"5248",hist:"Receb. Humana Alimentar",deb:8000,cred:null,saldo:775823.32},
  {data:"05/01/2025",lote:"5249",hist:"Pgto PagBrasil Pagamentos Eletrônicos",deb:null,cred:3000,saldo:772823.32},
  {data:"06/01/2025",lote:"5250",hist:"Receb. Stripe Brasil Soluções de Pagamento",deb:1381.85,cred:null,saldo:774205.17},
  {data:"06/01/2025",lote:"5252",hist:"Receb. Barrind Indústria e Comércio de Alimentos",deb:5700,cred:null,saldo:779905.17},
  {data:"08/01/2025",lote:"5256",hist:"Receb. Sportech Brazil Distribuidora de Peças",deb:14400,cred:null,saldo:803814.49},
  {data:"08/01/2025",lote:"5257",hist:"Pgto NF 295 Agência Lemon Pepper Ltda",deb:null,cred:8000,saldo:801591.23},
  {data:"08/01/2025",lote:"5258",hist:"Pgto NF 00000237 C F Dourado Consultoria",deb:null,cred:13000,saldo:788591.23},
  {data:"08/01/2025",lote:"5259",hist:"Pgto NF 23 Matheus Lacerda Alves Consultoria",deb:null,cred:7500,saldo:781091.23},
  {data:"08/01/2025",lote:"5260",hist:"Pgto NF 00000111 Lua F Vaz",deb:null,cred:19000,saldo:762091.23},
  {data:"08/01/2025",lote:"5264",hist:"Pgto Pró-labore Robson Catalan Pereira",deb:null,cred:25000,saldo:718591.23},
  {data:"08/01/2025",lote:"5265",hist:"Pgto Pró-labore Vitor Mateus Costa",deb:null,cred:22350,saldo:696241.23},
  {data:"13/01/2025",lote:"5273",hist:"Transf. realizada para Cora — Cartão de Crédito",deb:null,cred:9499.72,saldo:679140.95},
  {data:"20/01/2025",lote:"5277",hist:"Pgto Simples Nacional (DAS) — Receita Federal",deb:null,cred:22148.97,saldo:675540.34},
  {data:"20/01/2025",lote:"5278",hist:"Pgto NF 014854 BHub Contabilidade Ltda",deb:null,cred:2502.22,saldo:673038.12},
  {data:"20/01/2025",lote:"5279",hist:"Pgto Assistência Médica Bradesco Saúde S/A",deb:null,cred:2320.05,saldo:670718.07},
  {data:"22/01/2025",lote:"5283",hist:"Receb. Holy Group Ltda",deb:5550,cred:null,saldo:676268.07},
  {data:"22/01/2025",lote:"5284",hist:"Receb. Guday Produtos Alimentícios Ltda",deb:3600,cred:null,saldo:679868.07},
  {data:"28/01/2025",lote:"5296",hist:"Transf. p/ Mercado Pago-PayPal",deb:null,cred:300000,saldo:449162.06},
  {data:"28/01/2025",lote:"5297",hist:"Transf. p/ Mercado Pago-PayPal",deb:null,cred:300000,saldo:149162.06},
  {data:"31/01/2025",lote:"5342",hist:"Receb. NutraLive Company Ltda",deb:6666.66,cred:null,saldo:163718.29},
  {data:"31/01/2025",lote:"5344",hist:"Receb. Orthocrin Indústria e Comércio Ltda",deb:7000,cred:null,saldo:174718.29},
];
export default function Razao(){
  const tDeb=LANC.reduce((s,r)=>s+(r.deb||0),0);
  const tCred=LANC.reduce((s,r)=>s+(r.cred||0),0);
  const rows=[{_conta:true,_label:`${RH.conta} — ${RH.desc}`,_detalhe:`Saldo Inicial: ${brl(RH.saldoAnterior)} ${RH.nat}`},...LANC,{data:"",lote:"",hist:"Totais da conta",deb:tDeb,cred:tCred,saldo:LANC[LANC.length-1].saldo,bold:true}];
  return(
    <DocShell meta={META} doc={DOC}>
      <div style={{padding:"16px 24px"}}>
        <div style={{borderRadius:10,overflow:"hidden",border:`1px solid ${T.border}`,marginBottom:12}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}>
            <thead><tr style={{background:T.brandPink}}>{[{l:"Data",w:"10%"},{l:"Lote",w:"8%"},{l:"Histórico",w:"44%"},{l:"Débito",w:"12%",r:true},{l:"Crédito",w:"12%",r:true},{l:"Saldo",w:"14%",r:true}].map((c,i)=>(<th key={i} style={{padding:"7px 10px",textAlign:c.r?"right":"left",fontSize:9,fontWeight:800,textTransform:"uppercase",letterSpacing:"0.05em",color:"#fff",width:c.w}}>{c.l}</th>))}</tr></thead>
            <tbody>{rows.map((r,ri)=>r._conta?(<tr key={ri} style={{background:T.brandPinkSoft}}><td colSpan={6} style={{padding:"5px 10px",borderBottom:`1px solid ${T.border}`}}><span style={{fontSize:10,fontWeight:800,color:T.brandPink}}>{r._label}</span><span style={{fontSize:9,fontWeight:500,color:T.textSecondary,marginLeft:12}}>{r._detalhe}</span></td></tr>):(<tr key={ri} style={{background:ri%2===0?T.surface:T.surfaceMuted}}><td style={{padding:"6px 10px",color:r.bold?T.textPrimary:T.textSecondary,fontWeight:r.bold?700:500,borderBottom:`1px solid ${T.border}`}}>{r.data}</td><td style={{padding:"6px 10px",color:r.bold?T.textPrimary:T.textSecondary,fontWeight:r.bold?700:500,borderBottom:`1px solid ${T.border}`}}>{r.lote}</td><td style={{padding:"6px 10px",color:r.bold?T.textPrimary:T.textSecondary,fontWeight:r.bold?700:500,borderBottom:`1px solid ${T.border}`}}>{r.hist}</td><td style={{padding:"6px 10px",textAlign:"right",fontWeight:700,color:T.textPrimary,borderBottom:`1px solid ${T.border}`}}>{r.deb!=null?n2(r.deb):"—"}</td><td style={{padding:"6px 10px",textAlign:"right",fontWeight:700,color:T.textPrimary,borderBottom:`1px solid ${T.border}`}}>{r.cred!=null?n2(r.cred):"—"}</td><td style={{padding:"6px 10px",textAlign:"right",fontWeight:700,color:T.textPrimary,borderBottom:`1px solid ${T.border}`}}>{n2(r.saldo)}</td></tr>))}</tbody>
          </table>
        </div>
      </div>
    </DocShell>
  );
}
