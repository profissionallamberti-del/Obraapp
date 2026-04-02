import { useState } from "react";

/* ── TOKENS ─────────────────────────────────────────────────── */
const T = {
  bg: "#F5F6FA",
  white: "#FFFFFF",
  border: "#EAECF2",
  accent: "#2563EB",
  accentSoft: "#EBF2FF",
  accentDeep: "#1D4ED8",
  green: "#16A34A",
  greenSoft: "#DCFCE7",
  amber: "#D97706",
  amberSoft: "#FEF3C7",
  red: "#DC2626",
  redSoft: "#FEE2E2",
  purple: "#7C3AED",
  purpleSoft: "#EDE9FE",
  slate: "#64748B",
  text: "#0F172A",
  textSec: "#475569",
  textMuted: "#94A3B8",
  card: "#FFFFFF",
  navBg: "#FFFFFF",
};

const roleColor  = { arquiteto: T.accent,  cliente: T.amber,     prestador1: T.green,  prestador2: T.purple };
const roleSoft   = { arquiteto: T.accentSoft, cliente: T.amberSoft, prestador1: T.greenSoft, prestador2: T.purpleSoft };
const roleLabel  = { arquiteto: "Arquiteto", cliente: "Cliente", prestador1: "Prestador I", prestador2: "Prestador II" };

/* ── DATA ───────────────────────────────────────────────────── */
const USERS = [
  { id:"arq1", name:"Ana Lima",      role:"arquiteto",  avatar:"AL", email:"ana@estudio.arq",       senha:"123" },
  { id:"cli1", name:"Roberto Faria", role:"cliente",    avatar:"RF", email:"roberto@faria.com",      senha:"123" },
  { id:"pre1", name:"Carlos Souza",  role:"prestador1", avatar:"CS", email:"carlos@construtora.com", senha:"123" },
  { id:"pre2", name:"Elétrica Pro",  role:"prestador1", avatar:"EP", email:"contato@eletrica.com",   senha:"123" },
  { id:"pre3", name:"João Pereira",  role:"prestador2", avatar:"JP", email:"joao@hidraulica.com",    senha:"123" },
];

const ETAPAS = [
  { id:"e1", nome:"Demolição e Limpeza",      progresso:100, cor:T.green,  responsavel:"pre1", inicio:"01/02", fim:"15/02" },
  { id:"e2", nome:"Estrutura e Alvenaria",    progresso:80,  cor:T.accent, responsavel:"pre1", inicio:"16/02", fim:"30/03" },
  { id:"e3", nome:"Instalações Elétricas",    progresso:55,  cor:T.purple, responsavel:"pre2", inicio:"01/03", fim:"20/04" },
  { id:"e4", nome:"Instalações Hidráulicas",  progresso:40,  cor:T.amber,  responsavel:"pre3", inicio:"10/03", fim:"25/04" },
  { id:"e5", nome:"Revestimentos",            progresso:10,  cor:"#0891B2",responsavel:"pre1", inicio:"01/05", fim:"10/06" },
  { id:"e6", nome:"Acabamentos Finais",       progresso:0,   cor:T.textMuted, responsavel:"pre1", inicio:"15/06", fim:"10/08" },
];

const TAREFAS = [
  { id:"t1", titulo:"Revisão planta elétrica",   etapa:"e3", responsavel:"pre2", prazo:"28/03", status:"aguardando", prioridade:"alta",  bloqueio:null },
  { id:"t2", titulo:"Aprovação layout cozinha",  etapa:"e5", responsavel:"cli1", prazo:"30/03", status:"aberta",     prioridade:"alta",  bloqueio:null },
  { id:"t3", titulo:"Fornecimento argamassa",    etapa:"e2", responsavel:"pre1", prazo:"02/04", status:"andamento",  prioridade:"media", bloqueio:null },
  { id:"t4", titulo:"Inspeção estrutural",        etapa:"e2", responsavel:"arq1", prazo:"01/04", status:"aberta",     prioridade:"alta",  bloqueio:"Aguardando liberação da prefeitura" },
  { id:"t5", titulo:"Instalação quadro elétrico",etapa:"e3", responsavel:"pre2", prazo:"29/03", status:"andamento",  prioridade:"media", bloqueio:null },
  { id:"t6", titulo:"Demolição parede lateral",  etapa:"e1", responsavel:"pre1", prazo:"15/02", status:"concluida",  prioridade:"baixa", bloqueio:null },
];

const DOCS = [
  { id:"d1", nome:"Planta Baixa",       versao:"Rev.3", cat:"Plantas",     data:"25/03", por:"arq1", status:"aprovado",   tipo:"pdf" },
  { id:"d2", nome:"Cronograma Geral",   versao:"v2",    cat:"Cronogramas", data:"22/03", por:"pre1", status:"vigente",    tipo:"xls" },
  { id:"d3", nome:"Orçamento Elétrica", versao:"v1",    cat:"Orçamentos",  data:"20/03", por:"pre2", status:"aprovado",   tipo:"pdf" },
  { id:"d4", nome:"Memorial Descritivo",versao:"v1",    cat:"Memoriais",   data:"18/03", por:"arq1", status:"vigente",    tipo:"doc" },
  { id:"d5", nome:"Contrato de Obra",   versao:"v1",    cat:"Contratos",   data:"10/03", por:"arq1", status:"aprovado",   tipo:"pdf" },
  { id:"d6", nome:"Projeto Hidráulico", versao:"Rev.1", cat:"Plantas",     data:"15/03", por:"pre3", status:"em-revisao", tipo:"pdf" },
];

const FOTOS = [
  { id:"f1", titulo:"Demolição concluída",     etapa:"e1", data:"15/02", por:"pre1", obs:"Parede removida conforme projeto.",           status:"validado", emoji:"🏗️" },
  { id:"f2", titulo:"Viga Principal",           etapa:"e2", data:"22/03", por:"pre1", obs:"Concretagem sem intercorrências.",            status:"validado", emoji:"🧱" },
  { id:"f3", titulo:"Eletrodutos instalados",   etapa:"e3", data:"26/03", por:"pre2", obs:"Eletrodutos conforme planta Rev.3.",          status:"pendente", emoji:"⚡" },
  { id:"f4", titulo:"Tubulação água fria",       etapa:"e4", data:"27/03", por:"pre3", obs:"Início da tubulação principal.",             status:"pendente", emoji:"💧" },
];

