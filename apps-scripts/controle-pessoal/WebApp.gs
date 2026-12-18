const CP = Object.freeze({
  admin: 'deejaydiego@gmail.com',
  nome: 'Diego Machado — Controle pessoal',
  // Imagem pública fixada no commit; independente do Pages e dos dados privados no Drive.
  faviconUrl: 'https://cdn.jsdelivr.net/gh/diegomachadoti/aeuv-ifut-manager@4c92b0d/docs/assets/meu-controle/icon-192.png',
  pasta: 'Diego Machado - Controle Pessoal e Edificio Lisboa',
  pastaExistenteId: '1EcpSh4SOtasiFl4FW_HdG0zGm1D7sbXl',
  escopos: ['diego', 'iris', 'condominio'],
  colecoes: ['lancamentos', 'servicos', 'contatos', 'contas', 'checklist', 'iptv', 'simulacoes', 'recibos'],
  maxBytes: 4 * 1024 * 1024,
  anexoMaxBytes: 3 * 1024 * 1024,
  anexoMaxPorLancamento: 10,
  assinaturaMaxBytes: 1024 * 1024,
  anexoTipos: ['application/pdf', 'image/jpeg', 'image/png']
});
function autorizar_() {
  // Nunca usar EffectiveUser como fallback para a identidade do visitante.
  const email = String(Session.getActiveUser().getEmail() || '').trim().toLowerCase();
  if (email !== CP.admin) throw new Error('Acesso restrito ao administrador. Entre com a Conta Google autorizada.');
  return email;
}
function doGet() {
  try { autorizar_(); } catch (e) {
    return HtmlService.createHtmlOutput('<!doctype html><html lang="pt-BR"><body><h1>Acesso restrito</h1><p>Use a Conta Google do administrador. Nenhum dado foi carregado.</p></body></html>')
      .setTitle('Acesso restrito').setFaviconUrl(CP.faviconUrl)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }
  ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL);
  return HtmlService.createTemplateFromFile('Index').evaluate().setTitle(CP.nome)
    .setFaviconUrl(CP.faviconUrl)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function incluir_(nome) { return HtmlService.createHtmlOutputFromFile(nome).getContent(); }
