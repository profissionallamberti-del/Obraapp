import { useState } from "react";

/* ─── TOKENS ──────────────────────────────────────────────────── */
const C = {
  bg: "#F7F8FA",
  surface: "#FFFFFF",
  border: "#E8EAF0",
  borderStrong: "#D1D5E0",
  accent: "#2563EB",
  accentLight: "#EEF3FD",
  accentMid: "#DBEAFE",
  green: "#16A34A",
  greenLight: "#DCFCE7",
  amber: "#D97706",
  amberLight: "#FEF3C7",
  red: "#DC2626",
  redLight: "#FEE2E2",
  purple: "#7C3AED",
  purpleLight: "#EDE9FE",
  slate: "#64748B",
  slateLight: "#F1F5F9",
  text: "#0F172A",
  textSecondary: "#475569",
  textMuted: "#94A3B8",
  shadow: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)",
  shadowMd: "0 4px 16px rgba(0,0,0,0.07), 0 1px 4px rgba(0,0,0,0.04)",
  shadowLg: "0 10px 40px rgba(0,0,0,0.1)",
};

/* ─── MOCK DATA ───────────────────────────────────────────────── */
const CURRENT_USER = { id: "arq1", name: "Ana Lima", role: "arquiteto", avatar: "AL" };

const USERS = [
  { id: "arq1", name: "Ana Lima", role: "arquiteto", avatar: "AL", email: "ana@estudio.arq" },
  { id: "cli1", name: "Roberto Faria", role: "cliente", avatar: "RF", email: "roberto@faria.com" },
  { id: "pre1", name: "Carlos Souza", role: "prestador1", avatar: "CS", email: "carlos@construtora.com" },
  { id: "pre2", name: "Elétrica Pro", role: "prestador1", avatar: "EP", email: "contato@eletrica.com" },
  { id: "pre3", name: "João Pereira", role: "prestador2", avatar: "JP", email: "joao@hidraulica.com" },
];

const ETAPAS = [
  { id: "e1", nome: "Demolição e Limpeza", progresso: 100, cor: "#16A34A", responsavel: "pre1" },
  { id: "e2", nome: "Estrutura e Alvenaria", progresso: 80, cor: "#2563EB", responsavel: "pre1" },
  { id: "e3", nome: "Instalações Elétricas", progresso: 55, cor: "#7C3AED", responsavel: "pre2" },
  { id: "e4", nome: "Instalações Hidráulicas", progresso: 40, cor: "#D97706", responsavel: "pre3" },
  { id: "e5", nome: "Revestimentos", progresso: 10, cor: "#0891B2", responsavel: "pre1" },
  { id: "e6", nome: "Acabamentos Finais", progresso: 0, cor: "#94A3B8", responsavel: "pre1" },
];

const TAREFAS = [
  { id: "t1", titulo: "Revisão planta elétrica", etapa: "e3", responsavel: "pre2", prazo: "28/03", status: "aguardando-validacao", prioridade: "alta", bloqueio: null },
  { id: "t2", titulo: "Aprovação layout cozinha", etapa: "e5", responsavel: "cli1", prazo: "30/03", status: "nao-iniciada", prioridade: "alta", bloqueio: null },
  { id: "t3", titulo: "Fornecimento argamassa", etapa: "e2", responsavel: "pre1", prazo: "02/04", status: "em-andamento", prioridade: "media", bloqueio: null },
  { id: "t4", titulo: "Inspeção estrutural", etapa: "e2", responsavel: "arq1", prazo: "01/04", status: "nao-iniciada", prioridade: "alta", bloqueio: "Aguardando liberação prefeitura" },
  { id: "t5", titulo: "Instalação quadro elétrico", etapa: "e3", responsavel: "pre2", prazo: "29/03", status: "em-andamento", prioridade: "media", bloqueio: null },
  { id: "t6", titulo: "Demolição parede lateral", etapa: "e1", responsavel: "pre1", prazo: "15/03", status: "concluida", prioridade: "baixa", bloqueio: null },
  { id: "t7", titulo: "Montagem tubulação hidráulica", etapa: "e4", responsavel: "pre3", prazo: "10/04", status: "nao-iniciada", prioridade: "media", bloqueio: null },
];

const DOCS = [
  { id: "d1", nome: "Planta Baixa", versao: "Rev.3", categoria: "Plantas", data: "25/03/2026", por: "arq1", status: "aprovado", tamanho: "4.2 MB", tipo: "pdf" },
  { id: "d2", nome: "Cronograma Geral", versao: "v2", categoria: "Cronogramas", data: "22/03/2026", por: "pre1", status: "vigente", tamanho: "1.1 MB", tipo: "xls" },
  { id: "d3", nome: "Orçamento Elétrica", versao: "v1", categoria: "Orçamentos", data: "20/03/2026", por: "pre2", status: "aprovado", tamanho: "890 KB", tipo: "pdf" },
  { id: "d4", nome: "Memorial Descritivo", versao: "v1", categoria: "Memoriais", data: "18/03/2026", por: "arq1", status: "vigente", tamanho: "2.3 MB", tipo: "doc" },
  { id: "d5", nome: "Contrato de Obra", versao: "v1", categoria: "Contratos", data: "10/03/2026", por: "arq1", status: "aprovado", tamanho: "1.8 MB", tipo: "pdf" },
  { id: "d6", nome: "Projeto Hidráulico", versao: "Rev.1", categoria: "Plantas", data: "15/03/2026", por: "pre3", status: "em-revisao", tamanho: "3.1 MB", tipo: "pdf" },
];

const FOTOS = [
  { id: "f1", titulo: "Demolição concluída - Parede Lateral", etapa: "e1", tarefa: "t6", data: "15/03", responsavel: "pre1", obs: "Parede removida conforme projeto.", status: "validado", emoji: "🏗️" },
  { id: "f2", titulo: "Estrutura - Viga Principal", etapa: "e2", tarefa: "t3", data: "22/03", responsavel: "pre1", obs: "Concretagem realizada.", status: "validado", emoji: "🧱" },
  { id: "f3", titulo: "Elétrica - Eletrodutos", etapa: "e3", tarefa: "t5", data: "26/03", responsavel: "pre2", obs: "Eletrodutos passados conforme planta.", status: "pendente", emoji: "⚡" },
  { id: "f4", titulo: "Hidráulica - Tubulação Água Fria", etapa: "e4", tarefa: "t7", data: "27/03", responsavel: "pre3", obs: "Início da tubulação.", status: "pendente", emoji: "💧" },
];