const MSGS_INIT = [
  { id:1, de:"arq1", texto:"Precisamos revisar o layout da cozinha. Arquivo atualizado enviado.", hora:"09:14", tag:"informativo", canal:"Geral" },
  { id:2, de:"pre1", texto:"Recebido! Vou conferir com a equipe amanhã cedo.", hora:"09:31", tag:null, canal:"Geral" },
  { id:3, de:"cli1", texto:"Posso acompanhar também? Quero ver como ficou.", hora:"10:02", tag:null, canal:"Geral" },
  { id:4, de:"arq1", texto:"Claro Roberto! O novo layout tem 15% mais bancada útil.", hora:"10:08", tag:"aprovado", canal:"Geral" },
  { id:5, de:"pre2", texto:"Preciso de acesso amanhã para instalar o quadro elétrico.", hora:"11:30", tag:"pendente", canal:"Geral" },
  { id:6, de:"pre1", texto:"Autorizado! Portaria avisada. Pode chegar a partir das 8h.", hora:"11:45", tag:null, canal:"Geral" },
];

/* ── HELPERS ────────────────────────────────────────────────── */
const gU = (id) => USERS.find(u => u.id === id) || {};
const gE = (id) => ETAPAS.find(e => e.id === id) || {};
const prog = Math.round(ETAPAS.reduce((a,e)=>a+e.progresso,0)/ETAPAS.length);

const STATUS_CFG = {
  aberta:      { label:"Não iniciada",      bg:"#F1F5F9", color:T.slate },
  andamento:   { label:"Em andamento",      bg:T.accentSoft, color:T.accent },
  aguardando:  { label:"Aguard. validação", bg:T.amberSoft,  color:T.amber },
  concluida:   { label:"Concluída",         bg:T.greenSoft,  color:T.green },
  bloqueada:   { label:"Bloqueada",         bg:T.redSoft,    color:T.red },
};
const DOC_CFG = {
  aprovado:   { label:"Aprovado",   bg:T.greenSoft,  color:T.green },
  vigente:    { label:"Vigente",    bg:T.accentSoft, color:T.accent },
  "em-revisao":{ label:"Em revisão",bg:T.amberSoft,  color:T.amber },
};
const TAG_CFG = {
  informativo:{ bg:T.accentSoft, color:T.accent },
  pendente:   { bg:T.amberSoft,  color:T.amber },
  aprovado:   { bg:T.greenSoft,  color:T.green },
  urgente:    { bg:T.redSoft,    color:T.red },
  dúvida:     { bg:T.purpleSoft, color:T.purple },
};
const DOC_ICON = { pdf:"📄", xls:"📊", doc:"📝", img:"🖼️" };
const PRIO_COLOR = { alta:T.red, media:T.amber, baixa:T.green };

/* ── CSS ────────────────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Clash+Display:wght@500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Sora:wght@600;700;800&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{height:100%;-webkit-text-size-adjust:100%;}
body{
  font-family:'DM Sans',sans-serif;
  background:${T.bg};
  color:${T.text};
  height:100%;
  -webkit-font-smoothing:antialiased;
  overscroll-behavior:none;
}
#root{height:100%;}
::-webkit-scrollbar{display:none;}

/* ── SHELL ── */
.shell{
  display:flex; flex-direction:column;
  height:100%; max-width:430px;
  margin:0 auto;
  background:${T.bg};
  position:relative;
  box-shadow:0 0 60px rgba(0,0,0,.12);
}

/* ── TOP BAR ── */
.topbar{
  display:flex; align-items:center; justify-content:space-between;
  padding:14px 20px 10px;
  background:${T.white};
  border-bottom:1px solid ${T.border};
  flex-shrink:0;
  position:sticky; top:0; z-index:10;
}
.tb-left{display:flex;align-items:center;gap:10px;}
.tb-logo{
  width:32px;height:32px;
  background:${T.accent};border-radius:9px;
  display:flex;align-items:center;justify-content:center;
  font-family:'Sora',sans-serif;font-weight:800;font-size:13px;color:white;
  flex-shrink:0;
}
.tb-title{font-family:'Sora',sans-serif;font-weight:700;font-size:17px;color:${T.text};}
.tb-right{display:flex;align-items:center;gap:8px;}
.icon-btn{
  width:38px;height:38px;border-radius:50%;
  background:${T.bg};border:none;
  display:flex;align-items:center;justify-content:center;
  font-size:17px;cursor:pointer;position:relative;
}
.notif-dot{
  position:absolute;top:6px;right:6px;
  width:8px;height:8px;background:${T.red};
  border-radius:50%;border:2px solid white;
}
.avatar-btn{
  width:36px;height:36px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;
  font-size:12px;font-weight:700;color:white;cursor:pointer;
  border:2px solid white;
  box-shadow:0 2px 8px rgba(0,0,0,.15);
}

/* ── SCROLL AREA ── */
.page{
  flex:1;overflow-y:auto;
  padding:0 0 80px;
  -webkit-overflow-scrolling:touch;
}
@keyframes slideUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}
.page{animation:slideUp .2s ease;}

/* ── BOTTOM NAV ── */
.bottom-nav{
  position:sticky; bottom:0;
  display:flex;align-items:stretch;
  background:${T.navBg};
  border-top:1px solid ${T.border};
  padding-bottom:env(safe-area-inset-bottom,0);
  z-index:20;
  flex-shrink:0;
  box-shadow:0 -4px 20px rgba(0,0,0,.06);
}
.bn-item{
  flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:10px 4px 8px;cursor:pointer;
  border:none;background:none;
  transition:all .15s;
  gap:4px;
  position:relative;
}
.bn-icon{font-size:20px;line-height:1;transition:transform .15s;}
.bn-label{font-size:10px;font-weight:600;color:${T.textMuted};transition:color .15s;letter-spacing:.2px;}
.bn-item.on .bn-icon{transform:translateY(-1px);}
.bn-item.on .bn-label{color:${T.accent};}
.bn-dot{position:absolute;top:8px;right:calc(50% - 14px);width:7px;height:7px;background:${T.red};border-radius:50%;border:2px solid white;}

