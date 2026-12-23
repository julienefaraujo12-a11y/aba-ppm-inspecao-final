/**
 * QualyBundy_Turso.gs — TURSO DESLIGADO (23/12/2026, a pedido da Juliene).
 *
 * Tudo volta a ler e gravar SOMENTE no Google (Drive), como era antes.
 * Os nomes das funções antigas continuam existindo, mas não acessam mais o Turso,
 * para nenhuma outra parte do app quebrar por falta delas.
 * Nenhum dado do Drive é alterado por este arquivo.
 */

function qbTursoAtivo_(){return false;}
function qbTursoPainelAtivo_(){return false;}
function qbTurso_(){throw new Error('Turso desligado.');}

// Utilitários antigos (sem acesso ao Turso), mantidos por compatibilidade.
function qbJsonTurso_(v,padrao){if(v===null||v===undefined||v==='')return padrao;if(typeof v==='object')return v;try{return JSON.parse(v);}catch(e){return padrao;}}
function qbDataHoraBR_(v){if(!v)return '';var s=String(v).trim();var m=s.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?/);if(m&&!/[Z+]/.test(s.slice(10)))return m[3]+'/'+m[2]+'/'+m[1]+', '+m[4]+':'+m[5]+':'+(m[6]||'00');m=s.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(m)return m[3]+'/'+m[2]+'/'+m[1]+', 12:00:00';var d=new Date(s);if(isNaN(d.getTime()))return s;return Utilities.formatDate(d,'America/Sao_Paulo','dd/MM/yyyy, HH:mm:ss');}
function qbPeriodoTurso_(mes){var m=String(mes||'').match(/^(\d{4})-(\d{2})/);var hoje=Utilities.formatDate(new Date(),'America/Sao_Paulo','yyyy-MM');var ref=m?m[1]+'-'+m[2]:hoje;var ano=Number(ref.slice(0,4)),mm=Number(ref.slice(5,7));var prox=mm===12?(ano+1)+'-01':ano+'-'+('0'+(mm+1)).slice(-2);return {mes:ref,ini:ref+'-01',fim:prox+'-01'};}
function qbLimparDefeito_(texto){var t=String(texto||'').replace(/\s+/g,' ').trim();var nc=t.match(/n[ãa]o\s+conformidade\s*:\s*(.+)$/i);if(nc)t=nc[1].trim();t=t.replace(/^defeito\s*:\s*/i,'').replace(/^lan[çc]amento\s+retroativo\s*[—–-]?\s*/i,'').replace(/^(inspe[çc][ãa]o\s+registrada|registro)\s+em\s+papel\s*(\(RG-0005\))?\s*[.,—–-]?\s*/i,'').replace(/^conforme\s+(a\s+)?planilha(\s+de\s+apontamentos)?\s*[.,—–-]?\s*/i,'').replace(/^importado\s+da\s+planilha[^.]*\.\s*/i,'').replace(/\(RG-0005\)/gi,'').replace(/\bver\s+RG-0005\b/gi,'').replace(/\.\s*fam[íi]lia\s*:.*$/i,'').replace(/^[\s—–\-.,;:]+|[\s—–\-.,;:]+$/g,'').replace(/\s+/g,' ').trim();return t.toLocaleUpperCase('pt-BR');}

// Leituras: sem Turso. Quem chamar recebe "não disponível" e usa o Google.
function qbHistoricoTurso_(){return null;}
function qbDetalheTurso_(){return null;}
function qbDetalheTurso(){return null;}
function qbRelatorioProducaoTurso_(){return null;}
function qbPainelTurso(){return null;}
function qbPainelTurso_(){return null;}
function qbRecebimentoTurso_(){return [];}
function qbEficTurso_(){var d=qbEficLer_();return {pph:Number(d.pph)||780,dias:d.dias||{}};}
function qbItensInspecionados(){return {ok:false,fallback:true};}

// Recebimento do mês, agora lido do Google (mesmo formato de antes).
function qbHistoricoRecebimentoTurso(mes){
  var per=qbPeriodoTurso_(typeof mes==='string'?mes:'');
  var alvo=per.mes.slice(5,7)+'/'+per.mes.slice(0,4);
  var lista=(carregarRecebimento().relatorios||[]).filter(function(r){
    var m=String(r.dataHora||'').match(/^\d{2}\/(\d{2}\/\d{4})/);return m&&m[1]===alvo;
  });
  return {relatorios:lista};
}

// Caminhos com reserva: sempre o Google.
function qbTursoFallback_(fn,fallback){return fallback();}
function qbTursoHistoricoFallback_(mes,fallback){return fallback();}
function qbTursoPainelFallback_(mes,fallback){return fallback();}
function qbTursoRelatorioFallback_(iso,fallback){return fallback();}
function qbTursoRecebimentoFallback_(fallback){return fallback();}
function qbTursoDetalheFallback_(id,fallback){return fallback();}

// Cópias para o Turso: não fazem mais nada.
function qbEspelhoInspecaoTurso_(){return {ok:false,erro:'Turso desligado'};}
function qbEspelhoRecebimentoTurso_(){return {ok:false,erro:'Turso desligado'};}
function qbEspelhoExcluirTurso_(){return {ok:false,erro:'Turso desligado'};}
function qbEspelhoAsync_(){return {ok:false,erro:'Turso desligado'};}
function qbCacheInvalidar_(){}
// QB_TURSO_DESLIGADO_FIM — se esta linha chegou, a colagem veio inteira.