const MENSAGENS = [
  { id: 1, de: "arq1", texto: "Precisamos revisar o layout da cozinha. Enviei o arquivo atualizado.", hora: "09:14", tags: ["informativo"], canal: "Geral" },
  { id: 2, de: "pre1", texto: "Recebido. Vou conferir com a equipe amanhã cedo.", hora: "09:31", tags: [], canal: "Geral" },
  { id: 3, de: "cli1", texto: "Posso ver a atualização também? Quero acompanhar o progresso.", hora: "10:02", tags: [], canal: "Geral" },
  { id: 4, de: "arq1", texto: "Claro Roberto! O novo layout otimiza 15% mais espaço na bancada.", hora: "10:08", tags: ["aprovado"], canal: "Geral" },
  { id: 5, de: "pre2", texto: "Vou precisar de acesso amanhã para instalar o quadro elétrico.", hora: "11:30", tags: ["pendente"], canal: "Geral" },
  { id: 6, de: "pre1", texto: "Autorizado. Portaria avisada. Pode vir a partir das 8h.", hora: "11:45", tags: [], canal: "Geral" },
];

/* ─── HELPERS ─────────────────────────────────────────────────── */
const getUser = (id) => USERS.find(u => u.id === id) || {};
const getEtapa = (id) => ETAPAS.find(e => e.id === id) || {};
const progressoGeral = Math.round(ETAPAS.reduce((a, e) => a + e.progresso, 0) / ETAPAS.length);

const roleLabel = { arquiteto: "Arquiteto", cliente: "Cliente", prestador1: "Prestador I", prestador2: "Prestador II" };
const roleColor = { arquiteto: C.accent, cliente: C.amber, prestador1: C.green, prestador2: C.purple };

const statusTask = {
  "nao-iniciada": { label: "Não iniciada", bg: C.slateLight, color: C.slate },
  "em-andamento": { label: "Em andamento", bg: C.accentMid, color: C.accent },
  "aguardando-validacao": { label: "Aguard. validação", bg: C.amberLight, color: C.amber },
  "concluida": { label: "Concluída", bg: C.greenLight, color: C.green },
  "bloqueada": { label: "Bloqueada", bg: C.redLight, color: C.red },
};

const tagStyle = {
  "dúvida": { bg: C.purpleLight, color: C.purple },
  "pendente": { bg: C.amberLight, color: C.amber },
  "aprovado": { bg: C.greenLight, color: C.green },
  "urgente": { bg: C.redLight, color: C.red },
  "informativo": { bg: C.accentLight, color: C.accent },
};

const docStatusStyle = {
  aprovado: { bg: C.greenLight, color: C.green, label: "Aprovado" },
  vigente: { bg: C.accentLight, color: C.accent, label: "Vigente" },
  "em-revisao": { bg: C.amberLight, color: C.amber, label: "Em revisão" },
};

const fotoStatusStyle = {
  validado: { bg: C.greenLight, color: C.green, label: "Validado" },
  pendente: { bg: C.amberLight, color: C.amber, label: "Pendente" },
};

const docIcon = { pdf: "📄", xls: "📊", doc: "📝", img: "🖼️" };

/* ─── STYLES ──────────────────────────────────────────────────── */
const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Bricolage+Grotesque:wght@400;600;700;800&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; }
body { font-family: 'Plus Jakarta Sans', sans-serif; background: ${C.bg}; color: ${C.text}; font-size: 14px; -webkit-font-smoothing: antialiased; }
::-webkit-scrollbar { width: 5px; height: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 10px; }

.app { display: flex; height: 100vh; overflow: hidden; }

/* SIDEBAR */
.sidebar { width: 230px; min-width: 230px; background: ${C.surface}; border-right: 1px solid ${C.border}; display: flex; flex-direction: column; }
.sidebar-logo { padding: 22px 20px 16px; border-bottom: 1px solid ${C.border}; display: flex; align-items: center; gap: 10px; }
.logo-icon { width: 34px; height: 34px; background: ${C.accent}; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 800; font-size: 15px; font-family: 'Bricolage Grotesque', sans-serif; flex-shrink: 0; }
.logo-text { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 16px; color: ${C.text}; letter-spacing: -0.3px; }
.logo-tagline { font-size: 10px; color: ${C.textMuted}; font-weight: 400; }

.sidebar-project { margin: 14px 14px 6px; background: ${C.accentLight}; border-radius: 10px; padding: 12px 14px; border: 1px solid ${C.accentMid}; }
.project-label { font-size: 10px; color: ${C.accent}; font-weight: 600; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 3px; }
.project-name { font-weight: 700; font-size: 13px; color: ${C.text}; }
.project-sub { font-size: 11px; color: ${C.textSecondary}; margin-top: 1px; }

.nav { padding: 10px 0; flex: 1; overflow-y: auto; }
.nav-section-label { padding: 10px 20px 4px; font-size: 10px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: ${C.textMuted}; }
.nav-item { display: flex; align-items: center; gap: 10px; padding: 9px 20px; cursor: pointer; font-size: 13.5px; color: ${C.textSecondary}; border-radius: 0; transition: all 0.12s; font-weight: 500; position: relative; }
.nav-item:hover { color: ${C.text}; background: ${C.slateLight}; }
.nav-item.active { color: ${C.accent}; background: ${C.accentLight}; font-weight: 600; }
.nav-item.active::before { content: ''; position: absolute; left: 0; top: 6px; bottom: 6px; width: 3px; background: ${C.accent}; border-radius: 0 3px 3px 0; }
.nav-icon { font-size: 15px; width: 20px; text-align: center; opacity: 0.8; }
.nav-badge { margin-left: auto; background: ${C.red}; color: white; font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 10px; }