function privado_(recurso) {
  const owner = recurso.getOwner();
  if (!owner || owner.getEmail().toLowerCase() !== CP.admin || recurso.getSharingAccess() !== DriveApp.Access.PRIVATE ||
      recurso.getEditors().concat(recurso.getViewers()).some(u => u.getEmail().toLowerCase() !== CP.admin)) {
    throw new Error('Recurso fora da conta administradora ou compartilhado. Revise as permissões no Drive.');
  }
  if (recurso.isTrashed()) throw new Error('Recurso do sistema está na lixeira. Restaure-o antes de continuar.');
  return recurso;
}
function pasta_() {
  const id = PropertiesService.getScriptProperties().getProperty('CP_PASTA_ID');
  if (!id) throw new Error('Sistema não preparado. Use Preparar sistema.');
  return privado_(DriveApp.getFolderById(id));
}
function vazio_() {
  const saldos = {};
  CP.escopos.forEach(e => { saldos[e] = {data: '2026-01-01', valor: 0}; });
  return {schema: 3, revisao: 0, atualizadoEm: '', config: {cartao: 'Cartão Nubank Dany', saldos},
    lancamentos: [], servicos: [], contatos: [], contas: [], checklist: [], iptv: [], simulacoes: [], recibos: [], importacoes: [], historico: []};
}
function ler_() {
  const pasta = pasta_();
  const ref = JSON.parse(PropertiesService.getScriptProperties().getProperty('CP_ESTADO') || 'null');
  if (!ref) throw new Error('Preparação incompleta. Execute Preparar sistema novamente.');
  const arquivo = privado_(DriveApp.getFileById(ref.atual));
  const pais = arquivo.getParents();
  let pertence = false;
  while (pais.hasNext()) if (pais.next().getId() === pasta.getId()) pertence = true;
  if (!pertence || arquivo.getSize() > CP.maxBytes) throw new Error('Arquivo de dados fora da pasta ou acima do limite.');
  const db = JSON.parse(arquivo.getBlob().getDataAsString('UTF-8'));
  // Migração aditiva em memória. O snapshot anterior nunca é sobrescrito.
  if (db && db.schema === 1) {
    if (!Object.prototype.hasOwnProperty.call(db, 'iptv')) db.iptv = [];
    db.schema = 2;
  }
  if (db && db.schema === 2) {
    if (!Object.prototype.hasOwnProperty.call(db, 'simulacoes')) db.simulacoes = [];
    db.schema = 3;
  }
  // Coleção aditiva (recibos): bases anteriores recebem lista vazia somente em memória.
  if (db && db.schema === 3 && !Object.prototype.hasOwnProperty.call(db, 'recibos')) db.recibos = [];
  validarEstado_(db);
  if (db.revisao !== ref.revisao) throw new Error('Revisão do arquivo diverge do ponteiro. Preserve os backups.');
  return db;
}
function validarEstado_(db) {
  if (!db || db.schema !== 3 || !Number.isSafeInteger(db.revisao) || !db.config || !db.config.saldos ||
      !Array.isArray(db.historico) || !Array.isArray(db.importacoes)) throw new Error('Estado inválido; restaure uma versão íntegra.');
  texto_(db.config.cartao, 150, true);
  CP.escopos.forEach(e => {
    const saldo = db.config.saldos[e];
    if (!saldo) throw new Error('Saldo inicial ausente.');
    data_(saldo.data); inteiro_(saldo.valor, -100000000000, 100000000000);
  });
  CP.colecoes.forEach(c => {
    if (!Array.isArray(db[c]) || db[c].length > 12000) throw new Error('Coleção inválida ou limite de 12.000 registros atingido.');
    const ids = new Set();
    db[c].forEach(r => {
      if (!r || !r.id || ids.has(r.id)) throw new Error('Registro sem identidade ou duplicado.');
      ids.add(r.id);
      const normal = normalizar_(c, r, Object.assign({}, db, {lancamentos: []}));
      Object.keys(normal).forEach(k => {
        if (r[k] !== normal[k]) throw new Error('Campo persistido inválido: ' + k + '. Preserve as versões anteriores.');
      });
      if (c === 'lancamentos' && r.anexos !== undefined) validarAnexos_(r.anexos);
      if (c === 'lancamentos' && r.origem === 'servicos') {
        if (!Array.isArray(r.itens) || !r.chave || r.itens.reduce((s, i) => s + inteiro_(i.valor, 0, 100000000000), 0) !== r.valor) {
          throw new Error('Subtotal de serviços divergente.');
        }
      }
    });
  });
}
function validarAnexos_(anexos) {
  if (!Array.isArray(anexos) || anexos.length > CP.anexoMaxPorLancamento) throw new Error('Anexos inválidos ou acima do limite.');
  anexos.forEach(a => {
    if (!a || typeof a !== 'object') throw new Error('Anexo inválido.');
    texto_(a.id, 150, true); texto_(a.nome, 200, true); opcao_(a.mime, CP.anexoTipos); data_(a.data);
    if (!url_(a.url)) throw new Error('Anexo sem link.');
  });
}
function pastaComprovantes_() {
  const props = PropertiesService.getScriptProperties();
  const raiz = pasta_();
  let id = props.getProperty('CP_COMPROVANTES_ID');
  let pasta = null;
  if (id) {
    pasta = privado_(DriveApp.getFolderById(id));
    const pais = pasta.getParents();
    let filha = false;
    while (pais.hasNext()) if (pais.next().getId() === raiz.getId()) filha = true;
    if (!filha) throw new Error('Pasta de comprovantes fora da pasta do sistema.');
  } else {
    pasta = privado_(raiz.createFolder('Comprovantes - Edificio Lisboa'));
    props.setProperty('CP_COMPROVANTES_ID', pasta.getId());
  }
  return pasta;
}
function assinaturaArquivo_(bytes, mime) {
  const b = bytes.map(x => (x + 256) % 256);
  if (mime === 'application/pdf') return b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46;
  if (mime === 'image/jpeg') return b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF;
  return b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47;
}
// Cria o arquivo privado do comprovante. Retorna {arquivo, anexo}; quem chama remove o arquivo se a gravação falhar.
function criarAnexo_(l, pedido) {
  if (l.escopo !== 'condominio') throw new Error('Anexos de comprovantes são permitidos somente no Edifício Lisboa.');
  if (l.origem === 'servicos') throw new Error('Totais de serviços não recebem anexos.');
  if ((l.anexos || []).length >= CP.anexoMaxPorLancamento) throw new Error('Limite de ' + CP.anexoMaxPorLancamento + ' anexos por lançamento.');
  const mime = opcao_(pedido.mime, CP.anexoTipos);
  const dados = texto_(pedido.dados, Math.ceil(CP.anexoMaxBytes * 4 / 3) + 8, true);
  if (!new RegExp('^[A-Za-z0-9+/]+={0,2}$').test(dados)) throw new Error('Arquivo inválido.');
  const bytes = Utilities.base64Decode(dados);
  if (!bytes.length || bytes.length > CP.anexoMaxBytes) throw new Error('Arquivo vazio ou acima de 3 MB.');
  if (!assinaturaArquivo_(bytes, mime)) throw new Error('O conteúdo do arquivo não corresponde ao tipo informado (PDF, JPG ou PNG).');
  const original = texto_(pedido.nome, 150, true).replace(new RegExp('[\\\\/:*?"<>|\\u0000-\\u001f]', 'g'), '-');
  const nome = (l.pagamento || l.competencia) + ' - ' + l.id.slice(0, 8) + ' - ' + original;
  const arquivo = pastaComprovantes_().createFile(Utilities.newBlob(bytes, mime, nome));
  try { privado_(arquivo); } catch (err) { arquivo.setTrashed(true); throw err; }
  return {arquivo, anexo: {id: arquivo.getId(), nome: original, mime, data: hoje_(), url: arquivo.getUrl()}};
}
function gravar_(db, acao) {
  validarEstado_(db);
  db.revisao++;
  db.atualizadoEm = new Date().toISOString();
  db.historico.push({acao, em: db.atualizadoEm, usuario: CP.admin, revisao: db.revisao});
  db.historico = db.historico.slice(-1000);
  const texto = JSON.stringify(db);
  if (Utilities.newBlob(texto).getBytes().length > CP.maxBytes) throw new Error('Limite de 4 MB atingido. Arquive os dados antes de continuar.');
  const props = PropertiesService.getScriptProperties();
  const anterior = JSON.parse(props.getProperty('CP_ESTADO') || 'null');
  const f = pasta_().createFile('Dados - ' + db.revisao + ' - ' + Utilities.getUuid() + '.json', texto, MimeType.PLAIN_TEXT);
  const confirmado = JSON.parse(f.getBlob().getDataAsString('UTF-8'));
  validarEstado_(confirmado);
  if (JSON.stringify(confirmado) !== texto) throw new Error('Falha ao conferir gravação; versão anterior preservada.');
  // Único ponto de publicação. Arquivos anteriores são imutáveis.
  props.setProperty('CP_ESTADO', JSON.stringify({atual: f.getId(), anterior: anterior ? anterior.atual : '', revisao: db.revisao}));
}
function comLock_(fn) {
  autorizar_();
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try { autorizar_(); return fn(); } finally { lock.releaseLock(); }
}
function prepararSistema() {
  return comLock_(() => {
    const props = PropertiesService.getScriptProperties();
    if (!props.getProperty('CP_PASTA_ID')) {
      const pasta = CP.pastaExistenteId ? privado_(DriveApp.getFolderById(CP.pastaExistenteId)) : DriveApp.createFolder(CP.pasta);
      props.setProperty('CP_PASTA_ID', pasta.getId());
    }
    pasta_();
    if (!props.getProperty('CP_ESTADO')) gravar_(vazio_(), 'Preparação');
    return {pastaUrl: pasta_().getUrl(), revisao: ler_().revisao};
  });
}
function texto_(v, max, obrigatorio) {
  const s = String(v == null ? '' : v).trim();
  if ((obrigatorio && !s) || s.length > max) throw new Error('Campo obrigatório vazio ou texto acima do limite (' + max + ').');
  return s;
}
function opcao_(v, opcoes) {
  if (!opcoes.includes(v)) throw new Error('Opção inválida: ' + String(v));
  return v;
}
function inteiro_(v, min, max) {
  if (v === '' || v == null || typeof v === 'boolean') throw new Error('Número obrigatório.');
  const n = Number(v);
  if (!Number.isSafeInteger(n) || n < min || n > max) throw new Error('Número inteiro fora dos limites.');
  return n;
}
function data_(v, opcional) {
  if (!v && opcional) return '';
  const s = String(v || '');
  if (!new RegExp('^\\d{4}-\\d{2}-\\d{2}$').test(s)) throw new Error('Data inválida.');
  const d = new Date(s + 'T12:00:00Z');
  if (isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s || s < '1900-01-01' || s > '2200-12-31') throw new Error('Data inexistente ou fora do intervalo.');
  return s;
}
function mes_(v) {
  const s = String(v || '');
  if (!new RegExp('^\\d{4}-\\d{2}$').test(s)) throw new Error('Competência inválida.');
  data_(s + '-01'); return s;
}
function hoje_() { return Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'yyyy-MM-dd'); }
function url_(v) {
  const s = texto_(v, 1000, false);
  if (s && !new RegExp('^https://[^\\s]+$', 'i').test(s)) throw new Error('Use somente links HTTPS.');
  return s;
}
function normalizar_(colecao, p, db) {
  const base = {id: texto_(p.id, 150, false) || Utilities.getUuid(), nome: texto_(p.nome, 200, true), obs: texto_(p.obs, 2000, false)};
  if (colecao === 'lancamentos') {
    Object.assign(base, {
      escopo: opcao_(p.escopo, CP.escopos), tipo: opcao_(p.tipo, ['entrada', 'saida']),
      competencia: mes_(p.competencia), vencimento: data_(p.vencimento, true), pagamento: data_(p.pagamento, true),
      valor: inteiro_(p.valor, 0, 100000000000), meta: inteiro_(p.meta == null ? 0 : p.meta, 0, 100000000000),
      categoria: texto_(p.categoria, 100, false), conta: texto_(p.conta, 150, false),
      unidade: texto_(p.unidade, 100, false), comprovante: url_(p.comprovante)
    });
    if (base.pagamento > hoje_()) throw new Error('Pagamento não pode ter data futura.');
    if (p.id && db.lancamentos.some(l => l.id === p.id && l.origem === 'servicos')) throw new Error('Use a ação de pagamento; totais de serviços são imutáveis.');
  } else if (colecao === 'servicos') {
    Object.assign(base, {escopo: opcao_(p.escopo, ['diego', 'iris']), valor: inteiro_(p.valor, 0, 100000000000),
      cartao: texto_(p.cartao, 150, false) || db.config.cartao, inicio: mes_(p.inicio), fim: p.fim ? mes_(p.fim) : '',
      ciclo: opcao_(p.ciclo, ['mensal', 'anual']), dia: inteiro_(p.dia, 1, 31),
      login: texto_(p.login, 200, false), url: url_(p.url)});
    if (base.fim && base.fim < base.inicio) throw new Error('Fim anterior ao início.');
    if (base.login.includes('/')) throw new Error('Guarde apenas usuário/e-mail, nunca senhas.');
  } else if (colecao === 'contatos') {
    Object.assign(base, {tipo: texto_(p.tipo, 150, true), telefone: texto_(p.telefone, 150, false), email: texto_(p.email, 200, false)});
  } else if (colecao === 'contas') {
    Object.assign(base, {servico: texto_(p.servico, 150, true), titular: texto_(p.titular, 150, false),
      identificador: texto_(p.identificador, 150, false), dia: inteiro_(p.dia, 1, 31), url: url_(p.url),
      contatoId: texto_(p.contatoId, 150, false)});
    if (base.contatoId && !db.contatos.some(c => c.id === base.contatoId)) throw new Error('Contato não encontrado.');
  } else if (colecao === 'checklist') {
    Object.assign(base, {ultima: data_(p.ultima, true), proxima: data_(p.proxima, true),
      intervalo: inteiro_(p.intervalo, 0, 3650), responsavel: texto_(p.responsavel, 150, false),
      status: opcao_(p.status, ['pendente', 'andamento', 'ok']), prioridade: opcao_(p.prioridade, ['baixa', 'media', 'alta'])});
  } else if (colecao === 'iptv') {
    Object.assign(base, {telefone: texto_(p.telefone, 150, false), plano: texto_(p.plano, 150, false),
      valor: inteiro_(p.valor, 0, 100000000000), vencimento: data_(p.vencimento),
      status: opcao_(p.status, ['ativo', 'inativo'])});
  } else if (colecao === 'simulacoes') {
    ['materiais','maoObra','outros','reserva'].forEach(k=>{base[k]=inteiro_(p[k],0,100000000000);});
    base.data = data_(p.data);
    base.saldoBase = inteiro_(p.saldoBase,-1000000000000000,1000000000000000);
    if (base.data > hoje_()) throw new Error('Data de referência da simulação não pode ser futura.');
  } else if (colecao === 'recibos') {
    Object.assign(base, {tipo: opcao_(p.tipo, ['recebimento', 'pagamento']), documento: texto_(p.documento, 40, false),
      unidade: texto_(p.unidade, 100, false), valor: inteiro_(p.valor, 1, 100000000000), referente: texto_(p.referente, 300, true),
      data: data_(p.data), forma: texto_(p.forma, 60, false), numero: inteiro_(p.numero, 1, 999999),
      status: opcao_(p.status, ['emitido', 'cancelado']), lancamentoId: texto_(p.lancamentoId, 150, false)});
    if (base.data > hoje_()) throw new Error('A data do recibo não pode ser futura.');
  } else throw new Error('Coleção inválida.');
  return base;
}
function saldoAtualCondominio_(db, data) {
  const inicio = db.config.saldos.condominio;
  if (data < inicio.data) return null;
  const saldo = db.lancamentos.filter(l=>l.escopo==='condominio' && l.pagamento && l.pagamento>=inicio.data && l.pagamento<=data)
    .reduce((total,l)=>total+(l.tipo==='entrada'?l.valor:-l.valor),inicio.valor);
  return inteiro_(saldo,-1000000000000000,1000000000000000);
}
// Assinatura do síndico: PNG já tratado no navegador, guardado só na pasta privada do sistema (nunca no código/repositório).
function arquivoAssinatura_() {
  const id = PropertiesService.getScriptProperties().getProperty('CP_ASSINATURA_ID');
  if (!id) return null;
  const arquivo = privado_(DriveApp.getFileById(id)), pasta = pasta_(), pais = arquivo.getParents();
  let pertence = false;
  while (pais.hasNext()) if (pais.next().getId() === pasta.getId()) pertence = true;
  if (!pertence) throw new Error('Arquivo da assinatura fora da pasta do sistema.');
  return arquivo;
}
function obterAssinatura() {
  autorizar_();
  const arquivo = arquivoAssinatura_();
  if (!arquivo) return '';
  if (arquivo.getSize() > CP.assinaturaMaxBytes) throw new Error('Arquivo da assinatura acima do limite.');
  return 'data:image/png;base64,' + Utilities.base64Encode(arquivo.getBlob().getBytes());
}
function salvarAssinatura(dados) {
  return comLock_(() => {
    const props = PropertiesService.getScriptProperties();
    const anterior = arquivoAssinatura_();
    if (dados === '' || dados == null) {
      if (anterior) anterior.setTrashed(true);
      props.deleteProperty('CP_ASSINATURA_ID');
      return {ok: true};
    }
    const texto = texto_(dados, Math.ceil(CP.assinaturaMaxBytes * 4 / 3) + 40, true).replace(new RegExp('^data:image/png;base64,'), '');
    if (!new RegExp('^[A-Za-z0-9+/]+={0,2}$').test(texto)) throw new Error('Imagem inválida.');
    const bytes = Utilities.base64Decode(texto);
    if (!bytes.length || bytes.length > CP.assinaturaMaxBytes || !assinaturaArquivo_(bytes, 'image/png')) throw new Error('Envie a assinatura tratada em PNG, até 1 MB.');
    const arquivo = pasta_().createFile(Utilities.newBlob(bytes, 'image/png', 'Assinatura - sindico - ' + hoje_() + '.png'));
    try { privado_(arquivo); } catch (err) { arquivo.setTrashed(true); throw err; }
    props.setProperty('CP_ASSINATURA_ID', arquivo.getId());
    if (anterior) anterior.setTrashed(true);
    return {ok: true};
  });
}
function consultarSistema(ano) {
  autorizar_();
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('CP_ESTADO')) return {preparado: false, usuario: CP.admin};
  const db = ler_();
  const a = inteiro_(ano, 1900, 2200);
  return {preparado: true, usuario: CP.admin, db, resumo: resumir_(db, a), pastaUrl: pasta_().getUrl()};
}
function alterarSistema(pedido) {
  return comLock_(() => {
    if (!pedido || typeof pedido !== 'object') throw new Error('Pedido inválido.');
    const db = ler_();
    if (pedido.revisao !== db.revisao) throw new Error('Dados alterados em outra aba ou operação já concluída. Atualize e confira antes de repetir.');
    const acao = pedido.acao;
    let criado = null;
    if (acao === 'salvar') {
      const c = opcao_(pedido.colecao, CP.colecoes);
      let p = pedido.registro || {};
      const i = db[c].findIndex(r => r.id === p.id);
      if (p.id && i < 0) throw new Error('Registro não encontrado.');
      if (c === 'simulacoes') {
        const data = hoje_(), saldoBase = saldoAtualCondominio_(db,data);
        if (saldoBase === null) throw new Error('Saldo atual indisponível. Confira a data de referência nas configurações.');
        // Nunca confiar no saldo enviado pelo navegador. Editar/salvar atualiza a referência.
        p = Object.assign({},p,{data,saldoBase});
      }
      if (c === 'recibos') {
        // Numeração e situação são controladas pelo servidor; recibos novos só nascem em gerarRecibos.
        if (i < 0) throw new Error('Use a geração de recibos para criar um novo recibo.');
        const atual = db.recibos[i];
        if (atual.status === 'cancelado') throw new Error('Recibo cancelado não pode ser editado.');
        p = Object.assign({}, p, {numero: atual.numero, status: atual.status, lancamentoId: atual.lancamentoId});
      }
      const r = normalizar_(c, p, db);
      if (i < 0) db[c].push(r); else db[c][i] = Object.assign({}, db[c][i], r);
    } else if (acao === 'anexar') {
      const l = db.lancamentos.find(r => r.id === pedido.id);
      if (!l) throw new Error('Lançamento não encontrado.');
      criado = criarAnexo_(l, pedido);
      l.anexos = (l.anexos || []).concat([criado.anexo]);
    } else if (acao === 'removerAnexo') {
      // Remove apenas o vínculo; o arquivo permanece na pasta privada de comprovantes.
      const l = db.lancamentos.find(r => r.id === pedido.id);
      if (!l || !(l.anexos || []).some(a => a.id === pedido.anexoId)) throw new Error('Anexo não encontrado.');
      l.anexos = l.anexos.filter(a => a.id !== pedido.anexoId);
      if (!l.anexos.length) delete l.anexos;
    } else if (acao === 'excluir') {
      const c = opcao_(pedido.colecao, CP.colecoes);
      const i = db[c].findIndex(r => r.id === pedido.id);
      if (i < 0) throw new Error('Registro não encontrado.');
      if (c === 'recibos') throw new Error('Recibos não são excluídos: cancele o recibo para manter a numeração.');
      if (c === 'contatos' && db.contas.some(r => r.contatoId === pedido.id)) throw new Error('Contato vinculado a uma conta de serviço.');
      if (c === 'lancamentos' && db[c][i].origem === 'servicos') throw new Error('Total de serviços já gerado não pode ser excluído.');
      db[c].splice(i, 1);
    } else if (acao === 'pagar') {
      const l = db.lancamentos.find(r => r.id === pedido.id);
      if (!l) throw new Error('Lançamento não encontrado.');
      l.pagamento = data_(pedido.data, true);
      if (l.pagamento > hoje_()) throw new Error('Pagamento não pode ter data futura.');
    } else if (acao === 'pagarTodos') {
      const data = data_(pedido.data);
      if (data > hoje_()) throw new Error('Pagamento não pode ter data futura.');
      const escopo = opcao_(pedido.escopo, CP.escopos);
      const visao = opcao_(pedido.visao, ['mensal', 'anual']);
      const ano = inteiro_(pedido.ano, 1900, 2200);
      const mes = mes_(pedido.mes);
      if (Number(mes.slice(0, 4)) !== ano) throw new Error('Ano e mês divergentes.');
      const ids = pedido.ids;
      if (!Array.isArray(ids) || !ids.length || ids.length > 12000 || new Set(ids).size !== ids.length ||
          ids.some(id => typeof id !== 'string' || !id)) throw new Error('Seleção de baixa inválida.');
      const porId = new Map(db.lancamentos.map(l => [l.id, l]));
      const alvos = ids.map(id => {
        const l = porId.get(id);
        if (!l || l.escopo !== escopo || (visao === 'mensal' ? l.competencia !== mes : l.competencia.slice(0, 4) !== String(ano))) {
          throw new Error('Registro fora da pessoa/entidade ou período selecionado.');
        }
        if (l.pagamento) throw new Error('Há registro já baixado. Atualize e confira a seleção.');
        return l;
      });
      // Validar todo o lote antes de modificar; publicar todas as baixas numa versão.
      alvos.forEach(l => { l.pagamento = data; });
    } else if (acao === 'renovarIPTV') {
      const cliente = db.iptv.find(r => r.id === pedido.id);
      if (!cliente) throw new Error('Cliente IPTV não encontrado.');
      if (cliente.status !== 'ativo') throw new Error('Ative o cliente no cadastro antes de renovar.');
      const vencimento = data_(pedido.data);
      if (vencimento <= cliente.vencimento || vencimento < hoje_()) {
        throw new Error('A nova data deve ser posterior ao vencimento atual e não pode estar no passado.');
      }
      cliente.vencimento = vencimento;
    } else if (acao === 'verificar') {
      const item = db.checklist.find(r => r.id === pedido.id);
      if (!item) throw new Error('Item não encontrado.');
      item.ultima = data_(pedido.data);
      if (item.ultima > hoje_()) throw new Error('Verificação não pode ter data futura.');
      item.status = 'ok';
      const d = new Date(item.ultima + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + item.intervalo);
      item.proxima = item.intervalo ? data_(d.toISOString().slice(0, 10)) : '';
    } else if (acao === 'servicos') {
      gerarServicos_(db, mes_(pedido.mes));
    } else if (acao === 'copiar') {
      const origem = mes_(pedido.origem), destino = mes_(pedido.destino);
      const escopo = opcao_(pedido.escopo, CP.escopos);
      if (origem === destino) throw new Error('Selecione outro mês de destino.');
      db.lancamentos.filter(l => l.escopo === escopo && l.competencia === origem && l.origem !== 'servicos').forEach(l => {
        const chave = 'copia:' + l.id + ':' + destino;
        if (db.lancamentos.some(x => x.chave === chave)) return;
        const copia = Object.assign({}, l, {id: Utilities.getUuid(), competencia: destino, pagamento: '', chave, origem: 'copia'});
        delete copia.anexos;
        copia.vencimento = l.vencimento ? diaNoMes_(destino, Number(l.vencimento.slice(-2))) : '';
        db.lancamentos.push(copia);
      });
    } else if (acao === 'config') {
      const c = pedido.config || {};
      const saldos = {};
      CP.escopos.forEach(e => {
        const s = (c.saldos || {})[e] || {};
        saldos[e] = {data: data_(s.data), valor: inteiro_(s.valor, -100000000000, 100000000000)};
      });
      db.config = {cartao: texto_(c.cartao, 150, true), saldos};
    } else if (acao === 'importar') {
      aplicarImportacao_(db, pedido);
    } else if (acao === 'gerarRecibos') {
      const itens = pedido.itens;
      if (!Array.isArray(itens) || !itens.length || itens.length > 100) throw new Error('Informe de 1 a 100 recibos por vez.');
      let ultimo = db.recibos.reduce((m, r) => Math.max(m, r.numero), 0);
      itens.forEach(p => {
        if (!p || typeof p !== 'object') throw new Error('Recibo inválido.');
        const lancamentoId = texto_(p.lancamentoId, 150, false);
        if (lancamentoId) {
          const l = db.lancamentos.find(x => x.id === lancamentoId);
          if (!l || l.escopo !== 'condominio' || !l.pagamento) throw new Error('Lançamento do condomínio pago não encontrado para o recibo.');
          if (db.recibos.some(x => x.lancamentoId === lancamentoId && x.status !== 'cancelado')) throw new Error('O lançamento "' + l.nome + '" já possui recibo. Atualize a página.');
        }
        db.recibos.push(normalizar_('recibos', Object.assign({}, p, {id: '', numero: ++ultimo, status: 'emitido', lancamentoId}), db));
      });
    } else if (acao === 'cancelarRecibo') {
      const r = db.recibos.find(x => x.id === pedido.id);
      if (!r) throw new Error('Recibo não encontrado.');
      if (r.status === 'cancelado') throw new Error('Recibo já cancelado.');
      const motivo = texto_(pedido.motivo, 200, true);
      r.status = 'cancelado';
      r.obs = texto_((r.obs ? r.obs + ' | ' : '') + 'Cancelado em ' + hoje_() + ': ' + motivo, 2000, true);
    } else if (acao === 'excluirManuais') {
      // Remove lançamentos manuais do condomínio apontados como duplicados do extrato. Nunca extrato nem serviços.
      const ids = pedido.ids;
      if (!Array.isArray(ids) || !ids.length || ids.length > 500 || new Set(ids).size !== ids.length) throw new Error('Seleção inválida.');
      ids.forEach(id => {
        const l = db.lancamentos.find(r => r.id === id);
        if (!l || l.escopo !== 'condominio' || l.origem === 'extrato' || l.origem === 'servicos') throw new Error('Lançamento não pode ser excluído por esta ação.');
      });
      db.lancamentos = db.lancamentos.filter(r => !ids.includes(r.id));
    } else if (acao === 'finalidadeFavorecido') {
      // Define categoria e finalidade de pagamentos já feitos a um favorecido, para o relatório explicar a despesa.
      const ids = pedido.ids;
      if (!Array.isArray(ids) || !ids.length || ids.length > 500 || new Set(ids).size !== ids.length) throw new Error('Seleção inválida.');
      const categoria = texto_(pedido.categoria, 100, true), obs = texto_(pedido.obs, 2000, true);
      const alvos = ids.map(id => {
        const l = db.lancamentos.find(r => r.id === id);
        if (!l || l.escopo !== 'condominio' || l.tipo !== 'saida' || l.origem === 'servicos') throw new Error('Lançamento não pode ser alterado por esta ação.');
        return l;
      });
      alvos.forEach(l => { l.categoria = categoria; l.obs = obs; });
    } else if (acao === 'renomearCategoria') {
      const de = texto_(pedido.de, 100, true), para = texto_(pedido.para, 100, true);
      const alvos = db.lancamentos.filter(l => l.escopo === 'condominio' && l.categoria === de);
      if (!alvos.length) throw new Error('Nenhum lançamento do condomínio com essa categoria.');
      alvos.forEach(l => { l.categoria = para; });
    } else if (acao === 'importarExtrato') {
      aplicarExtrato_(db, pedido);
    } else throw new Error('Ação inválida.');
    try { gravar_(db, acao); }
    catch (err) { if (criado) criado.arquivo.setTrashed(true); throw err; }
    return {revisao: db.revisao};
  });
}
function diaNoMes_(mes, dia) {
  const fim = new Date(Number(mes.slice(0, 4)), Number(mes.slice(5)), 0).getDate();
  return mes + '-' + String(Math.min(dia, fim)).padStart(2, '0');
}
function servicosNoMes_(db, mes) {
  return db.servicos.filter(s => s.inicio <= mes && (!s.fim || s.fim >= mes) && (s.ciclo === 'mensal' || s.inicio.slice(5) === mes.slice(5)));
}
function gerarServicos_(db, mes) {
  const grupos = {};
  servicosNoMes_(db, mes).forEach(s => {
    const chave = JSON.stringify([s.escopo, s.cartao]);
    if (!grupos[chave]) grupos[chave] = {escopo: s.escopo, cartao: s.cartao, valor: 0, dia: s.dia, itens: []};
    grupos[chave].valor += s.valor;
    grupos[chave].dia = Math.min(grupos[chave].dia, s.dia);
    grupos[chave].itens.push({id: s.id, nome: s.nome, valor: s.valor});
  });
  Object.keys(grupos).forEach(k => {
    const g = grupos[k], chave = 'servicos:' + mes + ':' + k;
    if (db.lancamentos.some(l => l.chave === chave)) return;
    const l = normalizar_('lancamentos', {nome: 'Serviços digitais — ' + g.cartao, escopo: g.escopo, tipo: 'saida',
      competencia: mes, valor: g.valor, vencimento: diaNoMes_(mes, g.dia), conta: g.cartao,
      categoria: 'Serviços digitais', obs: 'Subtotal separado da fatura. Lance somente o restante da fatura para evitar duplicidade.'}, db);
    Object.assign(l, {origem: 'servicos', chave, itens: g.itens});
    db.lancamentos.push(l);
  });
}
function resumir_(db, ano) {
  const resultado = {};
  CP.escopos.forEach(escopo => {
    const ls = db.lancamentos.filter(l => l.escopo === escopo);
    const inicial = db.config.saldos[escopo];
    const meses = [];
    for (let i = 1; i <= 12; i++) {
      const mes = ano + '-' + String(i).padStart(2, '0');
      const inicio = mes + '-01', fim = diaNoMes_(mes, 31);
      const r = {mes, entradas: 0, saidas: 0, recebido: 0, pago: 0, receber: 0, pagar: 0, atrasados: 0,
        caixaEntrada: 0, caixaSaida: 0, saldoInicial: inicial.data <= fim ? inicial.valor : null, saldoFinal: null,
        inicioCaixa: inicial.data > inicio ? inicial.data : inicio};
      ls.forEach(l => {
        const sinal = l.tipo === 'entrada' ? 1 : -1;
        if (l.competencia === mes) {
          r[l.tipo === 'entrada' ? 'entradas' : 'saidas'] += l.valor;
          r[l.pagamento ? (sinal > 0 ? 'recebido' : 'pago') : (sinal > 0 ? 'receber' : 'pagar')] += l.valor;
          if (!l.pagamento && l.vencimento && l.vencimento < hoje_()) r.atrasados += l.valor;
        }
        if (l.pagamento && l.pagamento >= inicial.data) {
          if (r.saldoInicial !== null && l.pagamento < inicio) r.saldoInicial += sinal * l.valor;
          if (l.pagamento >= inicio && l.pagamento <= fim) r[sinal > 0 ? 'caixaEntrada' : 'caixaSaida'] += l.valor;
        }
      });
      r.saldoFinal = r.saldoInicial === null ? null : r.saldoInicial + r.caixaEntrada - r.caixaSaida;
      r.resultado = r.entradas - r.saidas;
      meses.push(r);
    }
    resultado[escopo] = meses;
  });
  return resultado;
}