/* ── SECTION HEADER ── */
.sec-head{
  display:flex;align-items:center;justify-content:space-between;
  padding:20px 20px 12px;
}
.sec-title{font-family:'Sora',sans-serif;font-weight:700;font-size:15px;color:${T.text};}
.sec-link{font-size:13px;font-weight:600;color:${T.accent};}

/* ── HERO CARD (dashboard) ── */
.hero{
  margin:16px 16px 0;
  background:linear-gradient(135deg,${T.accent} 0%,${T.accentDeep} 100%);
  border-radius:20px;
  padding:22px 20px 20px;
  color:white;
  position:relative;
  overflow:hidden;
}
.hero::before{
  content:'';position:absolute;
  top:-30px;right:-30px;
  width:160px;height:160px;
  background:rgba(255,255,255,.08);
  border-radius:50%;
}
.hero::after{
  content:'';position:absolute;
  bottom:-40px;right:20px;
  width:100px;height:100px;
  background:rgba(255,255,255,.05);
  border-radius:50%;
}
.hero-label{font-size:11px;font-weight:600;opacity:.75;letter-spacing:.8px;text-transform:uppercase;margin-bottom:4px;}
.hero-project{font-family:'Sora',sans-serif;font-weight:800;font-size:22px;letter-spacing:-.3px;margin-bottom:14px;}
.hero-progress-label{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:7px;}
.hero-pct{font-family:'Sora',sans-serif;font-weight:800;font-size:28px;letter-spacing:-1px;}
.hero-deadline{font-size:12px;opacity:.75;}
.hero-bar{height:7px;background:rgba(255,255,255,.25);border-radius:10px;overflow:hidden;}
.hero-bar-fill{height:7px;background:white;border-radius:10px;transition:width .8s ease;}
.hero-stats{display:flex;gap:0;margin-top:16px;background:rgba(0,0,0,.15);border-radius:12px;overflow:hidden;}
.hero-stat{flex:1;padding:10px 0;text-align:center;}
.hero-stat+.hero-stat{border-left:1px solid rgba(255,255,255,.1);}
.hero-stat-val{font-family:'Sora',sans-serif;font-weight:800;font-size:18px;}
.hero-stat-lbl{font-size:10px;opacity:.7;letter-spacing:.3px;margin-top:1px;}

/* ── GENERIC CARD ── */
.card{
  background:${T.white};
  border-radius:16px;
  border:1px solid ${T.border};
  overflow:hidden;
  box-shadow:0 1px 3px rgba(0,0,0,.05);
}
.card-pad{padding:16px;}
.card-title{font-family:'Sora',sans-serif;font-weight:700;font-size:14px;color:${T.text};margin-bottom:14px;}

/* ── ETAPA ROW ── */
.etapa-row{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid ${T.border};}
.etapa-row:last-child{border-bottom:none;}
.etapa-dot{width:10px;height:10px;border-radius:50%;flex-shrink:0;}
.etapa-name{flex:1;font-size:13.5px;font-weight:500;color:${T.text};min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.etapa-bar-wrap{width:80px;flex-shrink:0;}
.etapa-pct{font-size:12px;font-weight:700;width:30px;text-align:right;flex-shrink:0;}
.pbar{height:5px;background:${T.border};border-radius:10px;overflow:hidden;}
.pbar-fill{height:5px;border-radius:10px;transition:width .6s ease;}

/* ── ALERT ITEM ── */
.alert-item{display:flex;gap:12px;align-items:flex-start;padding:12px 16px;border-bottom:1px solid ${T.border};}
.alert-item:last-child{border-bottom:none;}
.alert-ico{width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0;}
.alert-title{font-size:13.5px;font-weight:700;color:${T.text};}
.alert-desc{font-size:12.5px;color:${T.textSec};margin-top:2px;line-height:1.4;}

/* ── ACTIVITY ITEM ── */
.act-item{display:flex;gap:11px;padding:13px 16px;border-bottom:1px solid ${T.border};}
.act-item:last-child{border-bottom:none;}
.act-av{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:white;flex-shrink:0;}
.act-name{font-size:13px;font-weight:700;color:${T.text};}
.act-role{font-size:11px;color:${T.textMuted};font-weight:500;}
.act-text{font-size:13px;color:${T.textSec};margin-top:3px;line-height:1.45;}
.act-time{font-size:11px;color:${T.textMuted};margin-top:3px;}

/* ── PILL ── */
.pill{display:inline-flex;align-items:center;font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:20px;white-space:nowrap;}

/* ── SCROLL CHIPS ── */
.chips-scroll{display:flex;gap:8px;padding:0 16px 14px;overflow-x:auto;-webkit-overflow-scrolling:touch;}
.chips-scroll::-webkit-scrollbar{display:none;}
.chip{
  padding:8px 16px;border-radius:20px;
  border:1.5px solid ${T.border};background:${T.white};
  color:${T.textSec};font-size:13px;font-weight:600;
  cursor:pointer;white-space:nowrap;flex-shrink:0;
  font-family:'DM Sans',sans-serif;
  transition:all .12s;
}
.chip.on{background:${T.accent};border-color:${T.accent};color:white;}

/* ── TASK CARD ── */
.task-card{
  background:${T.white};border-radius:14px;
  border:1px solid ${T.border};
  margin:0 16px 10px;padding:16px;
  box-shadow:0 1px 4px rgba(0,0,0,.04);
}
.task-title{font-size:15px;font-weight:700;color:${T.text};margin-bottom:8px;}
.task-meta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;}
.task-etapa{display:flex;align-items:center;gap:5px;font-size:12px;color:${T.textSec};font-weight:500;}
.task-prazo{font-size:12px;color:${T.textMuted};}
.task-block{
  display:flex;align-items:center;gap:5px;
  font-size:12px;color:${T.red};
  background:${T.redSoft};padding:6px 10px;border-radius:8px;
  margin-top:10px;font-weight:500;
}
.task-footer{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid ${T.border};}
.user-row{display:flex;align-items:center;gap:7px;}
.user-av{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;color:white;}
.user-name{font-size:12px;color:${T.textSec};font-weight:500;}

/* ── DOC CARD ── */
.doc-card{
  display:flex;align-items:center;gap:14px;
  padding:14px 16px;
  background:${T.white};
  border-bottom:1px solid ${T.border};
}
.doc-card:last-child{border-bottom:none;}
.doc-ico-box{
  width:44px;height:44px;border-radius:12px;
  background:${T.bg};display:flex;align-items:center;justify-content:center;
  font-size:22px;flex-shrink:0;
}
.doc-name{font-size:14px;font-weight:700;color:${T.text};}
.doc-meta{font-size:12px;color:${T.textMuted};margin-top:2px;}
.doc-arrow{font-size:17px;color:${T.textMuted};flex-shrink:0;}