.sidebar-profile { padding: 14px 16px; border-top: 1px solid ${C.border}; display: flex; align-items: center; gap: 10px; }
.profile-avatar { width: 32px; height: 32px; border-radius: 50%; background: ${C.accent}; color: white; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; flex-shrink: 0; }
.profile-name { font-size: 12.5px; font-weight: 600; color: ${C.text}; }
.profile-role { font-size: 11px; color: ${C.textMuted}; }

/* MAIN */
.main { flex: 1; display: flex; flex-direction: column; overflow: hidden; background: ${C.bg}; }
.topbar { height: 58px; border-bottom: 1px solid ${C.border}; background: ${C.surface}; display: flex; align-items: center; padding: 0 28px; gap: 14px; flex-shrink: 0; }
.topbar-title { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 18px; color: ${C.text}; flex: 1; letter-spacing: -0.3px; }
.topbar-btn { background: ${C.accent}; color: white; border: none; padding: 8px 18px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; transition: all 0.15s; display: flex; align-items: center; gap: 6px; }
.topbar-btn:hover { background: #1d4ed8; box-shadow: 0 4px 12px rgba(37,99,235,0.25); }
.topbar-btn-ghost { background: transparent; color: ${C.textSecondary}; border: 1px solid ${C.border}; padding: 7px 14px; border-radius: 8px; font-size: 13px; font-weight: 500; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; transition: all 0.15s; }
.topbar-btn-ghost:hover { border-color: ${C.accent}; color: ${C.accent}; background: ${C.accentLight}; }
.topbar-notif { position: relative; width: 36px; height: 36px; border-radius: 8px; background: ${C.slateLight}; border: 1px solid ${C.border}; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 16px; }
.topbar-notif-dot { position: absolute; top: 6px; right: 6px; width: 8px; height: 8px; background: ${C.red}; border-radius: 50%; border: 2px solid white; }

.content { flex: 1; overflow: hidden; display: flex; }
.scroll-area { flex: 1; overflow-y: auto; padding: 26px 28px; }

/* CARDS */
.card { background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 12px; box-shadow: ${C.shadow}; }
.card-header { padding: 18px 20px 14px; border-bottom: 1px solid ${C.border}; display: flex; align-items: center; justify-content: space-between; }
.card-title { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 14px; color: ${C.text}; }
.card-body { padding: 18px 20px; }
.card-link { font-size: 12px; color: ${C.accent}; font-weight: 600; cursor: pointer; }

/* DASHBOARD */
.kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 20px; }
.kpi-card { background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 12px; padding: 20px; box-shadow: ${C.shadow}; }
.kpi-label { font-size: 12px; color: ${C.textMuted}; font-weight: 500; margin-bottom: 8px; }
.kpi-value { font-family: 'Bricolage Grotesque', sans-serif; font-size: 32px; font-weight: 800; color: ${C.text}; letter-spacing: -1px; line-height: 1; }
.kpi-sub { font-size: 12px; color: ${C.textSecondary}; margin-top: 6px; }
.kpi-trend-up { color: ${C.green}; font-size: 11px; font-weight: 600; margin-top: 4px; }
.kpi-trend-warn { color: ${C.amber}; font-size: 11px; font-weight: 600; margin-top: 4px; }

.progress-pill { height: 6px; background: ${C.border}; border-radius: 10px; overflow: hidden; }
.progress-fill { height: 100%; border-radius: 10px; transition: width 0.6s ease; }

.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
.three-col { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; margin-bottom: 16px; }

.etapa-row { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid ${C.border}; }
.etapa-row:last-child { border-bottom: none; }
.etapa-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.etapa-name { flex: 1; font-size: 13px; font-weight: 500; color: ${C.text}; }
.etapa-bar { width: 120px; }
.etapa-pct { font-size: 12px; font-weight: 600; width: 36px; text-align: right; }

.alert-item { display: flex; gap: 12px; align-items: flex-start; padding: 12px 0; border-bottom: 1px solid ${C.border}; }
.alert-item:last-child { border-bottom: none; }
.alert-icon { width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0; }
.alert-title { font-size: 13px; font-weight: 600; color: ${C.text}; }
.alert-desc { font-size: 12px; color: ${C.textSecondary}; margin-top: 1px; }
.alert-time { font-size: 11px; color: ${C.textMuted}; margin-top: 2px; }

.update-item { display: flex; gap: 10px; align-items: flex-start; padding: 10px 0; border-bottom: 1px solid ${C.border}; }
.update-item:last-child { border-bottom: none; }
.u-avatar { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; flex-shrink: 0; color: white; }
.u-text { font-size: 12.5px; color: ${C.textSecondary}; line-height: 1.4; }
.u-time { font-size: 11px; color: ${C.textMuted}; margin-top: 2px; }

