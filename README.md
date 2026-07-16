# BHub · Protótipos de Relatórios

Hub de navegação para os relatórios contábeis (DRE, Balancete, Balanço
Patrimonial e Livro Razão), montado com Vite + React para publicação no
Vercel e revisão da especialista.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Deploy no Vercel

1. Suba esta pasta para um repositório Git (GitHub/GitLab/Bitbucket).
2. Em vercel.com, clique em "Add New… → Project" e importe o repositório.
3. O Vercel detecta automaticamente o framework **Vite**:
   - Build Command: `vite build` (padrão)
   - Output Directory: `dist` (padrão)
4. Clique em "Deploy". Nenhuma configuração adicional é necessária —
   a navegação usa `HashRouter`, então as rotas (`/#/dre`,
   `/#/balancete`, etc.) funcionam em qualquer hospedagem estática sem
   precisar de rewrites.

## Estrutura

```
src/
  App.jsx              → hub + rotas
  App.css              → estilos do hub (mesma paleta do index.html original)
  reports/
    DRE.jsx
    Balancete.jsx
    BalancoPatrimonial.jsx
    Razao.jsx
```

## Observação sobre a logo BHub

Os quatro relatórios enviados já utilizam a logo oficial correta,
conferida contra `bhub-logo-snippet.md` (mesmo `viewBox="0 0 99.11
100.21"`, retângulo de fundo `#0f1726` e path do ícone). Nenhuma
alteração de logo foi necessária. Também não foram encontrados
componentes proibidos (`PageBreak`, `SectionDivider`) nem alternância
preto e branco em nenhum dos arquivos.