/* ── FOTO CARD ── */
.foto-card{
  background:${T.white};border-radius:16px;
  border:1px solid ${T.border};
  margin:0 16px 12px;
  overflow:hidden;
  box-shadow:0 1px 4px rgba(0,0,0,.05);
}
.foto-thumb{
  height:140px;display:flex;align-items:center;justify-content:center;font-size:60px;
}
.foto-body{padding:14px 16px;}
.foto-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:8px;}
.foto-title{font-size:15px;font-weight:700;color:${T.text};}
.foto-meta{font-size:12.5px;color:${T.textSec};margin-bottom:6px;}
.foto-obs{font-size:12.5px;color:${T.textMuted};font-style:italic;line-height:1.45;border-left:3px solid ${T.border};padding-left:9px;}
.foto-actions{display:flex;gap:10px;margin-top:14px;}
.btn-ok{flex:1;padding:12px;border:none;border-radius:12px;background:${T.green};color:white;font-size:14px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;}
.btn-comment{flex:1;padding:12px;border:1.5px solid ${T.border};border-radius:12px;background:${T.white};color:${T.textSec};font-size:14px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;}

/* ── CHAT ── */
.chat-topbar{
  padding:12px 16px 8px;
  border-bottom:1px solid ${T.border};
  background:${T.white};
  flex-shrink:0;
}
.chat-tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;}
.chat-tabs::-webkit-scrollbar{display:none;}
.chat-tab{
  padding:7px 16px;border-radius:20px;
  font-size:13px;font-weight:600;white-space:nowrap;flex-shrink:0;
  cursor:pointer;transition:all .12s;
  border:1.5px solid ${T.border};background:${T.white};color:${T.textSec};
  font-family:'DM Sans',sans-serif;
}
.chat-tab.on{background:${T.accent};border-color:${T.accent};color:white;}
.chat-messages{flex:1;overflow-y:auto;padding:14px 14px 10px;display:flex;flex-direction:column;gap:12px;}
.bubble-wrap{display:flex;gap:9px;align-items:flex-end;}
.bubble-wrap.mine{flex-direction:row-reverse;}
.bav{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:white;flex-shrink:0;}
.bubble{max-width:75%;padding:11px 14px;border-radius:18px 18px 18px 4px;background:${T.white};border:1px solid ${T.border};box-shadow:0 1px 4px rgba(0,0,0,.04);}
.bubble.mine{background:${T.accent};border-color:${T.accent};border-radius:18px 18px 4px 18px;}
.bubble-sender{font-size:11.5px;font-weight:700;margin-bottom:4px;}
.bubble-text{font-size:14px;line-height:1.45;}
.bubble.mine .bubble-text{color:white;}
.bubble.mine .bubble-time{color:rgba(255,255,255,.65);}
.bubble-time{font-size:10.5px;color:${T.textMuted};margin-top:4px;text-align:right;}
.bubble-tag{display:inline-block;font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px;margin-top:6px;}
.chat-input-wrap{
  padding:10px 12px;background:${T.white};
  border-top:1px solid ${T.border};flex-shrink:0;
  padding-bottom:max(10px, env(safe-area-inset-bottom));
}
.chat-input-row{display:flex;gap:8px;align-items:center;background:${T.bg};border-radius:24px;padding:8px 8px 8px 16px;}
.chat-inp{flex:1;background:none;border:none;outline:none;font-family:'DM Sans',sans-serif;font-size:15px;color:${T.text};}
.chat-inp::placeholder{color:${T.textMuted};}
.send-btn{width:38px;height:38px;border-radius:50%;background:${T.accent};border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:16px;flex-shrink:0;transition:all .15s;}
.send-btn:active{transform:scale(.95);}
.attach-btn{background:none;border:none;cursor:pointer;font-size:20px;padding:4px;color:${T.textMuted};}

/* ── CRONOGRAMA ── */
.crono-item{display:flex;gap:14px;padding:0 16px 20px;}
.crono-left{display:flex;flex-direction:column;align-items:center;flex-shrink:0;}
.crono-circle{width:38px;height:38px;border-radius:50%;border:2.5px solid;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;flex-shrink:0;}
.crono-vline{width:2px;flex:1;min-height:20px;margin-top:4px;}
.crono-body{flex:1;padding-top:4px;}
.crono-name{font-size:15px;font-weight:700;color:${T.text};margin-bottom:4px;}
.crono-dates{font-size:12px;color:${T.textMuted};margin-bottom:8px;}
.crono-resp{display:flex;align-items:center;gap:6px;margin-top:8px;}

/* ── EQUIPE ── */
.member-item{
  display:flex;align-items:center;gap:14px;
  padding:14px 16px;border-bottom:1px solid ${T.border};
}
.member-item:last-child{border-bottom:none;}
.m-av{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;color:white;flex-shrink:0;}
.m-name{font-size:15px;font-weight:700;color:${T.text};}
.m-role{font-size:12px;color:${T.textMuted};margin-top:2px;}
.m-email{font-size:12px;color:${T.textSec};margin-top:1px;}
.m-chevron{font-size:17px;color:${T.textMuted};margin-left:auto;}