/* CHAT */
.chat-layout { display: flex; flex: 1; overflow: hidden; }
.chat-sidebar { width: 210px; border-right: 1px solid ${C.border}; background: ${C.surface}; display: flex; flex-direction: column; }
.chat-sidebar-header { padding: 16px 16px 12px; border-bottom: 1px solid ${C.border}; }
.chat-sidebar-title { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 14px; }
.chat-section-label { padding: 12px 16px 4px; font-size: 10px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: ${C.textMuted}; }
.chat-room { display: flex; align-items: center; gap: 8px; padding: 8px 16px; cursor: pointer; font-size: 13px; font-weight: 500; color: ${C.textSecondary}; border-radius: 0; transition: all 0.12s; }
.chat-room:hover { color: ${C.text}; background: ${C.slateLight}; }
.chat-room.active { color: ${C.accent}; background: ${C.accentLight}; font-weight: 600; }
.chat-room-icon { font-size: 13px; }
.chat-main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.chat-header { padding: 14px 20px; border-bottom: 1px solid ${C.border}; background: ${C.surface}; }
.chat-header-name { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 15px; }
.chat-header-sub { font-size: 12px; color: ${C.textMuted}; margin-top: 1px; }
.chat-messages { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 16px; background: ${C.bg}; }
.msg { display: flex; gap: 10px; align-items: flex-start; }
.msg-av { width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; flex-shrink: 0; color: white; }
.msg-bubble { flex: 1; background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 0 12px 12px 12px; padding: 12px 14px; box-shadow: ${C.shadow}; max-width: 580px; }
.msg-meta { display: flex; align-items: baseline; gap: 8px; margin-bottom: 6px; }
.msg-name { font-size: 13px; font-weight: 700; color: ${C.text}; }
.msg-role-tag { font-size: 10px; padding: 1px 7px; border-radius: 20px; font-weight: 600; }
.msg-time { font-size: 11px; color: ${C.textMuted}; margin-left: auto; }
.msg-text { font-size: 13.5px; color: ${C.textSecondary}; line-height: 1.5; }
.msg-tags { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
.msg-tag { font-size: 10px; padding: 2px 9px; border-radius: 20px; font-weight: 600; }
.chat-input-area { padding: 14px 20px; border-top: 1px solid ${C.border}; background: ${C.surface}; }
.chat-input-box { display: flex; gap: 10px; align-items: center; background: ${C.bg}; border: 1.5px solid ${C.border}; border-radius: 10px; padding: 8px 12px; transition: border 0.15s; }
.chat-input-box:focus-within { border-color: ${C.accent}; }
.chat-input { flex: 1; background: transparent; border: none; outline: none; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13.5px; color: ${C.text}; }
.chat-input::placeholder { color: ${C.textMuted}; }
.chat-send-btn { background: ${C.accent}; color: white; border: none; width: 34px; height: 34px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 15px; transition: background 0.15s; flex-shrink: 0; }
.chat-send-btn:hover { background: #1d4ed8; }
.chat-hint { font-size: 11px; color: ${C.textMuted}; margin-top: 6px; }

/* TAREFAS */
.filters-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 18px; align-items: center; }
.filter-chip { padding: 6px 14px; border-radius: 20px; border: 1.5px solid ${C.border}; background: ${C.surface}; color: ${C.textSecondary}; font-size: 12.5px; font-weight: 500; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; transition: all 0.12s; }
.filter-chip:hover { border-color: ${C.accent}; color: ${C.accent}; }
.filter-chip.on { background: ${C.accentLight}; border-color: ${C.accent}; color: ${C.accent}; font-weight: 600; }
.task-table { width: 100%; border-collapse: collapse; }
.task-table th { text-align: left; font-size: 11px; letter-spacing: 0.8px; text-transform: uppercase; color: ${C.textMuted}; padding: 10px 14px; border-bottom: 2px solid ${C.border}; font-weight: 600; background: ${C.surface}; }
.task-table td { padding: 13px 14px; border-bottom: 1px solid ${C.border}; font-size: 13.5px; vertical-align: middle; background: ${C.surface}; }
.task-table tr:hover td { background: ${C.slateLight}; }
.status-pill { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; padding: 3px 10px; border-radius: 20px; font-weight: 600; white-space: nowrap; }
.prio-badge { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600; }
.prio-dot { width: 7px; height: 7px; border-radius: 50%; }
.task-avatar { width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 9.5px; font-weight: 700; color: white; }
.bloqueio-tag { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; color: ${C.red}; background: ${C.redLight}; padding: 2px 8px; border-radius: 20px; font-weight: 500; margin-top: 4px; }

/* DOCS */
.doc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; }
.doc-card { background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 12px; padding: 18px; cursor: pointer; transition: all 0.15s; box-shadow: ${C.shadow}; }
.doc-card:hover { border-color: ${C.accent}; box-shadow: ${C.shadowMd}; transform: translateY(-2px); }
.doc-file-icon { font-size: 36px; margin-bottom: 10px; }
.doc-name { font-size: 13.5px; font-weight: 600; color: ${C.text}; margin-bottom: 4px; }
.doc-version { font-size: 11px; color: ${C.textMuted}; margin-bottom: 6px; }
.doc-meta-row { display: flex; align-items: center; gap: 6px; margin-top: 10px; }
.doc-cat-tag { font-size: 10.5px; padding: 2px 8px; border-radius: 20px; background: ${C.accentLight}; color: ${C.accent}; font-weight: 600; }

/* FOTOS */
.foto-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; }
.foto-card { background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 12px; overflow: hidden; box-shadow: ${C.shadow}; transition: all 0.15s; cursor: pointer; }
.foto-card:hover { box-shadow: ${C.shadowMd}; transform: translateY(-2px); }
.foto-thumb { height: 140px; display: flex; align-items: center; justify-content: center; font-size: 60px; }
.foto-body { padding: 14px; border-top: 1px solid ${C.border}; }
.foto-title { font-size: 13px; font-weight: 600; color: ${C.text}; margin-bottom: 6px; }
.foto-meta { font-size: 11.5px; color: ${C.textSecondary}; }
.foto-obs { font-size: 12px; color: ${C.textMuted}; margin-top: 6px; font-style: italic; }

/* EQUIPE */
.team-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 14px; }
.member-card { background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 12px; padding: 20px; box-shadow: ${C.shadow}; }
.member-avatar-lg { width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; color: white; margin-bottom: 10px; }
.member-name { font-size: 14px; font-weight: 700; color: ${C.text}; }
.member-email { font-size: 12px; color: ${C.textMuted}; margin-top: 2px; }
.member-role-pill { display: inline-block; margin-top: 8px; font-size: 11px; padding: 3px 10px; border-radius: 20px; font-weight: 600; }

/* ETAPAS PERSONALIZADAS */
.etapa-manage { display: flex; flex-direction: column; gap: 10px; }
.etapa-manage-row { background: ${C.surface}; border: 1px solid ${C.border}; border-radius: 10px; padding: 14px 16px; display: flex; align-items: center; gap: 12px; box-shadow: ${C.shadow}; }
.etapa-color-dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; }
.etapa-manage-name { flex: 1; font-size: 13.5px; font-weight: 600; color: ${C.text}; }
.etapa-manage-pct { font-size: 12px; color: ${C.textSecondary}; }
.etapa-manage-resp { font-size: 12px; color: ${C.textMuted}; }

/* MISC */
.divider { border: none; border-top: 1px solid ${C.border}; margin: 0; }
.empty-state { text-align: center; padding: 48px 20px; color: ${C.textMuted}; }
.empty-state-icon { font-size: 40px; margin-bottom: 12px; }
.empty-state-text { font-size: 14px; }
.section-title { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 15px; color: ${C.text}; margin-bottom: 14px; }
.tag-row { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 16px; }
.tag-btn { padding: 5px 12px; border-radius: 20px; border: 1px solid ${C.border}; background: ${C.surface}; font-size: 11.5px; font-weight: 500; cursor: pointer; transition: all 0.12s; font-family: 'Plus Jakarta Sans', sans-serif; }

@keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
.content { animation: fadeIn 0.2s ease; }
`;

/* ─── NAV CONFIG ──────────────────────────────────────────────── */
const NAV = [
  { id: "dashboard", label: "Visão Geral", icon: "⬡" },
  { id: "chat", label: "Conversas", icon: "◎", badge: 3 },
  { id: "tarefas", label: "Tarefas", icon: "◻" },
  { id: "cronograma", label: "Cronograma", icon: "◷" },
  { id: "documentos", label: "Documentos", icon: "◫" },
  { id: "fotos", label: "Fotos e Evidências", icon: "◈" },
  { id: "equipe", label: "Equipe e Acessos", icon: "◯" },
];

const CHAT_ROOMS = ["Geral", "Arquitetura", "Obra", "Clientes"];

/* ─── COMPONENT ───────────────────────────────────────────────── */
export default function ObraSync() {
  const [view, setView] = useState("dashboard");
  const [room, setRoom] = useState("Geral");
  const [msgs, setMsgs] = useState(MENSAGENS);
  const [msgInput, setMsgInput] = useState("");
  const [taskFilter, setTaskFilter] = useState("todos");
  const [etapaFilter, setEtapaFilter] = useState("todos");
  const [docCat, setDocCat] = useState("Todos");

  const sendMsg = () => {
    if (!msgInput.trim()) return;
    setMsgs([...msgs, { id: Date.now(), de: CURRENT_USER.id, texto: msgInput, hora: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }), tags: [], canal: room }]);
    setMsgInput("");
  };

  const filteredTasks = TAREFAS.filter(t => {
    if (taskFilter !== "todos" && t.status !== taskFilter) return false;
    if (etapaFilter !== "todos" && t.etapa !== etapaFilter) return false;
    return true;
  });

  const docCats = ["Todos", ...Array.from(new Set(DOCS.map(d => d.categoria)))];
  const filteredDocs = docCat === "Todos" ? DOCS : DOCS.filter(d => d.categoria === docCat);

  const topbarTitles = {
    dashboard: "Visão Geral da Obra",
    chat: "Conversas",
    tarefas: "Tarefas",
    cronograma: "Cronograma",
    documentos: "Documentos",
    fotos: "Fotos e Evidências",
    equipe: "Equipe e Acessos",
  };

  return (
    <>
      <style>{STYLE}</style>
      <div className="app">

        {/* ── SIDEBAR ── */}
        <div className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-icon">OS</div>
            <div>
              <div className="logo-text">ObraSync</div>
              <div className="logo-tagline">Gestão de Obra</div>
            </div>
          </div>

          <div className="sidebar-project">
            <div className="project-label">Projeto Ativo</div>
            <div className="project-name">Residência Faria</div>
            <div className="project-sub">Prazo: 15/08/2026 · {progressoGeral}% concluído</div>
          </div>

          <nav className="nav">
            <div className="nav-section-label">Navegação</div>
            {NAV.map(n => (
              <div key={n.id} className={`nav-item${view === n.id ? " active" : ""}`} onClick={() => setView(n.id)}>
                <span className="nav-icon">{n.icon}</span>
                {n.label}
                {n.badge && <span className="nav-badge">{n.badge}</span>}
              </div>
            ))}
          </nav>

          <div className="sidebar-profile">
            <div className="profile-avatar" style={{ background: roleColor[CURRENT_USER.role] }}>{CURRENT_USER.avatar}</div>
            <div>
              <div className="profile-name">{CURRENT_USER.name}</div>
              <div className="profile-role">{roleLabel[CURRENT_USER.role]}</div>
            </div>
          </div>
        </div>

        {/* ── MAIN ── */}
        <div className="main">
          <div className="topbar">
            <div className="topbar-title">{topbarTitles[view]}</div>
            <div className="topbar-notif">🔔<div className="topbar-notif-dot"/></div>
            {view === "tarefas" && <button className="topbar-btn">＋ Nova Tarefa</button>}
            {view === "documentos" && <button className="topbar-btn">＋ Upload</button>}
            {view === "fotos" && <button className="topbar-btn">＋ Enviar Foto</button>}
            {view === "equipe" && <button className="topbar-btn">＋ Convidar</button>}
          </div>

          {/* ── DASHBOARD ── */}
          {view === "dashboard" && (
            <div className="scroll-area">
              <div className="kpi-grid">
                <div className="kpi-card">
                  <div className="kpi-label">Progresso Geral</div>
                  <div className="kpi-value" style={{ color: C.accent }}>{progressoGeral}%</div>
                  <div style={{ marginTop: 10 }}>
                    <div className="progress-pill"><div className="progress-fill" style={{ width: `${progressoGeral}%`, background: C.accent }} /></div>
                  </div>
                  <div className="kpi-sub" style={{ marginTop: 8 }}>Atualizado hoje</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Previsão de Conclusão</div>
                  <div className="kpi-value" style={{ color: C.text, fontSize: 22, letterSpacing: -0.5 }}>15 Ago</div>
                  <div className="kpi-sub">2026 · 139 dias restantes</div>
                  <div className="kpi-trend-warn">⚠ Risco de atraso na Elétrica</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Tarefas Pendentes</div>
                  <div className="kpi-value" style={{ color: C.amber }}>{TAREFAS.filter(t => t.status !== "concluida").length}</div>
                  <div className="kpi-sub">{TAREFAS.filter(t => t.bloqueio).length} bloqueadas</div>
                  <div className="kpi-trend-warn">3 com prazo próximo</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Aprovações Pendentes</div>
                  <div className="kpi-value" style={{ color: C.red }}>2</div>
                  <div className="kpi-sub">Ação necessária</div>
                  <div className="kpi-trend-warn">Requer sua atenção</div>
                </div>
              </div>

              <div className="three-col">
                <div className="card">
                  <div className="card-header">
                    <div className="card-title">Etapas da Obra</div>
                    <span className="card-link" onClick={() => setView("cronograma")}>Ver cronograma →</span>
                  </div>
                  <div className="card-body">
                    {ETAPAS.map(e => (
                      <div key={e.id} className="etapa-row">
                        <div className="etapa-dot" style={{ background: e.cor }} />
                        <div className="etapa-name">{e.nome}</div>
                        <div className="etapa-bar">
                          <div className="progress-pill"><div className="progress-fill" style={{ width: `${e.progresso}%`, background: e.cor }} /></div>
                        </div>
                        <div className="etapa-pct" style={{ color: e.cor }}>{e.progresso}%</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div className="card">
                    <div className="card-header"><div className="card-title">🔴 Alertas</div></div>
                    <div className="card-body" style={{ padding: "12px 16px" }}>
                      {[
                        { icon: "⚠️", bg: C.amberLight, title: "Prazo próximo", desc: "Revisão Planta Elétrica — 28/03", time: "Hoje" },
                        { icon: "🔒", bg: C.redLight, title: "Tarefa bloqueada", desc: "Inspeção Estrutural — aguardando prefeitura", time: "2 dias" },
                      ].map((a, i) => (
                        <div key={i} className="alert-item">
                          <div className="alert-icon" style={{ background: a.bg }}>{a.icon}</div>
                          <div>
                            <div className="alert-title">{a.title}</div>
                            <div className="alert-desc">{a.desc}</div>
                            <div className="alert-time">{a.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-header"><div className="card-title">Documentos Recentes</div></div>
                    <div className="card-body" style={{ padding: "12px 16px" }}>
                      {DOCS.slice(0, 3).map(d => (
                        <div key={d.id} className="alert-item">
                          <div style={{ fontSize: 22 }}>{docIcon[d.tipo]}</div>
                          <div>
                            <div className="alert-title">{d.nome}</div>
                            <div className="alert-desc">{d.versao} · {d.data}</div>
                          </div>
                          <span className="status-pill" style={{ background: docStatusStyle[d.status].bg, color: docStatusStyle[d.status].color, marginLeft: "auto" }}>{docStatusStyle[d.status].label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-header"><div className="card-title">Atualizações Recentes</div></div>
                <div className="card-body">
                  {[...MENSAGENS].reverse().slice(0, 4).map(m => {
                    const u = getUser(m.de);
                    const rc = roleColor[u.role] || C.slate;
                    return (
                      <div key={m.id} className="update-item">
                        <div className="u-avatar" style={{ background: rc }}>{u.avatar}</div>
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 600, color: C.text, marginBottom: 2 }}>{u.name} <span style={{ fontWeight: 400, color: C.textMuted }}>· {roleLabel[u.role]}</span></div>
                          <div className="u-text">{m.texto}</div>
                          <div className="u-time">{m.hora}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ── CHAT ── */}
          {view === "chat" && (
            <div className="chat-layout">
              <div className="chat-sidebar">
                <div className="chat-sidebar-header">
                  <div className="chat-sidebar-title">Conversas</div>
                </div>
                <div className="chat-section-label">Canais</div>
                {CHAT_ROOMS.map(r => (
                  <div key={r} className={`chat-room${room === r ? " active" : ""}`} onClick={() => setRoom(r)}>
                    <span className="chat-room-icon">#</span> {r}
                    {r === "Geral" && <span className="nav-badge" style={{ marginLeft: "auto" }}>3</span>}
                  </div>
                ))}
                <div className="chat-section-label" style={{ marginTop: 8 }}>Diretas</div>
                {USERS.filter(u => u.id !== CURRENT_USER.id).map(u => (
                  <div key={u.id} className="chat-room">
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: roleColor[u.role], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 700, color: "white" }}>{u.avatar}</div>
                    {u.name.split(" ")[0]}
                  </div>
                ))}
              </div>

              <div className="chat-main">
                <div className="chat-header">
                  <div className="chat-header-name">#{room}</div>
                  <div className="chat-header-sub">{USERS.length} participantes · Mensagens categorizadas por tipo</div>
                </div>
                <div className="chat-messages">
                  {msgs.filter(m => m.canal === room || room !== "Geral").map(m => {
                    const u = getUser(m.de);
                    const rc = roleColor[u.role] || C.slate;
                    return (
                      <div key={m.id} className="msg">
                        <div className="msg-av" style={{ background: rc }}>{u.avatar}</div>
                        <div className="msg-bubble">
                          <div className="msg-meta">
                            <span className="msg-name">{u.name}</span>
                            <span className="msg-role-tag" style={{ background: rc + "20", color: rc }}>{roleLabel[u.role]}</span>
                            <span className="msg-time">{m.hora}</span>
                          </div>
                          <div className="msg-text">{m.texto}</div>
                          {m.tags.length > 0 && (
                            <div className="msg-tags">
                              {m.tags.map(t => <span key={t} className="msg-tag" style={{ background: (tagStyle[t] || {}).bg || C.slateLight, color: (tagStyle[t] || {}).color || C.slate }}>{t}</span>)}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="chat-input-area">
                  <div className="chat-input-box">
                    <span style={{ fontSize: 16, marginRight: 4 }}>📎</span>
                    <input className="chat-input" placeholder={`Mensagem em #${room}…`} value={msgInput} onChange={e => setMsgInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMsg()} />
                    <button className="chat-send-btn" onClick={sendMsg}>↑</button>
                  </div>
                  <div className="chat-hint">Marque com: dúvida · pendente · aprovado · urgente · informativo</div>
                </div>
              </div>
            </div>
          )}

          {/* ── TAREFAS ── */}
          {view === "tarefas" && (
            <div className="scroll-area">
              <div className="filters-row">
                <span style={{ fontSize: 12, color: C.textMuted, fontWeight: 600, marginRight: 4 }}>Status:</span>
                {["todos", "nao-iniciada", "em-andamento", "aguardando-validacao", "concluida", "bloqueada"].map(f => (
                  <button key={f} className={`filter-chip${taskFilter === f ? " on" : ""}`} onClick={() => setTaskFilter(f)}>
                    {f === "todos" ? "Todos" : statusTask[f]?.label || f}
                  </button>
                ))}
              </div>
              <div className="filters-row">
                <span style={{ fontSize: 12, color: C.textMuted, fontWeight: 600, marginRight: 4 }}>Etapa:</span>
                <button className={`filter-chip${etapaFilter === "todos" ? " on" : ""}`} onClick={() => setEtapaFilter("todos")}>Todas</button>
                {ETAPAS.map(e => (
                  <button key={e.id} className={`filter-chip${etapaFilter === e.id ? " on" : ""}`} onClick={() => setEtapaFilter(e.id)}>{e.nome}</button>
                ))}
              </div>

              <div className="card" style={{ overflow: "hidden" }}>
                <table className="task-table">
                  <thead>
                    <tr>
                      <th>Tarefa</th>
                      <th>Etapa</th>
                      <th>Responsável</th>
                      <th>Prazo</th>
                      <th>Prioridade</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTasks.map(t => {
                      const u = getUser(t.responsavel);
                      const e = getEtapa(t.etapa);
                      const s = statusTask[t.status] || statusTask["nao-iniciada"];
                      const rc = roleColor[u.role] || C.slate;
                      const prioColor = { alta: C.red, media: C.amber, baixa: C.green }[t.prioridade];
                      return (
                        <tr key={t.id}>
                          <td>
                            <div style={{ fontWeight: 600, color: C.text }}>{t.titulo}</div>
                            {t.bloqueio && <div className="bloqueio-tag">🔒 {t.bloqueio}</div>}
                          </td>
                          <td>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <div style={{ width: 8, height: 8, borderRadius: "50%", background: e.cor || C.slate }} />
                              <span style={{ fontSize: 12.5, color: C.textSecondary }}>{e.nome || "—"}</span>
                            </div>
                          </td>
                          <td>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              <div className="task-avatar" style={{ background: rc }}>{u.avatar}</div>
                              <span style={{ fontSize: 13, color: C.textSecondary }}>{u.name}</span>
                            </div>
                          </td>
                          <td style={{ color: C.textSecondary }}>{t.prazo}</td>
                          <td>
                            <span className="prio-badge">
                              <span className="prio-dot" style={{ background: prioColor }} />
                              <span style={{ color: prioColor, textTransform: "capitalize" }}>{t.prioridade}</span>
                            </span>
                          </td>
                          <td><span className="status-pill" style={{ background: s.bg, color: s.color }}>● {s.label}</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── CRONOGRAMA ── */}
          {view === "cronograma" && (
            <div className="scroll-area">
              <div style={{ marginBottom: 20 }}>
                <p style={{ color: C.textSecondary, fontSize: 13.5 }}>Etapas personalizadas desta obra. Cada equipe pode atualizar o progresso dentro do seu escopo.</p>
              </div>
              <div className="card" style={{ marginBottom: 16 }}>
                <div className="card-header">
                  <div className="card-title">Linha do Tempo — Residência Faria</div>
                  <span style={{ fontSize: 12, color: C.textMuted }}>Previsão: 15/08/2026</span>
                </div>
                <div className="card-body">
                  {ETAPAS.map((e, i) => {
                    const u = getUser(e.responsavel);
                    const rc = roleColor[u.role] || C.slate;
                    return (
                      <div key={e.id} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: i < ETAPAS.length - 1 ? 20 : 0, position: "relative" }}>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                          <div style={{ width: 36, height: 36, borderRadius: "50%", background: e.progresso === 100 ? e.cor : C.border, display: "flex", alignItems: "center", justifyContent: "center", color: e.progresso === 100 ? "white" : C.textMuted, fontSize: 14, fontWeight: 700, border: `2px solid ${e.cor}` }}>
                            {e.progresso === 100 ? "✓" : i + 1}
                          </div>
                          {i < ETAPAS.length - 1 && <div style={{ width: 2, height: 30, background: e.progresso === 100 ? e.cor : C.border, marginTop: 4 }} />}
                        </div>
                        <div style={{ flex: 1, paddingTop: 4 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                            <span style={{ fontWeight: 700, fontSize: 14, color: C.text }}>{e.nome}</span>
                            <span style={{ fontSize: 12, fontWeight: 600, color: e.cor }}>{e.progresso}%</span>
                            <div style={{ display: "flex", alignItems: "center", gap: 5, marginLeft: "auto" }}>
                              <div className="task-avatar" style={{ background: rc, width: 22, height: 22, fontSize: 8 }}>{u.avatar}</div>
                              <span style={{ fontSize: 12, color: C.textMuted }}>{u.name}</span>
                            </div>
                          </div>
                          <div className="progress-pill" style={{ height: 8, maxWidth: 400 }}>
                            <div className="progress-fill" style={{ width: `${e.progresso}%`, background: e.cor }} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <div className="card-title">Gerenciar Etapas</div>
                  <button className="topbar-btn" style={{ fontSize: 12, padding: "6px 14px" }}>＋ Nova Etapa</button>
                </div>
                <div className="card-body">
                  <div className="etapa-manage">
                    {ETAPAS.map(e => {
                      const u = getUser(e.responsavel);
                      return (
                        <div key={e.id} className="etapa-manage-row">
                          <div className="etapa-color-dot" style={{ background: e.cor }} />
                          <div className="etapa-manage-name">{e.nome}</div>
                          <div className="etapa-manage-pct">{e.progresso}%</div>
                          <div className="etapa-manage-resp">Resp.: {u.name}</div>
                          <span style={{ fontSize: 12, color: C.accent, cursor: "pointer", fontWeight: 600 }}>Editar</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── DOCUMENTOS ── */}
          {view === "documentos" && (
            <div className="scroll-area">
              <div className="tag-row">
                {docCats.map(c => (
                  <button key={c} className="tag-btn" style={{ background: docCat === c ? C.accentLight : C.surface, borderColor: docCat === c ? C.accent : C.border, color: docCat === c ? C.accent : C.textSecondary, fontWeight: docCat === c ? 600 : 500 }} onClick={() => setDocCat(c)}>{c}</button>
                ))}
              </div>
              <div className="doc-grid">
                {filteredDocs.map(d => {
                  const u = getUser(d.por);
                  const rc = roleColor[u.role] || C.slate;
                  const ds = docStatusStyle[d.status];
                  return (
                    <div key={d.id} className="doc-card">
                      <div className="doc-file-icon">{docIcon[d.tipo]}</div>
                      <div className="doc-name">{d.nome}</div>
                      <div className="doc-version">{d.versao} · {d.tamanho}</div>
                      <span className="status-pill" style={{ background: ds.bg, color: ds.color }}>{ds.label}</span>
                      <div className="doc-meta-row" style={{ marginTop: 10 }}>
                        <div style={{ width: 20, height: 20, borderRadius: "50%", background: rc, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 700, color: "white" }}>{u.avatar}</div>
                        <span style={{ fontSize: 11, color: C.textMuted, flex: 1 }}>{u.name.split(" ")[0]} · {d.data}</span>
                        <span className="doc-cat-tag">{d.categoria}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── FOTOS ── */}
          {view === "fotos" && (
            <div className="scroll-area">
              <div style={{ marginBottom: 16 }}>
                <p style={{ color: C.textSecondary, fontSize: 13.5 }}>Evidências fotográficas por etapa da obra. Valide ou solicite ajustes diretamente nesta área.</p>
              </div>
              <div className="foto-grid">
                {FOTOS.map(f => {
                  const u = getUser(f.responsavel);
                  const e = getEtapa(f.etapa);
                  const rc = roleColor[u.role] || C.slate;
                  const fs = fotoStatusStyle[f.status];
                  return (
                    <div key={f.id} className="foto-card">
                      <div className="foto-thumb" style={{ background: e.cor + "15" }}>{f.emoji}</div>
                      <div className="foto-body">
                        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                          <div className="foto-title">{f.titulo}</div>
                          <span className="status-pill" style={{ background: fs.bg, color: fs.color, fontSize: 10.5, whiteSpace: "nowrap" }}>{fs.label}</span>
                        </div>
                        <div className="foto-meta">
                          <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: e.cor, marginRight: 5, verticalAlign: "middle" }} />
                          {e.nome} · {f.data}
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
                          <div style={{ width: 20, height: 20, borderRadius: "50%", background: rc, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 700, color: "white" }}>{u.avatar}</div>
                          <span style={{ fontSize: 11.5, color: C.textMuted }}>{u.name}</span>
                        </div>
                        {f.obs && <div className="foto-obs">"{f.obs}"</div>}
                        {f.status === "pendente" && (
                          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                            <button style={{ flex: 1, padding: "6px", border: `1px solid ${C.green}`, borderRadius: 6, background: C.greenLight, color: C.green, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>✓ Validar</button>
                            <button style={{ flex: 1, padding: "6px", border: `1px solid ${C.border}`, borderRadius: 6, background: C.surface, color: C.textSecondary, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>Comentar</button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── EQUIPE ── */}
          {view === "equipe" && (
            <div className="scroll-area">
              <div style={{ marginBottom: 18 }}>
                <p style={{ color: C.textSecondary, fontSize: 13.5 }}>Gerencie quem tem acesso ao projeto e quais permissões cada membro possui.</p>
              </div>

              {["arquiteto", "cliente", "prestador1", "prestador2"].map(role => {
                const members = USERS.filter(u => u.role === role);
                const rc = roleColor[role];
                const perms = {
                  arquiteto: ["Acesso geral", "Cria e edita etapas", "Gerencia documentos", "Aprova evidências", "Controla acessos"],
                  cliente: ["Visualiza progresso", "Acompanha cronograma", "Acessa docs liberados", "Participa de canais permitidos"],
                  prestador1: ["Consulta docs técnicos", "Envia fotos e evidências", "Cria etapas do seu escopo", "Gerencia Prestadores II"],
                  prestador2: ["Consulta docs técnicos", "Envia fotos e evidências", "Atualiza status de tarefas"],
                };
                return (
                  <div key={role} style={{ marginBottom: 24 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: rc }} />
                      <div className="section-title" style={{ marginBottom: 0 }}>{roleLabel[role]}</div>
                      <div style={{ flex: 1, height: 1, background: C.border, marginLeft: 8 }} />
                    </div>
                    <div className="team-grid">
                      {members.map(u => (
                        <div key={u.id} className="member-card">
                          <div className="member-avatar-lg" style={{ background: rc }}>{u.avatar}</div>
                          <div className="member-name">{u.name}</div>
                          <div className="member-email">{u.email}</div>
                          <div className="member-role-pill" style={{ background: rc + "20", color: rc }}>{roleLabel[u.role]}</div>
                          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 4 }}>
                            {perms[role].map(p => (
                              <div key={p} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                <span style={{ color: C.green, fontSize: 12 }}>✓</span>
                                <span style={{ fontSize: 12, color: C.textSecondary }}>{p}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                      <div style={{ background: C.slateLight, border: `1.5px dashed ${C.borderStrong}`, borderRadius: 12, padding: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", minHeight: 120, gap: 6 }}>
                        <div style={{ fontSize: 24, color: C.textMuted }}>＋</div>
                        <div style={{ fontSize: 13, color: C.textMuted, fontWeight: 500 }}>Convidar {roleLabel[role]}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </>
  );
}