/* ── LOGIN ── */
.login-shell{
  display:flex;flex-direction:column;
  min-height:100%;background:white;
  max-width:430px;margin:0 auto;
}
.login-hero{
  background:linear-gradient(145deg,${T.accent} 0%,${T.accentDeep} 100%);
  padding:56px 28px 40px;color:white;
  flex-shrink:0;
}
.login-logo-row{display:flex;align-items:center;gap:12px;margin-bottom:28px;}
.login-logo-box{width:44px;height:44px;background:rgba(255,255,255,.2);border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:'Sora',sans-serif;font-weight:800;font-size:17px;}
.login-logo-name{font-family:'Sora',sans-serif;font-weight:800;font-size:20px;}
.login-logo-sub{font-size:11px;opacity:.75;margin-top:1px;}
.login-headline{font-family:'Sora',sans-serif;font-weight:800;font-size:26px;letter-spacing:-.5px;line-height:1.2;}
.login-sub{font-size:14px;opacity:.8;margin-top:8px;line-height:1.5;}
.login-form{flex:1;padding:28px 24px;display:flex;flex-direction:column;gap:0;}
.login-label{font-size:13px;font-weight:700;color:${T.textSec};margin-bottom:8px;display:block;}
.login-input{
  width:100%;padding:15px 16px;
  border:1.5px solid ${T.border};border-radius:14px;
  font-family:'DM Sans',sans-serif;font-size:16px;color:${T.text};
  background:${T.bg};outline:none;
  transition:border .15s,background .15s;
  margin-bottom:16px;
  -webkit-appearance:none;
}
.login-input:focus{border-color:${T.accent};background:white;}
.login-btn{
  width:100%;padding:16px;margin-top:4px;
  background:${T.accent};color:white;border:none;border-radius:14px;
  font-family:'DM Sans',sans-serif;font-size:16px;font-weight:700;
  cursor:pointer;transition:all .15s;
  -webkit-tap-highlight-color:transparent;
}
.login-btn:active{transform:scale(.98);background:${T.accentDeep};}
.login-err{font-size:13px;color:${T.red};background:${T.redSoft};padding:11px 14px;border-radius:10px;margin-bottom:14px;font-weight:500;}
.login-divider{display:flex;align-items:center;gap:12px;margin:22px 0 16px;}
.login-divider-line{flex:1;height:1px;background:${T.border};}
.login-divider-text{font-size:12px;color:${T.textMuted};font-weight:600;}
.demo-btn{
  display:flex;align-items:center;gap:12px;
  padding:13px 14px;border-radius:12px;
  background:${T.bg};border:1.5px solid ${T.border};
  cursor:pointer;transition:all .12s;margin-bottom:9px;
  -webkit-tap-highlight-color:transparent;
}
.demo-btn:active{background:${T.accentSoft};border-color:${T.accent};}
.demo-av{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:white;flex-shrink:0;}
.demo-info{flex:1;}
.demo-name{font-size:14px;font-weight:700;color:${T.text};}
.demo-role{font-size:12px;color:${T.textMuted};}
.demo-arrow{font-size:16px;color:${T.textMuted};}

/* ── SECTION GROUP ── */
.group-label{
  font-size:11px;font-weight:700;color:${T.textMuted};
  text-transform:uppercase;letter-spacing:.9px;
  padding:18px 20px 8px;
}
/* ── ADD BTN ── */
.add-fab{
  position:fixed;bottom:88px;right:20px;
  width:52px;height:52px;border-radius:50%;
  background:${T.accent};color:white;border:none;
  font-size:24px;display:flex;align-items:center;justify-content:center;
  cursor:pointer;
  box-shadow:0 4px 20px rgba(37,99,235,.4);
  z-index:15;transition:all .15s;
}
.add-fab:active{transform:scale(.92);}
`;

/* ── BOTTOM NAV CONFIG ── */
const TABS = [
  { id:"home",     icon:"🏠", label:"Início" },
  { id:"chat",     icon:"💬", label:"Chat",    badge:true },
  { id:"tarefas",  icon:"✅", label:"Tarefas" },
  { id:"docs",     icon:"📁", label:"Docs" },
  { id:"mais",     icon:"⋯",  label:"Mais" },
];

const MAIS_ITEMS = [
  { id:"cronograma", icon:"📅", label:"Cronograma",          desc:"Linha do tempo da obra" },
  { id:"fotos",      icon:"📸", label:"Fotos e Evidências",  desc:"Registro fotográfico" },
  { id:"equipe",     icon:"👥", label:"Equipe e Acessos",    desc:"Membros do projeto" },
  { id:"relatorios", icon:"📊", label:"Relatórios",          desc:"Exportar informações" },
];

/* ── APP ─────────────────────────────────────────────────────── */
export default function ObraSync() {
  const [user,    setUser]    = useState(null);
  const [email,   setEmail]   = useState("");
  const [senha,   setSenha]   = useState("");
  const [err,     setErr]     = useState("");
  const [tab,     setTab]     = useState("home");
  const [room,    setRoom]    = useState("Geral");
  const [msgs,    setMsgs]    = useState(MSGS_INIT);
  const [msgIn,   setMsgIn]   = useState("");
  const [tFilter, setTFilter] = useState("todos");
  const [docCat,  setDocCat]  = useState("Todos");
  const [maisView,setMaisView]= useState(null); // cronograma|fotos|equipe|relatorios

  const login = () => {
    const f = USERS.find(u => u.email === email && u.senha === senha);
    if (f) { setUser(f); setErr(""); } else setErr("E-mail ou senha incorretos.");
  };

  const sendMsg = () => {
    if (!msgIn.trim()) return;
    setMsgs(p => [...p, { id:Date.now(), de:user.id, texto:msgIn, hora:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}), tag:null, canal:room }]);
    setMsgIn("");
  };

  const rc = user ? roleColor[user.role] : T.accent;
  const filtTasks = TAREFAS.filter(t => tFilter === "todos" || t.status === tFilter);
  const docCats = ["Todos", ...Array.from(new Set(DOCS.map(d => d.cat)))];
  const filtDocs = docCat === "Todos" ? DOCS : DOCS.filter(d => d.cat === docCat);

  /* ── TAB TITLE ── */
  const tabTitle = () => {
    if (maisView) return MAIS_ITEMS.find(m=>m.id===maisView)?.label || "Mais";
    return { home:"Visão Geral", chat:"Conversas", tarefas:"Tarefas", docs:"Documentos", mais:"Mais" }[tab];
  };

  /* ─── LOGIN ─── */
  if (!user) return (
    <>
      <style>{CSS}</style>
      <div className="login-shell">
        <div className="login-hero">
          <div className="login-logo-row">
            <div className="login-logo-box">OS</div>
            <div><div className="login-logo-name">ObraSync</div><div className="login-logo-sub">Gestão de Obra</div></div>
          </div>
          <div className="login-headline">Sua obra na palma da mão.</div>
          <div className="login-sub">Comunicação, documentos e progresso em um só lugar.</div>
        </div>
        <div className="login-form">
          {err && <div className="login-err">⚠ {err}</div>}
          <label className="login-label">E-mail</label>
          <input className="login-input" type="email" placeholder="seu@email.com" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&login()} />
          <label className="login-label">Senha</label>
          <input className="login-input" type="password" placeholder="••••••••" value={senha} onChange={e=>setSenha(e.target.value)} onKeyDown={e=>e.key==="Enter"&&login()} />
          <button className="login-btn" onClick={login}>Entrar →</button>
          <div className="login-divider"><div className="login-divider-line"/><span className="login-divider-text">ou acesse como</span><div className="login-divider-line"/></div>
          {USERS.map(u => (
            <div key={u.id} className="demo-btn" onClick={()=>{setEmail(u.email);setSenha(u.senha);}}>
              <div className="demo-av" style={{background:roleColor[u.role]}}>{u.avatar}</div>
              <div className="demo-info"><div className="demo-name">{u.name}</div><div className="demo-role">{roleLabel[u.role]}</div></div>
              <div className="demo-arrow">›</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );

  /* ─── INNER VIEWS (mais) ─── */
  const renderMais = () => {
    if (maisView === "cronograma") return (
      <div className="page">
        <div style={{padding:"16px 16px 0"}}>
          <p style={{fontSize:13.5,color:T.textSec,lineHeight:1.6}}>Etapas personalizadas da obra. Arquiteto e Prestador I podem criar e editar.</p>
        </div>
        <div style={{padding:"16px 0 0"}}>
          {ETAPAS.map((e,i)=>{
            const u=gU(e.responsavel);
            return (
              <div key={e.id} className="crono-item">
                <div className="crono-left">
                  <div className="crono-circle" style={{borderColor:e.cor,background:e.progresso===100?e.cor:"white",color:e.progresso===100?"white":e.cor}}>{e.progresso===100?"✓":i+1}</div>
                  {i<ETAPAS.length-1&&<div className="crono-vline" style={{background:e.progresso===100?e.cor:T.border}}/>}
                </div>
                <div className="crono-body">
                  <div className="crono-name">{e.nome}</div>
                  <div className="crono-dates">{e.inicio} → {e.fim}</div>
                  <div className="pbar"><div className="pbar-fill" style={{width:`${e.progresso}%`,background:e.cor}}/></div>
                  <div className="crono-resp">
                    <div className="user-av" style={{background:roleColor[u.role]||T.slate,width:22,height:22,fontSize:8}}>{u.avatar}</div>
                    <span style={{fontSize:12,color:T.textMuted}}>{u.name}</span>
                    <span style={{marginLeft:"auto",fontSize:12,fontWeight:700,color:e.cor}}>{e.progresso}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {(user.role==="arquiteto"||user.role==="prestador1")&&(
          <div style={{padding:"0 16px 20px"}}>
            <button style={{width:"100%",padding:"15px",background:T.accentSoft,border:`1.5px solid ${T.accent}`,borderRadius:14,color:T.accent,fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}>＋ Nova Etapa</button>
          </div>
        )}
      </div>
    );

    if (maisView === "fotos") return (
      <div className="page">
        {FOTOS.map(f=>{
          const u=gU(f.por); const e=gE(f.etapa);
          const fs=f.status==="validado"?{bg:T.greenSoft,color:T.green,label:"✓ Validado"}:{bg:T.amberSoft,color:T.amber,label:"◎ Pendente"};
          return (
            <div key={f.id} className="foto-card">
              <div className="foto-thumb" style={{background:e.cor?e.cor+"18":T.bg}}>{f.emoji}</div>
              <div className="foto-body">
                <div className="foto-head">
                  <div className="foto-title">{f.titulo}</div>
                  <span className="pill" style={{background:fs.bg,color:fs.color,fontSize:11}}>{fs.label}</span>
                </div>
                <div className="foto-meta">
                  <span style={{display:"inline-block",width:8,height:8,borderRadius:"50%",background:e.cor,marginRight:5,verticalAlign:"middle"}}/>
                  {e.nome} · {f.data}
                </div>
                <div style={{display:"flex",alignItems:"center",gap:7,marginTop:8}}>
                  <div className="user-av" style={{background:roleColor[u.role]||T.slate,width:24,height:24,fontSize:9}}>{u.avatar}</div>
                  <span style={{fontSize:12.5,color:T.textMuted}}>{u.name}</span>
                </div>
                {f.obs&&<div className="foto-obs">{f.obs}</div>}
                {f.status==="pendente"&&user.role==="arquiteto"&&(
                  <div className="foto-actions">
                    <button className="btn-ok">✓ Validar</button>
                    <button className="btn-comment">Comentar</button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );

    if (maisView === "equipe") return (
      <div className="page">
        {["arquiteto","cliente","prestador1","prestador2"].map(role=>{
          const members=USERS.filter(u=>u.role===role);
          return (
            <div key={role}>
              <div className="group-label">{roleLabel[role]}</div>
              <div className="card" style={{margin:"0 16px 16px"}}>
                {members.map(u=>(
                  <div key={u.id} className="member-item">
                    <div className="m-av" style={{background:roleColor[role]}}>{u.avatar}</div>
                    <div style={{flex:1}}>
                      <div className="m-name">{u.name}</div>
                      <div className="m-role">{roleLabel[u.role]}</div>
                      <div className="m-email">{u.email}</div>
                    </div>
                    <div className="m-chevron">›</div>
                  </div>
                ))}
                {user.role==="arquiteto"&&(
                  <div style={{padding:"13px 16px",borderTop:`1px solid ${T.border}`,display:"flex",alignItems:"center",gap:10,cursor:"pointer"}}>
                    <div style={{width:46,height:46,borderRadius:"50%",border:`2px dashed ${T.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,color:T.textMuted}}>＋</div>
                    <span style={{fontSize:14,color:T.accent,fontWeight:600}}>Convidar {roleLabel[role]}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );

    if (maisView === "relatorios") return (
      <div className="page">
        <div className="group-label">Relatórios disponíveis</div>
        {[
          {ico:"📊",n:"Relatório de Progresso",d:"Resumo geral da obra"},
          {ico:"📋",n:"Relatório de Tarefas",d:"Por status e responsável"},
          {ico:"📅",n:"Cronograma em PDF",d:"Linha do tempo exportada"},
          {ico:"📸",n:"Registro Fotográfico",d:"Fotos por etapa"},
          {ico:"📁",n:"Pacote de Documentos",d:"Docs aprovados em ZIP"},
          {ico:"💬",n:"Histórico de Mensagens",d:"Log por canal"},
          {ico:"👥",n:"Equipe e Acessos",d:"Membros e permissões"},
        ].map((r,i)=>(
          <div key={i} className="card" style={{margin:"0 16px 10px",display:"flex",alignItems:"center",gap:14,padding:"16px"}}>
            <div style={{width:48,height:48,borderRadius:14,background:T.accentSoft,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{r.ico}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:15,fontWeight:700,color:T.text}}>{r.n}</div>
              <div style={{fontSize:12.5,color:T.textMuted,marginTop:2}}>{r.d}</div>
            </div>
            <div style={{fontSize:13,fontWeight:600,color:T.accent,flexShrink:0}}>Gerar</div>
          </div>
        ))}
      </div>
    );

    /* mais menu */
    return (
      <div className="page">
        <div className="group-label">Navegação</div>
        <div className="card" style={{margin:"0 16px"}}>
          {MAIS_ITEMS.map((m,i)=>(
            <div key={m.id} onClick={()=>setMaisView(m.id)} style={{display:"flex",alignItems:"center",gap:14,padding:"16px",borderBottom:i<MAIS_ITEMS.length-1?`1px solid ${T.border}`:"none",cursor:"pointer"}}>
              <div style={{width:44,height:44,borderRadius:12,background:T.accentSoft,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{m.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:15,fontWeight:700,color:T.text}}>{m.label}</div>
                <div style={{fontSize:12.5,color:T.textMuted,marginTop:1}}>{m.desc}</div>
              </div>
              <div style={{fontSize:18,color:T.textMuted}}>›</div>
            </div>
          ))}
        </div>
        <div className="group-label" style={{marginTop:8}}>Conta</div>
        <div className="card" style={{margin:"0 16px"}}>
          <div style={{display:"flex",alignItems:"center",gap:14,padding:"16px",borderBottom:`1px solid ${T.border}`}}>
            <div style={{width:48,height:48,borderRadius:"50%",background:rc,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:700,color:"white",flexShrink:0}}>{user.avatar}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:15,fontWeight:700,color:T.text}}>{user.name}</div>
              <div style={{fontSize:12.5,color:T.textMuted,marginTop:1}}>{roleLabel[user.role]} · {user.email}</div>
            </div>
          </div>
          <div onClick={()=>setUser(null)} style={{display:"flex",alignItems:"center",gap:14,padding:"16px",cursor:"pointer"}}>
            <div style={{width:44,height:44,borderRadius:12,background:T.redSoft,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>⏻</div>
            <span style={{fontSize:15,fontWeight:600,color:T.red}}>Sair do aplicativo</span>
          </div>
        </div>
      </div>
    );
  };

  /* ─── MAIN RENDER ─── */
  return (
    <>
      <style>{CSS}</style>
      <div className="shell">

        {/* TOP BAR */}
        <div className="topbar">
          <div className="tb-left">
            {(tab==="mais"&&maisView) ? (
              <button onClick={()=>setMaisView(null)} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",padding:"0 8px 0 0",color:T.accent}}>‹</button>
            ) : (
              <div className="tb-logo">OS</div>
            )}
            <div className="tb-title">{tabTitle()}</div>
          </div>
          <div className="tb-right">
            <button className="icon-btn">🔔<div className="notif-dot"/></button>
            <div className="avatar-btn" style={{background:rc}}>{user.avatar}</div>
          </div>
        </div>

        {/* PAGE CONTENT */}
        {tab === "home" && (
          <div className="page">
            {/* HERO */}
            <div className="hero">
              <div className="hero-label">Projeto Ativo</div>
              <div className="hero-project">Residência Faria</div>
              <div className="hero-progress-label">
                <div className="hero-pct">{prog}%</div>
                <div className="hero-deadline">Conclusão: 15 Ago 2026</div>
              </div>
              <div className="hero-bar"><div className="hero-bar-fill" style={{width:`${prog}%`}}/></div>
              <div className="hero-stats">
                <div className="hero-stat"><div className="hero-stat-val">139</div><div className="hero-stat-lbl">dias</div></div>
                <div className="hero-stat"><div className="hero-stat-val">{TAREFAS.filter(t=>t.status!=="concluida").length}</div><div className="hero-stat-lbl">tarefas</div></div>
                <div className="hero-stat"><div className="hero-stat-val">2</div><div className="hero-stat-lbl">aprovações</div></div>
                <div className="hero-stat"><div className="hero-stat-val">{FOTOS.filter(f=>f.status==="pendente").length}</div><div className="hero-stat-lbl">fotos</div></div>
              </div>
            </div>

            {/* ALERTAS */}
            <div className="sec-head"><span className="sec-title">⚠ Alertas</span><span className="sec-link" style={{color:T.red}}>2 itens</span></div>
            <div className="card" style={{margin:"0 16px"}}>
              {[{ico:"⏰",bg:T.amberSoft,t:"Prazo próximo",d:"Revisão Planta Elétrica — 28/03"},{ico:"🔒",bg:T.redSoft,t:"Tarefa bloqueada",d:"Inspeção Estrutural — aguardando prefeitura"}].map((a,i)=>(
                <div key={i} className="alert-item">
                  <div className="alert-ico" style={{background:a.bg}}>{a.ico}</div>
                  <div><div className="alert-title">{a.t}</div><div className="alert-desc">{a.d}</div></div>
                </div>
              ))}
            </div>

            {/* ETAPAS */}
            <div className="sec-head"><span className="sec-title">Etapas da Obra</span><span className="sec-link" onClick={()=>{setTab("mais");setMaisView("cronograma");}}>Ver todas →</span></div>
            <div className="card" style={{margin:"0 16px"}}>
              <div style={{padding:"4px 16px"}}>
                {ETAPAS.map(e=>(
                  <div key={e.id} className="etapa-row">
                    <div className="etapa-dot" style={{background:e.cor}}/>
                    <div className="etapa-name">{e.nome}</div>
                    <div className="etapa-bar-wrap"><div className="pbar"><div className="pbar-fill" style={{width:`${e.progresso}%`,background:e.cor}}/></div></div>
                    <div className="etapa-pct" style={{color:e.cor}}>{e.progresso}%</div>
                  </div>
                ))}
              </div>
            </div>

            {/* ATUALIZAÇÕES */}
            <div className="sec-head"><span className="sec-title">Atualizações</span><span className="sec-link" onClick={()=>setTab("chat")}>Ver chat →</span></div>
            <div className="card" style={{margin:"0 16px 20px"}}>
              {[...msgs].reverse().slice(0,4).map(m=>{
                const u=gU(m.de);
                return (
                  <div key={m.id} className="act-item">
                    <div className="act-av" style={{background:roleColor[u.role]||T.slate}}>{u.avatar}</div>
                    <div style={{flex:1}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline"}}>
                        <span className="act-name">{u.name}</span>
                        <span className="act-time">{m.hora}</span>
                      </div>
                      <div className="act-role">{roleLabel[u.role]}</div>
                      <div className="act-text">{m.texto}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === "chat" && (
          <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
            <div className="chat-topbar">
              <div className="chat-tabs">
                {["Geral","Arquitetura","Obra","Clientes"].map(r=>(
                  <button key={r} className={`chat-tab${room===r?" on":""}`} onClick={()=>setRoom(r)}># {r}</button>
                ))}
              </div>
            </div>
            <div className="chat-messages">
              {msgs.map(m=>{
                const u=gU(m.de); const isMe=m.de===user.id;
                const urc=roleColor[u.role]||T.slate;
                const tc=TAG_CFG[m.tag]||null;
                return (
                  <div key={m.id} className={`bubble-wrap${isMe?" mine":""}`}>
                    {!isMe&&<div className="bav" style={{background:urc}}>{u.avatar}</div>}
                    <div className={`bubble${isMe?" mine":""}`}>
                      {!isMe&&<div className="bubble-sender" style={{color:urc}}>{u.name} · <span style={{fontWeight:500,opacity:.7}}>{roleLabel[u.role]}</span></div>}
                      <div className="bubble-text">{m.texto}</div>
                      {tc&&m.tag&&<div className="bubble-tag" style={{background:tc.bg,color:tc.color}}>{m.tag}</div>}
                      <div className="bubble-time">{m.hora}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="chat-input-wrap">
              <div className="chat-input-row">
                <button className="attach-btn">📎</button>
                <input className="chat-inp" placeholder="Mensagem…" value={msgIn} onChange={e=>setMsgIn(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendMsg()}/>
                <button className="send-btn" onClick={sendMsg}>↑</button>
              </div>
            </div>
          </div>
        )}

        {tab === "tarefas" && (
          <div className="page">
            <div className="chips-scroll" style={{paddingTop:16}}>
              {[["todos","Todas"],["aberta","Não iniciada"],["andamento","Em andamento"],["aguardando","Validação"],["concluida","Concluídas"]].map(([v,l])=>(
                <button key={v} className={`chip${tFilter===v?" on":""}`} onClick={()=>setTFilter(v)}>{l}</button>
              ))}
            </div>
            {filtTasks.map(t=>{
              const u=gU(t.responsavel); const e=gE(t.etapa);
              const s=STATUS_CFG[t.status]||STATUS_CFG.aberta;
              const urc=roleColor[u.role]||T.slate;
              return (
                <div key={t.id} className="task-card">
                  <div className="task-title">{t.titulo}</div>
                  <div className="task-meta">
                    <div className="task-etapa"><div style={{width:8,height:8,borderRadius:"50%",background:e.cor||T.slate}}/>{e.nome||"—"}</div>
                    <div className="task-prazo">📅 {t.prazo}</div>
                    <div style={{display:"inline-flex",alignItems:"center",gap:4,fontSize:12,fontWeight:600,color:PRIO_COLOR[t.prioridade]}}>
                      <span style={{width:6,height:6,borderRadius:"50%",background:PRIO_COLOR[t.prioridade],display:"inline-block"}}/>
                      {t.prioridade}
                    </div>
                  </div>
                  {t.bloqueio&&<div className="task-block">🔒 {t.bloqueio}</div>}
                  <div className="task-footer">
                    <div className="user-row">
                      <div className="user-av" style={{background:urc}}>{u.avatar}</div>
                      <span className="user-name">{u.name}</span>
                    </div>
                    <span className="pill" style={{background:s.bg,color:s.color,fontSize:12}}>{s.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "docs" && (
          <div className="page">
            <div className="chips-scroll" style={{paddingTop:16}}>
              {docCats.map(c=>(
                <button key={c} className={`chip${docCat===c?" on":""}`} onClick={()=>setDocCat(c)}>{c}</button>
              ))}
            </div>
            <div className="card" style={{margin:"0 16px"}}>
              {filtDocs.map((d,i)=>{
                const u=gU(d.por); const ds=DOC_CFG[d.status];
                return (
                  <div key={d.id} className="doc-card" style={i<filtDocs.length-1?{}:{borderBottom:"none"}}>
                    <div className="doc-ico-box">{DOC_ICON[d.tipo]}</div>
                    <div style={{flex:1,minWidth:0}}>
                      <div className="doc-name">{d.nome}</div>
                      <div className="doc-meta">{d.versao} · {d.data}</div>
                      <div style={{display:"flex",alignItems:"center",gap:6,marginTop:6}}>
                        <span className="pill" style={{background:ds.bg,color:ds.color,fontSize:11,padding:"3px 8px"}}>{ds.label}</span>
                        <span style={{fontSize:11,color:T.textMuted,padding:"3px 8px",background:T.accentSoft,borderRadius:20,fontWeight:600}}>{d.cat}</span>
                      </div>
                    </div>
                    <div className="doc-arrow">›</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === "mais" && renderMais()}

        {/* FAB */}
        {(tab==="tarefas"||tab==="docs"||(tab==="mais"&&maisView==="fotos")) && (
          <button className="add-fab">＋</button>
        )}

        {/* BOTTOM NAV */}
        <div className="bottom-nav">
          {TABS.map(t=>(
            <button key={t.id} className={`bn-item${tab===t.id?" on":""}`} onClick={()=>{setTab(t.id);if(t.id!=="mais")setMaisView(null);}}>
              <span className="bn-icon">{t.icon}</span>
              <span className="bn-label" style={{color:tab===t.id?T.accent:T.textMuted}}>{t.label}</span>
              {t.badge&&tab!==t.id&&<div className="bn-dot"/>}
            </button>
          ))}
        </div>

      </div>
    </>
  );
}
