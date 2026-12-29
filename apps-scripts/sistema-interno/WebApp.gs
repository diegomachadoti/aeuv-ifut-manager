/******************************************************
 * SISTEMA INTERNO AEUV
 * Projeto independente
 *
 * Area restrita da associacao. O acesso exige login com Conta
 * Google e o e-mail precisa constar na lista de autorizados.
 *
 * IMPLANTACAO OBRIGATORIA:
 *   Executar como .......: Usuario que acessa o app da web
 *   Quem tem acesso .....: Qualquer pessoa com Conta do Google
 *
 * O modo "Usuario que acessa" e o unico que garante a leitura do
 * e-mail de quem abriu a pagina. Sem ele o sistema nao identifica
 * o visitante e bloqueia todo mundo.
 ******************************************************/

// Nome oficial da associacao, exibido no cabecalho.
const ASSOCIACAO_NOME = 'AEUV | Associação Esportiva Uberlandense Varzeana';

const CONFIG = {
  // Arquivo do logo exibido no cabecalho.
  logoFileId: '1FZ5UyGPfciIp23D8d7XYJnY9vhFmSAhV',

  // Icone da aba do navegador. Precisa ser uma URL publica terminada na extensao da imagem;
  // links do Drive (thumbnail?id=...) nao funcionam aqui.
  faviconUrl: 'https://raw.githubusercontent.com/diegomachadoti/aeuv-ifut-manager/master/assets/logo-aeuv.png',

  // Logo do cabecalho servido por URL publica (mesma imagem do favicon), em vez
  // de ler o arquivo do Drive no carregamento. Evita que o doGet quebre para
  // perfis sem acesso ao arquivo (app USER_ACCESSING). Deixe vazio para voltar
  // a ler o logo do Drive.
  logoUrlPublica: 'https://raw.githubusercontent.com/diegomachadoti/aeuv-ifut-manager/master/assets/logo-aeuv.png',

  // Chave da propriedade de script que guarda a lista de autorizados.
  chaveUsuarios: 'USUARIOS_AUTORIZADOS',

  // Endereco oficial de divulgacao, usado para manter o dominio da
  // associacao na barra do navegador.
  urlPortal: 'https://portal.aeuv.org/sistema/',

  // Controle de punicoes: arquivo mantido pela automacao em Python
  // (controle_punicoes.py), publicado numa subpasta da pasta das sumulas.
  // Os nomes precisam ser iguais aos usados la.
  punicoes: {
    pastaSumulasId: '1OfcX-AFyeGEznieKfyqgQRiEjBDJockP',
    subpasta: 'Controle de Punicoes',
    arquivo: 'CONTROLE DE PUNIÇÕES - AEUV.txt',

    // Guarda o id do arquivo encontrado para evitar nova busca a cada abertura.
    chaveArquivo: 'PUNICOES_ARQUIVO_ID',

    // Arquivo JSON na pasta raiz do projeto, gerenciado só pelo sistema interno,
    // que guarda quais punições a diretoria aprovou. O Apps Script nunca escreve
    // no TXT do Python; a aprovação fica isolada aqui para evitar conflito.
    arquivoAprovacoes: 'AEUV - Punicoes Aprovadas.json',
    chaveArquivoAprovacoes: 'PUNICOES_APROVACOES_ARQUIVO_ID',

    // Punições RETROATIVAS: notas oficiais antigas extraídas por fora do fluxo
    // normal (ingerir_notas_retroativas.py) e colocadas num JSON na pasta raiz
    // do Drive. São mescladas ao controle na leitura; o Python nunca as toca.
    arquivoRetroativas: 'AEUV - Punicoes Retroativas.json',
    chaveArquivoRetroativas: 'PUNICOES_RETROATIVAS_ARQUIVO_ID'
  },

  // Projeção de gastos: simulação editável de saídas futuras confrontadas com o
  // saldo em caixa. Persiste num JSON na pasta raiz do projeto (só admin/diretoria).
  projecaoGastos: {
    arquivo: 'AEUV - Projecao de Gastos.json',
    chaveArquivo: 'PROJECAO_GASTOS_ARQUIVO_ID'
  },

  // Contato exibido para quem tenta entrar sem autorizacao.
  emailSuporte: 'associacaoaeuv@gmail.com',

  // Solicitacoes de inscricao, remocao e portabilidade. A pasta e a mesma
  // usada pelo formulario publico e pela automacao em Python (config.ini,
  // secao [drive], folder_embed_url). Dentro dela ficam as subpastas
  // Entrada, Processados e Falhas, que dao a situacao de cada solicitacao.
  solicitacoes: {
    pastaRaizId: '10hhnvDF_J7C0LE5JU9BrPST9D8Rf9qk1',

    // Pasta My Drive dedicada e conta proprietaria da pre-carga. Permanecem
    // vazias ate o provisionamento manual; sem ambas nenhum snapshot e publicado.
    snapshotPastaId: '17x8v2GlZk5KG_6kyDUltBG0K59ZJNPMq',
    snapshotOwnerEmail: 'deejaydiego@gmail.com',

    // Teto de arquivos abertos por consulta. A listagem le todos os nomes,
    // mas so abre os mais recentes, para a tela nao estourar o tempo do
    // Apps Script quando a temporada acumular centenas de envios.
    maxLeitura: 200
  },

  // Sumulas digitais enviadas pela arbitragem. A pasta e a mesma do
  // controle de punicoes (punicoes.pastaSumulasId) e a mesma configurada
  // na automacao em Python (config.ini, secao [sumulas]). Dentro dela
  // ficam Entrada, Processados e Falhas, que dao a situacao de cada envio.
  sumulas: {
    pastaRaizId: '1OfcX-AFyeGEznieKfyqgQRiEjBDJockP',

    // Pasta My Drive dedicada, compartilhada somente com leitores das súmulas.
    // Não reutilizar a pasta das inscrições (o relato disciplinar é restrito).
    snapshotPastaId: '1X0rgizui-QQx_28oM9FIL8wNfCyC3PpO',
    snapshotOwnerEmail: 'deejaydiego@gmail.com',

    // Mesmo motivo do teto das solicitacoes: a listagem le todos os
    // nomes, mas so abre os mais recentes.
    maxLeitura: 200
  },

  // Notas oficiais disciplinares. Ficam numa subpasta da pasta das
  // sumulas, ao lado do controle de punicoes. Quem publica e a automacao
  // em Python, e so as notas ja fechadas pela comissao (main.py
  // --publicar-drive, ou --gerar-pdf-nota ao regerar o PDF final).
  notas: {
    subpasta: 'Notas Oficiais',
    maxLeitura: 200
  },

  // Regulamentos publicados das competicoes. Ficam numa subpasta da
  // pasta raiz do projeto, alimentada pela mesma automacao
  // (main.py --gerar-pdf-regulamento ou --publicar-drive).
  regulamentos: {
    subpasta: 'Regulamentos',
    chavePasta: 'REGULAMENTOS_PASTA_ID',
    maxLeitura: 100
  },

  // Pasta raiz "AEUV - Automacao", que agrupa tudo o que o projeto usa no Drive.
  // A planilha e a pasta de documentos dos associados sao criadas dentro dela
  // por prepararAssociados().
  pastaRaizId: '1uDUmgEjeISQ1W3Uc5hcUc25pgXDvVhs3',

  // Equipes participantes. Fonte unica dos tres apps: a tela "Equipes"
  // grava a lista nas propriedades e publica o arquivo abaixo na pasta
  // raiz, que os formularios de sumula e de inscricao leem. Assim um time
  // novo e cadastrado num lugar so e aparece em todos.
  equipes: {
    chaveLista: 'EQUIPES_LISTA',
    arquivo: 'equipes.json',
    arquivoRegistro: 'AEUV - Equipes - Cadastro.json',
    chaveArquivo: 'EQUIPES_ARQUIVO_ID'
  },

  // Cadastro de associados: uma planilha propria, criada e localizada por
  // prepararAssociados(). Os ids ficam nas propriedades do script.
  associados: {
    planilha: 'AEUV - Associados',
    aba: 'Associados',
    pastaDocumentos: 'Documentos - Associados',
    chavePlanilha: 'ASSOCIADOS_PLANILHA_ID',
    chavePasta: 'ASSOCIADOS_PASTA_ID',
    prefixoConsulta: 'ASSOCIADOS_CONSULTA_',
    maxArquivoBytes: 5 * 1024 * 1024
  },

  // Modulo Financeiro e Prestacao de Contas: planilha e pasta de comprovantes
  // na pasta raiz do projeto.
  financeiro: {
    planilha: 'AEUV - Financeiro',
    aba: 'Movimentacoes',
    pastaComprovantes: 'Comprovantes - Financeiro',
    pastaRelatorios: 'Relatorios Financeiros',
    chavePastaRelatorios: 'FINANCEIRO_RELATORIOS_PASTA_ID',
    maxRelatorios: 20,
    chavePlanilha: 'FINANCEIRO_PLANILHA_ID',
    chavePasta: 'FINANCEIRO_PASTA_ID',
    maxArquivoBytes: 8 * 1024 * 1024
  },
  atas: {
    planilha: 'AEUV - Atas',
    aba: 'Atas',
    pasta: 'Atas',
    chavePlanilha: 'ATAS_PLANILHA_ID',
    chavePasta: 'ATAS_PASTA_ID',
    assinatura: 'assinatura-presidente.png',
    chaveAssinatura: 'ATAS_ASSINATURA_FILE_ID'
  }
};

/**
 * Lista usada enquanto a propriedade USUARIOS_AUTORIZADOS nao for definida.
 * O caminho normal para incluir ou remover alguem e a tela "Usuarios do
 * sistema"; esta lista e a rede de seguranca para quando a propriedade for
 * apagada ou o sistema entrar no ar num script novo.
 */
const USUARIOS_PADRAO = [
  { email: 'deejaydiego@gmail.com', nome: 'Diego Machado', perfil: 'admin' },
  { email: 'associacaoaeuv@gmail.com', nome: 'AEUV', perfil: 'diretoria' },
  { email: 'costtitiiure@gmail.com', nome: 'Iure Costtiti', perfil: 'diretoria' },
  { email: 'xavierelegance68@gmail.com', nome: 'Xavier', perfil: 'diretoria' },
  { email: 'artetopudi@gmail.com', nome: 'Teste', perfil: 'associado', equipe: 'TESTE' }
];

/**
 * Perfis aceitos pelo sistema, na ordem em que aparecem na tela.
 *
 * admin      - tudo, inclusive conceder e revogar acesso.
 * diretoria  - tudo, menos mexer em quem tem acesso.
 * arbitragem - envia sumula e consulta o regulamento.
 * associado  - a equipe: formularios, regulamentos e o proprio cadastro.
 *              Um acesso desse perfil e sempre amarrado a uma equipe.
 */
const PERFIS = {
  admin: 'Administrador',
  diretoria: 'Diretoria',
  arbitragem: 'Arbitragem',
  associado: 'Associado'
};

/**
 * Perfil assumido quando o gravado nao existe mais em PERFIS. E o de
 * menor alcance de proposito: um perfil renomeado nunca vira acesso a mais.
 */
const PERFIL_PADRAO = 'associado';

/** Perfis que enxergam apenas a propria equipe, nunca as demais. */
const PERFIS_DA_EQUIPE = ['associado'];

/**
 * Grupos do menu lateral. Um modulo entra num grupo declarando
 * "grupo" com o id correspondente; os demais ficam soltos, no nivel
 * de cima. Grupo sem nenhum modulo liberado nao aparece.
 */
const GRUPOS = [
  { id: 'formularios', nome: 'Formulários', icone: '📨' },
  { id: 'campeonato', nome: 'Gestão do campeonato', icone: '🏆' },
  { id: 'financeiro', nome: 'Financeiro', icone: '💰' },
  { id: 'cadastros-administracao', nome: 'Cadastros e administração', icone: '⚙️' }
];

/**
 * Modulos do sistema. Para publicar uma funcionalidade nova basta
 * acrescentar um item aqui e, se for uma tela propria, tratar o id
 * em renderizarModulo() no Index.html.
 *
 * tipo:
 *   painel    - tela inicial com os atalhos
 *   link      - abre um endereco externo em nova aba
 *   usuarios  - tabela de autorizados (somente admin)
 *   punicoes  - controle de punicoes lido do arquivo no Drive
 *   solicitacoes - consulta dos pedidos de inscricao, remocao e portabilidade
 *   sumulas   - consulta das sumulas enviadas pela arbitragem
 *   equipes   - lista das equipes participantes, fonte dos tres apps
 *   associados- cadastro e consulta das equipes associadas
 *   breve     - funcionalidade planejada, ainda sem tela
 *
 * grupo (opcional): id de um item de GRUPOS. Modulos do mesmo grupo
 * ficam juntos num submenu e precisam estar lado a lado nesta lista.
 */
const MODULOS = [
  {
    id: 'inicio',
    nome: 'Início',
    icone: '🏠',
    tipo: 'painel',
    descricao: 'Visão geral do sistema e atalhos para as funcionalidades liberadas.',
    perfis: ['admin', 'diretoria', 'arbitragem', 'associado']
  },
  {
    id: 'regulamentos',
    nome: 'Central de Documentos',
    icone: '📚',
    tipo: 'regulamentos',
    descricao: 'Consulte os documentos oficiais da AEUV e das competições.',
    perfis: ['admin', 'diretoria', 'arbitragem', 'associado']
  },
  {
    id: 'sumula',
    nome: 'Súmula digital',
    icone: '📋',
    tipo: 'link',
    grupo: 'formularios',
    url: 'https://portal.aeuv.org/sumula/',
    descricao: 'Formulário oficial preenchido pela arbitragem após cada partida.',
    perfis: ['admin', 'diretoria', 'arbitragem']
  },
  {
    id: 'inscricao',
    nome: 'Inscrição e portabilidade',
    icone: '📝',
    tipo: 'link',
    grupo: 'formularios',
    url: 'https://portal.aeuv.org/inscricao/',
    descricao: 'Solicitações de inscrição, remoção e portabilidade de atletas.',
    perfis: ['admin', 'diretoria', 'associado']
  },
  {
    id: 'solicitacoes',
    nome: 'Solicitações de Inscrições',
    icone: '📥',
    tipo: 'solicitacoes',
    descricao: 'Consulta aos pedidos de inscrição, remoção e portabilidade e à situação de cada um.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'sumulas',
    nome: 'Súmulas Enviadas',
    icone: '📑',
    tipo: 'sumulas',
    descricao: 'Consulta às súmulas enviadas pela arbitragem, com o relato dos fatos e os envolvidos.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'punicoes',
    nome: 'Controle de punições',
    icone: '⚖️',
    tipo: 'punicoes',
    descricao: 'Acompanhamento das punições aplicadas e do cumprimento por atleta.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'notas',
    nome: 'Notas oficiais',
    icone: '📄',
    tipo: 'notas',
    descricao: 'Consulta às notas oficiais disciplinares geradas a partir das súmulas.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'campeonatos',
    nome: 'Campeonatos',
    icone: '🏆',
    tipo: 'campeonato',
    grupo: 'campeonato',
    descricao: 'Cadastro e gestão das competições da associação.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'times-campeonato',
    nome: 'Equipes participantes',
    icone: '🎫',
    tipo: 'campeonato',
    grupo: 'campeonato',
    descricao: 'Equipes vinculadas ao campeonato e cadastro de novos atletas e comissão técnica.',
    perfis: ['admin', 'diretoria', 'associado']
  },
  {
    id: 'jogos-campeonato',
    nome: 'Tabela e Classificação',
    icone: '⚽',
    tipo: 'campeonato',
    grupo: 'campeonato',
    descricao: 'Tabela de jogos, resultados manuais, classificação e súmulas para impressão.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'disciplina-campeonato',
    nome: 'Disciplina',
    icone: '🟨',
    tipo: 'campeonato',
    grupo: 'campeonato',
    descricao: 'Cartões, suspensão e zeragem de cartões.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'sumula-campeonato',
    nome: 'Súmula',
    icone: '📋',
    tipo: 'campeonato',
    grupo: 'campeonato',
    descricao: 'Consulta e edição de súmulas finalizadas, com filtros por campeonato, rodada, equipe e data.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'financeiro',
    nome: 'Financeiro e Prestação de Contas',
    icone: '💰',
    tipo: 'financeiro',
    grupo: 'financeiro',
    descricao: 'Controle de entradas, saídas, anexos de comprovantes e geração de relatórios oficiais para assembleias e emendas impositivas.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'projecao-gastos',
    nome: 'Projeção de Gastos',
    icone: '📊',
    tipo: 'projecao-gastos',
    grupo: 'financeiro',
    descricao: 'Simule saídas futuras a partir do saldo em caixa e veja quanto sobraria. Visível só para administração e diretoria.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'recibos',
    nome: 'Recibos',
    icone: '🧾',
    tipo: 'recibos',
    grupo: 'financeiro',
    descricao: 'Emita recibos em PDF no padrão da associação, com itens discriminados e comprovante anexado. Visível só para administração e diretoria.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'atas',
    nome: 'Atas e comunicados',
    icone: '🗒️',
    tipo: 'atas',
    descricao: 'Redação, consulta e exportação de atas de reunião e comunicados gerais da associação e dos campeonatos.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'equipes',
    nome: 'Banco de Dados de Equipes',
    icone: '📟',
    tipo: 'equipes',
    descricao: 'Equipes participantes. A lista alimenta o cadastro, os acessos e os dois formulários.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'atletas',
    nome: 'Banco de Dados de Atletas',
    icone: '📟',
    tipo: 'atletas',
    descricao: 'Todos os atletas dos elencos de todos os campeonatos, com o histórico de vínculos por equipe e competição.',
    perfis: ['admin', 'diretoria']
  },
  {
    id: 'associados',
    nome: 'Associados',
    icone: '🤝',
    tipo: 'associados',
    grupo: 'cadastros-administracao',
    descricao: 'Cadastro das equipes associadas, com representante legal, documentacao e situacao.',
    perfis: ['admin', 'diretoria', 'associado']
  },
  {
    id: 'usuarios',
    nome: 'Usuários do sistema',
    icone: '🔐',
    tipo: 'usuarios',
    grupo: 'cadastros-administracao',
    descricao: 'Quem tem acesso à área interna e com qual perfil.',
    perfis: ['admin']
  },
  {
    id: 'administracao',
    nome: 'Administração',
    icone: '⚙️',
    tipo: 'administracao',
    grupo: 'cadastros-administracao',
    descricao: 'Ferramentas administrativas e manutenção da base de dados.',
    perfis: ['admin']
  },
  {
    id: 'comandos',
    nome: 'Comandos do Sistema',
    icone: '⌨️',
    tipo: 'comandos',
    grupo: 'cadastros-administracao',
    descricao: 'Referência dos comandos da automação (back-end em Python) usados para operar o sistema.',
    perfis: ['admin', 'diretoria']
  }
];

/**
 * Permissões por perfil editáveis pela tela "Usuários do sistema".
 *
 * A fonte original é o campo "perfis" de cada MODULOS (acima). Esta camada
 * permite ao admin conceder/retirar telas dos perfis diretoria, arbitragem e
 * associado, sem publicar nova versão. A matriz fica em PropertiesService
 * (chave PERFIS_MODULOS), no mesmo padrão da lista de usuários.
 *
 * Travas de segurança, sempre aplicadas por obterPermissoes_():
 *  - admin SEMPRE enxerga todos os módulos (não é editável).
 *  - os módulos de MODULOS_EXCLUSIVOS_ADMIN só o admin pode ver.
 */
const PERFIS_MODULOS_CHAVE = 'PERFIS_MODULOS';

/** Perfis cujas permissões o admin pode editar na tela. */
const PERFIS_EDITAVEIS = ['diretoria', 'arbitragem', 'associado'];

/** Módulos que permanecem exclusivos do admin, nunca concedidos a outro perfil. */
const MODULOS_EXCLUSIVOS_ADMIN = ['administracao', 'usuarios'];

/**
 * Matriz perfil → [idsDeModulo] valendo agora. Lê a propriedade e, na falta
 * dela (ou de um perfil específico), cai para o que está hardcoded em MODULOS.
 * Sempre aplica as travas: admin recebe todos os módulos; os perfis não-admin
 * nunca recebem os módulos exclusivos do admin.
 * @return {Object<string, Array<string>>}
 */
function obterPermissoes_() {
  const todosIds = MODULOS.map(function (m) { return m.id; });
  const padrao = {};
  Object.keys(PERFIS).forEach(function (perfil) {
    padrao[perfil] = MODULOS.filter(function (m) {
      return m.perfis.indexOf(perfil) !== -1;
    }).map(function (m) { return m.id; });
  });

  let salvo = null;
  try {
    const bruto = PropertiesService.getScriptProperties().getProperty(PERFIS_MODULOS_CHAVE);
    if (bruto) {
      const parsed = JSON.parse(bruto);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        salvo = parsed;
      }
    }
  } catch (e) {
    // Propriedade ausente ou inválida: vale o padrão do código.
  }

  const resultado = {};
  Object.keys(PERFIS).forEach(function (perfil) {
    // admin sempre vê tudo, não editável.
    if (perfil === 'admin') {
      resultado[perfil] = todosIds.slice();
      return;
    }

    const base = salvo && Array.isArray(salvo[perfil]) ? salvo[perfil] : padrao[perfil];
    // Só ids que existem em MODULOS e que não são exclusivos do admin.
    resultado[perfil] = base.filter(function (id) {
      return todosIds.indexOf(id) !== -1 && MODULOS_EXCLUSIVOS_ADMIN.indexOf(id) === -1;
    });
  });

  return resultado;
}

/**
 * Grava a matriz de permissões (somente os perfis editáveis) e devolve a
 * tela de usuários atualizada. Aplica as mesmas travas de obterPermissoes_.
 * @param {string} perfil   Perfil a alterar (diretoria, arbitragem, associado).
 * @param {Array<string>} modulosIds  Ids dos módulos concedidos.
 * @param {Object} sessao
 * @return {Object}
 */
function gravarPermissoesPerfil_(perfil, modulosIds, sessao) {
  if (PERFIS_EDITAVEIS.indexOf(perfil) === -1) {
    throw new Error('As permissões deste perfil não podem ser alteradas.');
  }

  const todosIds = MODULOS.map(function (m) { return m.id; });
  const limpos = (Array.isArray(modulosIds) ? modulosIds : []).filter(function (id) {
    return todosIds.indexOf(id) !== -1 && MODULOS_EXCLUSIVOS_ADMIN.indexOf(id) === -1;
  });

  // Parte da matriz atual (já higienizada) e substitui só o perfil alvo.
  const atual = obterPermissoes_();
  const novo = {};
  PERFIS_EDITAVEIS.forEach(function (p) {
    novo[p] = p === perfil ? limpos : (atual[p] || []).slice();
  });

  PropertiesService.getScriptProperties().setProperty(PERFIS_MODULOS_CHAVE, JSON.stringify(novo));

  return montarTelaUsuarios_(obterUsuarios_(), sessao);
}

/**
 * Remove a matriz personalizada e volta a valer o que está em MODULOS.
 * Socorro pelo editor do Apps Script.
 */
function restaurarPermissoesPadrao() {
  PropertiesService.getScriptProperties().deleteProperty(PERFIS_MODULOS_CHAVE);
  Logger.log('Permissões personalizadas removidas. Valendo o padrão de MODULOS.');
}

/** A lista fica no Drive; a chave antiga permite migrar os registros do MVP. */
const CAMPEONATOS_CHAVE = 'CAMPEONATOS_LISTA';
const CAMPEONATOS_ARQUIVO = 'AEUV - Campeonatos.json';
const CAMPEONATOS_STATUS = ['rascunho', 'ativo', 'encerrado'];
const CAMPEONATOS_MODALIDADES = ['Futsal', 'Society', 'Futebol de Campo', 'Outro'];
const CAMPEONATOS_VISIBILIDADES = ['Interno', 'Público'];
const CAMPEONATO_ESTRUTURA_CHAVE = 'CAMPEONATO_ESTRUTURA_';
const CAMPEONATO_TIMES_CHAVE = 'CAMPEONATO_TIMES_';
const CAMPEONATO_ATLETAS_CHAVE = 'CAMPEONATO_ATLETAS_';
const CAMPEONATO_COMISSAO_CHAVE = 'CAMPEONATO_COMISSAO_';
const CAMPEONATO_FORMATOS_FASE = ['Grupos corridos', 'Mata-mata', 'Grupos + mata-mata', 'Pontos corridos'];
const TABELA_FASES_ELIMINATORIAS = ['oitavas', 'quartas', 'semifinal', 'final'];
const TABELA_CAMPOS_ARQUIVO = 'AEUV - Campos.json';
const TABELA_CAMPOS_CHAVE = 'aeuv.tabela.campos';
const TABELA_DESEMPATES = [
  'vitorias', 'saldoGols', 'golsPro', 'golsContra',
  'confrontoDireto', 'amarelos', 'vermelhos'
];
const TABELA_DESEMPATES_ASC = ['golsContra', 'amarelos', 'vermelhos'];
const TABELA_CRITERIO_OPCOES = [
  { id: 'vitorias', nome: 'Vitórias' },
  { id: 'saldoGols', nome: 'Saldo de gols' },
  { id: 'golsPro', nome: 'Gols pró' },
  { id: 'golsContra', nome: 'Gols sofridos (menos)' },
  { id: 'confrontoDireto', nome: 'Confronto direto' },
  { id: 'amarelos', nome: 'Cartões amarelos' },
  { id: 'vermelhos', nome: 'Cartões vermelhos' }
];

/******************************************************
 * ABERTURA DO SISTEMA
 ******************************************************/

/**
 * Diagnóstico de acesso. Rode esta função pelo editor do Apps Script
 * (selecione "diagnosticarAcesso" e clique em Executar) e veja o resultado
 * em Execuções/Logs. Ela refaz, passo a passo, o que o doGet faz ao abrir a
 * página, capturando qualquer erro — útil para descobrir por que um perfil
 * (ex.: associado) não consegue entrar.
 *
 * Observação: ao rodar no editor, você está executando COMO VOCÊ (sua conta),
 * não como o associado. Serve para achar erros de código/escopo que valem para
 * todos. Para testar a identidade de um associado específico, use
 * diagnosticarAcessoComoEmail('email-do-associado@gmail.com').
 * @return {Object} relatório também gravado no log.
 */
function diagnosticarAcesso() {
  return diagnosticarAcessoComoEmail('');
}

function diagnosticarAcessoComoEmail(emailSimulado) {
  const passos = [];
  const registrar = function (passo, ok, detalhe) {
    passos.push({ passo: passo, ok: ok, detalhe: String(detalhe == null ? '' : detalhe) });
  };

  // 1. E-mail da conta que está executando.
  let emailReal = '';
  try {
    emailReal = normalizarEmail_(obterEmailAtivo_());
    registrar('email_conta_executando', !!emailReal, emailReal || '(vazio — sem permissão de identificar e-mail)');
  } catch (e) {
    registrar('email_conta_executando', false, e.message);
  }

  // 2. Identificação/autorização (usa o e-mail simulado se informado).
  const alvo = normalizarEmail_(emailSimulado) || emailReal;
  let usuario = null;
  try {
    const encontrado = obterUsuarios_().filter(function (u) {
      return normalizarEmail_(u.email) === alvo;
    })[0];
    if (!encontrado) {
      registrar('usuario_autorizado', false, alvo
        ? 'E-mail "' + alvo + '" NÃO está na lista de autorizados (veria a tela de acesso negado).'
        : 'Sem e-mail para checar.');
    } else {
      const perfil = PERFIS[encontrado.perfil] ? encontrado.perfil : PERFIL_PADRAO;
      usuario = { email: alvo, perfil: perfil, perfilNome: PERFIS[perfil] };
      registrar('usuario_autorizado', true, 'perfil=' + perfil + ' (' + PERFIS[perfil] + ')');
    }
  } catch (e) {
    registrar('usuario_autorizado', false, e.message);
  }

  // 3. Logo (deve ser a URL pública; nunca deve lançar).
  try {
    const logo = obterLogo_();
    registrar('obter_logo', true, logo ? logo.slice(0, 60) : '(vazio)');
  } catch (e) {
    registrar('obter_logo', false, e.message);
  }

  // 4. Módulos permitidos para o perfil.
  if (usuario) {
    try {
      const mods = modulosPermitidos_(usuario.perfil).map(function (m) { return m.id; });
      registrar('modulos_permitidos', true, mods.join(', ') || '(nenhum)');
    } catch (e) {
      registrar('modulos_permitidos', false, e.message);
    }
  }

  // 5. URL da pasta de regulamentos (só o associado usa no doGet).
  if (usuario && usuario.perfil === 'associado') {
    try {
      const url = urlPastaRegulamentos_();
      registrar('url_regulamentos_associado', true, url || '(vazio — pasta ainda não registrada)');
    } catch (e) {
      registrar('url_regulamentos_associado', false, e.message);
    }
  }

  // 6. Template Index renderiza? (reproduz o evaluate do doGet).
  if (usuario) {
    try {
      const template = HtmlService.createTemplateFromFile('Index');
      template.config = {
        associacao: ASSOCIACAO_NOME,
        logoUrl: obterLogo_(),
        emailSuporte: CONFIG.emailSuporte,
        usuario: { email: usuario.email, nome: usuario.email.split('@')[0], perfil: usuario.perfil, perfilNome: usuario.perfilNome, equipe: '' },
        email: usuario.email,
        motivo: '',
        modulos: modulosPermitidos_(usuario.perfil),
        regulamentosPastaUrl: usuario.perfil === 'associado' ? urlPastaRegulamentos_() : '',
        grupos: GRUPOS,
        embutido: false,
        elenco: { campeonatoId: '', equipeId: '' },
        urlPortal: CONFIG.urlPortal,
        urlSistema: CONFIG.urlPortal
      };
      const html = template.evaluate().getContent();
      registrar('template_index_evaluate', html.length > 0, 'HTML gerado com ' + html.length + ' caracteres.');
    } catch (e) {
      registrar('template_index_evaluate', false, e.message + (e.stack ? ' | ' + e.stack.split('\n')[0] : ''));
    }
  }

  const resumo = { alvo: alvo, passos: passos };
  Logger.log(JSON.stringify(resumo, null, 2));
  return resumo;
}

/**
 * Abre o sistema interno. Usuarios nao identificados ou fora da
 * lista recebem a tela de acesso negado.
 *
 * O parametro "origem" diz como a pagina foi aberta:
 *   portal - dentro do quadro de portal.aeuv.org/sistema/
 *   direto - o portal nao conseguiu embutir e mandou abrir aqui
 *   (vazio) - acesso direto pela URL /exec
 *
 * @param {Object} e Evento do Apps Script com os parametros da URL.
 * @return {HtmlOutput}
 */
function doGet(e) {
  const sessao = identificarUsuario_();
  if (sessao.autorizado) {
    ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL);
  }

  const origem = (e && e.parameter && e.parameter.origem) || '';

  const template = sessao.autorizado
    ? HtmlService.createTemplateFromFile('Index')
    : HtmlService.createTemplateFromFile('Negado');

  template.config = {
    associacao: ASSOCIACAO_NOME,
    logoUrl: obterLogo_(),
    emailSuporte: CONFIG.emailSuporte,
    usuario: sessao.usuario,
    email: sessao.email,
    motivo: sessao.motivo,
    modulos: sessao.autorizado ? modulosPermitidos_(sessao.usuario.perfil) : [],
    regulamentosPastaUrl: sessao.autorizado && sessao.usuario.perfil === 'associado'
      ? urlPastaRegulamentos_() : '',
    grupos: GRUPOS,
    embutido: origem === 'portal',
    elenco: {
      campeonatoId: String((e && e.parameter && e.parameter.campeonatoId) || ''),
      equipeId: String((e && e.parameter && e.parameter.equipeId) || '')
    },

    // Só oferece a volta ao portal em acesso direto. Quando o proprio portal
    // desistiu de embutir (origem=direto), voltar criaria um vaivem sem fim.
    urlPortal: origem === '' ? CONFIG.urlPortal : '',

    // Endereço público oficial do sistema, sempre preenchido (independente da
    // origem). Usado no passo a passo de acesso da tela Usuários do sistema.
    urlSistema: CONFIG.urlPortal,

    // URL direta do app (/exec). No PRIMEIRO acesso de um usuário novo, a tela
    // de autorização do Google não funciona dentro do iframe do portal; por
    // isso o passo a passo pede para abrir esta URL direta na primeira vez.
    urlAppDireto: (function () {
      try { return ScriptApp.getService().getUrl(); } catch (e) { return ''; }
    })()
  };

  return template
    .evaluate()
    .setTitle('AEUV - Sistema Interno')
    .setFaviconUrl(CONFIG.faviconUrl)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Inclui um arquivo HTML dentro de outro.
 * @param {string} nome Nome do arquivo sem extensao.
 * @return {string}
 */
function include_(nome) {
   return HtmlService.createHtmlOutputFromFile(nome).getContent();
}

/**
 * Obtém o logo da AEUV do Drive e converte para Data URL base64.
 * @return {string}
 */
function obterLogo_() {
   // O logo é servido por uma URL pública (a mesma imagem do favicon, no
   // repositório), e NÃO lido do Drive no carregamento. Antes, num app
   // USER_ACCESSING, ler o arquivo do logo do Drive falhava para perfis sem
   // acesso a ele (ex.: associado) e derrubava o doGet (página de erro do
   // Drive). Com a URL pública, não há acesso ao Drive na abertura e o logo
   // aparece para todos os perfis.
   if (CONFIG.logoUrlPublica) {
     return CONFIG.logoUrlPublica;
   }
   // Retrocompatibilidade: se não houver URL pública configurada, tenta o Drive
   // (protegido), degradando para "sem logo" em caso de falta de acesso.
   const otimizadoId = PropertiesService.getScriptProperties().getProperty(LOGO_SISTEMA_CHAVE);
   try {
     if (otimizadoId) return lerImagemLogo_(otimizadoId);
   } catch (e) {
     // Logo otimizado inacessível para este usuário: cai para o logo padrão.
   }
   try {
     return lerImagemLogo_(CONFIG.logoFileId);
   } catch (e) {
     return '';
   }
}

const LOGO_SISTEMA_CHAVE = 'AEUV_LOGO_SISTEMA_OTIMIZADO_ID';

function lerImagemLogo_(id) {
  const blob = DriveApp.getFileById(id).getBlob();
  return 'data:' + blob.getContentType() + ';base64,' + Utilities.base64Encode(blob.getBytes());
}

function assinaturaLogoSistema_(imagem) {
  return assinaturaEscudoEquipe_(CONFIG.logoFileId + '\n'
    + (PropertiesService.getScriptProperties().getProperty(LOGO_SISTEMA_CHAVE) || '') + '\n' + imagem);
}

function lerLogoParaOtimizacao() {
  exigirAdministracao_();
  const imagem = lerImagemLogo_(CONFIG.logoFileId);
  return { imagem: imagem, assinatura: assinaturaLogoSistema_(imagem) };
}

function salvarLogoOtimizado(payload) {
  exigirAdministracao_();
  const imagem = validarEscudoEquipe_(payload && payload.imagem);
  if (!imagem || imagem.length > 100 * 1024) throw new Error('O logo otimizado deve ter ate 100 KB.');
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const original = lerImagemLogo_(CONFIG.logoFileId);
    if (!payload || payload.assinatura !== assinaturaLogoSistema_(original)) {
      throw new Error('O logo foi alterado durante a preparacao. Recarregue antes de otimizar.');
    }
    if (imagem.length > original.length) throw new Error('O logo otimizado nao pode ser maior que o original.');
    const partes = /^data:(image\/(?:png|jpeg|webp));base64,(.+)$/.exec(imagem);
    const arquivo = pastaRaizProjeto_().createFile(Utilities.newBlob(
      Utilities.base64Decode(partes[2]), partes[1], 'AEUV - Logo Sistema - ' + Utilities.getUuid()));
    // Arquivos imutaveis: original e versoes anteriores continuam disponiveis no Drive.
    PropertiesService.getScriptProperties().setProperty(LOGO_SISTEMA_CHAVE, arquivo.getId());
    return { bytesAntes: original.length, bytesDepois: imagem.length };
  } finally {
    lock.releaseLock();
  }
}

/******************************************************
 * IDENTIFICACAO E PERMISSAO
 ******************************************************/

/**
 * Descobre quem abriu a pagina e se essa pessoa pode entrar.
 * @return {{autorizado: boolean, email: string, motivo: string, usuario: Object}}
 */
function identificarUsuario_() {
  const email = normalizarEmail_(obterEmailAtivo_());

  if (!email) {
    return { autorizado: false, email: '', motivo: 'nao-identificado', usuario: null };
  }

  const autorizado = obterUsuarios_().filter(function (usuario) {
    return normalizarEmail_(usuario.email) === email;
  })[0];

  if (!autorizado) {
    return { autorizado: false, email: email, motivo: 'sem-permissao', usuario: null };
  }

  const perfil = PERFIS[autorizado.perfil] ? autorizado.perfil : PERFIL_PADRAO;

  return {
    autorizado: true,
    email: email,
    motivo: '',
    usuario: {
      email: email,
      nome: autorizado.nome || email.split('@')[0],
      perfil: perfil,
      perfilNome: PERFIS[perfil],
      equipe: perfilDaEquipe_(perfil) ? String(autorizado.equipe || '').trim() : ''
    }
  };
}

/**
 * Diz se o perfil so enxerga a propria equipe.
 * @param {string} perfil
 * @return {boolean}
 */
function perfilDaEquipe_(perfil) {
  return PERFIS_DA_EQUIPE.indexOf(perfil) !== -1;
}

/**
 * Le o e-mail de quem esta acessando. Depende da implantacao estar
 * configurada como "Executar como: Usuario que acessa o app da web".
 * @return {string}
 */
function obterEmailAtivo_() {
  try {
    const ativo = Session.getActiveUser().getEmail();

    if (ativo) {
      return ativo;
    }

    return Session.getEffectiveUser().getEmail() || '';
  } catch (e) {
    return '';
  }
}

/**
 * Deixa o e-mail em minusculas e sem espacos, para comparacao segura.
 * @param {string} email
 * @return {string}
 */
function normalizarEmail_(email) {
  return String(email || '').trim().toLowerCase();
}

/**
 * Lista de autorizados: usa a propriedade de script quando existir e,
 * na falta dela, a lista padrao gravada no codigo.
 * @return {Array<Object>}
 */
function obterUsuarios_() {
  try {
    const bruto = PropertiesService.getScriptProperties().getProperty(CONFIG.chaveUsuarios);

    if (bruto) {
      const lista = JSON.parse(bruto);

      if (Array.isArray(lista) && lista.length) {
        return lista;
      }
    }
  } catch (e) {
    // Propriedade ausente ou com conteudo invalido: segue com a lista padrao.
  }

  return USUARIOS_PADRAO;
}

/**
 * Filtra os modulos visiveis para um perfil.
 * @param {string} perfil
 * @return {Array<Object>}
 */
function modulosPermitidos_(perfil) {
  const permitidos = obterPermissoes_()[perfil] || [];
  return MODULOS.filter(function (modulo) {
    return permitidos.indexOf(modulo.id) !== -1;
  }).map(function (modulo) {
    return {
      id: modulo.id,
      nome: modulo.nome,
      icone: modulo.icone,
      tipo: modulo.tipo,
      descricao: modulo.descricao,
      grupo: modulo.grupo || '',
      url: modulo.url || ''
    };
  });
}

/******************************************************
 * ADMINISTRACAO DOS AUTORIZADOS
 *
 * O caminho normal e a tela "Usuarios do sistema": o admin inclui,
 * edita e remove ali mesmo, e vale na hora, sem publicar nova versao.
 * As funcoes do editor abaixo ficam como socorro, para o caso de
 * ninguem conseguir mais entrar.
 ******************************************************/

/**
 * Regravar a lista padrao do codigo por cima da propriedade. Use pelo
 * editor do Apps Script quando o acesso pela tela estiver perdido.
 */
function definirUsuariosAutorizados() {
  const validos = higienizarUsuarios_(USUARIOS_PADRAO);

  PropertiesService.getScriptProperties()
    .setProperty(CONFIG.chaveUsuarios, JSON.stringify(validos));

  Logger.log('Autorizados gravados: %s', validos.length);
}

/**
 * Remove a lista gravada e volta a valer a lista padrao do codigo.
 */
function restaurarUsuariosPadrao() {
  PropertiesService.getScriptProperties().deleteProperty(CONFIG.chaveUsuarios);
  Logger.log('Lista personalizada removida. Valendo USUARIOS_PADRAO.');
}

/**
 * Normaliza a lista e recusa o que deixaria o sistema inacessivel.
 * E o unico ponto que valida: tela e editor passam por aqui.
 * @param {Array<Object>} lista
 * @return {Array<Object>}
 */
function higienizarUsuarios_(lista) {
  const vistos = {};

  const validos = (lista || []).map(function (usuario) {
    const email = normalizarEmail_(usuario.email);
    const perfil = PERFIS[usuario.perfil] ? usuario.perfil : PERFIL_PADRAO;

    const registro = { email: email, nome: String(usuario.nome || '').trim(), perfil: perfil };

    // A equipe so faz sentido para quem enxerga apenas a propria:
    // guardar em outro perfil deixaria lixo que confunde na proxima leitura.
    if (perfilDaEquipe_(perfil)) {
      registro.equipe = String(usuario.equipe || '').trim();
    }

    return registro;
  }).filter(function (usuario) {
    if (!emailValido_(usuario.email) || vistos[usuario.email]) {
      return false;
    }

    vistos[usuario.email] = true;

    return true;
  });

  if (!validos.length) {
    throw new Error('Informe ao menos um e-mail válido antes de gravar a lista.');
  }

  const temAdmin = validos.some(function (usuario) {
    return usuario.perfil === 'admin';
  });

  if (!temAdmin) {
    throw new Error('Mantenha ao menos um usuário com o perfil Administrador.');
  }

  return validos;
}

/**
 * Formato de e-mail aceito. Proposital e frouxo: so impede erro de
 * digitacao grosseiro, porque quem decide se o e-mail existe e o Google.
 * @param {string} email
 * @return {boolean}
 */
function emailValido_(email) {
  return new RegExp('^[^@\\s]+@[^@\\s.]+\\.[^@\\s]+$').test(String(email || ''));
}

/**
 * Exige que quem chamou seja admin e devolve a sessao.
 * @return {Object}
 */
function exigirAdmin_() {
  const sessao = identificarUsuario_();

  if (!sessao.autorizado || sessao.usuario.perfil !== 'admin') {
    throw new Error('Apenas administradores podem gerenciar os acessos.');
  }

  return sessao;
}

/**
 * Grava a lista e devolve a tela atualizada, para o cliente nao
 * precisar de uma segunda chamada.
 * @param {Array<Object>} lista
 * @param {Object} sessao
 * @return {Object}
 */
function gravarUsuarios_(lista, sessao) {
  const validos = higienizarUsuarios_(lista);

  PropertiesService.getScriptProperties()
    .setProperty(CONFIG.chaveUsuarios, JSON.stringify(validos));

  return montarTelaUsuarios_(validos, sessao);
}

/**
 * Monta a resposta da tela de usuarios.
 * @param {Array<Object>} lista
 * @param {Object} sessao
 * @return {Object}
 */
function montarTelaUsuarios_(lista, sessao) {
  return {
    registros: lista.map(function (usuario) {
      const perfil = PERFIS[usuario.perfil] ? usuario.perfil : PERFIL_PADRAO;

      return {
        email: normalizarEmail_(usuario.email),
        nome: usuario.nome || '',
        perfil: perfil,
        perfilNome: PERFIS[perfil],
        equipe: perfilDaEquipe_(perfil) ? (usuario.equipe || '') : ''
      };
    }),
    perfis: Object.keys(PERFIS).map(function (id) {
      const permitidos = obterPermissoes_()[id] || [];
      return {
        id: id,
        nome: PERFIS[id],
        modulos: modulosDoPerfil_(id),
        modulosIds: permitidos.slice(),
        exigeEquipe: perfilDaEquipe_(id),
        editavel: PERFIS_EDITAVEIS.indexOf(id) !== -1
      };
    }),
    // Catálogo de todos os módulos, para a matriz de permissões. Os exclusivos
    // do admin ficam marcados para a tela não oferecê-los a outros perfis.
    catalogoModulos: MODULOS.map(function (modulo) {
      return {
        id: modulo.id,
        nome: modulo.nome,
        icone: modulo.icone,
        grupo: modulo.grupo || '',
        exclusivoAdmin: MODULOS_EXCLUSIVOS_ADMIN.indexOf(modulo.id) !== -1
      };
    }),
    equipes: obterEquipes_(),
    emailAtual: sessao.usuario.email
  };
}

/**
 * Grava as permissões de um perfil (somente admin). Recebe o id do perfil
 * e a lista de ids de módulos concedidos.
 * @param {{perfil: string, modulos: Array<string>}} dados
 * @return {Object}
 */
function salvarPermissoesPerfil(dados) {
  const sessao = exigirAdmin_();
  const perfil = dados && dados.perfil;

  if (!PERFIS[perfil]) {
    throw new Error('Perfil inválido.');
  }
  if (PERFIS_EDITAVEIS.indexOf(perfil) === -1) {
    throw new Error('As permissões do perfil ' + (PERFIS[perfil] || perfil) + ' não podem ser alteradas.');
  }

  const tela = gravarPermissoesPerfil_(perfil, (dados && dados.modulos) || [], sessao);
  tela.recado = 'Permissões do perfil ' + PERFIS[perfil] + ' atualizadas.';
  return tela;
}

/**
 * Nome dos modulos que um perfil enxerga. Serve para a tela explicar,
 * na hora de escolher, o que aquele perfil passa a ver.
 * @param {string} perfil
 * @return {Array<string>}
 */
function modulosDoPerfil_(perfil) {
  const permitidos = obterPermissoes_()[perfil] || [];
  return MODULOS.filter(function (modulo) {
    return permitidos.indexOf(modulo.id) !== -1;
  }).map(function (modulo) {
    return modulo.nome;
  });
}

/**
 * Devolve a lista de autorizados para a tela de usuarios.
 * Chamada pelo cliente; refaz a verificacao de permissao no servidor.
 * @return {Object}
 */
function listarUsuarios() {
  const sessao = exigirAdmin_();

  return montarTelaUsuarios_(obterUsuarios_(), sessao);
}

/**
 * Inclui um acesso novo ou atualiza o de um e-mail que ja esta na lista.
 * @param {{email: string, nome: string, perfil: string, emailOriginal: string}} dados
 * @return {Object}
 */
function salvarUsuario(dados) {
  const sessao = exigirAdmin_();

  const email = normalizarEmail_(dados && dados.email);
  const original = normalizarEmail_(dados && dados.emailOriginal);
  const perfil = dados && dados.perfil;

  if (!emailValido_(email)) {
    throw new Error('Informe um e-mail válido, no formato nome@dominio.com.');
  }

  if (!PERFIS[perfil]) {
    throw new Error('Escolha um perfil da lista.');
  }

  const equipe = String((dados && dados.equipe) || '').trim();

  // Sem equipe, o acesso de associado nao enxergaria cadastro nenhum:
  // melhor recusar aqui do que entregar uma tela vazia sem explicacao.
  if (perfilDaEquipe_(perfil)) {
    if (!equipe) {
      throw new Error('Escolha a equipe deste associado.');
    }

    const conhecida = obterEquipes_().some(function (nome) {
      return chaveEquipe_(nome) === chaveEquipe_(equipe);
    });

    if (!conhecida) {
      throw new Error('Equipe não reconhecida: ' + equipe);
    }
  }

  // Tirar o proprio admin de si mesmo tranca a tela para quem esta mexendo.
  if (original === sessao.usuario.email && perfil !== 'admin') {
    throw new Error('Você não pode mudar o seu próprio perfil. Peça a outro administrador.');
  }

  const lista = obterUsuarios_().slice();

  // Sem emailOriginal e inclusao: um e-mail que ja esta na lista tem que
  // ser recusado, nunca sobrescrito em silencio.
  const posicao = original
    ? lista.reduce(function (achado, usuario, indice) {
        return normalizarEmail_(usuario.email) === original ? indice : achado;
      }, -1)
    : -1;

  if (original && posicao === -1) {
    throw new Error('Este acesso não está mais na lista. Recarregue a página.');
  }

  const repetido = lista.some(function (usuario, indice) {
    return indice !== posicao && normalizarEmail_(usuario.email) === email;
  });

  if (repetido) {
    throw new Error('Este e-mail já tem acesso ao sistema.');
  }

  const registro = { email: email, nome: String((dados && dados.nome) || '').trim(), perfil: perfil };

  if (perfilDaEquipe_(perfil)) {
    registro.equipe = equipe;
  }

  if (posicao === -1) {
    lista.push(registro);
  } else {
    lista[posicao] = registro;
  }

  const tela = gravarUsuarios_(lista, sessao);

  tela.recado = (posicao === -1 ? 'Acesso concedido a ' : 'Acesso atualizado: ') + email;

  return tela;
}

/**
 * Revoga o acesso de um e-mail.
 * @param {string} email
 * @return {Object}
 */
function removerUsuario(email) {
  const sessao = exigirAdmin_();
  const alvo = normalizarEmail_(email);

  if (alvo === sessao.usuario.email) {
    throw new Error('Você não pode remover o seu próprio acesso.');
  }

  const lista = obterUsuarios_().filter(function (usuario) {
    return normalizarEmail_(usuario.email) !== alvo;
  });

  const tela = gravarUsuarios_(lista, sessao);

  tela.recado = 'Acesso removido: ' + alvo;

  return tela;
}

/******************************************************
 * EQUIPES PARTICIPANTES
 *
 * Fonte unica dos tres apps. A lista fica nas propriedades do script,
 * editada pela tela "Equipes", e e publicada num arquivo JSON na pasta
 * raiz do Drive. Os formularios de sumula e de inscricao leem esse
 * arquivo, entao um time novo entra num lugar so e aparece em todos,
 * sem publicar versao nova de nenhum dos projetos.
 ******************************************************/

/**
 * Lista usada enquanto a propriedade EQUIPES_LISTA nao for gravada.
 * Serve de rede de seguranca; o caminho normal e a tela "Equipes".
 */
const EQUIPES_PADRAO = [
  'AJAX',
  'BEATS',
  'BOCA JRS',
  'CRUZMALTINO',
  'INTEGRAÇÃO',
  'KADOSH',
  'LEÕES DO MORUMBI',
  'OLHOS DÁGUA',
  'ONZE GAROTOS',
  'PEQUIS',
  'REAL PREDADOR',
  'RIVER',
  'TRANSNANE/BRASILIENSE',
  'TRK',
  'UNIÃO',
  'UNIAO SANTA MARIA',
  'VENUS',
  'FUT ART'
];

/** Perfis que podem incluir e remover equipes. */
const EQUIPES_PERFIS_EDICAO = ['admin', 'diretoria'];

/**
 * Lista valendo agora: a gravada, ou a do codigo enquanto nao houver
 * nenhuma. Todo lugar que oferece equipes passa por aqui.
 * @return {Array<string>}
 */
function obterEquipes_() {
  const guardado = PropertiesService.getScriptProperties()
    .getProperty(CONFIG.equipes.chaveLista);

  if (guardado) {
    try {
      const lista = JSON.parse(guardado);

      if (Array.isArray(lista) && lista.length) {
        return higienizarEquipes_(lista);
      }
    } catch (e) {
      // Conteudo invalido: vale a lista do codigo, nunca uma lista vazia.
    }
  }

  return higienizarEquipes_(EQUIPES_PADRAO);
}

/**
 * Limpa espacos, descarta vazios e repetidos e ordena. A comparacao
 * ignora acento e caixa, para "UNIAO" e "UNIÃO" nao entrarem as duas.
 * @param {Array<string>} lista
 * @return {Array<string>}
 */
function higienizarEquipes_(lista) {
  const vistos = {};

  const validos = (lista || []).map(function (nome) {
    return limparEspacos_(nome);
  }).filter(function (nome) {
    const chave = chaveEquipe_(nome);

    if (!chave || vistos[chave]) {
      return false;
    }

    vistos[chave] = true;

    return true;
  });

  if (!validos.length) {
    throw new Error('Mantenha ao menos uma equipe na lista.');
  }

  return validos.sort(function (a, b) {
    return a.localeCompare(b, 'pt-BR');
  });
}

/**
 * Exige perfil que pode mexer nas equipes e devolve a sessao.
 * @return {Object}
 */
function exigirEdicaoEquipes_() {
  const sessao = identificarUsuario_();

  if (!sessao.autorizado || EQUIPES_PERFIS_EDICAO.indexOf(sessao.usuario.perfil) === -1) {
    throw new Error('Você não tem permissão para gerenciar as equipes.');
  }

  return sessao;
}

function lerRegistroEquipes_(recursos) {
  const arquivo = resolverArquivoCadastro_(CONFIG.equipes.arquivoRegistro, recursos, 'equipes').arquivo;
  if (!arquivo) return [];
  let lista;
  try {
    const bruto = medirEtapaCadastro_(recursos, 'equipes', 'drive_ler', function () {
      return arquivo.getBlob().getDataAsString('UTF-8');
    });
    lista = medirEtapaCadastro_(recursos, 'equipes', 'json_parse', function () { return JSON.parse(bruto); });
  } catch (e) {
    throw new Error('O cadastro de equipes no Drive está inválido. Restaure o arquivo antes de continuar.');
  }
  if (!Array.isArray(lista) || lista.some(function (item) { return !item || !item.id || !item.nome; })) {
    throw new Error('O cadastro de equipes no Drive está inválido.');
  }
  const ids = {};
  const nomes = {};
  lista.forEach(function (item) {
    const nome = chaveEquipe_(item.nome);
    if (ids[item.id] || nomes[nome]) throw new Error('O cadastro de equipes contém identificadores duplicados.');
    ids[item.id] = true;
    nomes[nome] = true;
  });
  return lista;
}

function gravarRegistroEquipes_(lista) {
  marcarSnapshotsEsportivosPendentes_();
  const localizado = resolverArquivoCadastro_(CONFIG.equipes.arquivoRegistro);
  const json = JSON.stringify(lista);
  if (localizado.arquivo) localizado.arquivo.setContent(json);
  else criarArquivoCadastro_(localizado, CONFIG.equipes.arquivoRegistro, json);
}

// A leitura só semeia os nomes ainda sem ID; não muda equipes.json nem vínculos legados.
function equipesRegistro_(lockJaAdquirido, somenteLeitura, recursos) {
  let registros = lerRegistroEquipes_(recursos);
  const faltam = function () {
    return obterEquipes_().filter(function (nome) {
      return !registros.some(function (item) { return chaveEquipe_(item.nome) === chaveEquipe_(nome); });
    });
  };
  if (somenteLeitura || !faltam().length) return registros;
  const lock = lockJaAdquirido ? null : LockService.getScriptLock();
  if (lock) lock.waitLock(30000);
  try {
    registros = lerRegistroEquipes_();
    faltam().forEach(function (nome) {
      registros.push({ id: Utilities.getUuid(), nome: nome, escudo: '' });
    });
    gravarRegistroEquipes_(registros);
    return registros;
  } finally {
    if (lock) lock.releaseLock();
  }
}

function validarEscudoEquipe_(valor) {
  const escudo = String(valor || '').trim();
  if (!escudo) return '';
  if (!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(escudo)
      || escudo.length > 2 * 1024 * 1024 + 32) {
    throw new Error('Envie um escudo PNG, JPEG ou WebP de até 1,5 MB.');
  }
  return escudo;
}

function assinaturaEscudoEquipe_(escudo) {
  return Utilities.base64Encode(Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256, String(escudo || '')));
}

function exigirAdministracao_() {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !sessao.usuario || sessao.usuario.perfil !== 'admin') {
    throw new Error('Somente o administrador pode executar as ferramentas de manutencao.');
  }
  return sessao;
}

function otimizarEscudosEquipes(payload) {
  exigirAdministracao_();
  const entradas = payload && payload.escudos;
  if (!Array.isArray(entradas) || !entradas.length) throw new Error('Informe os escudos a otimizar.');
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const registros = equipesRegistro_(true);
    const ids = new Set();
    const alteracoes = entradas.map(function (entrada) {
      if (!entrada || typeof entrada.id !== 'string' || ids.has(entrada.id)) {
        throw new Error('Escudos com identificadores invalidos ou repetidos.');
      }
      ids.add(entrada.id);
      const equipe = registros.find(function (item) { return item.id === entrada.id; });
      if (!equipe || entrada.assinatura !== assinaturaEscudoEquipe_(equipe.escudo)) {
        throw new Error('Um escudo foi alterado. Recarregue as equipes antes de otimizar.');
      }
      const escudo = validarEscudoEquipe_(entrada.escudo);
      if (!escudo || escudo.length >= String(equipe.escudo || '').length || escudo.length > 100 * 1024) {
        throw new Error('O escudo otimizado deve ser menor que o original e ter ate 100 KB.');
      }
      return { equipe: equipe, escudo: escudo };
    });
    // Preserva os originais antes da unica gravacao do registro de equipes.
    pastaRaizProjeto_().createFile(Utilities.newBlob(JSON.stringify(registros), 'application/json',
      'AEUV - Backup Escudos - ' + Utilities.getUuid() + '.json'));
    alteracoes.forEach(function (item) { item.equipe.escudo = item.escudo; });
    gravarRegistroEquipes_(registros);
    return { total: alteracoes.length, recado: alteracoes.length + ' escudo(s) otimizado(s). Originais preservados em backup no Drive.' };
  } finally { lock.releaseLock(); }
}

function listarFontesOtimizacaoImagens() {
  exigirAdministracao_();
  const fontes = [
    { tipo: 'equipes', rotulo: 'Escudos das equipes' },
    { tipo: 'campeonatos', rotulo: 'Escudos dos campeonatos' }
  ];
  lerListaCadastroDrive_(CAMPEONATOS_ARQUIVO, CAMPEONATOS_CHAVE).forEach(function (campeonato) {
    if (!campeonato || !campeonato.id || !campeonato.nome) {
      throw new Error('Cadastro de campeonatos invalido. Corrija antes de otimizar.');
    }
    ['atletas', 'comissao'].forEach(function (tipo) {
      fontes.push({ tipo: tipo, campeonatoId: campeonato.id,
        campeonatoNome: campeonato.nome,
        rotulo: campeonato.nome + ' - ' + (tipo === 'atletas' ? 'Atletas' : 'Comissao') });
    });
  });
  return fontes;
}

function fonteOtimizacaoImagens_(fonte) {
  if (!fonte || ['equipes', 'campeonatos', 'atletas', 'comissao'].indexOf(fonte.tipo) === -1) {
    throw new Error('Fonte de imagens invalida.');
  }
  if (fonte.tipo === 'equipes') {
    return { lista: lerRegistroEquipes_(), campo: 'escudo', limite: 100 * 1024,
      nome: CONFIG.equipes.arquivoRegistro, gravar: gravarRegistroEquipes_ };
  }
  if (fonte.tipo === 'campeonatos') {
    return { lista: lerListaCadastroDrive_(CAMPEONATOS_ARQUIVO, CAMPEONATOS_CHAVE),
      campo: 'escudo', limite: 100 * 1024, nome: CAMPEONATOS_ARQUIVO, gravar: gravarCampeonatos_ };
  }
  const id = String(fonte.campeonatoId || '');
  const campeonatos = lerListaCadastroDrive_(CAMPEONATOS_ARQUIVO, CAMPEONATOS_CHAVE);
  if (!campeonatos.some(function (item) { return item && item.id === id; })) {
    throw new Error('Campeonato nao encontrado. Recarregue antes de otimizar.');
  }
  const nome = arquivoCadastroPessoasCampeonato_(id, fonte.tipo === 'atletas' ? 'Atletas' : 'Comissao Tecnica');
  const chave = fonte.tipo === 'atletas' ? chaveAtletasCampeonato_(id) : chaveComissaoTecnicaCampeonato_(id);
  if (elencosParticionadosCutoverAtivo_()) {
    const recursos = {};
    const lista = lerElencoBrutoOperacao_(id, fonte.tipo, recursos);
    // The photo list is mutated in memory only after its durable backup.
    delete recursos.elencosBrutos;
    const equipe = fonte.equipeId ? equipePermanenteElencoParticionado_(fonte.equipeId) : null;
    return { lista: equipe ? lista.filter(function (item) {
      return chaveEquipe_(item.timeVinculado) === chaveEquipe_(equipe.nome);
    }) : lista, campo: 'foto', limite: 200 * 1024, nome: nomePastaElencosParticionados_(id),
    gravar: function () { gravarElencoComHistorico_(id, fonte.tipo, lista, null, null, recursos); } };
  }
  return { lista: lerListaCadastroDrive_(nome, chave), campo: 'foto', limite: 200 * 1024,
    nome: nome, gravar: function (lista) { gravarListaCadastroDrive_(nome, chave, lista); } };
}

function listarLoteOtimizacaoImagens(payload) {
  exigirAdministracao_();
  const inicio = payload && payload.inicio;
  if (!Number.isInteger(inicio) || inicio < 0) throw new Error('Posicao de lote invalida.');
  const fonte = fonteOtimizacaoImagens_(payload.fonte);
  if (inicio > fonte.lista.length) throw new Error('O cadastro mudou. Reinicie a otimizacao.');
  const imagens = [];
  let proximo = inicio, tamanho = 0;
  // Limita quantidade e payload; uma imagem legada grande ainda precisa caber sozinha.
  while (proximo < fonte.lista.length && imagens.length < 5) {
    const item = fonte.lista[proximo];
    if (!item || typeof item !== 'object') throw new Error('Registro invalido em ' + fonte.nome + '.');
    const imagem = String(item[fonte.campo] || '');
    if (imagem) {
      if (imagens.length && tamanho + imagem.length > 4 * 1024 * 1024) break;
      imagens.push({ indice: proximo, imagem: imagem });
      tamanho += imagem.length;
    }
    proximo++;
  }
  return { imagens: imagens, proximo: proximo, fim: proximo === fonte.lista.length,
    assinatura: assinaturaEscudoEquipe_(JSON.stringify(fonte.lista)) };
}

function salvarLoteOtimizacaoImagens(payload) {
  exigirAdministracao_();
  const entradas = payload && payload.imagens;
  if (!Array.isArray(entradas) || !entradas.length || entradas.length > 5) {
    throw new Error('Informe de uma a cinco imagens por lote.');
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const fonte = fonteOtimizacaoImagens_(payload.fonte);
    if (payload.assinatura !== assinaturaEscudoEquipe_(JSON.stringify(fonte.lista))) {
      throw new Error('O cadastro mudou durante a preparacao. Reinicie a otimizacao; lotes anteriores permanecem salvos.');
    }
    const indices = new Set();
    const alteracoes = entradas.map(function (entrada) {
      if (!entrada || !Number.isInteger(entrada.indice) || entrada.indice < 0
          || entrada.indice >= fonte.lista.length || indices.has(entrada.indice)) {
        throw new Error('Indices de imagens invalidos ou repetidos.');
      }
      indices.add(entrada.indice);
      const item = fonte.lista[entrada.indice];
      const imagem = entrada.imagem;
      if (!item || typeof imagem !== 'string'
          || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(imagem)
          || imagem.length > fonte.limite || imagem.length >= String(item[fonte.campo] || '').length) {
        throw new Error('A imagem otimizada deve ser valida, menor que a original e respeitar o limite de tamanho.');
      }
      return { item: item, imagem: imagem };
    });
    const backup = pastaRaizProjeto_().createFile(Utilities.newBlob(JSON.stringify({
      arquivoOriginal: fonte.nome, fonte: payload.fonte, registros: fonte.lista
    }), 'application/json', 'AEUV - Backup Imagens - ' + Utilities.getUuid() + '.json'));
    alteracoes.forEach(function (alteracao) { alteracao.item[fonte.campo] = alteracao.imagem; });
    // O backup precede a publicacao; snapshots esportivos salvos permanecem intactos.
    fonte.gravar(fonte.lista);
    return { total: alteracoes.length, backupId: backup.getId() };
  } finally {
    lock.releaseLock();
  }
}

function exigirSessaoElenco_(recursos) {
  const atual = medirRecursoCadastro_(recursos, 'lock_autorizacao_identificar', identificarUsuario_);
  medirRecursoCadastro_(recursos, 'lock_autorizacao_perfil', function () {
    if (!atual.autorizado || ['admin', 'diretoria', 'associado'].indexOf(atual.usuario.perfil) === -1) {
      throw new Error('Você não tem permissão para acessar este elenco.');
    }
  });
  return atual;
}

// recursos: objeto local de uma única operação, preenchido apenas sob o ScriptLock.
function sessaoElenco_(campeonatoId, equipeId, lockJaAdquirido, recursos) {
  const prefixo = lockJaAdquirido ? 'lock_' : 'pre_lock_';
  const medir = function (fase, operacao) {
    return recursos ? medirFaseCadastro_(prefixo + fase, operacao) : operacao();
  };
  const sessao = medir('autorizacao', function () {
    return exigirSessaoElenco_(lockJaAdquirido ? recursos : null);
  });
  const vinculo = medir('vinculo', function () {
    // Salvamentos com recursos não migram o registro antes de validar todo o alvo.
    const registroEquipes = medir('equipes_registro', function () {
      return equipesRegistro_(lockJaAdquirido, Boolean(recursos && lockJaAdquirido), recursos);
    });
    const ativas = medir('equipes_ativas', function () { return obterEquipes_().map(chaveEquipe_); });
    const equipe = medir('equipe_acesso', function () {
      const encontrada = registroEquipes.find(function (item) {
        return item.id === String(equipeId || '').trim()
          && ativas.indexOf(chaveEquipe_(item.nome)) !== -1;
      });
      if (!encontrada || (sessao.usuario.perfil === 'associado'
          && chaveEquipe_(sessao.usuario.equipe) !== chaveEquipe_(encontrada.nome))) {
        throw new Error('Esta equipe não pertence ao seu acesso.');
      }
      return encontrada;
    });
    const campeonatos = medir('campeonatos', function () { return campeonatos_(recursos); });
    const campeonato = medir('campeonato_alvo', function () {
      return campeonatos.find(function (item) { return item.id === String(campeonatoId || '').trim(); });
    });
    const times = medir('times', function () { return campeonato ? timesCampeonato_(campeonato.id) : []; });
    medir('vinculo_validacao', function () {
      if (!campeonato || !times.some(function (nome) {
        return chaveEquipe_(nome) === chaveEquipe_(equipe.nome);
      })) {
        throw new Error('Esta equipe não está vinculada a este campeonato.');
      }
    });
    return { registroEquipes: registroEquipes, ativas: ativas, equipe: equipe,
      campeonatos: campeonatos, campeonato: campeonato, times: times };
  });
  if (recursos && lockJaAdquirido) {
    recursos.equipes = vinculo.registroEquipes;
    recursos.equipesAtivas = vinculo.ativas;
    recursos.campeonatos = vinculo.campeonatos;
    recursos.times = Object.create(null);
    recursos.times[vinculo.campeonato.id] = vinculo.times;
  }
  return { sessao: sessao, equipe: vinculo.equipe, campeonato: vinculo.campeonato,
    registroEquipes: vinculo.registroEquipes };
}

// Recursos lidos sob o lock da própria operação; sem recursos, lê normalmente.
function timesCampeonatoOperacao_(campeonatoId, recursos) {
  if (!recursos) return timesCampeonato_(campeonatoId);
  const times = recursos.times || (recursos.times = Object.create(null));
  if (!times[campeonatoId]) times[campeonatoId] = timesCampeonato_(campeonatoId);
  return times[campeonatoId].slice();
}

function lerElencoBrutoOperacao_(campeonatoId, tipo, recursos) {
  const ler = function () {
    if (elencosParticionadosCutoverAtivo_()) {
      if (recursos && recursos.elencoEquipeId) {
        return lerParticaoElencoOperacao_(campeonatoId, tipo, recursos.elencoEquipeId, recursos);
      }
      const podeReutilizar = recursos && LockService.getScriptLock().hasLock();
      const snapshots = podeReutilizar
        ? (recursos.elencosParticionadosSnapshots
          || (recursos.elencosParticionadosSnapshots = Object.create(null)))
        : null;
      let snapshot = snapshots && snapshots[campeonatoId];
      if (!snapshot) {
        const estado = lerEstadoElencosParticionados_(campeonatoId);
        const fontes = fontesEstadoElencoParticionado_(estado);
        snapshot = {
          estado: estado,
          fontes: fontes,
          assinatura: assinaturaEstadoElencoParticionado_(estado, fontes, recursos && recursos.equipes)
        };
        if (snapshots) snapshots[campeonatoId] = snapshot;
      }
      const estado = snapshot.estado;
      const assinatura = snapshot.assinatura;
      if (recursos) {
        const estados = recursos.estadosElencosParticionados
          || (recursos.estadosElencosParticionados = Object.create(null));
        const anterior = estados[campeonatoId];
        if (anterior && anterior.assinatura !== assinatura) {
          throw new Error('Uma fonte do elenco mudou durante a operacao. Recarregue antes de repetir.');
        }
        estados[campeonatoId] = { revisao: estado.manifesto.revisao, assinatura: assinatura };
      }
      return lerElencoParticionadoPorEquipe_(campeonatoId, tipo, estado, snapshot.fontes)
        .reduce(function (lista, equipe) { return lista.concat(equipe.registros); }, []);
    }
    return lerListaCadastroDrive_(
      arquivoCadastroPessoasCampeonato_(campeonatoId, tipo === 'atletas' ? 'Atletas' : 'Comissao Tecnica'),
      tipo === 'atletas' ? chaveAtletasCampeonato_(campeonatoId) : chaveComissaoTecnicaCampeonato_(campeonatoId),
      recursos, tipo
    );
  };
  if (!recursos) return ler();
  const brutos = recursos.elencosBrutos || (recursos.elencosBrutos = Object.create(null));
  const chave = JSON.stringify([campeonatoId, tipo]);
  if (!brutos[chave]) brutos[chave] = ler();
  return brutos[chave];
}

function lerParticaoElencoOperacao_(campeonatoId, tipo, equipeId, recursos, checkpoint) {
  checkpoint = checkpoint || recursos.checkpointsValidacaoElenco
    && recursos.checkpointsValidacaoElenco[campeonatoId];
  const estado = checkpoint ? checkpoint.estado : lerEstadoElencosParticionados_(campeonatoId);
  const assinatura = assinaturaEstadoElencoParticionado_(estado, null, recursos.equipes, checkpoint);
  const estados = recursos.estadosElencosParticionados
    || (recursos.estadosElencosParticionados = Object.create(null));
  const anterior = estados[campeonatoId];
  if (anterior && anterior.assinatura !== assinatura) {
    throw new Error('Uma fonte do elenco mudou durante a operacao. Recarregue antes de repetir.');
  }
  estados[campeonatoId] = { revisao: estado.manifesto.revisao, assinatura: assinatura };
  const chave = JSON.stringify([tipo, equipeId]);
  const validadas = recursos.particoesElencosValidadas
    || (recursos.particoesElencosValidadas = Object.create(null));
  const chaveValidada = JSON.stringify([campeonatoId, tipo, equipeId]);
  const validada = validadas[chaveValidada];
  const registros = checkpoint && validada && validada.assinatura === assinatura
    ? validada.registros : lerParticaoElenco_(campeonatoId, equipeId, tipo, estado);
  validadas[chaveValidada] = { assinatura: assinatura, registros: registros };
  const particoes = recursos.particoesElencos || (recursos.particoesElencos = Object.create(null));
  particoes[chave] = registros;
  return registros;
}

function descartarElencoBrutoOperacao_(campeonatoId, tipo, recursos) {
  if (recursos && recursos.elencosBrutos) delete recursos.elencosBrutos[JSON.stringify([campeonatoId, tipo])];
  if (recursos && recursos.elencosParticionadosSnapshots) delete recursos.elencosParticionadosSnapshots[campeonatoId];
  if (recursos && recursos.particoesElencos && recursos.elencoEquipeId) {
    delete recursos.particoesElencos[JSON.stringify([tipo, recursos.elencoEquipeId])];
  }
}

function jogosParticipacaoOperacao_(campeonatoId, recursos) {
  const indice = consultarIndiceValidacao_(campeonatoId, recursos, 'tabela');
  if (indice) return { indiceParticipacao: indice.participacao };
  if (!recursos) return jogosParticipacaoCampeonato_(campeonatoId);
  const jogos = recursos.jogos || (recursos.jogos = Object.create(null));
  if (!jogos[campeonatoId]) jogos[campeonatoId] = jogosParticipacaoCampeonato_(campeonatoId);
  return jogos[campeonatoId];
}

function medirRecursoCadastro_(recursos, fase, operacao) {
  return recursos ? medirFaseCadastro_(fase, operacao) : operacao();
}

const ELENCO_BLOQUEIOS_ARQUIVO = 'AEUV - Bloqueios de Elenco.json';

function lerBloqueiosElenco_(recursos) {
  const arquivo = resolverArquivoCadastro_(ELENCO_BLOQUEIOS_ARQUIVO, recursos, 'bloqueios').arquivo;
  if (!arquivo) return [];
  let registros;
  try {
    const bruto = medirEtapaCadastro_(recursos, 'bloqueios', 'drive_ler', function () {
      return arquivo.getBlob().getDataAsString('UTF-8');
    });
    registros = medirEtapaCadastro_(recursos, 'bloqueios', 'json_parse', function () { return JSON.parse(bruto); });
  }
  catch (e) { throw new Error('O registro de bloqueios de elenco no Drive está inválido.'); }
  if (!Array.isArray(registros) || registros.some(function (item) {
    return !item || typeof item.campeonatoId !== 'string' || !item.campeonatoId
      || typeof item.equipeId !== 'string' || !item.equipeId || typeof item.bloqueado !== 'boolean';
  })) throw new Error('O registro de bloqueios de elenco no Drive está inválido.');
  const pares = new Set();
  registros.forEach(function (item) {
    const chave = JSON.stringify([item.campeonatoId, item.equipeId]);
    if (pares.has(chave)) throw new Error('O registro de bloqueios de elenco contém vínculos duplicados.');
    pares.add(chave);
  });
  return registros;
}

function elencoBloqueado_(campeonatoId, equipeId, registros) {
  return (registros || lerBloqueiosElenco_()).some(function (item) {
    return item.campeonatoId === campeonatoId && item.equipeId === equipeId && item.bloqueado;
  });
}

// Executado dentro do ScriptLock de cada escrita, com sessão e vínculo reavaliados.
function exigirEdicaoElenco_(contexto, recursos) {
  return exigirEdicaoElencoPorIds_(contexto.campeonato.id, contexto.equipe.id, recursos);
}

function exigirEdicaoElencoPorIds_(campeonatoId, equipeId, recursos) {
  const atual = sessaoElenco_(campeonatoId, equipeId, true, recursos);
  let bloqueios;
  const bloqueado = medirRecursoCadastro_(recursos, 'lock_bloqueio', function () {
    bloqueios = medirRecursoCadastro_(recursos, 'lock_bloqueio_leitura', function () {
      return lerBloqueiosElenco_(recursos);
    });
    return medirRecursoCadastro_(recursos, 'lock_bloqueio_consulta', function () {
      return elencoBloqueado_(atual.campeonato.id, atual.equipe.id, bloqueios);
    });
  });
  if (atual.sessao.usuario.perfil === 'associado' && bloqueado) {
    throw new Error('Elenco bloqueado. Somente leitura para o associado.');
  }
  if (recursos) {
    recursos.bloqueios = bloqueios;
    // Marca o único contexto autorizado a reutilizar estes recursos na resposta.
    recursos.contexto = atual;
    recursos.arquivosDrive = { contexto: atual, arquivos: Object.create(null) };
  }
  return atual;
}

function definirBloqueioElenco(payload) {
  const dados = payload || {};
  if (typeof dados.bloqueado !== 'boolean') throw new Error('Informe o estado de bloqueio do elenco.');
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const contexto = sessaoElenco_(dados.campeonatoId, dados.equipeId, true);
    if (EQUIPES_PERFIS_EDICAO.indexOf(contexto.sessao.usuario.perfil) === -1) {
      throw new Error('Somente admin e diretoria podem bloquear ou desbloquear o elenco.');
    }
    const registros = lerBloqueiosElenco_();
    let registro = registros.find(function (item) {
      return item.campeonatoId === contexto.campeonato.id && item.equipeId === contexto.equipe.id;
    });
    if (!registro) {
      registro = { campeonatoId: contexto.campeonato.id, equipeId: contexto.equipe.id };
      registros.push(registro);
    }
    registro.bloqueado = dados.bloqueado;
    marcarSnapshotsEsportivosPendentes_();
    const localizado = resolverArquivoCadastro_(ELENCO_BLOQUEIOS_ARQUIVO);
    const json = JSON.stringify(registros);
    if (localizado.arquivo) localizado.arquivo.setContent(json);
    else criarArquivoCadastro_(localizado, ELENCO_BLOQUEIOS_ARQUIVO, json);
    return listarElenco(contexto.campeonato.id, contexto.equipe.id, true);
  } finally { lock.releaseLock(); }
}

function validarAlvoElenco_(contexto, tipo, id, recursos, solicitacaoElenco) {
  if (!contexto && !solicitacaoElenco) return;
  // A solicitação contém só IDs não confiáveis, nunca sessão, equipe ou campeonato validados.
  const atual = solicitacaoElenco
    ? exigirEdicaoElencoPorIds_(solicitacaoElenco.campeonatoId, solicitacaoElenco.equipeId, recursos)
    : exigirEdicaoElenco_(contexto, recursos);
  if (recursos) recursos.elencoEquipeId = atual.equipe.id;
  if (recursos && elencosParticionadosCutoverAtivo_()) {
    // One immutable validation phase; the writer establishes a fresh boundary.
    recursos.checkpointsValidacaoElenco = Object.create(null);
    recursos.checkpointsValidacaoElenco[atual.campeonato.id] =
      checkpointElencoParticionado_(atual.campeonato.id, recursos.equipes);
  }
  if (!id) return atual;
  const lista = medirRecursoCadastro_(recursos, 'lock_elenco_leitura', function () {
    return tipo === 'comissao' ? comissaoTecnicaCampeonato_(atual.campeonato.id, false, recursos)
      : atletasCampeonato_(atual.campeonato.id, false, recursos);
  });
  const alvo = lista.find(function (item) { return item.id === id; });
  if (!alvo || chaveEquipe_(alvo.timeVinculado) !== chaveEquipe_(atual.equipe.nome)) {
    throw new Error('Este cadastro não pertence ao elenco selecionado.');
  }
  if (recursos) recursos.listaValidacao = lista;
  return atual;
}

// Evidência de participação: somente snapshots de resultado salvos (jogo encerrado com
// resultado detalhado) com participou === true. Gols/cartões sem participação, placares sem
// resultado detalhado e jogos já removidos da tabela não são considerados.
function jogosParticipacaoCampeonato_(campeonatoId) {
  const doc = lerTabelaCampeonato_(campeonatoId);
  doc.jogos.forEach(function (jogo) {
    if (!Object.prototype.hasOwnProperty.call(jogo, 'resultado')) return;
    try { validarResultadoSalvoTabela_(jogo.resultado, jogo); }
    catch (e) {
      throw new Error('O resultado salvo do jogo ' + jogo.id + ' está inválido; não é possível verificar a participação '
        + 'dos atletas neste campeonato. Corrija a tabela antes de continuar. ' + e.message);
    }
  });
  return doc.jogos;
}

// IDs das equipes pelas quais o atleta (mesmo ID ou mesmo CPF normalizado) participou no campeonato.
function equipesParticipacaoAtleta_(jogos, atleta) {
  const id = String((atleta && atleta.id) || '').trim();
  const cpf = somenteDigitos_((atleta && atleta.cpf) || '');
  if (jogos && jogos.indiceParticipacao) {
    const mapa = jogos.indiceParticipacao;
    const primeiras = Object.create(null);
    (mapa[JSON.stringify(['id', id])] || []).concat(mapa[JSON.stringify(['cpf', cpf])] || [])
      .forEach(function (entrada) {
        if (primeiras[entrada[0]] === undefined || entrada[1] < primeiras[entrada[0]]) primeiras[entrada[0]] = entrada[1];
      });
    return Object.keys(primeiras).sort(function (a, b) { return primeiras[a] - primeiras[b]; });
  }
  const equipes = [];
  (jogos || []).forEach(function (jogo) {
    if (jogo.status !== 'encerrado' || !jogo.resultado) return;
    jogo.resultado.equipes.forEach(function (equipe) {
      if (equipes.indexOf(equipe.id) !== -1) return;
      if (equipe.atletas.some(function (participante) {
        if (participante.participou !== true) return false;
        return (id && participante.id === id) || (cpf && somenteDigitos_(participante.cpf || '') === cpf);
      })) equipes.push(equipe.id);
    });
  });
  return equipes;
}

function atletaParticipouCompeticao_(jogos, atleta) {
  return equipesParticipacaoAtleta_(jogos, atleta).length > 0;
}

function mensagemVinculoCompeticao_(atleta, campeonato, restricao) {
  return 'O atleta ' + String((atleta && atleta.nome) || '').trim() + ' já participou de jogo do campeonato '
    + campeonato.nome + ' e ' + restricao + '. O vínculo com a equipe é mantido no elenco histórico da competição, '
    + 'inclusive após o encerramento.';
}

// Somente campos derivados de resposta; gravarAtletasCampeonato_ não persiste estes campos.
function anotarVinculoCompeticaoAtletas_(campeonato, atletas, jogos) {
  atletas.forEach(function (atleta) {
    const participou = atletaParticipouCompeticao_(jogos, atleta);
    atleta.participouCompeticao = participou;
    atleta.podeRemover = !participou;
    atleta.motivoRemocao = participou ? mensagemVinculoCompeticao_(atleta, campeonato, 'não pode ser removido') : '';
  });
  return atletas;
}

// Novo vínculo (inscrição, importação, troca de CPF/equipe): um CPF que já jogou no campeonato
// só pode voltar à(s) equipe(s) pela(s) qual(is) participou.
function bloquearVinculoAtletaParticipante_(campeonato, jogos, cpf, timeVinculado, contexto, registroEquipes) {
  const jogadas = equipesParticipacaoAtleta_(jogos, { id: '', cpf: cpf });
  if (!jogadas.length) return;
  // registroEquipes, quando informado, foi relido sob o lock desta mesma operação.
  const registro = registroEquipes || lerRegistroEquipes_();
  const destino = registro.find(function (item) { return chaveEquipe_(item.nome) === chaveEquipe_(timeVinculado); });
  if (destino && jogadas.indexOf(destino.id) !== -1) return;
  const nomes = jogadas.map(function (id) {
    const equipe = registro.find(function (item) { return item.id === id; });
    return equipe ? equipe.nome : '';
  }).filter(function (nome) { return !!nome; });
  let mensagem = 'Este CPF já participou de jogo do campeonato ' + campeonato.nome
    + (nomes.length ? ' pela equipe ' + nomes.join(', ') : '')
    + ' e não pode ser vinculado a outra equipe nesta competição. O vínculo original é mantido no elenco histórico, '
    + 'inclusive após o encerramento.';
  if (contexto && contexto.sessao.usuario.perfil === 'associado' && nomes.length) {
    const contato = contatoResponsavelEquipeConflito_(nomes[0]);
    mensagem += ' Responsável: ' + contato.nome + '. Telefone: ' + contato.telefone + '.';
  }
  throw new Error(mensagem);
}

function equipesDestinoTransferencia_(contexto, lockJaAdquirido, recursos) {
  const nomes = timesCampeonatoOperacao_(contexto.campeonato.id, recursos);
  const ativas = recursos && recursos.equipesAtivas ? recursos.equipesAtivas : obterEquipes_().map(chaveEquipe_);
  return (contexto.registroEquipes || equipesRegistro_(lockJaAdquirido)).filter(function (equipe) {
    return equipe.id !== contexto.equipe.id && ativas.indexOf(chaveEquipe_(equipe.nome)) !== -1
      && nomes.some(function (nome) { return chaveEquipe_(nome) === chaveEquipe_(equipe.nome); });
  }).map(function (equipe) { return { id: equipe.id, nome: equipe.nome }; });
}

function listarElenco(campeonatoId, equipeId, lockJaAdquirido) {
  return medirFaseCadastro_('listar_elenco_total', function () {
    return listarElencoInterno_(campeonatoId, equipeId, lockJaAdquirido);
  });
}

function listarElencoInterno_(campeonatoId, equipeId, lockJaAdquirido) {
  const lock = lockJaAdquirido ? null : LockService.getScriptLock();
  if (lock) medirFaseCadastro_('listar_elenco_espera_lock', function () { lock.waitLock(30000); });
  try {
    const contexto = sessaoElenco_(campeonatoId, equipeId, true);
    let recursos, listas;
    if (elencosParticionadosCutoverAtivo_()) {
      recursos = {
        contexto: contexto, elencoEquipeId: contexto.equipe.id,
        equipes: contexto.registroEquipes, campeonatos: [contexto.campeonato]
      };
      listas = {
        atletas: atletasCampeonato_(contexto.campeonato.id, false, recursos),
        comissao: comissaoTecnicaCampeonato_(contexto.campeonato.id, false, recursos)
      };
    }
    return medirFaseCadastro_('listar_elenco_montar_resposta', function () {
      return montarRespostaElenco_(contexto, listas, recursos);
    });
  } finally {
    if (lock) lock.releaseLock();
  }
}

// Contexto revalidado e listas persistidas na mesma operação, ainda sob ScriptLock.
// Recursos só são reaproveitados quando pertencem ao contexto produzido por exigirEdicaoElenco_.
function montarRespostaElenco_(contexto, listas, recursos) {
    const operacao = recursos && recursos.contexto === contexto ? recursos : null;
    const bloqueado = elencoBloqueado_(contexto.campeonato.id, contexto.equipe.id,
      operacao ? operacao.bloqueios : null);
    const podeBloquear = EQUIPES_PERFIS_EDICAO.indexOf(contexto.sessao.usuario.perfil) !== -1;
    const podeEditar = podeBloquear || !bloqueado;
    const proprio = function (item) { return chaveEquipe_(item.timeVinculado) === chaveEquipe_(contexto.equipe.nome); };
    const atletas = (listas ? listas.atletas : atletasCampeonato_(contexto.campeonato.id, true))
      .filter(proprio).map(function (item) { return Object.assign({}, item); });
    const podeTransferir = EQUIPES_PERFIS_EDICAO.indexOf(contexto.sessao.usuario.perfil) !== -1;
    const destinos = podeTransferir ? medirRecursoCadastro_(operacao, 'resposta_destinos', function () {
      return equipesDestinoTransferencia_(contexto, true, operacao);
    }) : [];
    // A trava de remoção vale para todos os perfis, independentemente de haver destinos de transferência.
    anotarVinculoCompeticaoAtletas_(contexto.campeonato, atletas,
      atletas.length ? medirRecursoCadastro_(operacao, 'resposta_participacao', function () {
        return jogosParticipacaoOperacao_(contexto.campeonato.id, operacao);
      }) : []);
    if (podeTransferir) {
      atletas.forEach(function (atleta) {
        atleta.motivoTransferencia = atleta.participouCompeticao
          ? mensagemVinculoCompeticao_(atleta, contexto.campeonato, 'não pode ser transferido')
          : (destinos.length ? 'Não há participação registrada em jogos encerrados deste campeonato.'
            : 'Não há outra equipe ativa vinculada a este campeonato.');
      });
    }
    const times = {};
    times[contexto.campeonato.id] = [contexto.equipe.nome];
    return {
      bloqueado: bloqueado,
      podeEditar: podeEditar,
      podeBloquear: podeBloquear,
      podeTransferir: podeTransferir,
      equipesDestinoTransferencia: destinos,
      recado: !podeEditar ? 'Somente leitura — elenco bloqueado pela administração.' : '',
      equipe: contexto.equipe,
      campeonatos: [{ id: contexto.campeonato.id, nome: contexto.campeonato.nome }],
      times: times,
      posicoes: ATLETAS_CAMPEONATO_POSICOES,
      cargos: COMISSAO_CARGOS.slice(),
      registros: [{
        campeonatoId: contexto.campeonato.id, campeonatoNome: contexto.campeonato.nome,
        atletas: atletas,
        comissao: (listas ? listas.comissao : comissaoTecnicaCampeonato_(contexto.campeonato.id)).filter(proprio)
      }],
      linkInscricao: contexto.sessao.usuario.perfil === 'associado' ? ''
        : ScriptApp.getService().getUrl() + '?origem=direto&campeonatoId='
          + encodeURIComponent(contexto.campeonato.id) + '&equipeId=' + encodeURIComponent(contexto.equipe.id)
    };
}

function transferirAtletaElenco(payload) {
  return medirFaseCadastro_('transferencia_total', function () {
    return transferirAtletaElencoInterno_(payload);
  });
}

function transferirAtletaElencoInterno_(payload) {
  const dados = payload || {};
  medirFaseCadastro_('pre_lock_autorizacao', exigirTransferenciaElenco_);
  const solicitacao = validarIdsMutacaoElenco_(dados, true);
  const lock = LockService.getScriptLock();
  medirFaseCadastro_('espera_lock', function () { lock.waitLock(30000); });
  const recursos = {};
  try {
    const origemAtual = validarAlvoElenco_(null, 'atletas', solicitacao.registroId, recursos, solicitacao);
    if (EQUIPES_PERFIS_EDICAO.indexOf(origemAtual.sessao.usuario.perfil) === -1) {
      throw new Error('Somente admin e diretoria podem transferir atletas entre equipes.');
    }
    if (solicitacao.equipeDestinoId === origemAtual.equipe.id) throw new Error('Escolha outra equipe do mesmo campeonato.');
    // Destinos derivados apenas do registro, equipes ativas e vínculos relidos sob este lock.
    const destino = medirRecursoCadastro_(recursos, 'lock_destino', function () {
      return equipesDestinoTransferencia_(origemAtual, true, recursos).find(function (item) {
        return item.id === solicitacao.equipeDestinoId;
      });
    });
    if (!destino) {
      throw new Error('A equipe de destino não está ativa e vinculada a este campeonato.');
    }
    const lista = recursos.listaValidacao;
    const atleta = lista.find(function (item) { return item.id === solicitacao.registroId; });

    // Qualquer participação no campeonato (por qualquer equipe, mesmo ID ou mesmo CPF) bloqueia a troca.
    medirRecursoCadastro_(recursos, 'lock_participacao', function () {
      if (atletaParticipouCompeticao_(jogosParticipacaoOperacao_(origemAtual.campeonato.id, recursos), atleta)) {
        throw new Error(mensagemVinculoCompeticao_(atleta, origemAtual.campeonato, 'não pode ser transferido'));
      }
    });

    if (elencosParticionadosCutoverAtivo_()) {
      const origemId = origemAtual.equipe.id;
      const origemAntes = lista.slice();
      const destinoAntes = lerParticaoElencoOperacao_(
        origemAtual.campeonato.id, 'atletas', solicitacao.equipeDestinoId, recursos);
      if (destinoAntes.some(function (item) { return item.id === atleta.id; })) {
        throw new Error('Registro de transferencia ausente ou duplicado. Recarregue antes de continuar.');
      }
      const cache = {};
      medirFaseCadastro_('preparacao_historico', function () {
        return prepararHistoricoElenco_(cache, recursos, origemAtual.campeonato.id);
      });
      const origemDepois = origemAntes.filter(function (item) { return item.id !== atleta.id; });
      const destinoDepois = destinoAntes.concat([
        Object.assign({}, atleta, { timeVinculado: destino.nome })
      ]);
      try {
        medirFaseCadastro_('gravacao_elenco', function () {
          const checkpoint = medirFaseCadastro_('elenco_metadados_preparacao', function () {
            delete recursos.checkpointsValidacaoElenco;
            return checkpointElencoParticionado_(origemAtual.campeonato.id, recursos.equipes);
          });
          const anterior = recursos.estadosElencosParticionados[origemAtual.campeonato.id];
          if (anterior.assinatura !== checkpoint.assinatura) {
            throw new Error('Uma fonte do elenco mudou durante a operacao. Recarregue antes de repetir.');
          }
          const mutacaoIndice = medirFaseCadastro_('elenco_indice_base', function () {
            return iniciarMutacaoIndiceParticionado_(origemAtual.campeonato.id, recursos, checkpoint);
          });
          delete recursos.indicesValidacao;
          marcarHistoricoElencoPendente_(origemAtual.campeonato.id);
          marcarSnapshotsEsportivosPendentes_();
          gravarParticoesElenco_(origemAtual.campeonato.id, [
            { tipo: 'atletas', equipeId: origemId, registros: origemDepois },
            { tipo: 'atletas', equipeId: destino.id, registros: destinoDepois }
          ], anterior.revisao, anterior.assinatura, false, recursos, checkpoint);
          medirFaseCadastro_('elenco_indice_incremental', function () {
            concluirMutacaoIndiceParticionado_(mutacaoIndice, origemAtual.campeonato.id, [
              { tipo: 'atletas', equipeId: origemId, antes: origemAntes, depois: origemDepois },
              { tipo: 'atletas', equipeId: destino.id, antes: destinoAntes, depois: destinoDepois }
            ], recursos);
          });
        });
      } catch (causa) {
        const erro = new Error('Nao foi possivel confirmar a transferencia do elenco. Recarregue antes de repetir a operacao.');
        erro.cause = causa;
        throw erro;
      }
      cache[origemAtual.campeonato.id].atletas = origemDepois;
      const resposta = medirFaseCadastro_('resposta', function () {
        return montarRespostaElenco_(origemAtual, cache[origemAtual.campeonato.id], recursos);
      });
      resposta.recado = atleta.nome + ' transferido para ' + destino.nome
        + '. O histórico será consolidado em segundo plano.';
      return resposta;
    }

    const cache = {};
    // Persist the original snapshot for this championship before changing the team.
    const historico = medirFaseCadastro_('preparacao_historico', function () {
      return prepararHistoricoElenco_(cache, recursos, origemAtual.campeonato.id);
    });
    const atualizada = lista.map(function (item) {
      if (item.id !== atleta.id) return item;
      return Object.assign({}, item, { timeVinculado: destino.nome });
    });
    gravarAtletasCampeonato_(origemAtual.campeonato.id, atualizada, recursos,
      historico, cache[origemAtual.campeonato.id]);
    const resposta = medirFaseCadastro_('resposta', function () {
      return montarRespostaElenco_(origemAtual, cache[origemAtual.campeonato.id], recursos);
    });
    resposta.recado = atleta.nome + ' transferido para ' + destino.nome
      + '. O histórico será consolidado em segundo plano.';
    return resposta;
  } finally {
    delete recursos.arquivosDrive;
    lock.releaseLock();
  }
}

function exigirTransferenciaElenco_() {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || EQUIPES_PERFIS_EDICAO.indexOf(sessao.usuario.perfil) === -1) {
    throw new Error('Somente admin e diretoria podem transferir atletas entre equipes.');
  }
  return sessao;
}

function validarIdsMutacaoElenco_(dados, transferencia) {
  const campos = ['campeonatoId', 'equipeId', 'registroId'];
  if (transferencia) campos.push('equipeDestinoId');
  if (campos.some(function (campo) { return typeof dados[campo] !== 'string' || !dados[campo].trim(); })) {
    throw new Error('Informe campeonato, equipe e cadastro válidos.');
  }
  const solicitacao = {};
  campos.forEach(function (campo) { solicitacao[campo] = dados[campo].trim(); });
  return solicitacao;
}

function salvarCadastroElenco(payload) {
  const dados = payload || {};
  const tipo = dados.tipo === 'comissao' ? 'comissao' : 'atleta';
  const acao = String(dados.registroId || '').trim() ? 'editar' : 'adicionar';
  return medirFaseCadastro_(acao + '_' + tipo + '_total', function () {
    return salvarCadastroElencoInterno_(payload);
  });
}

function salvarCadastroElencoInterno_(payload) {
  const dados = Object.assign({}, payload || {});
  medirFaseCadastro_('validacao_leitura', function () {
    medirFaseCadastro_('pre_lock_autorizacao', exigirSessaoElenco_);
  });
  if (dados.tipo !== 'atletas' && dados.tipo !== 'comissao') throw new Error('Escolha um tipo de cadastro válido.');
  if (typeof dados.campeonatoId !== 'string' || !dados.campeonatoId.trim()
      || typeof dados.equipeId !== 'string' || !dados.equipeId.trim()
      || (dados.registroId != null && typeof dados.registroId !== 'string')) {
    throw new Error('Informe campeonato, equipe e cadastro válidos.');
  }
  const solicitacaoElenco = { campeonatoId: dados.campeonatoId.trim(), equipeId: dados.equipeId.trim() };
  const id = String(dados.registroId || '').trim();
  dados.campeonatoId = solicitacaoElenco.campeonatoId;
  delete dados.timeVinculado;
  delete dados.id;
  delete dados.atletaId;
  delete dados.membroId;
  if (dados.tipo === 'comissao') {
    if (id) {
      dados.membroId = id;
      return atualizarMembroComissaoInterno_(dados, null, solicitacaoElenco);
    }
    return salvarMembroComissaoInterno_(dados, null, solicitacaoElenco);
  }
  if (id) {
    dados.atletaId = id;
    return atualizarAtletaCampeonatoInterno_(dados, null, solicitacaoElenco);
  }
  return salvarAtletaCampeonatoInterno_(dados, null, solicitacaoElenco);
}

function removerCadastroElenco(payload) {
  return medirFaseCadastro_('remover_elenco_total', function () {
    return removerCadastroElencoInterno_(payload);
  });
}

function removerCadastroElencoInterno_(payload) {
  const dados = payload || {};
  medirFaseCadastro_('pre_lock_autorizacao', exigirSessaoElenco_);
  const solicitacao = validarIdsMutacaoElenco_(dados, false);
  if (['atletas', 'comissao'].indexOf(dados.tipo) === -1) throw new Error('Informe o cadastro a remover.');
  return dados.tipo === 'comissao'
    ? removerMembroComissaoInterno_(solicitacao.campeonatoId, solicitacao.registroId, null, solicitacao)
    : removerAtletaCampeonatoInterno_(solicitacao.campeonatoId, solicitacao.registroId, null, solicitacao);
}

function removerPessoaCampeonatoInterno_(campeonatoId, registroId, tipo, contexto, solicitacaoElenco) {
  return medirFaseCadastro_('remocao_' + tipo + '_total', function () {
    const id = String(campeonatoId || '').trim();
    const alvoId = String(registroId || '').trim();
    if (!id || !alvoId) throw new Error(tipo === 'atletas'
      ? 'Informe o campeonato e o atleta a remover.' : 'Informe o campeonato e o membro a remover.');
    const lock = LockService.getScriptLock();
    medirFaseCadastro_('espera_lock', function () { lock.waitLock(30000); });
    const recursos = {};
    let tela;
    try {
      // O endpoint legado continua exclusivo de admin/diretoria; não aceita contexto do cliente.
      if (!contexto && !solicitacaoElenco) medirFaseCadastro_('lock_autorizacao', sessaoCampeonato_);
      const atual = validarAlvoElenco_(contexto, tipo, alvoId, recursos, solicitacaoElenco);
      if (!atual) recursos.campeonatos = campeonatos_();
      const campeonato = atual ? atual.campeonato
        : recursos.campeonatos.find(function (item) { return item.id === id; });
      if (tipo === 'atletas' && !campeonato) throw new Error('Campeonato não encontrado.');
      const atuais = recursos.listaValidacao || medirRecursoCadastro_(recursos, 'lock_elenco_leitura', function () {
        return tipo === 'atletas' ? atletasCampeonato_(id, false, recursos)
          : comissaoTecnicaCampeonato_(id, false, recursos);
      });
      if (tipo === 'atletas') {
        const alvo = atuais.find(function (item) { return item.id === alvoId; });
        if (!alvo) throw new Error('Atleta não encontrado neste campeonato. Atualize a lista antes de remover.');
        medirRecursoCadastro_(recursos, 'lock_participacao', function () {
          if (atletaParticipouCompeticao_(jogosParticipacaoOperacao_(id, recursos), alvo)) {
            throw new Error(mensagemVinculoCompeticao_(alvo, campeonato, 'não pode ser removido'));
          }
        });
      }
      const cache = {};
      // Save the current championship snapshot before the destructive roster write.
      const historico = medirFaseCadastro_('preparacao_historico', function () {
        return prepararHistoricoElenco_(cache, recursos, id);
      });
      const lista = atuais.filter(function (item) { return item.id !== alvoId; });
      if (tipo === 'atletas') gravarAtletasCampeonato_(id, lista, recursos, historico, cache[id]);
      else gravarComissaoTecnicaCampeonato_(id, lista, recursos, historico, cache[id]);
      if (atual) tela = medirFaseCadastro_('resposta', function () {
        return montarRespostaElenco_(atual, cache[id], recursos);
      });
    } finally {
      delete recursos.arquivosDrive;
      lock.releaseLock();
    }
    // O contrato agregado dos endpoints legados permanece inalterado.
    if (!tela) tela = medirFaseCadastro_('resposta', function () { return respostaCadastro_(contexto); });
    tela.recado = (tipo === 'atletas' ? 'Atleta removido do campeonato.' : 'Membro removido da comissão técnica.')
      + ' O histórico será consolidado em segundo plano.';
    return tela;
  });
}

function respostaCadastro_(contexto) {
  return contexto ? listarElenco(contexto.campeonato.id, contexto.equipe.id) : listarCadastroPessoasCampeonato();
}

const CADASTRO_METRICAS_ATIVAS = true;

function registrarTempoCadastro_(fase, inicio) {
  if (!CADASTRO_METRICAS_ATIVAS) return;
  console.log(JSON.stringify({ metrica: 'cadastro_elenco', fase: fase, duracaoMs: Date.now() - inicio }));
}

function medirFaseCadastro_(fase, operacao) {
  if (!CADASTRO_METRICAS_ATIVAS) return operacao();
  const inicio = Date.now();
  try { return operacao(); }
  finally { registrarTempoCadastro_(fase, inicio); }
}

function medirEtapaCadastro_(recursos, categoria, fase, operacao) {
  if (!CADASTRO_METRICAS_ATIVAS || !recursos) return operacao();
  const inicio = Date.now();
  try { return operacao(); }
  finally {
    console.log(JSON.stringify({ metrica: 'cadastro_elenco', fase: fase,
      categoria: categoria, duracaoMs: Date.now() - inicio }));
  }
}

// Handles e ausência pertencem ao contexto validado desta operação sob ScriptLock.
// Separado das listas brutas: invalidar uma lista não descarta seu arquivo.
function arquivosDriveOperacao_(recursos) {
  if (!recursos) return null;
  if (!recursos.contexto || !recursos.arquivosDrive
      || recursos.arquivosDrive.contexto !== recursos.contexto) {
    delete recursos.arquivosDrive;
    return null;
  }
  if (!LockService.getScriptLock().hasLock()) {
    delete recursos.arquivosDrive;
    return null;
  }
  return recursos.arquivosDrive.arquivos;
}

function localizarArquivoCadastro_(nomeArquivo, recursos, categoria) {
  const operacao = arquivosDriveOperacao_(recursos);
  if (operacao && Object.prototype.hasOwnProperty.call(operacao, nomeArquivo)) {
    return operacao[nomeArquivo];
  }
  const localizado = resolverArquivoCadastro_(nomeArquivo, recursos, categoria);
  if (operacao) operacao[nomeArquivo] = localizado;
  return localizado;
}

// Cache por usuário (USER_ACCESSING) apenas com IDs de arquivos: nunca conteúdo, ausência ou
// autorização. Todo uso reabre o arquivo e confere nome, lixeira e pasta raiz; o conteúdo é
// sempre lido do Drive. Sem cache, o comportamento é a busca por nome original.
// Desligar (false) volta integralmente à busca por nome, sem consultar o CacheService.
const ARQUIVO_ID_CACHE_ATIVO = true;
const ARQUIVO_ID_CACHE_VERSAO = 1;
const ARQUIVO_ID_CACHE_TTL_SEGUNDOS = 21600;

function arquivoIdCacheavel_(nomeArquivo) {
  return nomeArquivo === CONFIG.equipes.arquivoRegistro || nomeArquivo === CAMPEONATOS_ARQUIVO
    || nomeArquivo === ELENCO_BLOQUEIOS_ARQUIVO || nomeArquivo === ELENCO_HISTORICO_ARQUIVO
    || /^AEUV - Campeonato - [^ ]+ - (Atletas|Comissao Tecnica)\.json$/.test(nomeArquivo);
}

function cacheIdsArquivos_() {
  // Fixtures locais sem o serviço seguem a busca por nome; em produção usa a API real.
  if (!ARQUIVO_ID_CACHE_ATIVO || typeof CacheService === 'undefined') return null;
  try { return CacheService.getUserCache() || null; }
  catch (e) { return null; }
}

function chaveCacheIdArquivo_(nomeArquivo) {
  return 'aeuv.arquivoId.v' + ARQUIVO_ID_CACHE_VERSAO + '.' + Utilities.base64EncodeWebSafe(
    Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,
      JSON.stringify([ARQUIVO_ID_CACHE_VERSAO, CONFIG.pastaRaizId, nomeArquivo]), Utilities.Charset.UTF_8));
}

function registrarCacheIdArquivo_(recursos, categoria, resultado) {
  if (!CADASTRO_METRICAS_ATIVAS || !recursos) return;
  console.log(JSON.stringify({ metrica: 'cadastro_elenco', fase: 'drive_id',
    categoria: categoria, resultado: resultado }));
}

// Falhas do CacheService equivalem a "não memorizado"; nunca a arquivo ausente.
function removerCacheIdArquivo_(cache, chave) {
  if (!cache || !chave) return;
  try { cache.remove(chave); } catch (e) { /* o ID será reverificado no próximo uso */ }
}

function memorizarIdArquivo_(localizado) {
  if (!localizado.cache || !localizado.arquivo) return;
  const id = localizado.arquivo.getId();
  try { localizado.cache.put(localizado.chaveCache, id, ARQUIVO_ID_CACHE_TTL_SEGUNDOS); }
  catch (e) { /* sem ID memorizado, a próxima chamada busca pelo nome */ }
}

function invalidarIdArquivoCadastro_(nomeArquivo) {
  const cache = arquivoIdCacheavel_(nomeArquivo) ? cacheIdsArquivos_() : null;
  if (cache) removerCacheIdArquivo_(cache, chaveCacheIdArquivo_(nomeArquivo));
}

function lerCacheIdArquivo_(cache, chave, recursos, categoria) {
  let id;
  try {
    id = medirEtapaCadastro_(recursos, categoria, 'drive_id_cache', function () { return cache.get(chave); });
  } catch (e) {
    registrarCacheIdArquivo_(recursos, categoria, 'cache_indisponivel');
    return null;
  }
  if (id === null || id === undefined) {
    registrarCacheIdArquivo_(recursos, categoria, 'ausente');
    return null;
  }
  if (!/^[A-Za-z0-9_-]{10,128}$/.test(String(id))) {
    removerCacheIdArquivo_(cache, chave);
    registrarCacheIdArquivo_(recursos, categoria, 'invalido');
    return null;
  }
  return String(id);
}

function arquivoNaPastaRaiz_(arquivo) {
  const pais = arquivo.getParents();
  while (pais.hasNext()) {
    if (pais.next().getId() === CONFIG.pastaRaizId) return true;
  }
  return false;
}

// Apps Script não distingue com segurança "removido" de "sem permissão" em getFileById:
// nenhum erro vira busca por nome na mesma chamada. O ID é descartado e o erro é exibido;
// a próxima chamada busca pelo nome com as permissões atuais do usuário.
function abrirArquivoPorIdCache_(id, nomeArquivo, cache, chave, recursos, categoria) {
  let arquivo;
  let verificado = false;
  try {
    arquivo = medirEtapaCadastro_(recursos, categoria, 'drive_id_abrir', function () {
      const candidato = DriveApp.getFileById(id);
      return candidato.getName() === nomeArquivo && !candidato.isTrashed()
        && arquivoNaPastaRaiz_(candidato) ? candidato : null;
    });
    verificado = true;
  } catch (e) {
    registrarCacheIdArquivo_(recursos, categoria, 'falha');
    const erro = new Error('Não foi possível abrir um arquivo de cadastro no Drive pela referência memorizada '
      + '(removido definitivamente ou sem permissão). A referência foi descartada; tente novamente. '
      + 'Se persistir, verifique o seu acesso à pasta do projeto.');
    erro.cause = e;
    throw erro;
  } finally {
    if (!verificado) removerCacheIdArquivo_(cache, chave);
  }
  // Renomeado, movido ou na lixeira: o arquivo foi aberto com permissão, então a busca por nome é segura.
  if (!arquivo) removerCacheIdArquivo_(cache, chave);
  registrarCacheIdArquivo_(recursos, categoria, arquivo ? 'acerto' : 'divergente');
  return arquivo;
}

// Primeiro arquivo com o nome exato na pasta raiz, como antes; o ID dele é reutilizado entre
// chamadas enquanto continuar válido. Ausência nunca é memorizada.
function resolverArquivoCadastro_(nomeArquivo, recursos, categoria) {
  const cache = arquivoIdCacheavel_(nomeArquivo) ? cacheIdsArquivos_() : null;
  const chave = cache ? chaveCacheIdArquivo_(nomeArquivo) : '';
  if (cache) {
    const id = lerCacheIdArquivo_(cache, chave, recursos, categoria);
    const porId = id ? abrirArquivoPorIdCache_(id, nomeArquivo, cache, chave, recursos, categoria) : null;
    if (porId) return { raiz: null, arquivo: porId, cache: cache, chaveCache: chave };
  }
  let raiz;
  const arquivos = medirEtapaCadastro_(recursos, categoria, 'drive_localizar', function () {
    raiz = pastaRaizProjeto_();
    return raiz.getFilesByName(nomeArquivo);
  });
  const arquivo = medirEtapaCadastro_(recursos, categoria, 'drive_iterar', function () {
    return arquivos.hasNext() ? arquivos.next() : null;
  });
  const localizado = { raiz: raiz, arquivo: arquivo, cache: cache, chaveCache: chave };
  memorizarIdArquivo_(localizado);
  return localizado;
}

function criarArquivoCadastro_(localizado, nomeArquivo, conteudo) {
  const raiz = localizado.raiz || pastaRaizProjeto_();
  localizado.raiz = raiz;
  localizado.arquivo = raiz.createFile(Utilities.newBlob(conteudo, 'application/json', nomeArquivo));
  memorizarIdArquivo_(localizado);
  return localizado.arquivo;
}

// UTF-8, inclusive pares de surrogates e substituição de surrogates isolados.
function bytesUtf8Cadastro_(texto) {
  let bytes = 0;
  for (let i = 0; i < texto.length; i++) {
    const codigo = texto.charCodeAt(i);
    if (codigo < 0x80) bytes++;
    else if (codigo < 0x800) bytes += 2;
    else if (codigo >= 0xD800 && codigo <= 0xDBFF && i + 1 < texto.length
        && texto.charCodeAt(i + 1) >= 0xDC00 && texto.charCodeAt(i + 1) <= 0xDFFF) {
      bytes += 4;
      i++;
    } else bytes += 3;
  }
  return bytes;
}

function registrarTamanhoCadastro_(recursos, categoria, direcao, origem, json, dados) {
  if (!CADASTRO_METRICAS_ATIVAS || !recursos) return;
  const bytes = medirEtapaCadastro_(recursos, categoria, 'tamanho_utf8', function () {
    return bytesUtf8Cadastro_(json);
  });
  const metrica = { metrica: 'cadastro_elenco', fase: 'tamanho_json', categoria: categoria,
    direcao: direcao, origem: origem, bytesJson: bytes };
  if (Array.isArray(dados)) metrica.registros = dados.length;
  else {
    metrica.participacoes = dados.participacoes.length;
    metrica.inscricoes = dados.inscricoes.length;
  }
  console.log(JSON.stringify(metrica));
}

// Permanent Drive history: enrollment snapshots, never a PropertiesService payload.
const ELENCO_HISTORICO_ARQUIVO = 'AEUV - Historico de Inscricoes.json';
const ELENCO_HISTORICO_FILA_PREFIXO = 'ELENCO_HISTORICO_FILA_V1_';
const ELENCO_HISTORICO_AGENDA = 'ELENCO_HISTORICO_AGENDA_V1';
const ELENCO_HISTORICO_STATUS = 'ELENCO_HISTORICO_STATUS_V1';
const ELENCO_HISTORICO_HANDLER = 'processarHistoricoElencoAgendado';
const ELENCO_HISTORICO_PARTICOES_CATALOGO = 'ELENCO_HISTORICO_PARTICOES_CATALOGO_V2';

function catalogoHistoricoParticionado_() {
  const bruto = PropertiesService.getScriptProperties().getProperty(ELENCO_HISTORICO_PARTICOES_CATALOGO);
  const ids = bruto ? interpretarJsonElencoParticionado_(bruto) : [];
  if (!Array.isArray(ids) || ids.some(function (id) { return typeof id !== 'string' || !id.trim(); })
      || new Set(ids).size !== ids.length) throw new Error('Catalogo do historico particionado invalido.');
  return ids;
}

function registrarCampeonatoHistoricoParticionado_(id) {
  const ids = catalogoHistoricoParticionado_();
  if (ids.indexOf(id) === -1) {
    ids.push(id);
    PropertiesService.getScriptProperties().setProperty(ELENCO_HISTORICO_PARTICOES_CATALOGO, JSON.stringify(ids));
  }
}

function chaveCheckpointHistoricoParticionado_(id) {
  return 'ELENCO_HISTORICO_CHECKPOINT_V2_' + digestIndiceValidacao_(id);
}

function nomeHistoricoEquipeParticionado_(equipeId) {
  return 'historico - ' + identidadeElencoParticionado_(equipeId) + '.json';
}

function lerHistoricoEquipeParticionado_(estado, equipeId) {
  const arquivo = estado.pasta && itemUnicoElencoParticionado_(
    estado.pasta.getFilesByName(nomeHistoricoEquipeParticionado_(equipeId)));
  if (!arquivo) {
    const checkpoint = PropertiesService.getScriptProperties().getProperty(
      chaveCheckpointHistoricoParticionado_(estado.manifesto.campeonatoId));
    if (checkpoint) {
      const commit = lerDocumentoRecuperacaoElenco_(estado.pasta,
        'pendencia - ' + identidadeElencoParticionado_(checkpoint) + '.json');
      const manifesto = validarManifestoRecuperacaoElenco_(
        commit.manifestoDestino, estado.manifesto.campeonatoId, checkpoint);
      if (manifesto.particoes.concat(manifesto.participacoes || []).some(function (item) {
        return item.equipeId === equipeId;
      })) throw new Error('Historico consolidado da equipe ausente; restaure os dados antes de continuar.');
    }
  }
  const dados = arquivo ? interpretarJsonElencoParticionado_(arquivo.getBlob().getDataAsString('UTF-8'))
    : { schema: 'aeuv.elencos.historico', versao: 2, campeonatoId: estado.manifesto.campeonatoId,
      equipeId: equipeId, ultimoCommit: 0, sequencia: 0, participacoes: [], inscricoes: [] };
  if (!dados || dados.schema !== 'aeuv.elencos.historico' || dados.versao !== 2
      || dados.campeonatoId !== estado.manifesto.campeonatoId || dados.equipeId !== equipeId
      || !Number.isSafeInteger(dados.ultimoCommit) || dados.ultimoCommit < 0
      || dados.ultimoCommit > (estado.manifesto.sequenciaPublicacao || 0)
      || !Number.isSafeInteger(dados.sequencia) || dados.sequencia < 0
      || !Array.isArray(dados.participacoes) || !Array.isArray(dados.inscricoes)) {
    throw new Error('Historico da equipe invalido; pendencias preservadas.');
  }
  const ids = new Set();
  if (dados.participacoes.length > 1 || dados.participacoes.some(function (item) {
    return !item || item.campeonatoId !== dados.campeonatoId || item.equipeId !== equipeId
      || typeof item.id !== 'string' || !item.id || typeof item.equipeNome !== 'string'
      || typeof item.campeonatoNome !== 'string';
  }) || dados.inscricoes.some(function (item) {
    if (!item || item.campeonatoId !== dados.campeonatoId || item.equipeId !== equipeId
        || ['atletas', 'comissao'].indexOf(item.tipo) === -1 || typeof item.registroId !== 'string'
        || !item.registroId || typeof item.cpf !== 'string' || typeof item.presente !== 'boolean'
        || !Number.isSafeInteger(item.sequencia) || item.sequencia < 1 || item.sequencia > dados.sequencia
        || !item.dados || typeof item.dados !== 'object' || Array.isArray(item.dados)
        || typeof item.id !== 'string' || !item.id || ids.has(item.id)) return true;
    ids.add(item.id);
    return false;
  })) throw new Error('Inscricoes do historico da equipe invalidas; pendencias preservadas.');
  return dados;
}

function gravarHistoricoEquipeParticionado_(estado, dados) {
  exigirLockElencoParticionado_();
  const nome = nomeHistoricoEquipeParticionado_(dados.equipeId);
  const arquivo = itemUnicoElencoParticionado_(estado.pasta.getFilesByName(nome));
  const texto = JSON.stringify(dados);
  if (arquivo) arquivo.setContent(texto);
  else estado.pasta.createFile(Utilities.newBlob(texto, 'application/json', nome));
  if (JSON.stringify(lerDocumentoRecuperacaoElenco_(estado.pasta, nome)) !== texto) {
    throw new Error('Nao foi possivel confirmar o historico da equipe; pendencias preservadas.');
  }
}

// Only the manifest lineage is authoritative. Staged journals are never replayed.
function commitsHistoricoParticionado_(estado) {
  const checkpoint = PropertiesService.getScriptProperties().getProperty(
    chaveCheckpointHistoricoParticionado_(estado.manifesto.campeonatoId)) || '';
  let manifesto = estado.manifesto;
  const commits = [], vistos = new Set();
  while (manifesto.revisao !== checkpoint) {
    if (!manifesto.revisao || vistos.has(manifesto.revisao)) {
      throw new Error('Cadeia do historico incompleta ou ciclica; pendencias preservadas.');
    }
    vistos.add(manifesto.revisao);
    const journal = lerDocumentoRecuperacaoElenco_(estado.pasta,
      'pendencia - ' + identidadeElencoParticionado_(manifesto.revisao) + '.json');
    if (!journal || journal.schema !== 'aeuv.elencos.publicacao' || journal.versao !== 2
        || journal.campeonatoId !== manifesto.campeonatoId || journal.revisaoDestino !== manifesto.revisao
        || JSON.stringify(journal.manifestoDestino) !== JSON.stringify(manifesto)
        || journal.snapshotAnterior !== 'snapshot - ' + identidadeElencoParticionado_(manifesto.revisao) + '.json'
        || typeof journal.registradoEm !== 'string' || !journal.registradoEm
        || typeof journal.campeonatoNome !== 'string' || !Array.isArray(journal.alteracoes)) {
      throw new Error('Journal do historico invalido; pendencias preservadas.');
    }
    const snapshot = lerDocumentoRecuperacaoElenco_(estado.pasta, journal.snapshotAnterior);
    if (!snapshot || snapshot.schema !== 'aeuv.elencos.snapshot' || snapshot.versao !== 2
        || snapshot.campeonatoId !== manifesto.campeonatoId || snapshot.revisaoDestino !== manifesto.revisao
        || snapshot.assinaturaAnterior !== journal.assinaturaAnterior || !Array.isArray(snapshot.particoes)) {
      throw new Error('Snapshot do historico invalido; pendencias preservadas.');
    }
    const anterior = validarManifestoRecuperacaoElenco_(snapshot.manifestoAnterior, manifesto.campeonatoId, '');
    validarManifestoRecuperacaoElenco_(manifesto, manifesto.campeonatoId, manifesto.revisao);
    if (!Number.isSafeInteger(manifesto.sequenciaPublicacao)
        || manifesto.sequenciaPublicacao !== (anterior.sequenciaPublicacao || 0) + 1
        || snapshot.particoes.length !== anterior.particoes.length
        || snapshot.particoes.some(function (item) {
          return !item || typeof item.digest !== 'string'
            || (item.algoritmo !== undefined && ['md5', 'sha256'].indexOf(item.algoritmo) === -1);
        })
        || anterior.particoes.some(function (ref, i) {
          return JSON.stringify(snapshot.particoes[i].referencia) !== JSON.stringify(ref);
        })) throw new Error('Sequencia ou referencias do historico invalidas.');
    const mudaram = manifesto.particoes.filter(function (ref) {
      return !anterior.particoes.some(function (item) { return item.arquivo === ref.arquivo; });
    });
    if (anterior.particoes.some(function (ref) {
      return !manifesto.particoes.some(function (item) { return item.tipo === ref.tipo && item.equipeId === ref.equipeId; });
    }) || mudaram.length !== journal.alteracoes.length || mudaram.some(function (ref, i) {
      return JSON.stringify(journal.alteracoes[i].referencia) !== JSON.stringify(ref)
        || typeof journal.alteracoes[i].equipeNome !== 'string' || !journal.alteracoes[i].equipeNome
        || typeof journal.alteracoes[i].digest !== 'string'
        || (journal.alteracoes[i].algoritmo !== undefined
          && ['md5', 'sha256'].indexOf(journal.alteracoes[i].algoritmo) === -1);
    })) throw new Error('Alteracoes do journal inconsistentes.');
    const participacoes = (manifesto.participacoes || []).filter(function (item) {
      return !(anterior.participacoes || []).some(function (antes) {
        return JSON.stringify(antes) === JSON.stringify(item);
      });
    });
    if (!Array.isArray(journal.participacoes)
        || JSON.stringify(journal.participacoes) !== JSON.stringify(participacoes)
        || (anterior.participacoes || []).some(function (item) {
          return !(manifesto.participacoes || []).some(function (depois) { return depois.equipeId === item.equipeId; });
        })) throw new Error('Participacoes do journal inconsistentes.');
    commits.push({ journal: journal, snapshot: snapshot });
    manifesto = anterior;
  }
  return commits.reverse();
}

function registrosReferenciaHistorico_(estado, item) {
  const conteudo = lerConteudoParticaoElenco_(estado, item.referencia);
  const digest = item.algoritmo === 'md5'
    ? md5IndiceValidacao_(conteudo.texto) : digestIndiceValidacao_(conteudo.texto);
  if (digest !== item.digest) {
    throw new Error('Particao imutavel do historico alterada; pendencias preservadas.');
  }
  return conteudo.registros;
}

function aplicarRegistrosHistoricoEquipe_(historico, tipo, registros, journal, equipeNome) {
  const id = historico.campeonatoId, equipeId = historico.equipeId;
  atualizarParticipacaoHistoricoEquipe_(historico, journal, equipeNome);
  const presentes = new Set();
  registros.forEach(function (pessoa) {
    const cpf = somenteDigitos_(pessoa.cpf || '');
    const chave = digestIndiceValidacao_(JSON.stringify(['inscricao', id, equipeId, tipo, pessoa.id, cpf]));
    presentes.add(chave);
    let inscricao = historico.inscricoes.find(function (item) { return item.id === chave; });
    if (!inscricao) {
      inscricao = { id: chave, campeonatoId: id, equipeId: equipeId, tipo: tipo,
        registroId: pessoa.id, cpf: cpf, inscritoEm: journal.registradoEm };
      historico.inscricoes.push(inscricao);
    }
    if (!inscricao.presente || JSON.stringify(inscricao.dados) !== JSON.stringify(pessoa)) {
      inscricao.dados = Object.assign({}, pessoa);
      inscricao.atualizadoEm = journal.registradoEm;
      inscricao.sequencia = ++historico.sequencia;
    }
    inscricao.presente = true;
  });
  historico.inscricoes.forEach(function (item) {
    if (item.tipo === tipo && !presentes.has(item.id)) item.presente = false;
  });
}

function atualizarParticipacaoHistoricoEquipe_(historico, journal, equipeNome) {
  const id = historico.campeonatoId, equipeId = historico.equipeId;
  if (!historico.participacoes.length) historico.participacoes.push({
    id: digestIndiceValidacao_(JSON.stringify(['participacao', id, equipeId])),
    campeonatoId: id, equipeId: equipeId, campeonatoNomeOriginal: journal.campeonatoNome,
    equipeNomeOriginal: equipeNome, inscritoEm: journal.registradoEm
  });
  historico.participacoes[0].campeonatoNome = journal.campeonatoNome;
  historico.participacoes[0].equipeNome = equipeNome;
}

function consolidarHistoricoParticionado_(estado, persistir, equipeFiltro) {
  const porEquipe = new Map();
  function obter(id) {
    if (!porEquipe.has(id)) porEquipe.set(id, lerHistoricoEquipeParticionado_(estado, id));
    return porEquipe.get(id);
  }
  commitsHistoricoParticionado_(estado).forEach(function (commit) {
    const journal = commit.journal, sequencia = journal.manifestoDestino.sequenciaPublicacao;
    const afetadas = new Set();
    (journal.participacoes || []).forEach(function (item) {
      if (equipeFiltro && item.equipeId !== equipeFiltro) return;
      const historico = obter(item.equipeId);
      if (historico.ultimoCommit >= sequencia) return;
      atualizarParticipacaoHistoricoEquipe_(historico, journal, item.equipeNome);
      afetadas.add(item.equipeId);
    });
    journal.alteracoes.forEach(function (item) {
      const ref = item.referencia;
      if (equipeFiltro && ref.equipeId !== equipeFiltro) return;
      const historico = obter(ref.equipeId);
      if (historico.ultimoCommit >= sequencia) return;
      const antes = commit.snapshot.particoes.find(function (fonte) {
        return fonte.referencia.equipeId === ref.equipeId && fonte.referencia.tipo === ref.tipo;
      });
      if (antes) aplicarRegistrosHistoricoEquipe_(historico, ref.tipo,
        registrosReferenciaHistorico_(estado, antes), journal, item.equipeNome);
      aplicarRegistrosHistoricoEquipe_(historico, ref.tipo,
        registrosReferenciaHistorico_(estado, item), journal, item.equipeNome);
      afetadas.add(ref.equipeId);
    });
    afetadas.forEach(function (id) {
      const historico = obter(id);
      historico.ultimoCommit = sequencia;
      if (persistir) gravarHistoricoEquipeParticionado_(estado, historico);
    });
    // A partial team write can be retried; the championship cursor advances last.
    if (persistir) PropertiesService.getScriptProperties().setProperty(
      chaveCheckpointHistoricoParticionado_(estado.manifesto.campeonatoId), journal.revisaoDestino);
  });
  estado.manifesto.particoes.forEach(function (ref) {
    if (!equipeFiltro || equipeFiltro === ref.equipeId) obter(ref.equipeId);
  });
  (estado.manifesto.participacoes || []).forEach(function (item) {
    if (!equipeFiltro || equipeFiltro === item.equipeId) obter(item.equipeId);
  });
  const tombstone = PropertiesService.getScriptProperties().getProperty(
    chaveRemocaoElencosParticionados_(estado.manifesto.campeonatoId));
  if (tombstone && !campeonatos_().some(function (item) { return item.id === estado.manifesto.campeonatoId; })) {
    const removido = interpretarJsonElencoParticionado_(tombstone);
    if (!removido || removido.versao !== 1 || removido.campeonatoId !== estado.manifesto.campeonatoId) {
      throw new Error('Remocao do campeonato invalida; pendencias preservadas.');
    }
    porEquipe.forEach(function (historico) {
      const presentes = historico.inscricoes.some(function (item) { return item.presente; });
      historico.inscricoes.forEach(function (item) { item.presente = false; });
      if (persistir && presentes) gravarHistoricoEquipeParticionado_(estado, historico);
    });
  }
  return Array.from(porEquipe.values());
}

function lerHistoricoParticionado_(incluirPendentes, equipeId) {
  const resultado = { versao: 2, sequencia: 0, participacoes: [], inscricoes: [] };
  catalogoHistoricoParticionado_().forEach(function (id) {
    const estado = lerEstadoElencosParticionados_(id);
    const equipes = incluirPendentes ? consolidarHistoricoParticionado_(estado, false, equipeId)
      : Array.from(new Set(estado.manifesto.particoes.concat(estado.manifesto.participacoes || [])
        .map(function (ref) { return ref.equipeId; })))
        .filter(function (equipe) { return !equipeId || equipe === equipeId; })
        .map(function (equipe) { return lerHistoricoEquipeParticionado_(estado, equipe); });
    equipes.forEach(function (historico) {
      resultado.participacoes = resultado.participacoes.concat(historico.participacoes);
      resultado.inscricoes = resultado.inscricoes.concat(historico.inscricoes);
      resultado.sequencia += historico.sequencia;
    });
  });
  return resultado;
}

function processarHistoricoParticionadoSobLock_() {
  exigirLockElencoParticionado_();
  const props = PropertiesService.getScriptProperties(), todas = props.getProperties(), resultados = [];
  Object.keys(todas).filter(function (chave) {
    return chave.indexOf(ELENCO_HISTORICO_FILA_PREFIXO) === 0;
  }).forEach(function (chave) {
    const pendencia = interpretarJsonElencoParticionado_(todas[chave]);
    if (!pendencia || chave !== chaveFilaHistoricoElenco_(pendencia.campeonatoId)) {
      throw new Error('Fila do historico invalida; pendencias preservadas.');
    }
    lerFilaHistoricoElenco_(chave, pendencia.campeonatoId);
    const estado = lerEstadoElencosParticionados_(pendencia.campeonatoId);
    const campeonato = campeonatos_().some(function (item) { return item.id === pendencia.campeonatoId; });
    if (!campeonato && !props.getProperty(chaveRemocaoElencosParticionados_(pendencia.campeonatoId))) {
      throw new Error('Campeonato da fila nao encontrado; pendencia preservada.');
    }
    const historicos = consolidarHistoricoParticionado_(estado, true);
    resultados.push({ campeonatoId: pendencia.campeonatoId,
      inscricoesConsolidadas: historicos.reduce(function (total, item) { return total + item.inscricoes.length; }, 0) });
    if (props.getProperty(chave) === todas[chave]) props.deleteProperty(chave);
  });
  props.setProperty(ELENCO_HISTORICO_STATUS, JSON.stringify({
    ultimaExecucao: new Date().toISOString(), erro: '', codigoErro: '', campeonatoErro: '',
    processados: resultados.length, campeonatosProcessados: resultados,
    registrosConsolidados: resultados.reduce(function (total, item) { return total + item.inscricoesConsolidadas; }, 0)
  }));
  return statusFilaHistoricoElenco_();
}

function chaveFilaHistoricoElenco_(campeonatoId) {
  return ELENCO_HISTORICO_FILA_PREFIXO + digestIndiceValidacao_(String(campeonatoId));
}

function lerFilaHistoricoElenco_(chave, campeonatoId, recursos) {
  const bruto = PropertiesService.getScriptProperties().getProperty(chave);
  if (!bruto) return null;
  let pendencia;
  try { pendencia = JSON.parse(bruto); }
  catch (e) { throw new Error('Fila de histórico inválida; o elenco não será alterado.'); }
  if (!pendencia || pendencia.versao !== 1 || pendencia.campeonatoId !== campeonatoId
      || typeof pendencia.token !== 'string' || !pendencia.token) {
    throw new Error('Fila de histórico inconsistente; o elenco não será alterado.');
  }
  return pendencia;
}

function marcarHistoricoElencoPendente_(campeonatoId) {
  const id = String(campeonatoId || '').trim();
  if (!id) throw new Error('Campeonato inválido para atualizar a fila do histórico.');
  const props = PropertiesService.getScriptProperties(), chave = chaveFilaHistoricoElenco_(id);
  const anterior = lerFilaHistoricoElenco_(chave, id);
  props.setProperty(chave, JSON.stringify({
    versao: 1, campeonatoId: id, token: Utilities.getUuid(),
    marcadoEm: anterior && anterior.marcadoEm || new Date().toISOString()
  }));
  if (CADASTRO_METRICAS_ATIVAS) console.log(JSON.stringify({
    metrica: 'historico_fila', resultado: 'pendencia_criada',
    campeonatoRef: digestIndiceValidacao_(id)
  }));
}

function statusFilaHistoricoElenco_() {
  const props = PropertiesService.getScriptProperties();
  const agenda = JSON.parse(props.getProperty(ELENCO_HISTORICO_AGENDA) || '{}');
  const estado = JSON.parse(props.getProperty(ELENCO_HISTORICO_STATUS) || '{}');
  const pendencias = Object.keys(props.getProperties()).filter(function (chave) {
    return chave.indexOf(ELENCO_HISTORICO_FILA_PREFIXO) === 0;
  });
  return {
    agendado: !!agenda.triggerId,
    responsavel: agenda.owner || '',
    pendencias: pendencias.length,
    ultimaExecucao: estado.ultimaExecucao || '',
    erro: estado.erro || '',
    codigoErro: estado.codigoErro || '',
    campeonatoErro: estado.campeonatoErro || '',
    processados: Number(estado.processados) || 0,
    registrosConsolidados: Number(estado.registrosConsolidados) || 0,
    campeonatosProcessados: Array.isArray(estado.campeonatosProcessados)
      ? estado.campeonatosProcessados : []
  };
}

function obterStatusFilaHistoricoElenco() {
  exigirAdministracao_();
  return statusFilaHistoricoElenco_();
}

function listarCampeonatosFilaHistoricoElenco() {
  exigirAdministracao_();
  return campeonatos_().map(function (campeonato) {
    return { id: campeonato.id, nome: campeonato.nome };
  });
}

function reconciliarCampeonatoHistoricoElencoAgora(campeonatoId) {
  exigirAdministracao_();
  const id = String(campeonatoId || '').trim();
  if (!id) throw new Error('Selecione um campeonato para reconciliar o histórico.');
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const campeonato = campeonatos_().find(function (item) { return item.id === id; });
    if (!campeonato) throw new Error('Campeonato não encontrado; nenhuma pendência foi criada.');
    marcarHistoricoElencoPendente_(id);
  } finally { lock.releaseLock(); }
  return processarHistoricoElencoAgora();
}

function configurarAgendamentoHistoricoElenco() {
  const sessao = exigirAdministracao_();
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const props = PropertiesService.getScriptProperties();
    const agenda = JSON.parse(props.getProperty(ELENCO_HISTORICO_AGENDA) || '{}');
    const owner = exigirDonoAgendaBancoAtletas_(sessao, agenda);
    const proprios = ScriptApp.getProjectTriggers().filter(function (trigger) {
      return trigger.getHandlerFunction() === ELENCO_HISTORICO_HANDLER
        && trigger.getEventType() === ScriptApp.EventType.CLOCK;
    });
    const trigger = proprios.find(function (item) { return String(item.getUniqueId()) === agenda.triggerId; })
      || proprios[0]
      || ScriptApp.newTrigger(ELENCO_HISTORICO_HANDLER).timeBased().everyMinutes(15).create();
    props.setProperty(ELENCO_HISTORICO_AGENDA, JSON.stringify({
      owner: owner, triggerId: String(trigger.getUniqueId())
    }));
    proprios.forEach(function (item) {
      if (String(item.getUniqueId()) !== String(trigger.getUniqueId())) ScriptApp.deleteTrigger(item);
    });
  } finally { lock.releaseLock(); }
  return statusFilaHistoricoElenco_();
}

function desativarAgendamentoHistoricoElenco() {
  const sessao = exigirAdministracao_();
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const props = PropertiesService.getScriptProperties();
    const agenda = JSON.parse(props.getProperty(ELENCO_HISTORICO_AGENDA) || '{}');
    exigirDonoAgendaBancoAtletas_(sessao, agenda);
    ScriptApp.getProjectTriggers().filter(function (trigger) {
      return trigger.getHandlerFunction() === ELENCO_HISTORICO_HANDLER
        && trigger.getEventType() === ScriptApp.EventType.CLOCK;
    }).forEach(function (trigger) { ScriptApp.deleteTrigger(trigger); });
    props.deleteProperty(ELENCO_HISTORICO_AGENDA);
  } finally { lock.releaseLock(); }
  return statusFilaHistoricoElenco_();
}

function processarFilaHistoricoElencoSobLock_() {
  if (elencosParticionadosCutoverAtivo_()) return processarHistoricoParticionadoSobLock_();
  const props = PropertiesService.getScriptProperties();
  const todas = props.getProperties();
  const pendencias = Object.keys(todas).filter(function (chave) {
    return chave.indexOf(ELENCO_HISTORICO_FILA_PREFIXO) === 0;
  }).map(function (chave) {
    let valor;
    try { valor = JSON.parse(todas[chave]); }
    catch (e) { throw new Error('Fila de histórico inválida; pendências preservadas.'); }
    if (!valor || valor.versao !== 1 || typeof valor.campeonatoId !== 'string'
        || !valor.campeonatoId || !valor.token || chave !== chaveFilaHistoricoElenco_(valor.campeonatoId)) {
      throw new Error('Fila de histórico inconsistente; pendências preservadas.');
    }
    return { chave: chave, bruto: todas[chave], campeonatoId: valor.campeonatoId };
  });
  if (!pendencias.length) {
    const estado = {
      ultimaExecucao: new Date().toISOString(), erro: '', processados: 0,
      codigoErro: '', campeonatoErro: '',
      registrosConsolidados: 0, campeonatosProcessados: []
    };
    props.setProperty(ELENCO_HISTORICO_STATUS, JSON.stringify(estado));
    if (CADASTRO_METRICAS_ATIVAS) {
      console.log(JSON.stringify({ metrica: 'historico_fila', resultado: 'sem_pendencias' }));
    }
    return statusFilaHistoricoElenco_();
  }

  const campeonatos = campeonatos_();
  const alvos = pendencias.map(function (pendencia) {
    const campeonato = campeonatos.find(function (item) { return item.id === pendencia.campeonatoId; });
    if (!campeonato && elencosParticionadosCutoverAtivo_()) {
      const tombstone = props.getProperty(chaveRemocaoElencosParticionados_(pendencia.campeonatoId));
      if (tombstone) {
        const removido = JSON.parse(tombstone);
        if (removido.versao === 1 && removido.campeonatoId === pendencia.campeonatoId) {
          return { pendencia: pendencia, campeonato: { id: pendencia.campeonatoId }, removido: true };
        }
      }
    }
    if (!campeonato) {
      const erro = new Error('Campeonato da fila não encontrado; pendência preservada.');
      erro.code = 'CAMPEONATO_AUSENTE';
      erro.campeonatoId = pendencia.campeonatoId;
      throw erro;
    }
    return { pendencia: pendencia, campeonato: campeonato };
  });
  const historico = lerHistoricoElenco_();
  const antes = JSON.stringify(historico);
  const equipes = equipesRegistro_(true);
  const resultados = [];
  alvos.forEach(function (alvo) {
    const pendencia = alvo.pendencia, campeonato = alvo.campeonato;
    historico.inscricoes.forEach(function (item) {
      if (item.campeonatoId === campeonato.id) {
        item.presenteAntes = item.presente;
        item.presente = false;
      }
    });
    const listas = alvo.removido ? { atletas: [], comissao: [] } : {
      atletas: atletasCampeonato_(campeonato.id, false),
      comissao: comissaoTecnicaCampeonato_(campeonato.id, false)
    };
    if (!alvo.removido) reconciliarHistoricoCampeonato_(historico, campeonato, equipes, listas);
    resultados.push({
      campeonatoId: campeonato.id,
      atletasLidos: listas.atletas.length,
      comissaoLida: listas.comissao.length,
      inscricoesConsolidadas: historico.inscricoes.filter(function (item) {
        return item.campeonatoId === campeonato.id;
      }).length
    });
    historico.inscricoes.forEach(function (item) {
      if (item.campeonatoId === campeonato.id) delete item.presenteAntes;
    });
  });
  const alterado = antes !== JSON.stringify(historico);
  if (alterado) gravarHistoricoElenco_(historico);

  pendencias.forEach(function (pendencia) {
    if (props.getProperty(pendencia.chave) === pendencia.bruto) props.deleteProperty(pendencia.chave);
  });
  const estado = {
    ultimaExecucao: new Date().toISOString(), erro: '',
    codigoErro: '', campeonatoErro: '',
    processados: resultados.length,
    registrosConsolidados: resultados.reduce(function (total, item) {
      return total + item.inscricoesConsolidadas;
    }, 0),
    campeonatosProcessados: resultados
  };
  props.setProperty(ELENCO_HISTORICO_STATUS, JSON.stringify(estado));
  resultados.forEach(function (item) {
    if (CADASTRO_METRICAS_ATIVAS) console.log(JSON.stringify({
      metrica: 'historico_fila', resultado: 'campeonato_processado',
      campeonatoRef: digestIndiceValidacao_(item.campeonatoId),
      atletasLidos: item.atletasLidos, comissaoLida: item.comissaoLida,
      inscricoesConsolidadas: item.inscricoesConsolidadas,
      historicoGravado: alterado
    }));
  });
  return statusFilaHistoricoElenco_();
}

function processarHistoricoElencoAgora() {
  exigirAdministracao_();
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    try { return processarFilaHistoricoElencoSobLock_(); }
    catch (erro) {
      if (CADASTRO_METRICAS_ATIVAS) console.log(JSON.stringify({
        metrica: 'historico_fila', resultado: 'erro',
        codigoErro: erro && erro.code || 'FALHA_RECONCILIACAO',
        campeonatoRef: erro && erro.campeonatoId
          ? digestIndiceValidacao_(erro.campeonatoId) : ''
      }));
      PropertiesService.getScriptProperties().setProperty(ELENCO_HISTORICO_STATUS, JSON.stringify({
        ultimaExecucao: new Date().toISOString(),
        erro: 'Falha ao consolidar o histórico; as pendências foram preservadas. Confira as Execuções.',
        codigoErro: erro && erro.code || 'FALHA_RECONCILIACAO',
        campeonatoErro: erro && erro.campeonatoId || '',
        processados: 0, registrosConsolidados: 0, campeonatosProcessados: []
      }));
      throw new Error('Falha ao consolidar o histórico. As pendências foram preservadas; confira as Execuções.');
    }
  } finally { lock.releaseLock(); }
}

function processarHistoricoElencoAgendado(evento) {
  const sessao = exigirAdministracao_();
  const props = PropertiesService.getScriptProperties();
  let agenda = JSON.parse(props.getProperty(ELENCO_HISTORICO_AGENDA) || '{}');
  validarGatilhoAgendado_(sessao, agenda, ELENCO_HISTORICO_HANDLER, evento,
    'Gatilho do histórico não configurado para esta conta.');
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    agenda = JSON.parse(props.getProperty(ELENCO_HISTORICO_AGENDA) || '{}');
    validarGatilhoAgendado_(sessao, agenda, ELENCO_HISTORICO_HANDLER, evento,
      'Gatilho do histórico não configurado para esta conta.');
    try { return processarFilaHistoricoElencoSobLock_(); }
    catch (erro) {
      if (CADASTRO_METRICAS_ATIVAS) console.log(JSON.stringify({
        metrica: 'historico_fila', resultado: 'erro',
        codigoErro: erro && erro.code || 'FALHA_RECONCILIACAO',
        campeonatoRef: erro && erro.campeonatoId
          ? digestIndiceValidacao_(erro.campeonatoId) : ''
      }));
      props.setProperty(ELENCO_HISTORICO_STATUS, JSON.stringify({
        ultimaExecucao: new Date().toISOString(),
        erro: 'Falha ao consolidar o histórico; as pendências foram preservadas. Confira as Execuções.',
        codigoErro: erro && erro.code || 'FALHA_RECONCILIACAO',
        campeonatoErro: erro && erro.campeonatoId || '',
        processados: 0, registrosConsolidados: 0, campeonatosProcessados: []
      }));
      throw new Error('Falha ao consolidar o histórico. As pendências foram preservadas; confira as Execuções.');
    }
  } finally { lock.releaseLock(); }
}

function simularLimpezaHistoricoElencosTeste() {
  return limparHistoricoElencosTeste_(false);
}

function executarLimpezaHistoricoElencosTeste() {
  return limparHistoricoElencosTeste_(true);
}

// One-time reset for an empty test base, independent of the cutover gate.
function limparHistoricoElencosTeste_(executar) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    exigirAdmin_();
    if (campeonatos_().length) {
      throw new Error('A limpeza exige uma base sem campeonatos. Nenhum historico foi alterado.');
    }
    const estadoBanco = lerEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO);
    if (estadoBanco.lease && estadoBanco.lease.expiresAt > Date.now()) {
      throw new Error('Aguarde o recalculo do Banco de Atletas terminar antes da limpeza.');
    }
    const props = PropertiesService.getScriptProperties(), propriedades = props.getProperties();
    const ids = catalogoHistoricoParticionado_();
    const filas = Object.keys(propriedades).filter(function (chave) {
      return chave.indexOf(ELENCO_HISTORICO_FILA_PREFIXO) === 0;
    });
    filas.forEach(function (chave) {
      const pendencia = interpretarJsonElencoParticionado_(propriedades[chave]);
      if (!pendencia || typeof pendencia.campeonatoId !== 'string'
          || chave !== chaveFilaHistoricoElenco_(pendencia.campeonatoId)) {
        throw new Error('Fila de historico invalida. Corrija a fonte antes da limpeza.');
      }
      lerFilaHistoricoElenco_(chave, pendencia.campeonatoId);
      if (ids.indexOf(pendencia.campeonatoId) === -1) ids.push(pendencia.campeonatoId);
    });
    const alvos = [];
    const global = localizarArquivoCadastro_(ELENCO_HISTORICO_ARQUIVO, null, 'historico').arquivo;
    if (global) {
      const texto = global.getBlob().getDataAsString('UTF-8');
      const dados = interpretarJsonElencoParticionado_(texto);
      if (!dados || dados.versao !== 1 || !Array.isArray(dados.inscricoes)
          || !Array.isArray(dados.participacoes) || !Number.isFinite(dados.sequencia)) {
        throw new Error('Historico global invalido. Corrija a fonte antes da limpeza.');
      }
      alvos.push({ arquivo: global, texto: texto, quantidade: dados.inscricoes.length,
        participacoes: dados.participacoes.length,
        novo: JSON.stringify({ versao: 1, sequencia: 0, participacoes: [], inscricoes: [] }) });
    }
    const checkpoints = {};
    ids.forEach(function (id) {
      const estado = lerEstadoElencosParticionados_(id);
      const equipes = Array.from(new Set(estado.manifesto.particoes
        .concat(estado.manifesto.participacoes || []).map(function (item) { return item.equipeId; })));
      const sequencia = estado.manifesto.sequenciaPublicacao || 0;
      if (!Number.isSafeInteger(sequencia) || sequencia < 0) {
        throw new Error('Sequencia de publicacao invalida. Corrija a fonte antes da limpeza.');
      }
      equipes.forEach(function (equipeId) {
        const dados = lerHistoricoEquipeParticionado_(estado, equipeId);
        const nome = nomeHistoricoEquipeParticionado_(equipeId);
        const arquivo = itemUnicoElencoParticionado_(estado.pasta.getFilesByName(nome));
        alvos.push({ arquivo: arquivo, pasta: estado.pasta, nome: nome,
          texto: arquivo ? arquivo.getBlob().getDataAsString('UTF-8') : null,
          quantidade: dados.inscricoes.length, participacoes: dados.participacoes.length,
          novo: JSON.stringify(Object.assign({}, dados, {
            ultimoCommit: sequencia, participacoes: [], inscricoes: []
          })) });
      });
      // Keep the baseline so old immutable journals cannot recreate test records.
      checkpoints[chaveCheckpointHistoricoParticionado_(id)] = estado.manifesto.revisao;
    });
    const resumo = {
      simulacao: !executar, campeonatosHistoricos: ids.length, arquivosHistoricos: alvos.length,
      inscricoesRemovidas: alvos.reduce(function (total, alvo) { return total + alvo.quantidade; }, 0),
      participacoesRemovidas: alvos.reduce(function (total, alvo) { return total + alvo.participacoes; }, 0),
      pendenciasDescartadas: filas.length,
      recado: 'Solicitacoes, punicoes, sumulas, equipes, jogos e elencos originais sao preservados.'
    };
    if (executar) {
      const chaves = filas.concat(Object.keys(checkpoints), [
        ELENCO_HISTORICO_PARTICOES_CATALOGO, ELENCO_HISTORICO_STATUS, BANCO_ATLETAS_ESTADO
      ]);
      const anteriores = {};
      chaves.forEach(function (chave) {
        anteriores[chave] = Object.prototype.hasOwnProperty.call(propriedades, chave)
          ? propriedades[chave] : null;
      });
      const backup = {
        schema: 'aeuv.historico.limpeza.backup', versao: 1, criadoEm: new Date().toISOString(),
        propriedades: anteriores,
        arquivos: alvos.map(function (alvo) {
          return { arquivoId: alvo.arquivo ? alvo.arquivo.getId() : null,
            pastaId: alvo.pasta ? alvo.pasta.getId() : null,
            nome: alvo.arquivo ? alvo.arquivo.getName() : alvo.nome, texto: alvo.texto };
        })
      };
      const textoBackup = JSON.stringify(backup);
      const arquivoBackup = pastaRaizProjeto_().createFile(Utilities.newBlob(textoBackup,
        'application/json', 'AEUV - Backup limpeza historico - ' + Utilities.getUuid() + '.json'));
      if (arquivoBackup.getBlob().getDataAsString('UTF-8') !== textoBackup) {
        throw new Error('Backup nao confirmado. Nenhum historico foi alterado.');
      }
      resumo.backupId = arquivoBackup.getId();
      console.log(JSON.stringify({ limpezaHistoricoBackupId: resumo.backupId }));
      alvos.forEach(function (alvo) {
        const arquivo = alvo.arquivo || alvo.pasta.createFile(
          Utilities.newBlob(alvo.novo, 'application/json', alvo.nome));
        if (alvo.arquivo) arquivo.setContent(alvo.novo);
        if (arquivo.getBlob().getDataAsString('UTF-8') !== alvo.novo) {
          throw new Error('Limpeza parcial: historico nao confirmado. Preserve o backup e execute novamente.');
        }
      });
      Object.keys(checkpoints).forEach(function (chave) {
        if (checkpoints[chave]) props.setProperty(chave, checkpoints[chave]);
        else props.deleteProperty(chave);
      });
      props.setProperty(ELENCO_HISTORICO_PARTICOES_CATALOGO, JSON.stringify(ids));
      filas.forEach(function (chave) { props.deleteProperty(chave); });
      props.deleteProperty(ELENCO_HISTORICO_STATUS);
      // Invalidate the ready copy; a later rebuild reads only the preserved sources.
      delete estadoBanco.lease;
      estadoBanco.currentId = '';
      estadoBanco.previousId = '';
      estadoBanco.lastError = 'Historico de testes limpo. Use Recalcular agora para gerar uma nova copia.';
      gravarEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO, estadoBanco);
      resumo.recado += ' No Banco de Atletas, use Recalcular agora e depois Atualizar.';
    }
    console.log(JSON.stringify(resumo));
    return resumo;
  } finally { lock.releaseLock(); }
}

function lerHistoricoElenco_(recursos) {
  if (elencosParticionadosCutoverAtivo_()) return lerHistoricoParticionado_(false);
  const localizado = localizarArquivoCadastro_(ELENCO_HISTORICO_ARQUIVO, recursos, 'historico');
  if (!localizado.arquivo) return { versao: 1, sequencia: 0, participacoes: [], inscricoes: [] };
  let dados;
  let bruto;
  try {
    bruto = medirEtapaCadastro_(recursos, 'historico', 'drive_ler', function () {
      return localizado.arquivo.getBlob().getDataAsString('UTF-8');
    });
    dados = medirEtapaCadastro_(recursos, 'historico', 'json_parse', function () { return JSON.parse(bruto); });
  } catch (e) {
    throw new Error('Histórico de inscrições inválido no Drive. Restaure o arquivo antes de continuar.');
  }
  if (!dados || dados.versao !== 1 || !Array.isArray(dados.participacoes)
      || !Array.isArray(dados.inscricoes) || !Number.isFinite(dados.sequencia)) {
    throw new Error('Histórico de inscrições inválido no Drive.');
  }
  registrarTamanhoCadastro_(recursos, 'historico', 'leitura', 'drive', bruto, dados);
  return dados;
}

function gravarHistoricoElenco_(dados, recursos) {
  const localizado = localizarArquivoCadastro_(ELENCO_HISTORICO_ARQUIVO, recursos, 'historico');
  const json = medirEtapaCadastro_(recursos, 'historico', 'json_serializar', function () { return JSON.stringify(dados); });
  const arquivo = localizado.arquivo;
  if (arquivo) medirEtapaCadastro_(recursos, 'historico', 'drive_setContent', function () { arquivo.setContent(json); });
  else medirEtapaCadastro_(recursos, 'historico', 'drive_criar', function () {
    criarArquivoCadastro_(localizado, ELENCO_HISTORICO_ARQUIVO, json);
  });
  registrarTamanhoCadastro_(recursos, 'historico', 'gravacao', 'drive', json, dados);
}

function garantirIdsHistoricoElenco_(campeonatoId, tipo, lista, persistirIds, recursos) {
  if (elencosParticionadosCutoverAtivo_()) {
    validarRegistrosParticaoElenco_(lista);
    return;
  }
  if (!persistirIds) return;
  let mudou = false;
  lista.forEach(function (pessoa) {
    if (pessoa && typeof pessoa === 'object' && String(pessoa.nome || '').trim()
        && !String(pessoa.id || '').trim()) {
      pessoa.id = gerarIdUnico_();
      mudou = true;
    }
  });
  // One-time migration under the caller's lock; preserve all legacy fields.
  if (mudou) gravarListaCadastroDrive_(
    arquivoCadastroPessoasCampeonato_(campeonatoId, tipo === 'atletas' ? 'Atletas' : 'Comissao Tecnica'),
    tipo === 'atletas' ? chaveAtletasCampeonato_(campeonatoId) : chaveComissaoTecnicaCampeonato_(campeonatoId),
    lista, recursos, tipo
  );
}

function reconciliarHistoricoCampeonato_(historico, campeonato, equipes, listas, recursos) {
  const agora = new Date().toISOString();
  const nomes = timesCampeonatoOperacao_(campeonato.id, recursos).concat(
    listas.atletas.concat(listas.comissao).map(function (pessoa) { return pessoa.timeVinculado; })
  ).filter(function (nome) { return !!nome; });
  return medirEtapaCadastro_(recursos, 'historico', 'reconciliacao_memoria', function () {
    const identidades = Object.create(null);
    nomes.forEach(function (nome) {
      const chave = chaveEquipe_(nome);
      if (identidades[chave]) return;
      const equipe = equipes.find(function (item) { return chaveEquipe_(item.nome) === chave; });
      const anterior = historico.participacoes.find(function (item) {
        return chaveEquipe_(item.equipeNome) === chave;
      });
      const equipeId = equipe ? equipe.id : (anterior ? anterior.equipeId : Utilities.getUuid());
      identidades[chave] = equipeId;
      let participacao = historico.participacoes.find(function (item) {
        return item.equipeId === equipeId && item.campeonatoId === campeonato.id;
      });
      if (!participacao) {
        participacao = {
          id: Utilities.getUuid(), equipeId: equipeId, campeonatoId: campeonato.id,
          equipeNomeOriginal: nome, campeonatoNomeOriginal: campeonato.nome, inscritoEm: agora
        };
        historico.participacoes.push(participacao);
      }
      participacao.equipeNome = nome;
      participacao.campeonatoNome = campeonato.nome;
    });
    historico.inscricoes.forEach(function (item) {
      if (item.campeonatoId === campeonato.id) item.presente = false;
    });
    ['atletas', 'comissao'].forEach(function (tipo) {
      listas[tipo].forEach(function (pessoa) {
        const equipeId = identidades[chaveEquipe_(pessoa.timeVinculado)];
        if (!equipeId) return;
        const cpf = somenteDigitos_(pessoa.cpf || '');
        let inscricao = historico.inscricoes.find(function (item) {
          return item.campeonatoId === campeonato.id && item.equipeId === equipeId
            && item.tipo === tipo && item.registroId === pessoa.id && item.cpf === cpf;
        });
        if (!inscricao) {
          inscricao = {
            id: Utilities.getUuid(), equipeId: equipeId, campeonatoId: campeonato.id,
            tipo: tipo, registroId: pessoa.id, cpf: cpf, inscritoEm: agora
          };
          historico.inscricoes.push(inscricao);
        }
        if (!inscricao.presenteAntes || JSON.stringify(inscricao.dados) !== JSON.stringify(pessoa)) {
          inscricao.dados = Object.assign({}, pessoa);
          inscricao.atualizadoEm = agora;
          inscricao.sequencia = ++historico.sequencia;
        }
        inscricao.presente = true;
      });
    });
  });
}

// Under the script lock. Legacy calls reconcile synchronously; active mutations
// only prepare roster response lists, while imports project pending commits.
function prepararHistoricoElenco_(cache, recursos, campeonatoId, equipeId) {
  if (elencosParticionadosCutoverAtivo_()) {
    const campeonatos = recursos && recursos.campeonatos || campeonatos_();
    const equipes = recursos && recursos.equipes || lerRegistroEquipes_();
    if (campeonatoId && !campeonatos.some(function (item) { return item.id === campeonatoId; })) {
      throw new Error('Campeonato não encontrado.');
    }
    if (recursos) {
      recursos.campeonatos = campeonatos;
      recursos.equipes = equipes;
      recursos.listas = cache;
    }
    // Maintenance preserves team enrollments (including empty rosters) through
    // the same publication chain, never by scanning/writing global history.
    if (!cache) {
      campeonatos.filter(function (item) { return !campeonatoId || item.id === campeonatoId; })
        .forEach(function (item) { gravarParticoesElenco_(item.id, [], undefined, undefined, true); });
      return { participacoes: [], inscricoes: [] };
    }
    if (cache) campeonatos.filter(function (item) {
      return !campeonatoId || item.id === campeonatoId;
    }).forEach(function (item) {
      if (recursos && recursos.elencoEquipeId) {
        const checkpoint = recursos.checkpointsValidacaoElenco
          && recursos.checkpointsValidacaoElenco[item.id]
          || checkpointElencoParticionado_(item.id, equipes);
        cache[item.id] = {
          atletas: lerParticaoElencoOperacao_(item.id, 'atletas', recursos.elencoEquipeId, recursos, checkpoint),
          comissao: lerParticaoElencoOperacao_(item.id, 'comissao', recursos.elencoEquipeId, recursos, checkpoint)
        };
      } else {
        cache[item.id] = {
          atletas: atletasCampeonato_(item.id, false, recursos),
          comissao: comissaoTecnicaCampeonato_(item.id, false, recursos)
        };
      }
    });
    // Mutations preserve history through the publication journal, not a history scan.
    return campeonatoId ? { participacoes: [], inscricoes: [] }
      : lerHistoricoParticionado_(true, equipeId);
  }
  const historico = lerHistoricoElenco_(recursos);
  const antes = medirEtapaCadastro_(recursos, 'historico', 'json_comparacao_antes', function () { return JSON.stringify(historico); });
  const campeonatosDisponiveis = recursos && recursos.campeonatos
    ? recursos.campeonatos : campeonatos_();
  const campeonatos = campeonatoId
    ? campeonatosDisponiveis.filter(function (item) { return item.id === campeonatoId; })
    : campeonatosDisponiveis;
  if (campeonatoId && !campeonatos.length) throw new Error('Campeonato não encontrado.');
  const idsCampeonatos = Object.create(null);
  campeonatos.forEach(function (item) { idsCampeonatos[item.id] = true; });
  if (!campeonatoId) historico.inscricoes.forEach(function (item) {
    idsCampeonatos[item.campeonatoId] = true;
  });
  medirEtapaCadastro_(recursos, 'historico', 'historico_marcar_memoria', function () {
    historico.inscricoes.forEach(function (item) {
      if (!idsCampeonatos[item.campeonatoId]) return;
      item.presenteAntes = item.presente;
      item.presente = false;
    });
  });
  let equipes = recursos && recursos.equipes ? recursos.equipes : equipesRegistro_(true);
  // Preserva a migração global, mas só depois das guardas do salvamento sob lock.
  if (recursos && recursos.equipesAtivas && recursos.equipesAtivas.some(function (nome) {
    return !equipes.some(function (item) { return chaveEquipe_(item.nome) === nome; });
  })) {
    equipes = equipesRegistro_(true);
    if (recursos.contexto) recursos.contexto.registroEquipes = equipes;
  }
  if (recursos) {
    recursos.equipes = equipes;
    recursos.campeonatos = campeonatos;
    recursos.listas = cache;
  }
  campeonatos.forEach(function (campeonato) {
    const listas = {
      atletas: atletasCampeonato_(campeonato.id, true, recursos),
      comissao: comissaoTecnicaCampeonato_(campeonato.id, true, recursos)
    };
    if (cache) cache[campeonato.id] = listas;
    reconciliarHistoricoCampeonato_(historico, campeonato, equipes, listas, recursos);
  });
  medirEtapaCadastro_(recursos, 'historico', 'historico_limpar_memoria', function () {
    historico.inscricoes.forEach(function (item) {
      if (idsCampeonatos[item.campeonatoId]) delete item.presenteAntes;
    });
  });
  if (antes !== medirEtapaCadastro_(recursos, 'historico', 'json_comparacao_depois', function () { return JSON.stringify(historico); })) {
    if (recursos) medirFaseCadastro_('gravacao_historico', function () { gravarHistoricoElenco_(historico, recursos); });
    else gravarHistoricoElenco_(historico);
  }
  return historico;
}

function gravarElencoComHistorico_(campeonatoId, tipo, lista, historicoPreparado, listasPreparadas, recursos) {
  const cache = {};
  if (!historicoPreparado) {
    if (recursos) medirFaseCadastro_('preparacao_historico', function () {
      return prepararHistoricoElenco_(cache, recursos, campeonatoId);
    });
    else prepararHistoricoElenco_(cache, null, campeonatoId);
  }
  const campeonato = (recursos && recursos.campeonatos ? recursos.campeonatos : campeonatos_())
    .find(function (item) { return item.id === campeonatoId; });
  if (!campeonato) throw new Error('Campeonato não encontrado.');
  const equipeIdAlvo = recursos && recursos.elencoEquipeId;
  const chaveListaAnterior = equipeIdAlvo && JSON.stringify([tipo, equipeIdAlvo]);
  const listaAnterior = chaveListaAnterior && recursos.particoesElencos
    ? (recursos.particoesElencos[chaveListaAnterior] || []).slice() : null;
  try {
    const gravar = function () {
      if (elencosParticionadosCutoverAtivo_()) {
        const checkpoint = medirFaseCadastro_('elenco_metadados_preparacao', function () {
          if (recursos) delete recursos.checkpointsValidacaoElenco;
          return checkpointElencoParticionado_(campeonatoId, recursos && recursos.equipes);
        });
        const estado = checkpoint.estado;
        const assinatura = checkpoint.assinatura;
        const anterior = recursos && recursos.estadosElencosParticionados
          && recursos.estadosElencosParticionados[campeonatoId];
        if (anterior && anterior.assinatura !== assinatura) {
          throw new Error('Uma fonte do elenco mudou durante a operacao. Recarregue antes de repetir.');
        }
        const grupos = prepararParticoesElencoPorNome_(lista, recursos && recursos.equipes);
        let alteracoes;
        if (equipeIdAlvo) {
          if (grupos.some(function (grupo) { return grupo.equipeId !== equipeIdAlvo; })) {
            throw new Error('A alteracao tentou gravar fora da equipe validada.');
          }
          alteracoes = [{ tipo: tipo, equipeId: equipeIdAlvo,
            registros: grupos.length ? grupos[0].registros : [] }];
        } else {
          alteracoes = grupos.map(function (grupo) {
            return { tipo: tipo, equipeId: grupo.equipeId, registros: grupo.registros };
          });
          estado.manifesto.particoes.forEach(function (particao) {
            if (particao.tipo === tipo && !grupos.some(function (grupo) {
              return grupo.equipeId === particao.equipeId;
            })) alteracoes.push({ tipo: tipo, equipeId: particao.equipeId, registros: [] });
          });
        }
        const mutacaoIndice = medirFaseCadastro_('elenco_indice_base', function () {
          return iniciarMutacaoIndiceParticionado_(campeonatoId, recursos, checkpoint);
        });
        if (recursos) delete recursos.indicesValidacao;
        marcarHistoricoElencoPendente_(campeonatoId);
        marcarSnapshotsEsportivosPendentes_();
        if (alteracoes.length) gravarParticoesElenco_(
          campeonatoId, alteracoes, estado.manifesto.revisao, assinatura, false, recursos, checkpoint);
        medirFaseCadastro_('elenco_indice_incremental', function () {
          concluirMutacaoIndiceParticionado_(mutacaoIndice, campeonatoId, [{
            tipo: tipo, equipeId: equipeIdAlvo || null, antes: listaAnterior, depois: lista
          }], recursos);
        });
        if (recursos && recursos.estadosElencosParticionados) {
          delete recursos.estadosElencosParticionados[campeonatoId];
        }
        return;
      }
      return gravarListaCadastroDrive_(
        arquivoCadastroPessoasCampeonato_(campeonatoId, tipo === 'atletas' ? 'Atletas' : 'Comissao Tecnica'),
        tipo === 'atletas' ? chaveAtletasCampeonato_(campeonatoId) : chaveComissaoTecnicaCampeonato_(campeonatoId),
        lista, recursos, tipo
      );
    };
    // A leitura bruta deixa de representar o arquivo depois da gravação.
    descartarElencoBrutoOperacao_(campeonatoId, tipo, recursos);
    if (recursos) medirFaseCadastro_('gravacao_elenco', gravar);
    else gravar();
  } catch (e) {
    const orientacao = /Acesso negado:\s*DriveApp/i.test(e.message || '')
      ? ' A execução usa a conta de quem acessa. Peça ao administrador para verificar a autorização Google e a permissão de edição dessa conta no arquivo de elenco; não compartilhe a pasta inteira como solução.'
      : '';
    const erro = new Error('Não foi possível confirmar a gravação do elenco. Recarregue antes de repetir a operação; o histórico será reconciliado com os dados persistidos. ' + e.message + orientacao);
    erro.cause = e;
    throw erro;
  }
  const listasResposta = listasPreparadas || cache[campeonatoId];
  if (listasResposta) listasResposta[tipo] = lista;
}

function validarTipoImportacaoElenco_(tipo) {
  if (tipo !== 'atletas' && tipo !== 'comissao') throw new Error('Escolha um tipo de importação válido.');
}

function fontesImportacaoElenco_(historico, contexto) {
  return historico.participacoes.filter(function (item) {
    return item.equipeId === contexto.equipe.id && item.campeonatoId !== contexto.campeonato.id;
  });
}

function candidatosImportacaoElenco_(historico, contexto, tipo, origemId) {
  const fonte = fontesImportacaoElenco_(historico, contexto).find(function (item) { return item.campeonatoId === origemId; });
  if (!fonte) throw new Error('A origem não pertence ao histórico desta equipe ou é o campeonato de destino.');
  const porPessoa = Object.create(null);
  historico.inscricoes.filter(function (item) {
    return item.equipeId === contexto.equipe.id && item.campeonatoId === origemId && item.tipo === tipo;
  }).forEach(function (item) {
    const chave = item.cpf || ('registro:' + item.registroId);
    if (!porPessoa[chave] || porPessoa[chave].sequencia < item.sequencia) porPessoa[chave] = item;
  });
  return Object.keys(porPessoa).map(function (chave) { return porPessoa[chave]; });
}

function validarPessoaImportacaoElenco_(inscricao, contexto, tipo, listas, jogos, recursos) {
  const pessoa = Object.assign({}, inscricao.dados);
  pessoa.nome = limparCampo_(pessoa.nome || '', 100);
  if (!pessoa.nome) throw new Error('Informe o nome do cadastro.');
  pessoa.cpf = validarCpfCadastroCampeonato_(pessoa.cpf, 'do cadastro a importar');
  pessoa.dataNascimento = validarDataNascimentoCampeonato_(pessoa.dataNascimento, 'do cadastro a importar');
  pessoa.foto = String(pessoa.foto || '').trim();
  if (!pessoa.foto) throw new Error('O cadastro anterior não possui a foto obrigatória.');
  pessoa.rg = limparCampo_(pessoa.rg || '', 30);
  pessoa.timeVinculado = contexto.equipe.nome;
  if (tipo === 'comissao') {
    // The existing-role exception is only applied to the trusted stored snapshot.
    pessoa.cargo = validarCargoComissao_(pessoa.cargo, inscricao.dados);
  } else {
    if (ATLETAS_CAMPEONATO_POSICOES.indexOf(pessoa.posicao) === -1) throw new Error('Posição anterior inválida.');
    if (pessoa.numero !== '' && (!Number.isFinite(Number(pessoa.numero)) || Number(pessoa.numero) < 0 || Number(pessoa.numero) > 99)) {
      throw new Error('O número da camisa deve ficar entre 0 e 99.');
    }
    bloquearCpfAtletaEmOutraEquipe_(contexto, pessoa.cpf, listas.atletas, '', recursos);
    bloquearVinculoAtletaParticipante_(contexto.campeonato, jogos, pessoa.cpf, contexto.equipe.nome, contexto);
  }
  const duplicata = validarDuplicataCadastroOperacao_(
    contexto.campeonato.id, tipo, pessoa.nome, pessoa.cpf, listas[tipo], '', recursos);
  if (!duplicata.ok) throw new Error(duplicata.motivo + ' A verificação abrange todas as equipes do campeonato de destino.');
  const outroTipo = tipo === 'atletas' ? 'comissao' : 'atletas';
  const indice = elencosParticionadosCutoverAtivo_()
    ? consultarIndiceValidacao_(contexto.campeonato.id, recursos, outroTipo) : null;
  const existeEmOutroTipo = indice
    ? (indice.cadastros[outroTipo][somenteDigitos_(pessoa.cpf)] || []).length > 0
    : existeCpfNoCadastro_(elencosParticionadosCutoverAtivo_()
      ? lerElencoParticionado_(contexto.campeonato.id, outroTipo) : listas[outroTipo], pessoa.cpf);
  if (existeEmOutroTipo) {
    throw new Error('CPF já cadastrado em ' + (outroTipo === 'atletas' ? 'atletas' : 'comissão técnica') + ' neste campeonato (inclusive outras equipes).');
  }
  return pessoa;
}

function listarImportacaoElenco(payload) {
  const dados = payload || {};
  validarTipoImportacaoElenco_(dados.tipo);
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const contexto = sessaoElenco_(dados.campeonatoId, dados.equipeId, true);
    const recursos = elencosParticionadosCutoverAtivo_()
      ? { elencoEquipeId: contexto.equipe.id } : null;
    exigirEdicaoElenco_(contexto, recursos);
    const cache = {};
    const historico = prepararHistoricoElenco_(cache, recursos, null, contexto.equipe.id);
    const fontes = fontesImportacaoElenco_(historico, contexto);
    const origens = fontes.map(function (item) {
      return { campeonatoId: item.campeonatoId, nome: item.campeonatoNome, equipeNome: item.equipeNome };
    });
    const candidatos = dados.origemId ? candidatosImportacaoElenco_(historico, contexto, dados.tipo, dados.origemId) : [];
    const jogos = candidatos.length && dados.tipo === 'atletas'
      ? jogosParticipacaoOperacao_(contexto.campeonato.id, recursos) : [];
    return {
      origens: origens,
      candidatos: candidatos.map(function (item) {
        let motivo = '';
        const listas = cache[contexto.campeonato.id];
        const cpf = somenteDigitos_(item.cpf || item.dados.cpf);
        const indice = cpf && elencosParticionadosCutoverAtivo_()
          ? consultarIndiceValidacao_(contexto.campeonato.id, recursos) : null;
        const jaCadastrado = Boolean(cpf && ['atletas', 'comissao'].some(function (tipo) {
          return indice
            ? (indice.cadastros[tipo][cpf] || []).length > 0
            : existeCpfNoCadastro_(elencosParticionadosCutoverAtivo_()
              ? lerElencoParticionado_(contexto.campeonato.id, tipo) : listas[tipo], cpf);
        }));
        if (jaCadastrado) {
          motivo = 'Já cadastrado no campeonato de destino.';
        } else {
          try { validarPessoaImportacaoElenco_(item, contexto, dados.tipo, listas, jogos, recursos); }
          catch (e) { motivo = e.message; }
        }
        return {
          id: item.id, nome: item.dados.nome, cpf: item.cpf,
          funcao: dados.tipo === 'comissao' ? item.dados.cargo : item.dados.posicao,
          situacao: item.presente ? 'Inscrição atual na origem' : 'Inscrição anterior (removida ou competição excluída)',
          atualizadoEm: item.atualizadoEm, motivo: motivo, jaCadastrado: jaCadastrado
        };
      }).sort(function (a, b) { return a.nome.localeCompare(b.nome, 'pt-BR'); })
    };
  } finally { lock.releaseLock(); }
}

function importarCadastrosElenco(payload) {
  const dados = payload || {};
  validarTipoImportacaoElenco_(dados.tipo);
  if (!Array.isArray(dados.inscricaoIds) || !dados.inscricaoIds.length
      || dados.inscricaoIds.some(function (id) { return typeof id !== 'string' || !id; })
      || new Set(dados.inscricaoIds).size !== dados.inscricaoIds.length) {
    throw new Error('Selecione inscrições válidas, sem repetir identificadores.');
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const contexto = sessaoElenco_(dados.campeonatoId, dados.equipeId, true);
    const recursos = elencosParticionadosCutoverAtivo_()
      ? { elencoEquipeId: contexto.equipe.id } : null;
    exigirEdicaoElenco_(contexto, recursos);
    const cache = {};
    const historico = prepararHistoricoElenco_(cache, recursos, null, contexto.equipe.id);
    const candidatos = candidatosImportacaoElenco_(historico, contexto, dados.tipo, dados.origemId);
    const listas = cache[contexto.campeonato.id];
    const chaveParticao = JSON.stringify([dados.tipo, contexto.equipe.id]);
    if (recursos) recursos.particoesElencos[chaveParticao] = listas[dados.tipo].slice();
    const jogos = dados.tipo === 'atletas'
      ? jogosParticipacaoOperacao_(contexto.campeonato.id, recursos) : [];
    const novos = dados.inscricaoIds.map(function (id) {
      const inscricao = candidatos.find(function (item) { return item.id === id; });
      if (!inscricao) throw new Error('Inscrição inválida para a origem, equipe e tipo selecionados.');
      const pessoa = validarPessoaImportacaoElenco_(inscricao, contexto, dados.tipo, listas, jogos, recursos);
      pessoa.id = gerarIdUnico_();
      listas[dados.tipo].push(pessoa);
      return pessoa;
    });
    // No roster write occurs until every selection has passed preflight.
    gravarElencoComHistorico_(contexto.campeonato.id, dados.tipo,
      listas[dados.tipo], historico, listas, recursos);
    return { quantidade: novos.length, recado: novos.length + ' cadastro(s) importado(s). Recarregue o elenco para consultar.' };
  } finally { lock.releaseLock(); }
}

/**
 * Dados da tela de equipes.
 * @param {Array<string>} lista
 * @return {{equipes: Array<Object>, arquivoUrl: string, podeEditar: boolean}}
 */
function montarTelaEquipes_(lista, sessao) {
  const emUso = equipesEmUso_();
  const registros = equipesRegistro_();

  return {
    equipes: lista.map(function (nome) {
      const registro = registros.find(function (item) { return chaveEquipe_(item.nome) === chaveEquipe_(nome); });
      return { id: registro.id, nome: nome, escudo: registro.escudo || '',
        assinaturaEscudo: assinaturaEscudoEquipe_(registro.escudo),
        emUso: emUso[chaveEquipe_(nome)] || [] };
    }),
    arquivoUrl: arquivoEquipesUrl_(),
    podeEditar: EQUIPES_PERFIS_EDICAO.indexOf(sessao.usuario.perfil) !== -1
  };
}

/**
 * Onde cada equipe ja aparece hoje. Serve para avisar antes de remover:
 * tirar da lista um time com cadastro ou com acesso deixa orfao.
 * @return {Object} Chave da equipe para a lista de lugares onde aparece.
 */
function equipesEmUso_() {
  const uso = {};

  const marcar = function (equipe, lugar) {
    const chave = chaveEquipe_(equipe);

    if (!chave) {
      return;
    }

    uso[chave] = uso[chave] || [];

    if (uso[chave].indexOf(lugar) === -1) {
      uso[chave].push(lugar);
    }
  };

  obterUsuarios_().forEach(function (usuario) {
    marcar(usuario.equipe, 'acesso');
  });
  campeonatos_().forEach(function (campeonato) {
    timesCampeonato_(campeonato.id).forEach(function (nome) {
      marcar(nome, 'vínculo com campeonato');
    });
  });

  // O cadastro pode ainda nao existir; a tela de equipes nao depende dele.
  try {
    abaAssociados_().getDataRange().getValues().slice(1).forEach(function (linha) {
      marcar(linha[0], 'cadastro');
    });
  } catch (e) {
    // Sem planilha de associados ainda: so o uso nos acessos conta.
  }

  return uso;
}

/**
 * Devolve a lista para a tela. Chamada pelo cliente; refaz a
 * verificacao de permissao no servidor.
 * @return {Object}
 */
function listarEquipes() {
  const sessao = identificarUsuario_();

  if (!sessao.autorizado || !moduloLiberado_('equipes', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para consultar as equipes.');
  }

  return montarTelaEquipes_(obterEquipes_(), sessao);
}

/**
 * Inclui uma equipe, ou renomeia quando vier nomeOriginal.
 * @param {{nome: string, nomeOriginal: string}} dados
 * @return {Object}
 */
function salvarEquipe(dados) {
  exigirEdicaoEquipes_();
  equipesRegistro_();
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  let tela;
  try {
    tela = salvarEquipeInterno_(dados);
  } finally {
    lock.releaseLock();
  }
  return tela;
}

function salvarEquipeInterno_(dados) {
  const sessao = exigirEdicaoEquipes_();

  const nome = limparEspacos_(dados && dados.nome);
  const original = String((dados && dados.nomeOriginal) || '').trim();

  if (!nome) {
    throw new Error('Informe o nome da equipe.');
  }

  const lista = obterEquipes_().slice();
  const posicao = original
    ? lista.reduce(function (achado, item, indice) {
        return chaveEquipe_(item) === chaveEquipe_(original) ? indice : achado;
      }, -1)
    : -1;

  if (original && posicao === -1) {
    throw new Error('Esta equipe não está mais na lista. Recarregue a página.');
  }

  const repetida = lista.some(function (item, indice) {
    return indice !== posicao && chaveEquipe_(item) === chaveEquipe_(nome);
  });

  if (repetida) {
    throw new Error('Esta equipe já está na lista.');
  }
  if (original && nome !== lista[posicao] && (equipesEmUso_()[chaveEquipe_(original)] || []).length) {
    throw new Error('Esta equipe está em uso. Mantenha o nome para preservar os acessos e vínculos existentes.');
  }
  prepararHistoricoElenco_();
  const registros = equipesRegistro_(true);
  let registro = registros.find(function (item) { return chaveEquipe_(item.nome) === chaveEquipe_(original || nome); });
  if (!registro) {
    registro = { id: Utilities.getUuid(), nome: nome, escudo: '' };
    registros.push(registro);
  }
  registro.nome = nome;
  if (dados && Object.prototype.hasOwnProperty.call(dados, 'escudo')) {
    registro.escudo = validarEscudoEquipe_(dados.escudo);
  }
  gravarRegistroEquipes_(registros);

  if (posicao === -1) {
    lista.push(nome);
  } else {
    lista[posicao] = nome;
  }

  const tela = gravarEquipes_(lista, sessao);

  tela.recado = (posicao === -1 ? 'Equipe incluída: ' : 'Equipe renomeada: ') + nome;

  return tela;
}

/**
 * Remove uma equipe da lista.
 * @param {string} nome
 * @return {Object}
 */
function removerEquipe(nome) {
  exigirEdicaoEquipes_();
  equipesRegistro_();
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    return removerEquipeInterno_(nome);
  } finally {
    lock.releaseLock();
  }
}

function removerEquipeInterno_(nome) {
  const sessao = exigirEdicaoEquipes_();
  const alvo = chaveEquipe_(nome);
  impedirRemocaoEquipeTabela_('', alvo);

  // Remover um time que tem cadastro ou acesso deixaria os dois orfaos:
  // o cadastro sem opcao no combo e o associado sem equipe valida.
  const usos = equipesEmUso_()[alvo] || [];

  if (usos.length) {
    throw new Error('Esta equipe ainda tem ' + usos.join(' e ')
      + ' no sistema. Remova antes de tirá-la da lista.');
  }

  const lista = obterEquipes_().filter(function (item) {
    return chaveEquipe_(item) !== alvo;
  });
  prepararHistoricoElenco_();
  higienizarEquipes_(lista);
  // Mantém a identidade histórica; a lista global define as equipes ativas.

  const tela = gravarEquipes_(lista, sessao);

  tela.recado = 'Equipe removida: ' + String(nome || '').trim();

  return tela;
}

/**
 * Grava a lista, republica o arquivo do Drive e devolve a tela pronta.
 * @param {Array<string>} lista
 * @param {Object} sessao
 * @return {Object}
 */
function gravarEquipes_(lista, sessao) {
  marcarSnapshotsEsportivosPendentes_();
  const validas = higienizarEquipes_(lista);

  PropertiesService.getScriptProperties()
    .setProperty(CONFIG.equipes.chaveLista, JSON.stringify(validas));

  publicarEquipes_(validas);

  return montarTelaEquipes_(validas, sessao);
}

/**
 * Escreve o arquivo que os formularios leem. Reaproveita sempre o mesmo
 * arquivo para o id nao mudar a cada gravacao.
 * @param {Array<string>} lista
 * @return {DriveApp.File}
 */
function publicarEquipes_(lista) {
  const conteudo = JSON.stringify({
    atualizadoEm: new Date().toISOString(),
    equipes: lista
  }, null, 2);

  const arquivo = arquivoEquipes_(true);

  arquivo.setContent(conteudo);

  return arquivo;
}

/**
 * Arquivo equipes.json na pasta raiz do projeto.
 * @param {boolean} criar Cria quando ainda nao existir.
 * @return {DriveApp.File}
 */
function arquivoEquipes_(criar) {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty(CONFIG.equipes.chaveArquivo);

  if (guardado) {
    try {
      const arquivo = DriveApp.getFileById(guardado);

      if (!arquivo.isTrashed()) {
        return arquivo;
      }
    } catch (e) {
      // Arquivo removido ou sem acesso: procura de novo pelo nome.
    }
  }

  const raiz = pastaRaizProjeto_();
  const existentes = raiz.getFilesByName(CONFIG.equipes.arquivo);
  let arquivo;

  if (existentes.hasNext()) {
    arquivo = existentes.next();
  } else if (criar) {
    arquivo = raiz.createFile(CONFIG.equipes.arquivo, '', MimeType.PLAIN_TEXT);
  } else {
    return null;
  }

  propriedades.setProperty(CONFIG.equipes.chaveArquivo, arquivo.getId());

  return arquivo;
}

/**
 * Endereco do arquivo publicado, ou vazio enquanto ninguem gravou.
 * @return {string}
 */
function arquivoEquipesUrl_() {
  try {
    const arquivo = arquivoEquipes_(false);

    return arquivo ? arquivo.getUrl() : '';
  } catch (e) {
    return '';
  }
}

/**
 * Republica o arquivo do Drive com a lista que esta valendo. Use pelo
 * editor quando o arquivo for apagado ou quando um formulario novo
 * precisar dele antes da primeira edicao pela tela.
 */
function publicarEquipesAgora() {
  const lista = obterEquipes_();
  const arquivo = publicarEquipes_(lista);

  Logger.log('Equipes publicadas: %s', lista.length);
  Logger.log('ARQUIVO: %s', arquivo.getUrl());
}

/******************************************************
 * CONTROLE DE PUNICOES
 ******************************************************/

/**
 * Colunas do arquivo de controle, na mesma ordem em que a automacao
 * em Python as grava. A ordem e o que liga cada celula ao seu campo.
 */
const PUNICOES_COLUNAS = [
  'nota', 'dataNota', 'competicao', 'dataJogo', 'partida', 'equipe', 'punido', 'tipo', 'camisa',
  'artigo', 'partidas', 'tempo', 'decisao', 'cartaoVermelho', 'status', 'situacao', 'sumula', 'modo'
];

/**
 * Devolve as punicoes registradas para a tela do sistema.
 * Chamada pelo cliente; refaz a verificacao de permissao no servidor.
 * @return {{atualizadoEm: string, arquivoUrl: string, registros: Array<Object>}}
 */
function listarPunicoes() {
  const sessao = identificarUsuario_();

  if (!sessao.autorizado || !moduloLiberado_('punicoes', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para consultar o controle de punições.');
  }

  const arquivo = arquivoPunicoes_();
  const conteudo = arquivo.getBlob().getDataAsString('UTF-8');
  // Mescla o controle do Python (TXT) com as punições retroativas (JSON).
  // Punições retroativas de mesma nota+punido+artigo que já existam no TXT
  // são descartadas, para não duplicar (o TXT prevalece).
  const doTxt = interpretarPunicoes_(conteudo);
  const chavesTxt = {};
  doTxt.forEach(function (r) { chavesTxt[chavePunicao_(r)] = true; });
  const retroativas = lerPunicoesRetroativas_().filter(function (r) {
    return !chavesTxt[chavePunicao_(r)];
  });
  const registros = doTxt.concat(retroativas);

  // Anexa o estado de aprovação de cada punição a partir do JSON gerido pelo
  // sistema interno. Só punições aprovadas contam no histórico do atleta.
  const aprovacoes = lerAprovacoesPunicoes_();
  registros.forEach(function (registro) {
    const chave = chavePunicao_(registro);
    const aprovacao = aprovacoes[chave] || null;
    registro.aprovada = Boolean(aprovacao);
    registro.aprovadaEm = aprovacao ? aprovacao.aprovadaEm : '';
    registro.aprovadaPor = aprovacao ? aprovacao.aprovadaPor : '';
  });

  const perfil = sessao.usuario.perfil;
  return {
    atualizadoEm: linhaAtualizacao_(conteudo),
    arquivoUrl: arquivo.getUrl(),
    registros: registros,
    podeAprovar: perfil === 'admin' || perfil === 'diretoria',
    podeExcluir: perfil === 'admin'
  };
}

/**
 * Chave única de uma punição, estável entre releituras do arquivo.
 * Usa nota + punido normalizado + artigo — a mesma identidade que a
 * automação Python usa para preservar a SITUAÇÃO entre atualizações.
 * @param {Object} registro
 * @return {string}
 */
function chavePunicao_(registro) {
  const nota = String(registro.nota || '').trim();
  const punido = chaveNomePessoa_(registro.punido);
  const artigo = String(registro.artigo || '').trim().toUpperCase();
  return nota + '|' + punido + '|' + artigo;
}

/**
 * Localiza (ou cria) o arquivo JSON de aprovações na pasta raiz do projeto.
 * @return {DriveApp.File}
 */
function arquivoAprovacoesPunicoes_() {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty(CONFIG.punicoes.chaveArquivoAprovacoes);

  if (guardado) {
    try {
      const arquivo = DriveApp.getFileById(guardado);
      if (!arquivo.isTrashed()) {
        return arquivo;
      }
    } catch (e) {
      // Arquivo removido ou sem acesso: recria.
    }
  }

  const raiz = pastaRaizProjeto_();
  const existentes = raiz.getFilesByName(CONFIG.punicoes.arquivoAprovacoes);
  const arquivo = existentes.hasNext()
    ? existentes.next()
    : raiz.createFile(Utilities.newBlob('{}', 'application/json', CONFIG.punicoes.arquivoAprovacoes));

  propriedades.setProperty(CONFIG.punicoes.chaveArquivoAprovacoes, arquivo.getId());
  return arquivo;
}

/**
 * Lê o mapa de aprovações { chavePunicao: { aprovadaEm, aprovadaPor } }.
 * @return {Object}
 */
function lerAprovacoesPunicoes_() {
  try {
    const arquivo = arquivoAprovacoesPunicoes_();
    const texto = arquivo.getBlob().getDataAsString('UTF-8');
    const dados = JSON.parse(texto || '{}');
    return dados && typeof dados === 'object' && !Array.isArray(dados) ? dados : {};
  } catch (e) {
    // Arquivo ausente ou corrompido: trata como nenhuma aprovação.
    return {};
  }
}

/**
 * Grava o mapa de aprovações no Drive.
 * @param {Object} aprovacoes
 */
function gravarAprovacoesPunicoes_(aprovacoes) {
  const arquivo = arquivoAprovacoesPunicoes_();
  arquivo.setContent(JSON.stringify(aprovacoes || {}));
}

/******************************************************
 * PROJEÇÃO DE GASTOS (simulação editável, só admin/diretoria)
 ******************************************************/

// Itens fixos de saída oferecidos na projeção (modelo de premiação/custos).
// "Outros" é livre: o usuário adiciona linhas com descrição própria.
const PROJECAO_GASTOS_ITENS_FIXOS = [
  'Premiação Troféus',
  'Premiação Medalhas',
  'App iFut',
  'Premiação 1 | Campeão',
  'Premiação 2 | Vice',
  'Premiação 3 | Terceiro',
  'Premiação 4 | Quarto',
  'Artilheiro',
  'Goleiro',
  'Técnico Campeão',
  'Craque da Final',
  'Craque Terceiro Lugar',
  'Divulgação / Marketing',
  'Imposto CNPJ',
  'Despesas gerais',
  'Gol Click',
  'Despesas adicionais',
  'Transmissões',
  'Segurança',
  'Compras Extras'
];

function exigirProjecaoGastos_() {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !moduloLiberado_('projecao-gastos', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para acessar a projeção de gastos.');
  }
  return sessao;
}

function arquivoProjecaoGastos_() {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty(CONFIG.projecaoGastos.chaveArquivo);
  if (guardado) {
    try {
      const arquivo = DriveApp.getFileById(guardado);
      if (!arquivo.isTrashed()) return arquivo;
    } catch (e) {
      // Arquivo removido ou sem acesso: recria.
    }
  }
  const raiz = pastaRaizProjeto_();
  const existentes = raiz.getFilesByName(CONFIG.projecaoGastos.arquivo);
  const arquivo = existentes.hasNext()
    ? existentes.next()
    : raiz.createFile(Utilities.newBlob('{}', 'application/json', CONFIG.projecaoGastos.arquivo));
  propriedades.setProperty(CONFIG.projecaoGastos.chaveArquivo, arquivo.getId());
  return arquivo;
}

function lerProjecaoGastosDoc_() {
  try {
    const dados = JSON.parse(arquivoProjecaoGastos_().getBlob().getDataAsString('UTF-8') || '{}');
    return dados && typeof dados === 'object' && !Array.isArray(dados) ? dados : {};
  } catch (e) {
    return {};
  }
}

/**
 * Normaliza a lista de saídas da projeção: cada item vira { descricao, valor }.
 * valor é número >= 0; descrição é string obrigatória (até 120 caracteres).
 * @param {Array} itens
 * @return {Array<{descricao: string, valor: number}>}
 */
function normalizarItensProjecao_(itens) {
  if (!Array.isArray(itens)) return [];
  return itens.map(function (item) {
    const descricao = String((item && item.descricao) || '').replace(/\s+/g, ' ').trim().slice(0, 120);
    let valor = Number(item && item.valor);
    if (!isFinite(valor) || valor < 0) valor = 0;
    // Duas casas, evitando lixo de ponto flutuante.
    valor = Math.round(valor * 100) / 100;
    return { descricao: descricao, valor: valor };
  }).filter(function (item) {
    return item.descricao || item.valor > 0;
  }).slice(0, 100);
}

/**
 * Devolve a projeção salva + o saldo em caixa atual (sempre recalculado).
 * @return {{saldoAtual, totalEntradas, totalSaidas, saldoInicial, usarSaldoCaixa,
 *           itens, itensFixos, atualizadoEm, atualizadoPor, podeEditar}}
 */
function listarProjecaoGastos() {
  const sessao = exigirProjecaoGastos_();
  const doc = lerProjecaoGastosDoc_();
  const financeiro = calcularSaldoFinanceiro_();
  const usarSaldoCaixa = doc.usarSaldoCaixa === false ? false : true;
  let saldoInicial = Number(doc.saldoInicial);
  if (!isFinite(saldoInicial)) saldoInicial = 0;
  // "Considerar pendentes" (valores a receber) na base da projeção. Padrão: sim.
  const considerarPendentes = doc.considerarPendentes === false ? false : true;
  return {
    saldoAtual: financeiro.saldoAtual,
    totalEntradas: financeiro.totalEntradas,
    totalSaidas: financeiro.totalSaidas,
    totalPendente: financeiro.totalPendente,
    // Quando usarSaldoCaixa, a base é o saldo real; senão, o valor manual salvo.
    usarSaldoCaixa: usarSaldoCaixa,
    saldoInicial: usarSaldoCaixa ? financeiro.saldoAtual : saldoInicial,
    considerarPendentes: considerarPendentes,
    itens: normalizarItensProjecao_(doc.itens),
    itensFixos: PROJECAO_GASTOS_ITENS_FIXOS,
    atualizadoEm: String(doc.atualizadoEm || ''),
    atualizadoPor: String(doc.atualizadoPor || ''),
    podeEditar: sessao.usuario.perfil === 'admin' || sessao.usuario.perfil === 'diretoria'
  };
}

/**
 * Salva a projeção (base e lista de saídas). Só admin/diretoria.
 * @param {{usarSaldoCaixa: boolean, saldoInicial: number, itens: Array}} payload
 * @return {Object} a projeção recarregada (mesmo formato de listarProjecaoGastos)
 */
function salvarProjecaoGastos(payload) {
  exigirProjecaoGastos_();
  const dados = payload || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const doc = lerProjecaoGastosDoc_();
    doc.usarSaldoCaixa = dados.usarSaldoCaixa === false ? false : true;
    doc.considerarPendentes = dados.considerarPendentes === false ? false : true;
    let saldoInicial = Number(dados.saldoInicial);
    if (!isFinite(saldoInicial) || saldoInicial < 0) saldoInicial = 0;
    doc.saldoInicial = Math.round(saldoInicial * 100) / 100;
    doc.itens = normalizarItensProjecao_(dados.itens);
    doc.atualizadoEm = formatarDataHora_(new Date());
    doc.atualizadoPor = exigirProjecaoGastos_().email;
    arquivoProjecaoGastos_().setContent(JSON.stringify(doc));
    return listarProjecaoGastos();
  } finally {
    lock.releaseLock();
  }
}

/**
 * Gera o PDF da projeção de gastos no padrão institucional (logo, título,
 * descritivo informado, tabela de saídas, totais e saldo projetado).
 * Usa os valores enviados pela tela (não exige salvar antes). Só admin/diretoria.
 * @param {{descritivo: string, usarSaldoCaixa: boolean, saldoInicial: number, itens: Array}} payload
 * @return {{nome: string, mimeType: string, base64: string}}
 */
function gerarPdfProjecaoGastos(payload) {
  exigirProjecaoGastos_();
  const dados = payload || {};
  const financeiro = calcularSaldoFinanceiro_();
  const usarSaldoCaixa = dados.usarSaldoCaixa === false ? false : true;
  const considerarPendentes = dados.considerarPendentes === false ? false : true;
  let saldoInicial = Number(dados.saldoInicial);
  if (!isFinite(saldoInicial) || saldoInicial < 0) saldoInicial = 0;
  const saldoCaixa = usarSaldoCaixa ? financeiro.saldoAtual : saldoInicial;
  const pendentes = considerarPendentes ? financeiro.totalPendente : 0;
  const base = saldoCaixa + pendentes;
  const itens = normalizarItensProjecao_(dados.itens);
  const descritivo = String(dados.descritivo || '').replace(/\s+/g, ' ').trim().slice(0, 200);

  const totalSaidas = itens.reduce(function (s, it) { return s + (Number(it.valor) || 0); }, 0);
  const resto = base - totalSaidas;

  const fuso = 'America/Sao_Paulo';
  const emitidoEm = Utilities.formatDate(new Date(), fuso, 'dd/MM/yyyy HH:mm');
  const logoBlob = DriveApp.getFileById(CONFIG.logoFileId).getBlob();
  const logo = 'data:' + logoBlob.getContentType() + ';base64,' + Utilities.base64Encode(logoBlob.getBytes());

  function e(txt) {
    return String(txt === null || txt === undefined ? '' : txt)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function moeda(n) {
    const v = Number(n) || 0;
    return 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  const linhasHtml = itens.length
    ? itens.map(function (it) {
      return '<tr><td>' + e(it.descricao || '—') + '</td><td class="v">' + e(moeda(it.valor)) + '</td></tr>';
    }).join('')
    : '<tr><td colspan="2" class="vazio">Nenhuma saída prevista informada.</td></tr>';

  const corResto = resto >= 0 ? '#1e7b34' : '#b3261e';

  const html = '<!doctype html><html><head><meta charset="UTF-8"><style>'
    + '@page{size:A4 portrait;margin:14mm 14mm}'
    + 'body{margin:0;font:10.5pt Arial,sans-serif;color:#172033}'
    + '.topo{display:flex;align-items:center;gap:14px;border-bottom:2px solid #14213d;padding-bottom:10px;margin-bottom:6px}'
    + '.topo img{width:64px;height:64px;object-fit:contain}'
    + '.topo h1{margin:0;font-size:15pt;color:#14213d}'
    + '.topo .sub{color:#475467;font-size:10pt;font-weight:bold}'
    + '.meta{color:#475467;font-size:9pt;margin:2px 0 14px}'
    + '.descritivo{background:#eef2f9;border-left:4px solid #14213d;padding:8px 12px;border-radius:6px;margin:0 0 14px;font-size:10.5pt}'
    + '.cards{display:flex;gap:10px;margin:0 0 14px}'
    + '.card{flex:1;border:1px solid #d8deea;border-radius:8px;padding:10px 12px}'
    + '.card .rot{font-size:8.5pt;text-transform:uppercase;font-weight:bold;color:#475467}'
    + '.card .val{font-size:13pt;font-weight:bold;margin-top:3px}'
    + 'table{width:100%;border-collapse:collapse;margin-top:4px}'
    + 'th,td{border:1px solid #d8deea;padding:7px 9px;font-size:10pt;text-align:left}'
    + 'th{background:#14213d;color:#fff}'
    + 'td.v,th.v{text-align:right;white-space:nowrap}'
    + 'tr:nth-child(even) td{background:#f4f6fb}'
    + 'td.vazio{text-align:center;color:#667085}'
    + 'tfoot td{font-weight:bold;background:#eef2f9}'
    + '.rodape{margin-top:16px;color:#98a2b3;font-size:8pt;border-top:1px solid #d8deea;padding-top:6px}'
    + '</style></head><body>'
    + '<div class="topo"><img src="' + e(logo) + '" alt="">'
    + '<div><div class="sub">' + e(ASSOCIACAO_NOME) + '</div>'
    + '<h1>Projeção de Gastos</h1></div></div>'
    + '<div class="meta">Emitida em ' + e(emitidoEm) + '</div>'
    + (descritivo ? '<div class="descritivo"><strong>Referência:</strong> ' + e(descritivo) + '</div>' : '')
    + '<div class="cards">'
    + '<div class="card"><div class="rot">' + (usarSaldoCaixa ? 'Saldo em caixa' : 'Saldo inicial') + '</div><div class="val" style="color:#14213d">' + e(moeda(saldoCaixa)) + '</div></div>'
    + (considerarPendentes ? '<div class="card"><div class="rot">Pendentes a receber</div><div class="val" style="color:#7a5200">' + e(moeda(pendentes)) + '</div></div>' : '')
    + '<div class="card"><div class="rot">Total de saídas previstas</div><div class="val" style="color:#b3261e">' + e(moeda(totalSaidas)) + '</div></div>'
    + '<div class="card"><div class="rot">Saldo projetado (resto)</div><div class="val" style="color:' + corResto + '">' + e(moeda(resto)) + '</div></div>'
    + '</div>'
    + '<p class="meta">Base da projeção: ' + e(moeda(saldoCaixa))
    + (considerarPendentes ? ' (saldo em caixa) + ' + e(moeda(pendentes)) + ' (pendentes a receber) = ' + e(moeda(base)) : '') + '.</p>'
    + '<table><thead><tr><th>Saída prevista</th><th class="v">Valor</th></tr></thead>'
    + '<tbody>' + linhasHtml + '</tbody>'
    + '<tfoot><tr><td>Total de saídas</td><td class="v">' + e(moeda(totalSaidas)) + '</td></tr>'
    + '<tr><td>Saldo projetado (resto)</td><td class="v" style="color:' + corResto + '">' + e(moeda(resto)) + '</td></tr></tfoot>'
    + '</table>'
    + '<p class="rodape">Documento de planejamento interno da ' + e(ASSOCIACAO_NOME) + '. '
    + 'Simulação de gastos futuros a partir do saldo em caixa; não constitui prestação de contas oficial.</p>'
    + '</body></html>';

  const nome = 'Projecao de Gastos'
    + (descritivo ? ' - ' + descritivo : '')
    + ' - ' + Utilities.formatDate(new Date(), fuso, 'yyyy-MM-dd HH-mm');
  const nomeArquivo = nome.replace(/[\\/:*?"<>|]/g, '-').slice(0, 160) + '.pdf';
  const pdf = Utilities.newBlob(html, 'text/html', 'projecao.html').getAs('application/pdf').setName(nomeArquivo);

  // Guarda o PDF na subpasta do Drive para o histórico (expansor na tela).
  try {
    const pasta = pastaProjecaoGastos_();
    const arquivo = pasta.createFile(pdf);
    if (descritivo) arquivo.setDescription(descritivo);
  } catch (e) {
    // Falha ao salvar no Drive não impede o download imediato do PDF.
  }

  return { nome: nomeArquivo, mimeType: 'application/pdf', base64: Utilities.base64Encode(pdf.getBytes()) };
}

/**
 * Subpasta no Drive onde ficam os PDFs de projeção já gerados. Criada na
 * primeira geração; o id fica em cache nas Script Properties.
 * @return {DriveApp.Folder}
 */
function pastaProjecaoGastos_() {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty('PROJECAO_GASTOS_PASTA_ID');
  if (guardado) {
    try {
      const pasta = DriveApp.getFolderById(guardado);
      if (!pasta.isTrashed()) return pasta;
    } catch (e) {
      // Pasta removida ou sem acesso: recria.
    }
  }
  const raiz = pastaRaizProjeto_();
  const existentes = raiz.getFoldersByName('Projeções de Gastos');
  const pasta = existentes.hasNext() ? existentes.next() : raiz.createFolder('Projeções de Gastos');
  propriedades.setProperty('PROJECAO_GASTOS_PASTA_ID', pasta.getId());
  return pasta;
}

/**
 * Lista os PDFs de projeção já gerados, do mais recente para o mais antigo.
 * Devolve até 'limite' itens (padrão 20) com nome, descrição, data e link.
 * @return {{relatorios: Array<{nome, descricao, geradoEm, url}>, total: number, limite: number}}
 */
function listarRelatoriosProjecaoGastos() {
  exigirProjecaoGastos_();
  const limite = 20;
  let pasta;
  try {
    pasta = pastaProjecaoGastos_();
  } catch (e) {
    return { relatorios: [], total: 0, limite: limite };
  }
  const achados = [];
  const iterador = pasta.getFilesByType(MimeType.PDF);
  while (iterador.hasNext()) {
    const arquivo = iterador.next();
    achados.push({
      nome: arquivo.getName(),
      descricao: arquivo.getDescription() || '',
      geradoEm: arquivo.getDateCreated(),
      url: arquivo.getUrl()
    });
  }
  achados.sort(function (a, b) { return b.geradoEm.getTime() - a.geradoEm.getTime(); });
  const fuso = 'America/Sao_Paulo';
  return {
    total: achados.length,
    limite: limite,
    relatorios: achados.slice(0, limite).map(function (item) {
      return {
        nome: item.nome,
        descricao: item.descricao,
        geradoEm: Utilities.formatDate(item.geradoEm, fuso, 'dd/MM/yyyy HH:mm'),
        url: item.url
      };
    })
  };
}

/**
 * Localiza o arquivo JSON de punições retroativas na pasta raiz. Diferente dos
 * outros, NÃO cria o arquivo se não existir (ele é gerado externamente e
 * subido manualmente ao Drive). Retorna null quando ausente.
 * @return {DriveApp.File|null}
 */
function arquivoRetroativasPunicoes_() {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty(CONFIG.punicoes.chaveArquivoRetroativas);
  if (guardado) {
    try {
      const arquivo = DriveApp.getFileById(guardado);
      if (!arquivo.isTrashed()) return arquivo;
    } catch (e) {}
  }
  const raiz = pastaRaizProjeto_();
  const existentes = raiz.getFilesByName(CONFIG.punicoes.arquivoRetroativas);
  if (!existentes.hasNext()) return null;
  const arquivo = existentes.next();
  propriedades.setProperty(CONFIG.punicoes.chaveArquivoRetroativas, arquivo.getId());
  return arquivo;
}

/**
 * Lê as punições retroativas do JSON e as converte para o formato de registro
 * da tela (mesmas colunas de interpretarPunicoes_). Retorna [] quando ausente.
 * @return {Array<Object>}
 */
function lerPunicoesRetroativas_() {
  try {
    const arquivo = arquivoRetroativasPunicoes_();
    if (!arquivo) return [];
    const dados = JSON.parse(arquivo.getBlob().getDataAsString('UTF-8') || '{}');
    const lista = Array.isArray(dados.punicoes) ? dados.punicoes : [];
    return lista.map(function (p) {
      const partidas = (p.partidas === 0 || p.partidas) ? String(p.partidas) : '-';
      return {
        nota: String(p.nota || ''),
        dataNota: String(p.data_nota || ''),
        competicao: String(p.competicao || ''),
        dataJogo: String(p.data_jogo || ''),
        partida: String(p.partida || ''),
        equipe: String(p.equipe || ''),
        punido: String(p.atleta || ''),
        tipo: String(p.tipo || 'Atleta'),
        camisa: '-',
        artigo: String(p.artigo || ''),
        partidas: partidas,
        tempo: '-',
        decisao: String(p.decisao || ''),
        cartaoVermelho: '-',
        status: 'DEFINIDA',
        // Situação pode ter sido marcada manualmente (ex.: CUMPRIDA); o padrão
        // de uma retroativa sem o campo é "A CUMPRIR".
        situacao: String(p.situacao || 'A CUMPRIR'),
        sumula: '-',
        modo: 'Retroativa',
        retroativa: true
      };
    }).filter(function (r) { return r.nota && r.punido && r.artigo; });
  } catch (e) {
    // Arquivo ausente/corrompido não deve derrubar a tela de punições.
    return [];
  }
}

/**
 * Remove uma punição retroativa do JSON (por nota + punido + artigo).
 * @param {Object} registro
 * @return {boolean} true se removeu algo.
 */
function removerPunicaoRetroativa_(registro) {
  const arquivo = arquivoRetroativasPunicoes_();
  if (!arquivo) return false;
  const dados = JSON.parse(arquivo.getBlob().getDataAsString('UTF-8') || '{}');
  const lista = Array.isArray(dados.punicoes) ? dados.punicoes : [];
  const chaveAlvo = chavePunicao_(registro);
  const restantes = lista.filter(function (p) {
    return chavePunicao_({ nota: p.nota, punido: p.atleta, artigo: p.artigo }) !== chaveAlvo;
  });
  if (restantes.length === lista.length) return false;
  dados.punicoes = restantes;
  arquivo.setContent(JSON.stringify(dados));
  return true;
}

/**
 * Edita uma punição retroativa (só as do JSON). Só admin e diretoria.
 * Localiza pela chave original (nota+punido+artigo) e aplica os novos valores.
 * Como a edição pode mudar a chave, remove a aprovação antiga se a chave mudar.
 * @param {Object} payload  { original: {nota,punido,artigo}, dados: {campos novos} }
 * @return {{sucesso: boolean, mensagem: string}}
 */
function editarPunicaoRetroativa(payload) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || (sessao.usuario.perfil !== 'admin' && sessao.usuario.perfil !== 'diretoria')) {
    throw new Error('Você não tem permissão para editar punições.');
  }

  const original = (payload && payload.original) || {};
  const novos = (payload && payload.dados) || {};
  const atleta = String(novos.atleta || '').trim();
  const equipe = String(novos.equipe || '').trim();
  const artigo = String(novos.artigo || '').trim();
  const nota = String(novos.nota || '').trim();

  if (!atleta || !equipe || !artigo || !nota) {
    throw new Error('Preencha Nota, Atleta, Equipe e Artigo.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const arquivo = arquivoRetroativasPunicoes_();
    if (!arquivo) throw new Error('Arquivo de punições retroativas não encontrado no Drive.');

    const dados = JSON.parse(arquivo.getBlob().getDataAsString('UTF-8') || '{}');
    const lista = Array.isArray(dados.punicoes) ? dados.punicoes : [];
    const chaveOriginal = chavePunicao_(original);

    let indice = -1;
    for (let i = 0; i < lista.length; i++) {
      const p = lista[i];
      if (chavePunicao_({ nota: p.nota, punido: p.atleta, artigo: p.artigo }) === chaveOriginal) {
        indice = i;
        break;
      }
    }
    if (indice === -1) {
      throw new Error('Punição retroativa não encontrada. Recarregue a página.');
    }

    // partidas: inteiro >= 0, ou null quando vazio (ex.: suspensão por tempo/anos).
    let partidas = null;
    const partidasStr = String(novos.partidas === undefined || novos.partidas === null ? '' : novos.partidas).trim();
    if (partidasStr !== '') {
      const n = parseInt(partidasStr, 10);
      if (isNaN(n) || n < 0) throw new Error('Suspensão (partidas) deve ser um número inteiro maior ou igual a zero, ou vazio.');
      partidas = n;
    }

    const atual = lista[indice];
    lista[indice] = Object.assign({}, atual, {
      nota: nota,
      atleta: atleta,
      equipe: equipe,
      tipo: String(novos.tipo || atual.tipo || 'Atleta').trim() || 'Atleta',
      artigo: artigo,
      partidas: partidas,
      competicao: String(novos.competicao || atual.competicao || '').trim(),
      data_jogo: String(novos.data_jogo || atual.data_jogo || '').trim(),
      data_nota: String(novos.data_nota || atual.data_nota || '').trim(),
      partida: String(novos.partida || atual.partida || '').trim(),
      decisao: String(novos.decisao || atual.decisao || '').trim()
    });

    dados.punicoes = lista;
    arquivo.setContent(JSON.stringify(dados));

    // Se a chave mudou (nota/atleta/artigo), a aprovação antiga não vale mais.
    const chaveNova = chavePunicao_({ nota: nota, punido: atleta, artigo: artigo });
    if (chaveNova !== chaveOriginal) {
      const aprovacoes = lerAprovacoesPunicoes_();
      if (aprovacoes[chaveOriginal]) {
        delete aprovacoes[chaveOriginal];
        gravarAprovacoesPunicoes_(aprovacoes);
      }
    }

    return { sucesso: true, mensagem: 'Punição retroativa atualizada com sucesso.' };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Aprova uma punição. Só admin e diretoria. Só punições com status DEFINIDA.
 * Depois de aprovada, a punição passa a contar no histórico do atleta.
 * @param {Object} registro  Objeto da punição (precisa de nota, punido, artigo, status).
 * @return {{sucesso: boolean, chave: string, mensagem: string}}
 */
function aprovarPunicao(registro) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || (sessao.usuario.perfil !== 'admin' && sessao.usuario.perfil !== 'diretoria')) {
    throw new Error('Você não tem permissão para aprovar punições.');
  }

  const chave = chavePunicao_(registro || {});
  if (!chave || chave === '||') {
    throw new Error('Punição inválida: nota, punido ou artigo ausente.');
  }

  if (String(registro.status || '').trim().toUpperCase() !== 'DEFINIDA') {
    throw new Error('Só é possível aprovar punições com status DEFINIDA (pena já decidida).');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const aprovacoes = lerAprovacoesPunicoes_();
    aprovacoes[chave] = {
      aprovadaEm: formatarDataHora_(new Date()),
      aprovadaPor: sessao.email
    };
    gravarAprovacoesPunicoes_(aprovacoes);
    return {
      sucesso: true,
      chave: chave,
      mensagem: 'Punição aprovada. Ela passa a contar no histórico disciplinar do atleta após o próximo recálculo do Banco de Atletas.'
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Desfaz a aprovação de uma punição (reprovar). Só admin e diretoria.
 * @param {Object} registro
 * @return {{sucesso: boolean, chave: string, mensagem: string}}
 */
function reprovarPunicao(registro) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || (sessao.usuario.perfil !== 'admin' && sessao.usuario.perfil !== 'diretoria')) {
    throw new Error('Você não tem permissão para alterar aprovações de punições.');
  }

  const chave = chavePunicao_(registro || {});
  if (!chave || chave === '||') {
    throw new Error('Punição inválida: nota, punido ou artigo ausente.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const aprovacoes = lerAprovacoesPunicoes_();
    if (!aprovacoes[chave]) {
      return { sucesso: true, chave: chave, mensagem: 'Punição já não estava aprovada.' };
    }
    delete aprovacoes[chave];
    gravarAprovacoesPunicoes_(aprovacoes);
    return {
      sucesso: true,
      chave: chave,
      mensagem: 'Aprovação removida. A punição deixa de contar no histórico do atleta após o próximo recálculo.'
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Marca manualmente uma punição como CUMPRIDA. Só admin e diretoria e só quando
 * a situação atual for "A CUMPRIR". Escreve a nova SITUAÇÃO no mesmo lugar que a
 * automação Python lê (coluna SITUAÇÃO do TXT, ou o JSON das retroativas), para
 * que a marcação sobreviva aos recálculos (o Python preserva a SITUAÇÃO por
 * nota+punido+artigo). Não mexe em aprovação nem no histórico disciplinar.
 * @param {Object} registro
 * @return {{sucesso: boolean, mensagem: string}}
 */
function marcarPunicaoCumprida(registro) {
  return definirSituacaoPunicao_(registro, 'CUMPRIDA', 'A CUMPRIR');
}

/**
 * Desfaz a marcação de cumprida, voltando a punição para "A CUMPRIR".
 * Só admin e diretoria e só quando a situação atual for "CUMPRIDA".
 * @param {Object} registro
 * @return {{sucesso: boolean, mensagem: string}}
 */
function reverterPunicaoACumprir(registro) {
  return definirSituacaoPunicao_(registro, 'A CUMPRIR', 'CUMPRIDA');
}

/**
 * Troca a SITUAÇÃO de uma punição, validando a situação de origem esperada.
 * Suporta tanto o controle do Python (TXT) quanto as punições retroativas (JSON).
 * @param {Object} registro        Punição alvo (nota, punido, artigo, retroativa).
 * @param {string} novaSituacao    Valor a gravar (ex.: 'CUMPRIDA' | 'A CUMPRIR').
 * @param {string} situacaoEsperada Situação atual exigida (ex.: 'A CUMPRIR').
 * @return {{sucesso: boolean, mensagem: string}}
 */
function definirSituacaoPunicao_(registro, novaSituacao, situacaoEsperada) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || (sessao.usuario.perfil !== 'admin' && sessao.usuario.perfil !== 'diretoria')) {
    throw new Error('Você não tem permissão para alterar a situação de punições.');
  }

  const alvo = registro || {};
  const chaveAlvo = chavePunicao_(alvo);
  if (!chaveAlvo || chaveAlvo === '||') {
    throw new Error('Punição inválida: nota, punido ou artigo ausente.');
  }

  const esperadoNorm = normalizarSituacaoPunicao_(situacaoEsperada);
  const novoNorm = normalizarSituacaoPunicao_(novaSituacao);

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    // Punição retroativa (JSON): grava a situação no próprio registro do JSON.
    if (alvo.retroativa) {
      const arquivo = arquivoRetroativasPunicoes_();
      if (!arquivo) throw new Error('Arquivo de punições retroativas não encontrado no Drive.');
      const dados = JSON.parse(arquivo.getBlob().getDataAsString('UTF-8') || '{}');
      const lista = Array.isArray(dados.punicoes) ? dados.punicoes : [];
      let indice = -1;
      for (let i = 0; i < lista.length; i++) {
        const p = lista[i];
        if (chavePunicao_({ nota: p.nota, punido: p.atleta, artigo: p.artigo }) === chaveAlvo) {
          indice = i;
          break;
        }
      }
      if (indice === -1) {
        throw new Error('Punição retroativa não encontrada. Recarregue a página.');
      }
      // Situação ausente no JSON legado equivale a "A CUMPRIR" (padrão de leitura).
      const atualNorm = normalizarSituacaoPunicao_(lista[indice].situacao || 'A CUMPRIR');
      if (atualNorm !== esperadoNorm) {
        throw new Error('A situação mudou desde a última atualização. Recarregue a página.');
      }
      lista[indice].situacao = novaSituacao;
      dados.punicoes = lista;
      arquivo.setContent(JSON.stringify(dados));
      return {
        sucesso: true,
        mensagem: 'Situação atualizada para "' + novaSituacao + '".'
      };
    }

    // Controle do Python (TXT): altera a célula SITUAÇÃO da linha correspondente.
    // O TXT é uma tabela alinhada (" | " entre colunas, cada coluna com largura
    // fixa). Para não quebrar o alinhamento, troca-se a célula preservando a
    // largura do segmento original (a automação Python realinha tudo no próximo
    // recálculo de qualquer forma).
    const arquivo = arquivoPunicoes_();
    const conteudo = arquivo.getBlob().getDataAsString('UTF-8');
    const linhas = conteudo.split(/\r?\n/);
    const iSituacao = PUNICOES_COLUNAS.indexOf('situacao');

    let alterou = false;
    const novasLinhas = linhas.map(function (linha) {
      const brutos = linha.split('|');
      const celulas = brutos.map(function (c) { return c.trim(); });
      const ehDado = celulas.length === PUNICOES_COLUNAS.length && celulas[0] && celulas[0].indexOf('NOTA') !== 0;
      if (!ehDado) return linha;

      const reg = {};
      PUNICOES_COLUNAS.forEach(function (campo, i) { reg[campo] = celulas[i]; });
      if (chavePunicao_(reg) !== chaveAlvo) return linha;

      const atualNorm = normalizarSituacaoPunicao_(celulas[iSituacao]);
      if (atualNorm !== esperadoNorm) {
        throw new Error('A situação mudou desde a última atualização. Recarregue a página.');
      }

      // Preserva o espaçamento do segmento original (largura da coluna).
      const segmentoOriginal = brutos[iSituacao];
      const larguraAlvo = segmentoOriginal.replace(/^ /, '').replace(/ $/, '').length;
      let novoSegmento = novaSituacao;
      while (novoSegmento.length < larguraAlvo) novoSegmento += ' ';
      // Recompõe o segmento mantendo o espaço de abertura/fechamento do original.
      const temEspacoInicio = /^ /.test(segmentoOriginal);
      const temEspacoFim = / $/.test(segmentoOriginal);
      brutos[iSituacao] = (temEspacoInicio ? ' ' : '') + novoSegmento + (temEspacoFim ? ' ' : '');
      alterou = true;
      // Mantém o rstrip que a automação aplica (sem espaços sobrando no fim).
      return brutos.join('|').replace(/\s+$/, '');
    });

    if (!alterou) {
      throw new Error('Punição não encontrada no arquivo de controle (nota "' + String(alvo.nota || '') + '").');
    }

    arquivo.setContent(novasLinhas.join('\n'));
    return {
      sucesso: true,
      mensagem: 'Situação atualizada para "' + novaSituacao + '".'
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Normaliza uma situação para comparação tolerante (sem acento, caixa alta,
 * espaços colapsados). Ex.: "a  cumprir" e "A CUMPRIR" viram o mesmo valor.
 * @param {string} valor
 * @return {string}
 */
function normalizarSituacaoPunicao_(valor) {
  return String(valor === null || valor === undefined ? '' : valor)
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();
}

/**
 * Exclui uma punição do arquivo de controle pelo número da nota + punido + artigo.
 * SOMENTE admin. Usado para remover punições de teste.
 * O arquivo TXT é relido, a(s) linha(s) correspondente(s) removida(s) e o arquivo regravado.
 * Atenção: ao rodar a automação Python novamente, punições de notas ainda
 * existentes serão recriadas. Também remove a aprovação associada, se houver.
 * @param {Object} registro  Punição a excluir (nota, punido, artigo).
 * @return {{sucesso: boolean, mensagem: string}}
 */
function removerPunicao(registro) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || sessao.usuario.perfil !== 'admin') {
    throw new Error('Apenas administradores podem excluir punições.');
  }

  const alvo = registro || {};
  const notaAlvo = String(alvo.nota || '').trim();
  if (!notaAlvo) {
    throw new Error('Número da nota não informado.');
  }
  const chaveAlvo = chavePunicao_(alvo);

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    // Punição retroativa (vinda do JSON) é removida do próprio JSON.
    if (alvo.retroativa) {
      const removida = removerPunicaoRetroativa_(alvo);
      if (!removida) {
        throw new Error('Punição retroativa não encontrada (nota "' + notaAlvo + '").');
      }
      const aprovacoesR = lerAprovacoesPunicoes_();
      if (aprovacoesR[chaveAlvo]) {
        delete aprovacoesR[chaveAlvo];
        gravarAprovacoesPunicoes_(aprovacoesR);
      }
      return { sucesso: true, mensagem: 'Punição retroativa excluída com sucesso.' };
    }

    const arquivo = arquivoPunicoes_();
    const conteudo = arquivo.getBlob().getDataAsString('UTF-8');
    const linhas = conteudo.split(/\r?\n/);

    const cabecalho = [];
    const corpo = [];
    let cabecalhoFechado = false;

    linhas.forEach(function (linha) {
      const celulas = linha.split('|').map(function (c) { return c.trim(); });
      const ehDado = celulas.length === PUNICOES_COLUNAS.length && celulas[0] && celulas[0].indexOf('NOTA') !== 0;
      if (!cabecalhoFechado && !ehDado) {
        cabecalho.push(linha);
      } else {
        cabecalhoFechado = true;
        if (ehDado) {
          const reg = {};
          PUNICOES_COLUNAS.forEach(function (campo, i) { reg[campo] = celulas[i]; });
          corpo.push({ linha: linha, chave: chavePunicao_(reg), ehDado: true });
        } else {
          corpo.push({ linha: linha, chave: null, ehDado: false });
        }
      }
    });

    const totalDadosAntes = corpo.filter(function (c) { return c.ehDado; }).length;
    const corpoFiltrado = corpo.filter(function (c) {
      return !c.ehDado || c.chave !== chaveAlvo;
    });
    const totalDadosDepois = corpoFiltrado.filter(function (c) { return c.ehDado; }).length;

    if (totalDadosDepois === totalDadosAntes) {
      throw new Error('Punição não encontrada no arquivo de controle (nota "' + notaAlvo + '").');
    }

    // Atualiza a contagem na linha "Atualizado em ... N registro(s)".
    const cabecalhoAtualizado = cabecalho.map(function (linha) {
      if (linha.indexOf('Atualizado em') === -1) return linha;
      return linha.replace(/\d+\s*registro\(s\)/, totalDadosDepois + ' registro(s)');
    });

    const novoConteudo = cabecalhoAtualizado
      .concat(corpoFiltrado.map(function (c) { return c.linha; }))
      .join('\n');

    arquivo.setContent(novoConteudo);

    // Remove também a aprovação associada, se existir.
    const aprovacoes = lerAprovacoesPunicoes_();
    if (aprovacoes[chaveAlvo]) {
      delete aprovacoes[chaveAlvo];
      gravarAprovacoesPunicoes_(aprovacoes);
    }

    return {
      sucesso: true,
      mensagem: 'Punição excluída com sucesso. Atenção: ao rodar a automação Python novamente, '
        + 'punições de notas ainda existentes serão recriadas.'
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Localiza o arquivo de controle no Drive. O id encontrado fica guardado
 * nas propriedades do script para evitar nova busca a cada abertura.
 * @return {DriveApp.File}
 */
function arquivoPunicoes_() {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty(CONFIG.punicoes.chaveArquivo);

  if (guardado) {
    try {
      const arquivo = DriveApp.getFileById(guardado);

      if (!arquivo.isTrashed()) {
        return arquivo;
      }
    } catch (e) {
      // Arquivo removido, renomeado ou sem acesso: procura de novo.
    }
  }

  const pastas = pastaPunicoes_().getFilesByName(CONFIG.punicoes.arquivo);

  if (!pastas.hasNext()) {
    throw new Error('O arquivo "' + CONFIG.punicoes.arquivo + '" ainda não está na pasta "'
      + CONFIG.punicoes.subpasta + '" do Drive. Ele é publicado pela automacao a cada nova punição.');
  }

  const arquivo = pastas.next();
  propriedades.setProperty(CONFIG.punicoes.chaveArquivo, arquivo.getId());

  return arquivo;
}

/**
 * Subpasta do Drive onde a automacao publica o controle.
 * @return {DriveApp.Folder}
 */
function pastaPunicoes_() {
  let raiz;

  try {
    raiz = DriveApp.getFolderById(CONFIG.punicoes.pastaSumulasId);
  } catch (e) {
    // A mensagem original entra no texto porque distingue os dois casos comuns:
    // falta de acesso a pasta e falta de autorizacao do servico Drive.
    throw new Error('Não foi possível abrir a pasta das súmulas no Drive (id '
      + CONFIG.punicoes.pastaSumulasId + '). Verifique se o seu e-mail tem acesso a ela. '
      + 'Detalhe: ' + (e && e.message ? e.message : e));
  }

  const pastas = raiz.getFoldersByName(CONFIG.punicoes.subpasta);

  if (!pastas.hasNext()) {
    throw new Error('A pasta "' + CONFIG.punicoes.subpasta + '" não foi encontrada dentro de "'
      + raiz.getName() + '".');
  }

  return pastas.next();
}

/**
 * Transforma a tabela separada por "|" do arquivo em objetos.
 * @param {string} conteudo
 * @return {Array<Object>}
 */
function interpretarPunicoes_(conteudo) {
  return String(conteudo || '').split(/\r?\n/).map(function (linha) {
    return linha.split('|').map(function (celula) {
      return celula.trim();
    });
  }).filter(function (celulas) {
    // Cabecalho, linha de tracos e textos de apoio nao tem o numero exato de colunas.
    return celulas.length === PUNICOES_COLUNAS.length && celulas[0] && celulas[0].indexOf('NOTA') !== 0;
  }).map(function (celulas) {
    const registro = {};

    PUNICOES_COLUNAS.forEach(function (campo, i) {
      registro[campo] = celulas[i];
    });

    return registro;
  });
}

/**
 * Extrai do cabecalho do arquivo a data da ultima atualizacao.
 * @param {string} conteudo
 * @return {string}
 */
function linhaAtualizacao_(conteudo) {
  const achado = String(conteudo || '').match(/Atualizado em ([^\n·]+)/);

  return achado ? achado[1].trim() : '';
}

/**
 * Diz se um modulo esta liberado para o perfil informado.
 * @param {string} id
 * @param {string} perfil
 * @return {boolean}
 */
function moduloLiberado_(id, perfil) {
  const permitidos = obterPermissoes_()[perfil] || [];
  return permitidos.indexOf(id) !== -1;
}

function limparEspacos_(valor) {
  return String(valor === null || valor === undefined ? '' : valor)
    .replace(new RegExp('\\s+', 'g'), ' ')
    .trim();
}

/******************************************************
 * GESTAO DO CAMPEONATO
 ******************************************************/

function sessaoCampeonato_() {
  const sessao = identificarUsuario_();

  if (!sessao.autorizado || (sessao.usuario.perfil !== 'admin' && sessao.usuario.perfil !== 'diretoria')) {
    throw new Error('Você não tem permissão para gerenciar campeonatos.');
  }

  return sessao;
}

function dataIsoValida_(valor) {
  const texto = String(valor || '').trim();

  if (!texto) {
    return '';
  }

  const partes = texto.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (!partes) {
    return '';
  }

  const data = new Date(Number(partes[1]), Number(partes[2]) - 1, Number(partes[3]));

  if (data.getFullYear() !== Number(partes[1]) || data.getMonth() !== Number(partes[2]) - 1 || data.getDate() !== Number(partes[3])) {
    return '';
  }

  return texto;
}

function campeonatos_(recursos) {
  const lista = lerListaCadastroDrive_(CAMPEONATOS_ARQUIVO, CAMPEONATOS_CHAVE, recursos, 'campeonatos');

  return lista.map(function (item) {
    return normalizarCampeonato_(item, true);
  }).filter(function (item) {
    return Boolean(item.id && item.nome);
  });
}

function lerListaCadastroDrive_(nomeArquivo, chaveLegada, recursos, categoria) {
  const arquivo = localizarArquivoCadastro_(nomeArquivo, recursos, categoria).arquivo;
  const bruto = arquivo
    ? medirEtapaCadastro_(recursos, categoria, 'drive_ler', function () {
      return arquivo.getBlob().getDataAsString('UTF-8');
    })
    : medirEtapaCadastro_(recursos, categoria, 'legado_ler', function () {
      return PropertiesService.getScriptProperties().getProperty(chaveLegada);
    });

  if (!arquivo && bruto === null) {
    return [];
  }

  if (!String(bruto || '').trim()) {
    throw new Error('O cadastro ' + nomeArquivo + ' está vazio. Restaure os dados antes de continuar.');
  }

  let lista;
  try {
    lista = medirEtapaCadastro_(recursos, categoria, 'json_parse', function () { return JSON.parse(bruto); });
  } catch (e) {
    throw new Error('O cadastro ' + nomeArquivo + ' contém JSON inválido. Restaure os dados antes de continuar.');
  }

  if (!Array.isArray(lista)) {
    throw new Error('O cadastro ' + nomeArquivo + ' está inválido: o conteúdo deve ser uma lista.');
  }

  registrarTamanhoCadastro_(recursos, categoria, 'leitura', arquivo ? 'drive' : 'legado', bruto, lista);
  return lista;
}

function normalizarCampeonato_(dados, preservaMetadados) {
  const bruto = dados || {};
  const id = String(bruto.id || '').trim() || Utilities.getUuid();
  const nome = limparEspacos_(bruto.nome);
  const temporada = limparEspacos_(bruto.temporada);
  const modalidade = CAMPEONATOS_MODALIDADES.indexOf(String(bruto.modalidade || '').trim()) !== -1
    ? String(bruto.modalidade || '').trim()
    : CAMPEONATOS_MODALIDADES[0];
  const status = CAMPEONATOS_STATUS.indexOf(String(bruto.status || '').trim()) !== -1
    ? String(bruto.status || '').trim()
    : CAMPEONATOS_STATUS[0];
  const visibilidade = CAMPEONATOS_VISIBILIDADES.indexOf(String(bruto.visibilidade || '').trim()) !== -1
    ? String(bruto.visibilidade || '').trim()
    : CAMPEONATOS_VISIBILIDADES[0];

  const registro = {
    id: id,
    nome: nome,
    temporada: temporada,
    modalidade: modalidade,
    status: status,
    descricao: String(bruto.descricao || '').trim(),
    responsavel: String(bruto.responsavel || '').trim(),
    visibilidade: visibilidade,
    dataInicio: dataIsoValida_(bruto.dataInicio),
    dataFim: dataIsoValida_(bruto.dataFim),
    escudo: String(bruto.escudo || '').trim(),
    criadoEm: preservaMetadados ? String(bruto.criadoEm || '') : '',
    criadoPor: preservaMetadados ? String(bruto.criadoPor || '') : '',
    atualizadoEm: preservaMetadados ? String(bruto.atualizadoEm || '') : '',
    atualizadoPor: preservaMetadados ? String(bruto.atualizadoPor || '') : '',
    revisao: preservaMetadados ? String(bruto.revisao || '') : ''
  };

  if (Object.prototype.hasOwnProperty.call(bruto, 'estrutura')) {
    registro.estrutura = validarEstruturaCampeonato_(bruto.estrutura, id);
  }

  return registro;
}

function gravarCampeonatos_(lista) {
  gravarListaCadastroDrive_(CAMPEONATOS_ARQUIVO, CAMPEONATOS_CHAVE, lista);
}

function gravarListaCadastroDrive_(nomeArquivo, chaveLegada, lista, recursos, categoria) {
  marcarSnapshotsEsportivosPendentes_();
  const localizado = localizarArquivoCadastro_(nomeArquivo, recursos, categoria);
  const conteudo = medirEtapaCadastro_(recursos, categoria, 'json_serializar', function () { return JSON.stringify(lista); });
  const indice = iniciarMutacaoIndiceValidacao_(nomeArquivo, recursos);
  const alvoHistorico = alvoArquivoIndiceValidacao_(nomeArquivo);
  if (alvoHistorico && alvoHistorico.tipo !== 'tabela') {
    // Persist the reconciliation marker before changing the roster; retries are safe
    // because the worker rebuilds this championship's history from its current sources.
    marcarHistoricoElencoPendente_(alvoHistorico.id);
  }

  // As chamadas de gravação já são protegidas pelo lock de salvar/remover.
  const arquivo = localizado.arquivo;
  if (arquivo) {
    medirEtapaCadastro_(recursos, categoria, 'drive_setContent', function () { arquivo.setContent(conteudo); });
  } else {
    medirEtapaCadastro_(recursos, categoria, 'drive_criar', function () {
      criarArquivoCadastro_(localizado, nomeArquivo, conteudo);
    });
  }

  // Só remove o armazenamento legado depois de persistir no Drive com sucesso.
  PropertiesService.getScriptProperties().deleteProperty(chaveLegada);
  registrarTamanhoCadastro_(recursos, categoria, 'gravacao', 'drive', conteudo, lista);
  concluirMutacaoIndiceValidacao_(indice, lista, conteudo, recursos);
}

function arquivoCadastroPessoasCampeonato_(campeonatoId, tipo) {
  const id = String(campeonatoId || '').trim();
  if (!id) {
    throw new Error('Informe um campeonato válido para acessar o cadastro.');
  }
  return 'AEUV - Campeonato - ' + encodeURIComponent(id) + ' - ' + tipo + '.json';
}

// Production remains legacy; active-gate integration is exercised only in VM fixtures.
const ELENCOS_PARTICOES_MANIFESTO = 'manifesto.json';
const ELENCOS_PARTICIONADOS_CUTOVER_ATIVO = false;

function elencosParticionadosCutoverAtivo_() {
  return ELENCOS_PARTICIONADOS_CUTOVER_ATIVO;
}

function chaveRemocaoElencosParticionados_(campeonatoId) {
  return 'ELENCOS_PARTICOES_REMOVIDO_V1_' + digestIndiceValidacao_(campeonatoId);
}

function identidadeElencoParticionado_(id) {
  if (typeof id !== 'string' || !id.trim() || id !== id.trim()) {
    throw new Error('Informe uma identidade permanente valida para o elenco.');
  }
  return encodeURIComponent(id);
}

function nomePastaElencosParticionados_(campeonatoId) {
  return 'AEUV - Elencos - ' + identidadeElencoParticionado_(campeonatoId);
}

function nomeArquivoParticaoElenco_(equipeId, tipo, revisao) {
  if (tipo !== 'atletas' && tipo !== 'comissao') throw new Error('Categoria de elenco invalida.');
  return (tipo === 'atletas' ? 'Atletas' : 'Comissao Tecnica') + ' - '
    + identidadeElencoParticionado_(equipeId) + ' - '
    + identidadeElencoParticionado_(revisao) + '.json';
}

function itemUnicoElencoParticionado_(iterador) {
  if (!iterador.hasNext()) return null;
  const item = iterador.next();
  if (iterador.hasNext()) throw new Error('Fonte de elenco duplicada no Drive. Resolva a duplicidade antes de continuar.');
  return item;
}

function pastaElencosParticionados_(campeonatoId, criar) {
  const raiz = pastaRaizProjeto_();
  const nome = nomePastaElencosParticionados_(campeonatoId);
  const pasta = itemUnicoElencoParticionado_(raiz.getFoldersByName(nome));
  if (pasta || !criar) return pasta;
  exigirLockElencoParticionado_();
  return raiz.createFolder(nome);
}

function exigirLockElencoParticionado_() {
  if (!LockService.getScriptLock().hasLock()) {
    throw new Error('A gravacao das particoes exige o ScriptLock da operacao.');
  }
}

function interpretarJsonElencoParticionado_(texto) {
  try { return JSON.parse(texto); }
  catch (e) { throw new Error('Fonte de elenco particionado contem JSON invalido. Restaure os dados antes de continuar.'); }
}

function validarParticipacoesManifestoElenco_(manifesto) {
  if (manifesto.participacoes === undefined) return;
  const ids = new Set();
  if (!Array.isArray(manifesto.participacoes)) throw new Error('Participacoes do manifesto invalidas.');
  manifesto.participacoes.forEach(function (item) {
    if (!item || typeof item.equipeId !== 'string' || !item.equipeId.trim()
        || typeof item.equipeNome !== 'string' || !item.equipeNome.trim()
        || typeof item.campeonatoNome !== 'string' || ids.has(item.equipeId)) {
      throw new Error('Participacao do manifesto invalida.');
    }
    identidadeElencoParticionado_(item.equipeId);
    ids.add(item.equipeId);
  });
}

function lerEstadoElencosParticionados_(campeonatoId) {
  const pasta = pastaElencosParticionados_(campeonatoId, false);
  const arquivo = pasta && itemUnicoElencoParticionado_(pasta.getFilesByName(ELENCOS_PARTICOES_MANIFESTO));
  const texto = arquivo ? arquivo.getBlob().getDataAsString('UTF-8') : null;
  const manifesto = texto === null ? {
    schema: 'aeuv.elencos.particoes', versao: 1, campeonatoId: campeonatoId, revisao: '', particoes: []
  } : interpretarJsonElencoParticionado_(texto);
  if (texto !== null && (!manifesto || manifesto.schema !== 'aeuv.elencos.particoes' || manifesto.versao !== 1
      || manifesto.campeonatoId !== campeonatoId || typeof manifesto.revisao !== 'string'
      || !manifesto.revisao || !Array.isArray(manifesto.particoes))) {
    throw new Error('Manifesto de elenco particionado invalido.');
  }
  const chaves = new Set();
  validarParticipacoesManifestoElenco_(manifesto);
  manifesto.particoes.forEach(function (particao) {
    if (!particao || particao.arquivo !== nomeArquivoParticaoElenco_(
      particao.equipeId, particao.tipo, particao.revisao)) {
      throw new Error('Referencia de particao de elenco invalida.');
    }
    const chave = JSON.stringify([particao.tipo, particao.equipeId]);
    if (chaves.has(chave)) throw new Error('Particao de elenco repetida no manifesto.');
    chaves.add(chave);
  });
  return { pasta: pasta, arquivo: arquivo, texto: texto, manifesto: manifesto };
}

function validarRegistrosParticaoElenco_(registros) {
  if (!Array.isArray(registros)) throw new Error('A particao de elenco deve conter uma lista.');
  const ids = new Set();
  registros.forEach(function (registro) {
    if (!registro || typeof registro !== 'object' || Array.isArray(registro)
        || typeof registro.id !== 'string' || !registro.id.trim() || registro.id !== registro.id.trim()
        || typeof registro.nome !== 'string' || !registro.nome.trim()) {
      throw new Error('Registro de elenco particionado invalido. Restaure os dados antes de continuar.');
    }
    if (ids.has(registro.id)) throw new Error('Identificador repetido na particao de elenco.');
    ids.add(registro.id);
  });
}

function lerConteudoParticaoElenco_(estado, particao) {
  const arquivo = itemUnicoElencoParticionado_(estado.pasta.getFilesByName(particao.arquivo));
  if (!arquivo) throw new Error('Particao publicada de elenco nao encontrada. Restaure os dados antes de continuar.');
  const texto = arquivo.getBlob().getDataAsString('UTF-8');
  const registros = interpretarJsonElencoParticionado_(texto);
  validarRegistrosParticaoElenco_(registros);
  return { texto: texto, registros: registros };
}

function equipePermanenteElencoParticionado_(equipeId, equipes) {
  const encontrados = (equipes || lerRegistroEquipes_()).filter(function (item) {
    return item && item.id === equipeId;
  });
  if (encontrados.length !== 1 || typeof encontrados[0].nome !== 'string' || !encontrados[0].nome.trim()) {
    throw new Error('Mapeamento de equipe permanente ausente ou ambiguo. Corrija o registro global antes de continuar.');
  }
  return encontrados[0];
}

function equipePorNomeElencoParticionado_(nome, equipes) {
  const registro = equipes || lerRegistroEquipes_();
  const chave = chaveEquipe_(nome);
  const encontrados = registro.filter(function (item) {
    return item && chave && chaveEquipe_(item.nome) === chave;
  });
  if (encontrados.length !== 1) {
    throw new Error('Mapeamento do nome da equipe ausente ou ambiguo. Corrija o registro global antes de continuar.');
  }
  identidadeElencoParticionado_(encontrados[0].id);
  return equipePermanenteElencoParticionado_(encontrados[0].id, registro);
}

function registrosCanonicosElencoParticionado_(registros, equipeId, equipes) {
  validarRegistrosParticaoElenco_(registros);
  const equipe = equipePermanenteElencoParticionado_(equipeId, equipes);
  return registros.map(function (registro) {
    return Object.assign({}, registro, { timeVinculado: equipe.nome });
  });
}

function lerParticaoElenco_(campeonatoId, equipeId, tipo, estado) {
  nomeArquivoParticaoElenco_(equipeId, tipo, 'validacao');
  const atual = estado || lerEstadoElencosParticionados_(campeonatoId);
  if (atual.manifesto.campeonatoId !== campeonatoId) throw new Error('Estado de outro campeonato.');
  const particao = atual.manifesto.particoes.find(function (item) {
    return item.equipeId === equipeId && item.tipo === tipo;
  });
  return particao ? registrosCanonicosElencoParticionado_(
    lerConteudoParticaoElenco_(atual, particao).registros, equipeId) : [];
}

function lerElencoParticionado_(campeonatoId, tipo) {
  if (tipo !== 'atletas' && tipo !== 'comissao') throw new Error('Categoria de elenco invalida.');
  const estado = lerEstadoElencosParticionados_(campeonatoId);
  const equipes = lerRegistroEquipes_(), ids = new Set();
  return estado.manifesto.particoes.filter(function (item) { return item.tipo === tipo; })
    .reduce(function (lista, particao) {
      const registros = registrosCanonicosElencoParticionado_(
        lerConteudoParticaoElenco_(estado, particao).registros, particao.equipeId, equipes);
      registros.forEach(function (registro) {
        if (ids.has(registro.id)) throw new Error('Identificador repetido entre particoes de elenco.');
        ids.add(registro.id);
      });
      return lista.concat(registros);
    }, []);
}

// Gated RPC write adapter. It resolves every
// timeVinculado to exactly one permanent team and never silently drops rows.
function prepararParticoesElencoPorNome_(registros, equipes) {
  validarRegistrosParticaoElenco_(registros);
  const registroEquipes = equipes || lerRegistroEquipes_(), porEquipe = new Map();
  registros.forEach(function (registro) {
    if (typeof registro.timeVinculado !== 'string' || !registro.timeVinculado.trim()) {
      throw new Error('Registro sem timeVinculado. Corrija o cadastro antes de continuar.');
    }
    const mapeada = equipePorNomeElencoParticionado_(registro.timeVinculado, registroEquipes);
    const equipe = equipePermanenteElencoParticionado_(mapeada.id, registroEquipes);
    if (!porEquipe.has(equipe.id)) porEquipe.set(equipe.id, []);
    porEquipe.get(equipe.id).push(Object.assign({}, registro, { timeVinculado: equipe.nome }));
  });
  return Array.from(porEquipe.keys()).map(function (equipeId) {
    return { equipeId: equipeId, registros: porEquipe.get(equipeId) };
  });
}

// ID-keyed read adapter for consumers that must not infer storage identity
// from labels. Resolving the canonical label back to an ID also rejects
// ambiguous names rather than returning a partial roster.
function lerElencoParticionadoPorEquipe_(campeonatoId, tipo, estadoPreparado, fontesPreparadas) {
  if (tipo !== 'atletas' && tipo !== 'comissao') throw new Error('Categoria de elenco invalida.');
  const estado = estadoPreparado || lerEstadoElencosParticionados_(campeonatoId);
  if (estado.manifesto.campeonatoId !== campeonatoId) throw new Error('Estado de outro campeonato.');
  const equipes = lerRegistroEquipes_(), ids = new Set();
  return estado.manifesto.particoes.filter(function (item) { return item.tipo === tipo; })
    .map(function (particao) {
      const equipe = equipePermanenteElencoParticionado_(particao.equipeId, equipes);
      const fontePreparada = fontesPreparadas && fontesPreparadas.find(function (fonte) {
        return fonte.particao.arquivo === particao.arquivo;
      });
      if (fontesPreparadas && !fontePreparada) {
        throw new Error('Snapshot de elenco incompleto. Recarregue antes de continuar.');
      }
      const registros = registrosCanonicosElencoParticionado_(
        fontePreparada ? fontePreparada.registros
          : lerConteudoParticaoElenco_(estado, particao).registros, particao.equipeId, equipes);
      registros.forEach(function (registro) {
        if (ids.has(registro.id)) throw new Error('Identificador repetido entre particoes de elenco.');
        ids.add(registro.id);
        const mapeada = equipePorNomeElencoParticionado_(registro.timeVinculado, equipes);
        if (mapeada.id !== equipe.id) {
          throw new Error('Nome da equipe nao corresponde a identidade permanente da particao.');
        }
      });
      return { equipeId: equipe.id, registros: registros };
    });
}

// Live fingerprint, deliberately not based on legacy metadata or cached IDs.
// External edits of a published partition also change this fingerprint.
function fontesEstadoElencoParticionado_(estado) {
  const equipes = lerRegistroEquipes_(), ids = new Set();
  return estado.manifesto.particoes.map(function (particao) {
    const conteudo = lerConteudoParticaoElenco_(estado, particao);
    const equipe = equipePermanenteElencoParticionado_(particao.equipeId, equipes);
    conteudo.registros.forEach(function (registro) {
      const chave = JSON.stringify([particao.tipo, registro.id]);
      if (ids.has(chave)) throw new Error('Identificador repetido entre particoes de elenco.');
      ids.add(chave);
    });
    return { particao: particao, texto: conteudo.texto, registros: conteudo.registros, equipeNome: equipe.nome };
  });
}

function metadadosFonteElencoParticionado_(estado, arquivo, nome, pastaEsperada) {
  if (typeof Drive === 'undefined' || !Drive.Files || typeof Drive.Files.get !== 'function') {
    throw new Error('Ative o servico avancado Drive v3 para validar as fontes particionadas.');
  }
  const id = arquivo.getId();
  const meta = Drive.Files.get(id, {
    fields: 'id,name,trashed,parents,version,md5Checksum', supportsAllDrives: true
  });
  return validarMetadadosFonteElencoParticionado_(meta, nome, pastaEsperada, id);
}

function validarMetadadosFonteElencoParticionado_(meta, nome, pastaEsperada, idEsperado) {
  if (!meta || !meta.id || (idEsperado !== undefined && String(meta.id) !== String(idEsperado))
      || meta.name !== nome || meta.trashed
      || !Array.isArray(meta.parents) || meta.parents.indexOf(pastaEsperada) === -1
      || !meta.version || !/^[a-f0-9]{32}$/i.test(meta.md5Checksum || '')) {
    throw new Error('Fonte particionada ausente, movida ou sem versao verificavel. Restaure os dados antes de continuar.');
  }
  return [String(meta.id), String(meta.version), String(meta.md5Checksum).toLowerCase()];
}

function literalConsultaDriveElenco_(valor) {
  return "'" + String(valor).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
}

function listarMetadadosCheckpointElenco_(estado) {
  if (typeof Drive === 'undefined' || !Drive.Files || typeof Drive.Files.list !== 'function') {
    throw new Error('Ative o servico avancado Drive v3 Files.list para validar as fontes particionadas.');
  }
  const pastaId = estado.pasta.getId(), encontrados = new Map();
  const nomes = [ELENCOS_PARTICOES_MANIFESTO].concat(estado.manifesto.particoes.map(function (item) {
    return item.arquivo;
  }));
  const filtro = literalConsultaDriveElenco_(pastaId) + ' in parents and trashed = false and (';
  const lotes = [], limite = 7000;
  let termos = [], tamanho = filtro.length + 1;
  nomes.forEach(function (nome) {
    const termo = 'name = ' + literalConsultaDriveElenco_(nome);
    if (filtro.length + termo.length + 1 > limite) {
      throw new Error('Nome de fonte particionada excede o limite seguro da consulta Drive.');
    }
    if (termos.length && (termos.length >= 100 || tamanho + 4 + termo.length > limite)) {
      lotes.push(filtro + termos.join(' or ') + ')');
      termos = [];
      tamanho = filtro.length + 1;
    }
    tamanho += (termos.length ? 4 : 0) + termo.length;
    termos.push(termo);
  });
  if (termos.length) lotes.push(filtro + termos.join(' or ') + ')');
  const esperados = new Set(nomes);
  lotes.forEach(function (q) {
    let token;
    const tokens = new Set();
    do {
      const opcoes = { q: q, pageSize: 1000,
        fields: 'nextPageToken,incompleteSearch,files(id,name,trashed,parents,version,md5Checksum)',
        supportsAllDrives: true, includeItemsFromAllDrives: true };
      if (token) opcoes.pageToken = token;
      const pagina = Drive.Files.list(opcoes);
      // Drive can omit false/default fields; true or malformed values cannot prove completeness.
      if (!pagina || (pagina.incompleteSearch !== undefined && pagina.incompleteSearch !== false)
          || (pagina.files !== undefined && !Array.isArray(pagina.files))) {
        throw new Error('Consulta de fontes particionadas incompleta. Recarregue antes de continuar.');
      }
      (pagina.files || []).forEach(function (meta) {
        if (!meta || !esperados.has(meta.name)) {
          throw new Error('Consulta Drive retornou uma fonte particionada inesperada.');
        }
        validarMetadadosFonteElencoParticionado_(meta, meta.name, pastaId);
        if (encontrados.has(meta.name)) {
          throw new Error('Fonte de elenco duplicada no Drive. Resolva a duplicidade antes de continuar.');
        }
        encontrados.set(meta.name, meta);
      });
      token = pagina.nextPageToken;
      if (token !== undefined && token !== '' && (typeof token !== 'string' || tokens.has(token))) {
        throw new Error('Paginacao de fontes particionadas invalida. Recarregue antes de continuar.');
      }
      if (token) tokens.add(token);
    } while (token);
  });
  return encontrados;
}

function fontesMetadadosElencoParticionado_(estado, equipes, metadados) {
  if (!estado.pasta) {
    if (estado.manifesto.particoes.length) throw new Error('Pasta de particoes ausente.');
    return [];
  }
  const registroEquipes = equipes || lerRegistroEquipes_();
  const fontes = metadados || listarMetadadosCheckpointElenco_(estado);
  return estado.manifesto.particoes.map(function (particao) {
    const meta = fontes.get(particao.arquivo);
    if (!meta) throw new Error('Particao publicada de elenco nao encontrada. Restaure os dados antes de continuar.');
    const equipe = equipePermanenteElencoParticionado_(particao.equipeId, registroEquipes);
    return [particao.tipo, particao.equipeId, particao.arquivo, equipe.nome,
      validarMetadadosFonteElencoParticionado_(meta, particao.arquivo, estado.pasta.getId())];
  });
}

// Explicit checkpoint bundle: never stored in Properties/CacheService or reused
// across a write. Each boundary resolves names and validates all Drive metadata.
function checkpointElencoParticionado_(campeonatoId, equipes, estadoPreparado) {
  const estado = estadoPreparado || lerEstadoElencosParticionados_(campeonatoId);
  const metadados = estado.pasta ? listarMetadadosCheckpointElenco_(estado) : new Map();
  const fontes = fontesMetadadosElencoParticionado_(estado, equipes, metadados);
  const manifesto = estado.arquivo
    ? validarMetadadosFonteElencoParticionado_(metadados.get(ELENCOS_PARTICOES_MANIFESTO),
      ELENCOS_PARTICOES_MANIFESTO, estado.pasta.getId(), estado.arquivo.getId())
    : null;
  if ((!estado.arquivo && metadados.has(ELENCOS_PARTICOES_MANIFESTO))
      || (manifesto && manifesto[2] !== md5IndiceValidacao_(estado.texto))) {
    throw new Error('Manifesto de elenco mudou durante a leitura. Recarregue antes de continuar.');
  }
  return { estado: estado, fontes: fontes, manifesto: manifesto,
    assinatura: digestIndiceValidacao_(JSON.stringify(['aeuv.elencos.particoes.v2', manifesto, fontes])) };
}

function assinaturaEstadoElencoParticionado_(estado, conteudos, equipes, checkpoint) {
  if (elencosParticionadosCutoverAtivo_()) {
    return (checkpoint || checkpointElencoParticionado_(
      estado.manifesto.campeonatoId, equipes, estado)).assinatura;
  }
  const fontes = (conteudos || fontesEstadoElencoParticionado_(estado)).map(function (conteudo) {
    const particao = conteudo.particao;
    return [particao.tipo, particao.equipeId, particao.arquivo, conteudo.equipeNome,
      digestIndiceValidacao_(conteudo.texto)];
  });
  return digestIndiceValidacao_(JSON.stringify(['aeuv.elencos.particoes.v1', estado.texto, fontes]));
}

function assinaturaFontesElencoParticionado_(campeonatoId) {
  return assinaturaEstadoElencoParticionado_(lerEstadoElencosParticionados_(campeonatoId));
}

function criarDocumentoPreparacaoElenco_(pasta, nome, dados) {
  if (itemUnicoElencoParticionado_(pasta.getFilesByName(nome))) {
    throw new Error('Documento de preparacao ja existe. Recarregue antes de repetir a operacao.');
  }
  const texto = JSON.stringify(dados);
  const arquivo = pasta.createFile(Utilities.newBlob(texto, 'application/json', nome));
  if (arquivo.getBlob().getDataAsString('UTF-8') !== texto) {
    throw new Error('Nao foi possivel confirmar a preparacao do elenco. Nada foi publicado.');
  }
  return nome;
}

// Active snapshots retain immutable references instead of copying roster data.
function prepararSnapshotPublicacaoElenco_(pasta, estado, conteudos, revisao, assinatura) {
  if (elencosParticionadosCutoverAtivo_()) {
    return criarDocumentoPreparacaoElenco_(pasta, 'snapshot - ' + identidadeElencoParticionado_(revisao) + '.json', {
      schema: 'aeuv.elencos.snapshot', versao: 2, campeonatoId: estado.manifesto.campeonatoId,
      revisaoDestino: revisao, assinaturaAnterior: assinatura, manifestoAnterior: estado.manifesto,
      particoes: conteudos.map(function (conteudo) {
        return { referencia: conteudo.particao,
          digest: conteudo.digest || digestIndiceValidacao_(conteudo.texto),
          algoritmo: conteudo.algoritmo || 'sha256' };
      })
    });
  }
  return criarDocumentoPreparacaoElenco_(pasta, 'snapshot - ' + identidadeElencoParticionado_(revisao) + '.json', {
    schema: 'aeuv.elencos.snapshot', versao: 1, campeonatoId: estado.manifesto.campeonatoId,
    revisaoDestino: revisao, assinaturaAnterior: assinatura, manifestoAnterior: estado.manifesto,
    particoes: conteudos.map(function (conteudo) {
      return { referencia: conteudo.particao, registros: conteudo.registros };
    })
  });
}

function prepararPendenciaPublicacaoElenco_(pasta, manifesto, snapshot, assinatura, recursos, preparadas) {
  if (elencosParticionadosCutoverAtivo_()) {
    const anterior = lerDocumentoRecuperacaoElenco_(pasta, snapshot).manifestoAnterior;
    const equipes = recursos && recursos.equipes || lerRegistroEquipes_();
    const campeonatos = recursos && recursos.campeonatos || campeonatos_();
    const campeonato = campeonatos.find(function (item) { return item.id === manifesto.campeonatoId; });
    if (!campeonato) throw new Error('Campeonato não encontrado para o journal.');
    const alteracoes = manifesto.particoes.filter(function (particao) {
      return !anterior.particoes.some(function (item) { return item.arquivo === particao.arquivo; });
    }).map(function (particao) {
      const arquivo = itemUnicoElencoParticionado_(pasta.getFilesByName(particao.arquivo));
      if (!arquivo) throw new Error('Particao do journal ausente.');
      const metadados = metadadosFonteElencoParticionado_(
        { pasta: pasta }, arquivo, particao.arquivo, pasta.getId());
      const preparada = (preparadas || []).find(function (item) {
        return item.item.tipo === particao.tipo && item.item.equipeId === particao.equipeId;
      });
      if (!preparada || metadados[2] !== md5IndiceValidacao_(preparada.texto)) {
        throw new Error('Particao do journal divergiu dos dados preparados.');
      }
      return { referencia: particao, digest: digestIndiceValidacao_(preparada.texto), algoritmo: 'sha256',
        equipeNome: equipePermanenteElencoParticionado_(particao.equipeId, equipes).nome };
    });
    return criarDocumentoPreparacaoElenco_(pasta,
      'pendencia - ' + identidadeElencoParticionado_(manifesto.revisao) + '.json', {
        schema: 'aeuv.elencos.publicacao', versao: 2, campeonatoId: manifesto.campeonatoId,
        revisaoDestino: manifesto.revisao, snapshotAnterior: snapshot,
        assinaturaAnterior: assinatura, manifestoDestino: manifesto,
        registradoEm: new Date().toISOString(), campeonatoNome: campeonato.nome,
        alteracoes: alteracoes,
        participacoes: (manifesto.participacoes || []).filter(function (item) {
          return !(anterior.participacoes || []).some(function (antes) {
            return JSON.stringify(antes) === JSON.stringify(item);
          });
        })
      });
  }
  return criarDocumentoPreparacaoElenco_(pasta,
    'pendencia - ' + identidadeElencoParticionado_(manifesto.revisao) + '.json', {
      schema: 'aeuv.elencos.publicacao', versao: 1, campeonatoId: manifesto.campeonatoId,
      revisaoDestino: manifesto.revisao, snapshotAnterior: snapshot,
      assinaturaAnterior: assinatura, manifestoDestino: manifesto
    });
}

function validarManifestoRecuperacaoElenco_(manifesto, campeonatoId, revisao) {
    if (!manifesto || manifesto.schema !== 'aeuv.elencos.particoes' || manifesto.versao !== 1
        || manifesto.campeonatoId !== campeonatoId || typeof manifesto.revisao !== 'string'
        || (revisao && manifesto.revisao !== revisao) || !Array.isArray(manifesto.particoes)) {
      throw new Error('Manifesto de recuperacao de elenco invalido.');
    }
    const chaves = new Set();
    validarParticipacoesManifestoElenco_(manifesto);
    manifesto.particoes.forEach(function (particao) {
      if (!particao || particao.arquivo !== nomeArquivoParticaoElenco_(
        particao.equipeId, particao.tipo, particao.revisao)) {
        throw new Error('Referencia de recuperacao de elenco invalida.');
      }
      const chave = JSON.stringify([particao.tipo, particao.equipeId]);
      if (chaves.has(chave)) throw new Error('Particao repetida no manifesto de recuperacao.');
      chaves.add(chave);
    });
    return manifesto;
}

function lerDocumentoRecuperacaoElenco_(pasta, nome) {
    const arquivo = itemUnicoElencoParticionado_(pasta.getFilesByName(nome));
    if (!arquivo) throw new Error('Documento de recuperacao nao encontrado.');
    return interpretarJsonElencoParticionado_(arquivo.getBlob().getDataAsString('UTF-8'));
}

function diagnosticarRecuperacaoElencosParticionados(campeonatoId) {
    exigirAdministracao_();
    const id = String(campeonatoId || '').trim();
    if (!id) throw new Error('Selecione um campeonato para verificar os journals.');
    const lock = LockService.getScriptLock();
    lock.waitLock(30000);
    try {
      const pasta = pastaElencosParticionados_(id, false);
      if (!pasta) return { campeonatoId: id, total: 0, truncado: false, journals: [] };
      const iterador = pasta.getFiles(), encontrados = [];
      let truncado = false;
      while (iterador.hasNext()) {
        const arquivo = iterador.next(), nome = arquivo.getName();
        if (!/^pendencia - .+\.json$/.test(nome)) continue;
        if (encontrados.length === 100) {
          truncado = true;
          break;
        }
        encontrados.push({ nome: nome, texto: arquivo.getBlob().getDataAsString('UTF-8') });
      }
      const estadoAtual = lerEstadoElencosParticionados_(id);
      const assinaturaAtual = assinaturaEstadoElencoParticionado_(estadoAtual);
      const propriedades = PropertiesService.getScriptProperties();
      const destinosValidos = [];
      const journals = encontrados.map(function (entrada) {
        const resultado = { campeonatoId: id, revisao: '', estado: 'invalido', filaHistorico: 'desconhecida' };
        try {
          const correspondencia = entrada.nome.match(/^pendencia - (.+)\.json$/);
          const dados = interpretarJsonElencoParticionado_(entrada.texto);
          if (!correspondencia || !dados || dados.schema !== 'aeuv.elencos.publicacao'
              || dados.versao !== (elencosParticionadosCutoverAtivo_() ? 2 : 1) || dados.campeonatoId !== id
              || typeof dados.revisaoDestino !== 'string'
              || decodeURIComponent(correspondencia[1]) !== dados.revisaoDestino
              || dados.snapshotAnterior !== 'snapshot - ' + identidadeElencoParticionado_(dados.revisaoDestino) + '.json'
              || typeof dados.assinaturaAnterior !== 'string' || !dados.assinaturaAnterior) {
            throw new Error('Journal de publicacao invalido.');
          }
          resultado.revisao = dados.revisaoDestino;
          const snapshot = lerDocumentoRecuperacaoElenco_(pasta, dados.snapshotAnterior);
          if (!snapshot || snapshot.schema !== 'aeuv.elencos.snapshot' || snapshot.versao !== dados.versao
              || snapshot.campeonatoId !== id || snapshot.revisaoDestino !== dados.revisaoDestino
              || snapshot.assinaturaAnterior !== dados.assinaturaAnterior
              || !Array.isArray(snapshot.particoes)) {
            throw new Error('Snapshot de recuperacao invalido.');
          }
          const anterior = validarManifestoRecuperacaoElenco_(snapshot.manifestoAnterior, id, '');
          const destino = validarManifestoRecuperacaoElenco_(dados.manifestoDestino, id, dados.revisaoDestino);
          const referenciasSnapshot = Object.create(null), idsSnapshot = Object.create(null);
          snapshot.particoes.forEach(function (item) {
            if (snapshot.versao === 2) {
              const conteudo = lerConteudoParticaoElenco_({ pasta: pasta }, item.referencia);
                const digest = item.algoritmo === 'md5'
                  ? md5IndiceValidacao_(conteudo.texto) : digestIndiceValidacao_(conteudo.texto);
                if (digest !== item.digest) {
                  throw new Error('Versao imutavel do snapshot alterada.');
                }
              item = { referencia: item.referencia, registros: conteudo.registros };
            }
            if (!item || !Array.isArray(item.registros) || !item.referencia
                || item.referencia.arquivo !== nomeArquivoParticaoElenco_(
                  item.referencia.equipeId, item.referencia.tipo, item.referencia.revisao)) {
              throw new Error('Particao do snapshot de recuperacao invalida.');
            }
            const chave = JSON.stringify([item.referencia.tipo, item.referencia.equipeId]);
            if (referenciasSnapshot[chave]) throw new Error('Particao repetida no snapshot de recuperacao.');
            validarRegistrosParticaoElenco_(item.registros);
            item.registros.forEach(function (registro) {
              const chaveRegistro = JSON.stringify([item.referencia.tipo, registro.id]);
              if (idsSnapshot[chaveRegistro]) throw new Error('Registro repetido no snapshot de recuperacao.');
              idsSnapshot[chaveRegistro] = true;
            });
            referenciasSnapshot[chave] = item;
          });
          if (snapshot.particoes.length !== anterior.particoes.length
              || anterior.particoes.some(function (particao) {
                const item = referenciasSnapshot[JSON.stringify([particao.tipo, particao.equipeId])];
                return !item || JSON.stringify(item.referencia) !== JSON.stringify(particao);
              })) throw new Error('Snapshot nao representa todas as particoes anteriores.');
          const estadoDestino = {
            pasta: pasta, arquivo: estadoAtual.arquivo,
            texto: JSON.stringify(destino), manifesto: destino
          };
          fontesEstadoElencoParticionado_(estadoDestino);
          if (dados.versao === 2) {
            const alteradas = destino.particoes.filter(function (ref) {
              return !anterior.particoes.some(function (item) { return item.arquivo === ref.arquivo; });
            });
            if (!Array.isArray(dados.alteracoes) || dados.alteracoes.length !== alteradas.length
                || destino.sequenciaPublicacao !== (anterior.sequenciaPublicacao || 0) + 1) {
              throw new Error('Journal de historico inconsistente.');
            }
            dados.alteracoes.forEach(function (item, i) {
              if (!item || JSON.stringify(item.referencia) !== JSON.stringify(alteradas[i])) {
                throw new Error('Referencia de historico inconsistente.');
              }
              registrosReferenciaHistorico_(estadoDestino, item);
            });
          }
          const filaBruta = propriedades.getProperty(chaveFilaHistoricoElenco_(id));
          if (filaBruta === null) resultado.filaHistorico = 'ausente';
          else {
            try {
              const fila = JSON.parse(filaBruta);
              resultado.filaHistorico = fila && fila.versao === 1 && fila.campeonatoId === id
                && typeof fila.token === 'string' && fila.token ? 'presente' : 'invalida';
            } catch (erroFila) {
              resultado.filaHistorico = 'invalida';
            }
          }
          if (estadoAtual.manifesto.revisao === destino.revisao
              && JSON.stringify(estadoAtual.manifesto) === JSON.stringify(destino)) {
            fontesEstadoElencoParticionado_(estadoAtual);
            resultado.estado = 'publicado';
          } else if (JSON.stringify(estadoAtual.manifesto) === JSON.stringify(snapshot.manifestoAnterior)) {
            resultado.estado = assinaturaAtual === dados.assinaturaAnterior ? 'nao_publicado' : 'divergente';
          } else {
            resultado.estado = 'divergente';
          }
          destinosValidos.push({
            resultado: resultado,
            anterior: anterior,
            destino: destino
          });
        } catch (e) {
          resultado.diagnostico = String(e && e.message || 'Documento de recuperacao invalido.');
        }
        return resultado;
      });
      let manifestoAlvo = JSON.stringify(estadoAtual.manifesto);
      const manifestosPercorridos = Object.create(null);
      let revisaoAtiva = true;
      while (manifestoAlvo && !manifestosPercorridos[manifestoAlvo]) {
        manifestosPercorridos[manifestoAlvo] = true;
        const publicado = destinosValidos.find(function (item) {
          return JSON.stringify(item.destino) === manifestoAlvo;
        });
        if (!publicado) break;
        if (!revisaoAtiva && publicado.resultado.estado === 'divergente') {
          publicado.resultado.estado = 'substituido';
        }
        revisaoAtiva = false;
        manifestoAlvo = JSON.stringify(publicado.anterior);
      }
      return { campeonatoId: id, total: encontrados.length, truncado: truncado,
        revisaoAtual: estadoAtual.manifesto.revisao || '', journals: journals };
    } finally { lock.releaseLock(); }
}

function validarIdsPublicacaoElenco_(manifesto, conteudos, preparadas, indiceBase, equipes) {
  const alteradas = Object.create(null), ids = Object.create(null);
  preparadas.forEach(function (preparada) {
    const tipo = preparada.item.tipo, equipeId = preparada.item.equipeId;
    (alteradas[tipo] || (alteradas[tipo] = Object.create(null)))[equipeId] = true;
  });
  ['atletas', 'comissao'].forEach(function (tipo) {
    ids[tipo] = Object.create(null);
    if (indiceBase && indiceBase.ids && indiceBase.ids[tipo]) {
      const equipesAlteradas = Object.create(null);
      Object.keys(alteradas[tipo] || {}).forEach(function (equipeId) {
        const equipe = equipePermanenteElencoParticionado_(equipeId, equipes);
        equipesAlteradas[chaveEquipe_(equipe.nome)] = true;
      });
      Object.keys(indiceBase.ids[tipo]).forEach(function (registroId) {
        const equipe = indiceBase.ids[tipo][registroId];
        if (!equipesAlteradas[equipe]) ids[tipo][registroId] = true;
      });
    } else {
      conteudos.filter(function (conteudo) { return conteudo.particao.tipo === tipo; })
        .forEach(function (conteudo) {
          if (alteradas[tipo] && alteradas[tipo][conteudo.particao.equipeId]) return;
          conteudo.registros.forEach(function (registro) {
            if (ids[tipo][registro.id]) {
              throw new Error('Identificador repetido entre particoes de elenco.');
            }
            ids[tipo][registro.id] = true;
          });
        });
    }
  });
  preparadas.forEach(function (preparada) {
    validarRegistrosParticaoElenco_(preparada.item.registros);
    preparada.item.registros.forEach(function (registro) {
      if (ids[preparada.item.tipo][registro.id]) {
        throw new Error('Identificador repetido entre particoes de elenco.');
      }
      ids[preparada.item.tipo][registro.id] = true;
    });
  });
}

function validarAssociacoesPublicacaoElenco_(campeonatoId, estado, equipesAlteradas, recursos) {
  const equipes = lerRegistroEquipes_();
  const campeonatos = campeonatos_();
  const campeonato = campeonatos.find(function (item) { return item.id === campeonatoId; });
  if (!campeonato) throw new Error('Campeonato removido durante a gravacao.');
  const campeonatoAnterior = recursos && recursos.campeonatos
    && recursos.campeonatos.find(function (item) { return item.id === campeonatoId; });
  if (campeonatoAnterior && campeonatoAnterior.nome !== campeonato.nome) {
    throw new Error('O campeonato mudou durante a gravacao.');
  }
  const equipesAnteriores = recursos && recursos.equipes;
  const idsRelevantes = new Set(equipesAlteradas || []);
  estado.manifesto.particoes.forEach(function (item) { idsRelevantes.add(item.equipeId); });
  (estado.manifesto.participacoes || []).forEach(function (item) { idsRelevantes.add(item.equipeId); });
  idsRelevantes.forEach(function (equipeId) {
    const atual = equipePermanenteElencoParticionado_(equipeId, equipes);
    const anteriores = equipesAnteriores && equipesAnteriores.filter(function (item) {
      return item.id === equipeId;
    });
    if (anteriores && (anteriores.length !== 1 || anteriores[0].nome !== atual.nome)) {
      throw new Error('O registro de uma equipe mudou durante a gravacao.');
    }
  });
  const timesAtuais = timesCampeonato_(campeonatoId);
  const timesAnteriores = recursos && recursos.times && recursos.times[campeonatoId];
  if (timesAnteriores && JSON.stringify(timesAnteriores.map(function (nome) {
    return chaveEquipe_(nome);
  }).sort()) !== JSON.stringify(timesAtuais.map(function (nome) {
    return chaveEquipe_(nome);
  }).sort())) {
    throw new Error('Os vinculos de equipes do campeonato mudaram durante a gravacao.');
  }
  const ativas = obterEquipes_().map(chaveEquipe_);
  (equipesAlteradas || []).forEach(function (equipeId) {
    const equipe = equipePermanenteElencoParticionado_(equipeId, equipes);
    if (ativas.indexOf(chaveEquipe_(equipe.nome)) === -1
        || !timesAtuais.some(function (nome) { return chaveEquipe_(nome) === chaveEquipe_(equipe.nome); })) {
      throw new Error('A equipe alterada deixou de estar ativa e vinculada ao campeonato.');
    }
  });
  return { equipes: equipes, campeonato: campeonato };
}

function confirmarFontesPublicacaoElenco_(campeonatoId, assinatura, recursos, equipesAlteradas) {
  const atual = lerEstadoElencosParticionados_(campeonatoId);
  if (!elencosParticionadosCutoverAtivo_()) {
    if (assinaturaEstadoElencoParticionado_(atual) !== assinatura) {
      throw new Error('O manifesto ou uma particao mudou durante a gravacao. Recarregue antes de repetir a operacao.');
    }
    return [];
  }
  const contexto = validarAssociacoesPublicacaoElenco_(
    campeonatoId, atual, equipesAlteradas, recursos);
  if (assinaturaEstadoElencoParticionado_(atual, null, contexto.equipes) !== assinatura) {
    throw new Error('O manifesto ou uma particao mudou durante a gravacao. Recarregue antes de repetir a operacao.');
  }
  return contexto.equipes;
}

function publicarManifestoElenco_(pasta, estado, texto) {
  // The Drive call itself can fail after committing. Never claim rollback.
  try {
    if (estado.arquivo) estado.arquivo.setContent(texto);
    else pasta.createFile(Utilities.newBlob(texto, 'application/json', ELENCOS_PARTICOES_MANIFESTO));
    const publicado = itemUnicoElencoParticionado_(pasta.getFilesByName(ELENCOS_PARTICOES_MANIFESTO));
    if (!publicado || publicado.getBlob().getDataAsString('UTF-8') !== texto) {
      throw new Error('Conteudo publicado divergente.');
    }
  } catch (causa) {
    const erro = new Error('Nao foi possivel confirmar a publicacao do elenco. O estado pode ter sido publicado integralmente; '
      + 'recarregue antes de repetir a operacao. Nenhum rollback foi executado.');
    erro.cause = causa;
    throw erro;
  }
}

function gravarParticoesElenco_(campeonatoId, alteracoes, revisaoEsperada, assinaturaEsperada,
    somenteParticipacoes, recursosOperacao, checkpointPreparado) {
  exigirLockElencoParticionado_();
  if (recursosOperacao) {
    delete recursosOperacao.checkpointsValidacaoElenco;
    delete recursosOperacao.elencoCheckpointPosCommit;
  }
  if (!Array.isArray(alteracoes) || (!alteracoes.length
      && !(somenteParticipacoes && elencosParticionadosCutoverAtivo_()))) {
    throw new Error('Informe as particoes alteradas.');
  }
  const chaves = new Set();
  alteracoes.forEach(function (item) {
    if (!item || !Array.isArray(item.registros)) throw new Error('A particao de elenco deve conter uma lista.');
    nomeArquivoParticaoElenco_(item.equipeId, item.tipo, 'validacao');
    const chave = JSON.stringify([item.tipo, item.equipeId]);
    if (chaves.has(chave)) throw new Error('Particao repetida na gravacao.');
    chaves.add(chave);
  });
  const checkpoint = elencosParticionadosCutoverAtivo_()
    ? (checkpointPreparado || medirFaseCadastro_('elenco_metadados_preparacao', function () {
      return checkpointElencoParticionado_(campeonatoId, recursosOperacao && recursosOperacao.equipes);
    })) : null;
  const estado = checkpoint ? checkpoint.estado : lerEstadoElencosParticionados_(campeonatoId);
  if (revisaoEsperada !== undefined && revisaoEsperada !== estado.manifesto.revisao) {
    throw new Error('O elenco mudou. Recarregue antes de repetir a operacao.');
  }
  // The active path fingerprints every source with Drive metadata. Roster blobs
  // are read only for changed partitions unless no valid compact index exists.
  let conteudos = [];
  let indiceBase = null;
  if (elencosParticionadosCutoverAtivo_()) {
    indiceBase = recursosOperacao && recursosOperacao.indiceBaseMutacao
      || consultarIndiceValidacao_(campeonatoId, null, null, checkpoint);
    if (!indiceBase) conteudos = fontesEstadoElencoParticionado_(estado);
  } else {
    conteudos = fontesEstadoElencoParticionado_(estado);
  }
  const fontesAntes = elencosParticionadosCutoverAtivo_()
    ? checkpoint.fontes : null;
  const equipes = recursosOperacao && recursosOperacao.equipes || lerRegistroEquipes_();
  const assinatura = assinaturaEstadoElencoParticionado_(estado, conteudos, equipes, checkpoint);
  if (assinaturaEsperada !== undefined && assinaturaEsperada !== assinatura) {
    throw new Error('Uma fonte do elenco mudou. Recarregue antes de repetir a operacao.');
  }
  let participacoes = estado.manifesto.participacoes || [];
  let mudouParticipacao = false;
  if (elencosParticionadosCutoverAtivo_()) {
    participacoes = participacoes.slice();
    const campeonatos = recursosOperacao && recursosOperacao.campeonatos || campeonatos_();
    const campeonato = campeonatos.find(function (item) { return item.id === campeonatoId; });
    if (!campeonato) throw new Error('Campeonato não encontrado.');
    timesCampeonatoOperacao_(campeonatoId, recursosOperacao).forEach(function (nome) {
      const equipe = equipePorNomeElencoParticionado_(nome, equipes);
      const item = { equipeId: equipe.id, equipeNome: equipe.nome, campeonatoNome: campeonato.nome };
      const indice = participacoes.findIndex(function (anterior) { return anterior.equipeId === equipe.id; });
      if (indice === -1) {
        participacoes.push(item);
        mudouParticipacao = true;
      } else if (JSON.stringify(participacoes[indice]) !== JSON.stringify(item)) {
        participacoes[indice] = item;
        mudouParticipacao = true;
      }
    });
  }
  const preparadas = medirFaseCadastro_('elenco_preparacao_particoes', function () { return alteracoes.map(function (item) {
    const registros = registrosCanonicosElencoParticionado_(item.registros, item.equipeId, equipes);
    const referencia = estado.manifesto.particoes.find(function (particao) {
      return particao.tipo === item.tipo && particao.equipeId === item.equipeId;
    });
    const anterior = referencia ? (conteudos.find(function (conteudo) {
      return conteudo.particao.arquivo === referencia.arquivo;
    }) || lerConteudoParticaoElenco_(estado, referencia)) : null;
    const texto = JSON.stringify(registros);
    const antes = anterior ? JSON.stringify(registrosCanonicosElencoParticionado_(
      anterior.registros, item.equipeId, equipes)) : '[]';
    return { item: { equipeId: item.equipeId, tipo: item.tipo, registros: registros },
      texto: texto, mudou: texto !== antes, anteriorTexto: anterior && anterior.texto };
  }).filter(function (item) { return item.mudou; }); });
  if (!preparadas.length && !mudouParticipacao) {
    if (checkpoint && recursosOperacao) {
      recursosOperacao.elencoAssinaturaPosCommit = checkpoint.assinatura;
      recursosOperacao.elencoCheckpointPosCommit = checkpoint;
    }
    return estado.manifesto.revisao;
  }
  if (elencosParticionadosCutoverAtivo_() && !recursosOperacao) {
    invalidarIndiceValidacao_(campeonatoId);
  }
  const manifesto = Object.assign({}, estado.manifesto, {
    revisao: Utilities.getUuid(), particoes: estado.manifesto.particoes.slice()
  });
  if (elencosParticionadosCutoverAtivo_()) {
    manifesto.sequenciaPublicacao = (estado.manifesto.sequenciaPublicacao || 0) + 1;
    manifesto.participacoes = participacoes;
  }
  preparadas.forEach(function (preparada) {
    if (!manifesto.particoes.some(function (particao) {
      return particao.tipo === preparada.item.tipo && particao.equipeId === preparada.item.equipeId;
    })) manifesto.particoes.push({ tipo: preparada.item.tipo, equipeId: preparada.item.equipeId });
  });
  medirFaseCadastro_('elenco_ids_publicacao', function () {
    validarIdsPublicacaoElenco_(manifesto, conteudos, preparadas, indiceBase, equipes);
  });
  const pasta = estado.pasta || pastaElencosParticionados_(campeonatoId, true);
  let conteudosSnapshot = conteudos;
  if (elencosParticionadosCutoverAtivo_()) {
    conteudosSnapshot = fontesAntes.map(function (fonte) {
      const referencia = estado.manifesto.particoes.find(function (item) {
        return item.tipo === fonte[0] && item.equipeId === fonte[1];
      });
      const preparada = preparadas.find(function (item) {
        return item.item.tipo === fonte[0] && item.item.equipeId === fonte[1];
      });
      return { particao: referencia,
        digest: preparada && preparada.anteriorTexto !== undefined
          ? digestIndiceValidacao_(preparada.anteriorTexto) : fonte[4][2],
        algoritmo: preparada && preparada.anteriorTexto !== undefined ? 'sha256' : 'md5' };
    });
  }
  const snapshot = medirFaseCadastro_('elenco_snapshot', function () {
    return prepararSnapshotPublicacaoElenco_(pasta, estado, conteudosSnapshot, manifesto.revisao, assinatura);
  });
  medirFaseCadastro_('elenco_particoes', function () { preparadas.forEach(function (preparada) {
    const item = preparada.item, revisao = Utilities.getUuid();
    const nome = nomeArquivoParticaoElenco_(item.equipeId, item.tipo, revisao);
    if (itemUnicoElencoParticionado_(pasta.getFilesByName(nome))) {
      throw new Error('Versao de particao ja existe. Recarregue antes de repetir a operacao.');
    }
    const arquivo = pasta.createFile(Utilities.newBlob(preparada.texto, 'application/json', nome));
    if (arquivo.getBlob().getDataAsString('UTF-8') !== preparada.texto) {
      throw new Error('Nao foi possivel confirmar a nova particao de elenco.');
    }
    const referencia = { equipeId: item.equipeId, tipo: item.tipo, revisao: revisao, arquivo: nome };
    const posicao = manifesto.particoes.findIndex(function (particao) {
      return particao.equipeId === item.equipeId && particao.tipo === item.tipo;
    });
    if (posicao === -1) manifesto.particoes.push(referencia);
    else manifesto.particoes[posicao] = referencia;
  }); });
  medirFaseCadastro_('elenco_journal', function () {
    prepararPendenciaPublicacaoElenco_(pasta, manifesto, snapshot, assinatura, recursosOperacao, preparadas);
  });
  if (elencosParticionadosCutoverAtivo_()) {
    registrarCampeonatoHistoricoParticionado_(campeonatoId);
    marcarHistoricoElencoPendente_(campeonatoId);
  }
  medirFaseCadastro_('elenco_precommit', function () {
    confirmarFontesPublicacaoElenco_(
      campeonatoId, assinatura, recursosOperacao, alteracoes.map(function (item) { return item.equipeId; }));
  });
  const texto = JSON.stringify(manifesto);
  // Copy-on-write: one publication point for every affected team/category.
  // A failure before this point leaves all old references intact. A failure
  // after it leaves the complete new state; never roll back one partition.
  medirFaseCadastro_('elenco_commit', function () { publicarManifestoElenco_(pasta, estado, texto); });
  medirFaseCadastro_('elenco_poscommit', function () {
  if (elencosParticionadosCutoverAtivo_()) {
    const estadoDepois = lerEstadoElencosParticionados_(campeonatoId);
    const equipesDepois = validarAssociacoesPublicacaoElenco_(
      campeonatoId, estadoDepois,
      alteracoes.map(function (item) { return item.equipeId; }), recursosOperacao).equipes;
    const checkpointDepois = checkpointElencoParticionado_(campeonatoId, equipesDepois, estadoDepois);
    const fontesDepois = checkpointDepois.fontes;
    const chavesAlteradas = Object.create(null);
    preparadas.forEach(function (preparada) {
      chavesAlteradas[JSON.stringify([preparada.item.tipo, preparada.item.equipeId])] = preparada;
    });
    const fontesAntesPorChave = Object.create(null);
    fontesAntes.forEach(function (fonte) {
      fontesAntesPorChave[JSON.stringify([fonte[0], fonte[1]])] = fonte;
    });
    const novas = preparadas.filter(function (preparada) {
      return !fontesAntesPorChave[JSON.stringify([preparada.item.tipo, preparada.item.equipeId])];
    }).length;
    if (fontesDepois.length !== fontesAntes.length + novas) {
      throw new Error('Fontes de elenco divergiram apos a publicacao.');
    }
    fontesDepois.forEach(function (fonte) {
      const chave = JSON.stringify([fonte[0], fonte[1]]);
      const preparada = chavesAlteradas[chave];
      if (preparada) {
        const ref = manifesto.particoes.find(function (item) {
          return item.tipo === preparada.item.tipo && item.equipeId === preparada.item.equipeId;
        });
        if (!ref || ref.arquivo !== fonte[2]
            || fonte[4][2] !== md5IndiceValidacao_(preparada.texto)) {
          throw new Error('Particao publicada divergiu dos dados preparados.');
        }
      } else if (JSON.stringify(fonte) !== JSON.stringify(fontesAntesPorChave[chave])) {
        throw new Error('Uma particao nao alterada mudou durante a publicacao.');
      }
    });
    const metaManifesto = checkpointDepois.manifesto;
    if (metaManifesto[2] !== md5IndiceValidacao_(texto)) {
      throw new Error('Manifesto publicado divergiu dos dados preparados.');
    }
    if (recursosOperacao) {
      recursosOperacao.elencoAssinaturaPosCommit = checkpointDepois.assinatura;
      recursosOperacao.elencoCheckpointPosCommit = checkpointDepois;
    }
  }
  });
  return manifesto.revisao;
}

// Storage operation only: the future RPC adapter must run the existing
// permission, CPF, championship binding and participation guards beforehand.
function transferirRegistroParticionado_(campeonatoId, tipo, registroId, origemId, destinoId, destinoNome) {
  exigirLockElencoParticionado_();
  if (origemId === destinoId || typeof registroId !== 'string' || !registroId.trim()
      || typeof destinoNome !== 'string' || !destinoNome.trim()) {
    throw new Error('Informe uma transferencia de elenco valida.');
  }
  const estado = lerEstadoElencosParticionados_(campeonatoId);
  const assinatura = assinaturaEstadoElencoParticionado_(estado);
  const origem = lerParticaoElenco_(campeonatoId, origemId, tipo, estado);
  const destino = lerParticaoElenco_(campeonatoId, destinoId, tipo, estado);
  const encontrados = origem.filter(function (item) { return item && item.id === registroId; });
  if (encontrados.length !== 1 || destino.some(function (item) { return item && item.id === registroId; })) {
    throw new Error('Registro de transferencia ausente ou duplicado. Recarregue antes de continuar.');
  }
  return gravarParticoesElenco_(campeonatoId, [
    { tipo: tipo, equipeId: origemId, registros: origem.filter(function (item) { return item !== encontrados[0]; }) },
    { tipo: tipo, equipeId: destinoId, registros: destino.concat([
      Object.assign({}, encontrados[0], { timeVinculado: destinoNome })
    ]) }
  ], estado.manifesto.revisao, assinatura);
}

function removerCadastroPessoasCampeonato_(campeonatoId) {
  invalidarIndiceValidacao_(campeonatoId);
  if (elencosParticionadosCutoverAtivo_()) return;
  ['Atletas', 'Comissao Tecnica'].forEach(function (tipo) {
    const nome = arquivoCadastroPessoasCampeonato_(campeonatoId, tipo);
    try {
      const arquivos = pastaRaizProjeto_().getFilesByName(nome);
      while (arquivos.hasNext()) {
        arquivos.next().setTrashed(true);
      }
    } finally {
      invalidarIdArquivoCadastro_(nome);
    }
  });
  const propriedades = PropertiesService.getScriptProperties();
  propriedades.deleteProperty(chaveAtletasCampeonato_(campeonatoId));
  propriedades.deleteProperty(chaveComissaoTecnicaCampeonato_(campeonatoId));
}

 function montarTelaCampeonatos_(lista, sessao) {
   const ordenados = lista.slice().sort(function (a, b) {
     const ordemStatus = CAMPEONATOS_STATUS.indexOf(a.status) - CAMPEONATOS_STATUS.indexOf(b.status);

     return ordemStatus || String(b.atualizadoEm || b.criadoEm || '').localeCompare(String(a.atualizadoEm || a.criadoEm || ''));
   });

   return {
     registros: ordenados.map(function (item) {
       return {
         id: item.id,
         nome: item.nome,
         temporada: item.temporada,
         modalidade: item.modalidade,
         status: item.status,
         descricao: item.descricao,
         responsavel: item.responsavel,
         visibilidade: item.visibilidade,
         dataInicio: item.dataInicio,
         dataFim: item.dataFim,
         escudo: item.escudo,
         estrutura: estruturaCampeonato_(item.id, item),
         criadoEm: item.criadoEm,
         criadoPor: item.criadoPor,
         atualizadoEm: item.atualizadoEm,
         atualizadoPor: item.atualizadoPor
       };
     }),
     status: CAMPEONATOS_STATUS.map(function (valor) {
       return { id: valor, nome: valor.charAt(0).toUpperCase() + valor.slice(1) };
     }),
     modalidades: CAMPEONATOS_MODALIDADES.map(function (valor) {
       return { id: valor, nome: valor };
     }),
     visibilidades: CAMPEONATOS_VISIBILIDADES.map(function (valor) {
       return { id: valor, nome: valor };
     }),
     formatos: CAMPEONATO_FORMATOS_FASE.map(function (valor) {
       return { id: valor, nome: valor };
     }),
     podeEditar: true,
     podeExcluir: sessao.usuario.perfil === 'admin'
   };
 }

function listarCampeonatos() {
  const sessao = sessaoCampeonato_();

  return montarTelaCampeonatos_(campeonatos_(), sessao);
}

function salvarCampeonato(payload) {
  const sessao = sessaoCampeonato_();
  const dados = payload || {};
  const nome = limparEspacos_(dados.nome);
  const temporada = limparEspacos_(dados.temporada);
  const modalidade = String(dados.modalidade || '').trim();
  const status = String(dados.status || '').trim();
  const visibilidade = String(dados.visibilidade || '').trim();
  const descricao = String(dados.descricao || '').trim();
  const responsavel = String(dados.responsavel || '').trim();
  const dataInicio = dataIsoValida_(dados.dataInicio);
  const dataFim = dataIsoValida_(dados.dataFim);

  if (!nome) {
    throw new Error('Informe o nome do campeonato.');
  }

  if (dados.dataInicio && !dataInicio) {
    throw new Error('Informe uma data inicial válida no formato AAAA-MM-DD.');
  }

  if (dados.dataFim && !dataFim) {
    throw new Error('Informe uma data final válida no formato AAAA-MM-DD.');
  }

  if (dataInicio && dataFim && dataInicio > dataFim) {
    throw new Error('A data inicial não pode ser maior que a data final.');
  }

  if (CAMPEONATOS_MODALIDADES.indexOf(modalidade) === -1) {
    throw new Error('Escolha uma modalidade válida.');
  }

  if (CAMPEONATOS_STATUS.indexOf(status) === -1) {
    throw new Error('Escolha um status válido.');
  }

  if (CAMPEONATOS_VISIBILIDADES.indexOf(visibilidade) === -1) {
    throw new Error('Escolha uma visibilidade válida.');
  }

  return salvarCampeonatoValidado_(Object.assign({}, dados, {
    nome: nome,
    temporada: temporada,
    modalidade: modalidade,
    status: status,
    visibilidade: visibilidade,
    descricao: descricao,
    responsavel: responsavel,
    dataInicio: dataInicio,
    dataFim: dataFim
  }), sessao, false);
}

function salvarCampeonatoValidado_(dados, sessao, apenasEstrutura) {
  const temEstrutura = Object.prototype.hasOwnProperty.call(dados, 'estrutura');
  let estruturaNova = temEstrutura ? validarEstruturaCampeonato_(dados.estrutura, '') : null;
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    const lista = campeonatos_();
    const idOriginal = String(dados.idOriginal || dados.id || '').trim();
    const agora = formatarDataHora_(new Date());
    const existente = idOriginal
      ? lista.reduce(function (achado, item, indice) {
          return item.id === idOriginal ? { item: item, indice: indice } : achado;
        }, null)
      : null;

    if (idOriginal && !existente) {
      throw new Error('Este campeonato não está mais na lista. Recarregue a página.');
    }

    if (temEstrutura && existente && dados.estrutura.fasesEliminatorias === undefined) {
      const estruturaAnterior = estruturaCampeonato_(existente.item.id, existente.item);
      if (estruturaAnterior && estruturaAnterior.formato === estruturaNova.formato) {
        estruturaNova = validarEstruturaCampeonato_(Object.assign({}, dados.estrutura, {
          fasesEliminatorias: estruturaAnterior.fasesEliminatorias
        }), existente.item.id);
      }
    }

    const campos = apenasEstrutura ? existente.item : dados;
    const estrutura = temEstrutura
      ? Object.assign({}, estruturaNova, {
          campeonatoId: existente ? existente.item.id : '',
          atualizadoEm: agora,
          atualizadoPor: sessao.email
        })
      : (existente ? estruturaCampeonato_(existente.item.id, existente.item) : null);
    const registro = normalizarCampeonato_({
      id: existente ? existente.item.id : '',
      nome: campos.nome,
      temporada: campos.temporada,
      modalidade: campos.modalidade,
      status: campos.status,
      descricao: campos.descricao,
      responsavel: campos.responsavel,
      visibilidade: campos.visibilidade,
      dataInicio: campos.dataInicio,
      dataFim: campos.dataFim,
      escudo: String(dados.escudo || (existente ? existente.item.escudo : '') || '').trim(),
      criadoEm: existente ? existente.item.criadoEm : agora,
      criadoPor: existente ? existente.item.criadoPor : sessao.email,
      atualizadoEm: agora,
      atualizadoPor: sessao.email,
      revisao: Utilities.getUuid()
    }, true);

    if (estrutura) {
      estrutura.campeonatoId = registro.id;
      registro.estrutura = estrutura;
    }

    if (existente) validarAlteracaoEstruturaTabela_(registro);

    if (existente) {
      lista[existente.indice] = registro;
    } else {
      lista.push(registro);
    }

    const tela = apenasEstrutura ? montarTelaGruposRodadas_(lista) : montarTelaCampeonatos_(lista, sessao);
    prepararHistoricoElenco_();
    gravarCampeonatos_(lista);
    tela.recado = apenasEstrutura
      ? 'Grupos e rodadas atualizados para ' + registro.nome + '.'
      : (existente ? 'Campeonato atualizado: ' : 'Campeonato incluído: ') + registro.nome;
    return tela;
  } finally {
    lock.releaseLock();
  }
}

function removerCampeonato(id) {
  const sessao = sessaoCampeonato_();

  if (sessao.usuario.perfil !== 'admin') {
    throw new Error('Somente o Administrador pode excluir campeonatos.');
  }

  const idAlvo = String(id || '').trim();

  if (!idAlvo) {
    throw new Error('Informe o campeonato que deseja excluir.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    const lista = campeonatos_();
    const restante = lista.filter(function (item) {
      return item.id !== idAlvo;
    });

    if (restante.length === lista.length) {
      throw new Error('Campeonato não encontrado.');
    }

      prepararHistoricoElenco_(null, null, elencosParticionadosCutoverAtivo_() ? idAlvo : null);
      if (elencosParticionadosCutoverAtivo_()) {
        const props = PropertiesService.getScriptProperties();
        props.setProperty(chaveRemocaoElencosParticionados_(idAlvo), JSON.stringify({
          versao: 1, campeonatoId: idAlvo, removidoEm: new Date().toISOString()
        }));
        invalidarIndiceValidacao_(idAlvo);
        marcarHistoricoElencoPendente_(idAlvo);
      }
      try { gravarCampeonatos_(restante); }
      catch (causa) {
        if (!elencosParticionadosCutoverAtivo_()) throw causa;
        const erro = new Error('Nao foi possivel confirmar a exclusao logica do campeonato. '
          + 'Recarregue antes de repetir; os arquivos e o historico foram preservados.');
        erro.cause = causa;
        throw erro;
      }
      if (!elencosParticionadosCutoverAtivo_()) {
        PropertiesService.getScriptProperties().deleteProperty(CAMPEONATO_ESTRUTURA_CHAVE + idAlvo);
        PropertiesService.getScriptProperties().deleteProperty(CAMPEONATO_TIMES_CHAVE + idAlvo);
        removerCadastroPessoasCampeonato_(idAlvo);
        removerCadastroTabelaCampeonato_(idAlvo);
        PropertiesService.getScriptProperties().deleteProperty(CAMPEONATO_COMISSAO_CHAVE + idAlvo);
      }
      limparIndiceValidacaoRemovido_(idAlvo);

     const tela = montarTelaCampeonatos_(restante, sessao);
     tela.recado = 'Campeonato removido com sucesso.';
     return tela;
  } finally {
    lock.releaseLock();
  }
}

function chaveEstruturaCampeonato_(campeonatoId) {
  return CAMPEONATO_ESTRUTURA_CHAVE + String(campeonatoId || '').trim();
}

function campeonatosResumo_() {
  return campeonatos_().map(function (item) {
    return {
      id: item.id,
      nome: item.nome,
      temporada: item.temporada,
      status: item.status
    };
  });
}

function estruturaCampeonato_(campeonatoId, campeonato) {
  const item = campeonato || campeonatos_().filter(function (registro) {
    return registro.id === campeonatoId;
  })[0];

  if (item && Object.prototype.hasOwnProperty.call(item, 'estrutura')) {
    return validarEstruturaCampeonato_(item.estrutura, campeonatoId);
  }

  const chave = chaveEstruturaCampeonato_(campeonatoId);
  const bruto = PropertiesService.getScriptProperties().getProperty(chave);
  if (bruto === null) {
    return null;
  }

  let estrutura;
  try {
    estrutura = JSON.parse(bruto);
  } catch (e) {
    throw new Error('A forma de disputa do campeonato ' + campeonatoId + ' contém JSON inválido. Restaure os dados antes de continuar.');
  }
  return validarEstruturaCampeonato_(estrutura, campeonatoId);
}

function listarGruposRodadas() {
  sessaoCampeonato_();
  return montarTelaGruposRodadas_(campeonatos_());
}

function montarTelaGruposRodadas_(lista) {
  const campeonatos = lista.map(function (item) {
    return { id: item.id, nome: item.nome, temporada: item.temporada, status: item.status };
  });
  const estruturas = lista.map(function (campeonato) {
    const estrutura = estruturaCampeonato_(campeonato.id, campeonato);

    return {
      campeonatoId: campeonato.id,
      campeonatoNome: campeonato.nome,
      temporada: campeonato.temporada,
      status: campeonato.status,
      faseNome: estrutura ? estrutura.faseNome : '',
      formato: estrutura ? estrutura.formato : '',
      grupos: estrutura ? estrutura.grupos : 0,
      vagasPorGrupo: estrutura ? estrutura.vagasPorGrupo : 0,
      rodadas: estrutura ? estrutura.rodadas : 0,
      idaVolta: estrutura ? estrutura.idaVolta : false,
      fasesEliminatorias: estrutura ? estrutura.fasesEliminatorias : [],
      observacoes: estrutura ? estrutura.observacoes : '',
      atualizadoEm: estrutura ? estrutura.atualizadoEm : '',
      atualizadoPor: estrutura ? estrutura.atualizadoPor : ''
    };
  });

  return {
    campeonatos: campeonatos,
    formatos: CAMPEONATO_FORMATOS_FASE.map(function (valor) {
      return { id: valor, nome: valor };
    }),
    registros: estruturas,
    podeEditar: true
  };
}

function salvarGruposRodadas(payload) {
  const sessao = sessaoCampeonato_();
  const dados = payload || {};
  const campeonatoId = String(dados.campeonatoId || '').trim();

  if (!campeonatoId) {
    throw new Error('Escolha um campeonato válido para configurar.');
  }

  return salvarCampeonatoValidado_({
    idOriginal: campeonatoId,
    estrutura: dados
  }, sessao, true);
}

function validarEstruturaCampeonato_(dados, campeonatoId) {
  if (!dados || typeof dados !== 'object' || Array.isArray(dados)) {
    throw new Error('A forma de disputa do campeonato está inválida. Restaure os dados antes de continuar.');
  }

  const faseNome = limparCampo_(dados.faseNome || 'Classificação', 80);
  const formato = String(dados.formato || '').trim();
  const grupos = Number(dados.grupos || 0);
  const vagasPorGrupo = Number(dados.vagasPorGrupo || 0);
  const rodadas = Number(dados.rodadas || 0);
  const observacoes = limparCampo_(dados.observacoes || '', 500);

  if (!faseNome) {
    throw new Error('Informe o nome da fase ou etapa.');
  }

  if (CAMPEONATO_FORMATOS_FASE.indexOf(formato) === -1) {
    throw new Error('Escolha um formato válido para a fase.');
  }

  if (!Number.isInteger(grupos) || grupos < 1 || grupos > 32) {
    throw new Error('A quantidade de grupos deve ficar entre 1 e 32.');
  }

  if (!Number.isInteger(vagasPorGrupo) || vagasPorGrupo < 2 || vagasPorGrupo > 64) {
    throw new Error('As vagas por grupo devem ficar entre 2 e 64.');
  }

  if (!Number.isInteger(rodadas) || rodadas < 1 || rodadas > 99) {
    throw new Error('A quantidade de rodadas deve ficar entre 1 e 99.');
  }

  const fasesEliminatorias = dados.fasesEliminatorias === undefined ? [] : dados.fasesEliminatorias;
  if (!Array.isArray(fasesEliminatorias) || fasesEliminatorias.some(function (fase, indice) {
    return TABELA_FASES_ELIMINATORIAS.indexOf(fase) === -1 || fasesEliminatorias.indexOf(fase) !== indice;
  })) {
    throw new Error('Escolha somente oitavas, quartas, semifinal e final, sem repetir fases.');
  }
  if (['Grupos corridos', 'Pontos corridos'].indexOf(formato) !== -1 && fasesEliminatorias.length) {
    throw new Error('Este formato não admite fases eliminatórias.');
  }

  return {
      campeonatoId: campeonatoId,
      faseNome: faseNome,
      formato: formato,
      grupos: grupos,
      vagasPorGrupo: vagasPorGrupo,
      rodadas: rodadas,
      idaVolta: Boolean(dados.idaVolta),
      fasesEliminatorias: TABELA_FASES_ELIMINATORIAS.filter(function (fase) {
        return fasesEliminatorias.indexOf(fase) !== -1;
      }),
      observacoes: observacoes,
      atualizadoEm: String(dados.atualizadoEm || ''),
      atualizadoPor: String(dados.atualizadoPor || '')
  };
}

 /******************************************************
  * TABELA E CLASSIFICAÇÃO
  ******************************************************/

function arquivoTabelaCampeonato_(id) {
  return arquivoCadastroPessoasCampeonato_(id, 'Tabela');
}

function chaveTabelaCampeonato_(id) {
  return 'aeuv.tabela.campeonato.' + id;
}

function criteriosPadraoTabela_() {
  return { pontosVitoria: 3, pontosEmpate: 1, pontosDerrota: 0, desempates: TABELA_DESEMPATES.slice(0, 3) };
}

function inteiroTabela_(valor, minimo, maximo, nome) {
  if ((typeof valor !== 'number' && typeof valor !== 'string')
      || String(valor).trim() === '' || !Number.isInteger(Number(valor))
      || Number(valor) < minimo || Number(valor) > maximo) {
    throw new Error(nome + ' deve ser um inteiro entre ' + minimo + ' e ' + maximo + '.');
  }
  return Number(valor);
}

function validarCriteriosTabela_(dados) {
  if (!dados || !Array.isArray(dados.desempates) || dados.desempates.some(function (item, indice) {
    return TABELA_DESEMPATES.indexOf(item) === -1 || dados.desempates.indexOf(item) !== indice;
  }) || dados.desempates.length > TABELA_DESEMPATES.length) {
    throw new Error('Informe uma ordem de desempates válida, sem critérios repetidos.');
  }
  return {
    pontosVitoria: inteiroTabela_(dados.pontosVitoria, 0, 999, 'Pontos por vitória'),
    pontosEmpate: inteiroTabela_(dados.pontosEmpate, 0, 999, 'Pontos por empate'),
    pontosDerrota: inteiroTabela_(dados.pontosDerrota, 0, 999, 'Pontos por derrota'),
    desempates: dados.desempates.slice()
  };
}

function lerDocumentoTabela_(arquivo, chave, padrao) {
  const lista = lerListaCadastroDrive_(arquivo, chave);
  if (!lista.length) {
    // Uma lista vazia já armazenada indica corrupção, não uma tabela ainda não criada.
    const arquivos = pastaRaizProjeto_().getFilesByName(arquivo);
    if (arquivos.hasNext() || PropertiesService.getScriptProperties().getProperty(chave) !== null) {
      throw new Error('O cadastro ' + arquivo + ' está inválido. Restaure os dados antes de continuar.');
    }
    return padrao;
  }
  const doc = lista[0];
  if (lista.length !== 1 || !doc || doc.schema !== 'aeuv.tabela' || doc.versao !== 1
      || typeof doc.revisao !== 'string' || !doc.revisao) {
    throw new Error('O cadastro ' + arquivo + ' tem uma versão ou estrutura inválida.');
  }
  return doc;
}

function idsUnicosTabela_(lista, nome) {
  if (!Array.isArray(lista)) throw new Error('O cadastro de ' + nome + ' está inválido.');
  const ids = {};
  lista.forEach(function (item) {
    if (!item || typeof item.id !== 'string' || !item.id || ids[item.id]) {
      throw new Error('O cadastro de ' + nome + ' contém identificadores inválidos ou repetidos.');
    }
    ids[item.id] = true;
  });
}

function lerTabelaCampeonato_(id) {
  const doc = lerDocumentoTabela_(arquivoTabelaCampeonato_(id), chaveTabelaCampeonato_(id), {
    schema: 'aeuv.tabela', versao: 1, revisao: 'inicial', campeonatoId: id,
    grupos: [], jogos: [], criterios: criteriosPadraoTabela_()
  });
  if (doc.campeonatoId !== id) throw new Error('A tabela pertence a outro campeonato.');
  idsUnicosTabela_(doc.grupos, 'grupos');
  idsUnicosTabela_(doc.jogos, 'jogos');
  doc.grupos.forEach(function (grupo) {
    if (!Array.isArray(grupo.equipeIds) || grupo.equipeIds.some(function (equipeId) {
      return typeof equipeId !== 'string' || !equipeId;
    })) throw new Error('As equipes dos grupos estão inválidas.');
  });
  doc.criterios = validarCriteriosTabela_(doc.criterios);
  if (!Object.prototype.hasOwnProperty.call(doc, 'desempatesOrganizacao')) doc.desempatesOrganizacao = [];
  if (!Array.isArray(doc.desempatesOrganizacao)) throw new Error('As decisões de organização da tabela estão inválidas.');
  const decisoes = new Set();
  doc.desempatesOrganizacao.forEach(function (decisao) {
    if (!decisao || typeof decisao.escopo !== 'string' || !decisao.escopo.trim()
        || typeof decisao.assinaturaEmpate !== 'string' || !decisao.assinaturaEmpate
        || !Array.isArray(decisao.equipeIds) || !decisao.equipeIds.length
        || decisao.equipeIds.some(function (equipeId) {
          return typeof equipeId !== 'string' || !equipeId || equipeId !== equipeId.trim();
        })
        || new Set(decisao.equipeIds).size !== decisao.equipeIds.length
        || typeof decisao.motivo !== 'string' || !decisao.motivo.trim() || decisao.motivo.length > 1000
        || typeof decisao.registradoEm !== 'string'
        || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(decisao.registradoEm)
        || !Number.isFinite(Date.parse(decisao.registradoEm))
        || typeof decisao.registradoPor !== 'string' || !decisao.registradoPor.trim()) {
      throw new Error('As decisões de organização da tabela estão inválidas.');
    }
    const chave = JSON.stringify([decisao.escopo, decisao.assinaturaEmpate]);
    if (decisoes.has(chave)) throw new Error('As decisões de organização da tabela contêm duplicatas.');
    decisoes.add(chave);
  });
  return doc;
}

function lerCamposTabela_() {
  const doc = lerDocumentoTabela_(TABELA_CAMPOS_ARQUIVO, TABELA_CAMPOS_CHAVE, {
    schema: 'aeuv.tabela', versao: 1, revisao: 'inicial', campos: []
  });
  idsUnicosTabela_(doc.campos, 'campos');
  doc.campos.forEach(function (campo) {
    if (typeof campo.nome !== 'string' || !campo.nome.trim()
        || typeof campo.endereco !== 'string' || typeof campo.ativo !== 'boolean') {
      throw new Error('O cadastro de campos está inválido.');
    }
  });
  return doc;
}

function esqueletoTabela_(estrutura) {
  const grupos = [];
  const fases = [];
  if (!estrutura) return { grupos: grupos, fases: fases };
  if (estrutura.formato !== 'Mata-mata') {
    fases.push({ id: 'fase-classificacao', nome: estrutura.faseNome, tipo: 'classificacao', rodadas: estrutura.rodadas });
  }
  if (estrutura.formato.indexOf('Grupos') === 0) {
    for (let i = 1; i <= estrutura.grupos; i++) {
      grupos.push({ id: 'grupo-' + i, nome: 'Grupo ' + i, equipeIds: [] });
    }
  }
  if (['Mata-mata', 'Grupos + mata-mata'].indexOf(estrutura.formato) !== -1) {
    const nomes = { oitavas: 'Oitavas de final', quartas: 'Quartas de final', semifinal: 'Semifinal', final: 'Final' };
    TABELA_FASES_ELIMINATORIAS.forEach(function (chave) {
      if (estrutura.fasesEliminatorias.indexOf(chave) !== -1) {
        fases.push({ id: 'fase-' + chave, nome: nomes[chave], tipo: 'eliminatoria', rodadas: estrutura.idaVolta ? 2 : 1 });
      }
    });
  }
  return { grupos: grupos, fases: fases };
}

function equipesTabela_(id, lockJaAdquirido) {
  const nomes = timesCampeonato_(id).map(chaveEquipe_);
  const ativas = obterEquipes_().map(chaveEquipe_);
  return equipesRegistro_(lockJaAdquirido).filter(function (item) {
    return nomes.indexOf(chaveEquipe_(item.nome)) !== -1 && ativas.indexOf(chaveEquipe_(item.nome)) !== -1;
  }).map(function (item) { return { id: item.id, nome: item.nome, escudo: item.escudo || '' }; });
}

function gruposTabela_(doc, esqueleto, equipes, estrutura) {
  const usados = {};
  doc.grupos.forEach(function (grupo) {
    if (!esqueleto.grupos.some(function (item) { return item.id === grupo.id; }) && grupo.equipeIds.length) {
      throw new Error('A nova configuração removeria grupos com equipes. Esvazie os grupos antes de alterar o formato.');
    }
  });
  return esqueleto.grupos.map(function (grupo) {
    const salvo = doc.grupos.find(function (item) { return item.id === grupo.id; });
    const ids = salvo ? salvo.equipeIds.slice() : [];
    if (ids.length > estrutura.vagasPorGrupo) throw new Error('O grupo excede as vagas configuradas.');
    ids.forEach(function (id) {
      if (usados[id] || !equipes.some(function (item) { return item.id === id; })) {
        throw new Error('As equipes dos grupos devem estar vinculadas e não podem repetir.');
      }
      usados[id] = true;
    });
    return { id: grupo.id, nome: grupo.nome, equipeIds: ids };
  });
}

function validarJogoTabela_(dados, contexto, existente) {
  const fase = contexto.fases.find(function (item) { return item.id === dados.faseId; });
  if (!fase) throw new Error('Escolha uma fase configurada no campeonato.');
  const rodada = inteiroTabela_(dados.rodada, 1, fase.rodadas, 'Rodada');
  if (typeof dados.mandanteId !== 'string' || typeof dados.visitanteId !== 'string'
      || dados.mandanteId === dados.visitanteId || !contexto.equipes.some(function (item) { return item.id === dados.mandanteId; })
      || !contexto.equipes.some(function (item) { return item.id === dados.visitanteId; })) {
    throw new Error('Escolha duas equipes distintas, ativas e vinculadas ao campeonato.');
  }
  const grupoId = String(dados.grupoId || '');
  if (fase.tipo === 'classificacao' && contexto.grupos.length) {
    const grupo = contexto.grupos.find(function (item) { return item.id === grupoId; });
    if (!grupo || grupo.equipeIds.indexOf(dados.mandanteId) === -1 || grupo.equipeIds.indexOf(dados.visitanteId) === -1) {
      throw new Error('As duas equipes devem pertencer ao grupo escolhido.');
    }
  } else if (grupoId) throw new Error('Esta fase não admite grupo.');
  const campo = contexto.campos.find(function (item) { return item.id === dados.campoId; });
  if (!campo || (!campo.ativo && (!existente || existente.campoId !== campo.id))) {
    throw new Error('Escolha um campo ativo do cadastro.');
  }
  const data = typeof dados.data === 'string' ? dataIsoValida_(dados.data) : '';
  const hora = typeof dados.hora === 'string' ? dados.hora : '';
  if (!data || data !== dados.data || !/^([01]\d|2[0-3]):[0-5]\d$/.test(hora)) {
    throw new Error('Informe uma data real (AAAA-MM-DD) e horário válido (HH:mm).');
  }
  if (['agendado', 'encerrado', 'adiado', 'cancelado'].indexOf(dados.status) === -1) {
    throw new Error('Escolha um status válido para o jogo.');
  }
  const golsMandante = dados.status === 'encerrado' ? inteiroTabela_(dados.golsMandante, 0, 999, 'Gols do mandante') : null;
  const golsVisitante = dados.status === 'encerrado' ? inteiroTabela_(dados.golsVisitante, 0, 999, 'Gols do visitante') : null;
  if (contexto.jogos.some(function (item) {
    return item.id !== (existente ? existente.id : '') && item.faseId === fase.id && item.grupoId === grupoId
      && item.rodada === rodada && item.mandanteId === dados.mandanteId && item.visitanteId === dados.visitanteId;
  })) throw new Error('Este confronto já existe nesta fase, grupo e rodada.');
  const jogo = {
    id: existente ? existente.id : Utilities.getUuid(), faseId: fase.id, grupoId: grupoId, rodada: rodada,
    mandanteId: dados.mandanteId, visitanteId: dados.visitanteId, campoId: campo.id,
    data: data, hora: hora, status: dados.status, golsMandante: golsMandante, golsVisitante: golsVisitante
  };
  if (Object.prototype.hasOwnProperty.call(dados, 'resultado')) {
    validarResultadoSalvoTabela_(dados.resultado, jogo);
    jogo.resultado = dados.resultado;
  }
  return jogo;
}

function contextoTabela_(id, lista, lockJaAdquirido, recursos) {
  const campeonato = lista.find(function (item) { return item.id === id; });
  if (!campeonato) throw new Error('Campeonato não encontrado.');
  const estrutura = estruturaCampeonato_(id, campeonato);
  const doc = lerTabelaCampeonato_(id);
  const camposDoc = recursos ? recursos.camposDoc : lerCamposTabela_();
  const nomes = recursos ? timesCampeonato_(id).map(chaveEquipe_) : [];
  const equipes = recursos ? recursos.registro.filter(function (item) {
    return nomes.indexOf(chaveEquipe_(item.nome)) !== -1 && recursos.ativas.indexOf(chaveEquipe_(item.nome)) !== -1;
  }).map(function (item) { return { id: item.id, nome: item.nome, escudo: item.escudo || '' }; })
    : equipesTabela_(id, lockJaAdquirido);
  const esqueleto = esqueletoTabela_(estrutura);
  const contexto = {
    campeonato: campeonato, estrutura: estrutura, doc: doc, camposDoc: camposDoc,
    equipes: equipes, fases: esqueleto.fases,
    grupos: gruposTabela_(doc, esqueleto, equipes, estrutura), campos: camposDoc.campos,
    jogos: doc.jogos, criterios: doc.criterios
  };
  doc.jogos.forEach(function (jogo) {
    const normalizado = validarJogoTabela_(jogo, contexto, jogo);
    Object.keys(normalizado).forEach(function (chave) {
      if (chave !== 'resultado' && normalizado[chave] !== jogo[chave]) {
        throw new Error('O cadastro do jogo ' + jogo.id + ' está inválido.');
      }
    });
  });
  return contexto;
}

function revisaoTabela_(contexto) {
  // Invalida formulários abertos após alterações globais de campos, estrutura ou participantes.
  return JSON.stringify([
    contexto.doc.revisao, contexto.camposDoc.revisao, contexto.campeonato.revisao || '',
    contexto.estrutura, contexto.equipes.map(function (equipe) { return equipe.id; })
  ]);
}

function assinaturaEmpateTabela_(escopo, equipeIds, jogos, criterios) {
  const partidas = jogos.filter(function (jogo) {
    return jogo.faseId === 'fase-classificacao' && jogo.status === 'encerrado'
      && (escopo.id === 'geral' || jogo.grupoId === escopo.id);
  }).map(function (jogo) {
    const eventos = jogo.resultado && Array.isArray(jogo.resultado.equipes) ? jogo.resultado.equipes : [];
    const snapshots = eventos.map(function (equipe) {
      return {
        id: equipe.id,
        atletas: (equipe.atletas || []).map(function (pessoa) {
          return [pessoa.id, pessoa.gols || 0, pessoa.golsContra || 0, pessoa.amarelos || 0, pessoa.vermelho === true];
        }).sort(function (a, b) { return String(a[0]).localeCompare(String(b[0])); }),
        comissao: (equipe.comissao || []).map(function (pessoa) {
          return [pessoa.id, pessoa.amarelos || 0, pessoa.vermelho === true];
        }).sort(function (a, b) { return String(a[0]).localeCompare(String(b[0])); })
      };
    }).sort(function (a, b) { return a.id.localeCompare(b.id); });
    return [jogo.id, jogo.grupoId || '', jogo.mandanteId, jogo.visitanteId,
      jogo.golsMandante, jogo.golsVisitante, snapshots];
  }).sort(function (a, b) { return String(a[0]).localeCompare(String(b[0])); });
  const material = JSON.stringify(['aeuv-empate-v1', escopo.id,
    (escopo.equipeIds || []).slice().sort(), escopo.contexto || null,
    equipeIds.slice().sort(), criterios, partidas]);
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, material);
  return 'sha256:' + digest.map(function (byte) {
    const valor = byte < 0 ? byte + 256 : byte;
    return (valor < 16 ? '0' : '') + valor.toString(16);
  }).join('');
}

function resultadoClassificacaoTabela_(equipes, jogos, criterios, escopo, decisoes) {
  const linhas = equipes.map(function (equipe) {
    return { posicao: 0, equipeId: equipe.id, equipeNome: equipe.nome, escudo: equipe.escudo,
      pontos: 0, jogos: 0, vitorias: 0, empates: 0, derrotas: 0, golsPro: 0, golsContra: 0,
      saldoGols: 0, amarelos: 0, vermelhos: 0, aproveitamento: 0 };
  });
  const porId = {};
  linhas.forEach(function (linha) { porId[linha.equipeId] = linha; });
  const jogosClassificacao = [];
  jogos.forEach(function (jogo) {
    if (jogo.faseId !== 'fase-classificacao' || jogo.status !== 'encerrado'
        || (escopo.id !== 'geral' && jogo.grupoId !== escopo.id)) return;
    const mandante = porId[jogo.mandanteId];
    const visitante = porId[jogo.visitanteId];
    if (!mandante || !visitante) return;
    jogosClassificacao.push(jogo);
    [[mandante, jogo.golsMandante, jogo.golsVisitante], [visitante, jogo.golsVisitante, jogo.golsMandante]].forEach(function (item) {
      const linha = item[0];
      linha.jogos++;
      linha.golsPro += item[1];
      linha.golsContra += item[2];
      if (item[1] > item[2]) { linha.vitorias++; linha.pontos += criterios.pontosVitoria; }
      else if (item[1] === item[2]) { linha.empates++; linha.pontos += criterios.pontosEmpate; }
      else { linha.derrotas++; linha.pontos += criterios.pontosDerrota; }
    });
    [jogo.mandanteId, jogo.visitanteId].forEach(function (id) {
      const linha = porId[id];
      const equipe = jogo.resultado && Array.isArray(jogo.resultado.equipes)
        ? jogo.resultado.equipes.find(function (item) { return item.id === id; }) : null;
      ['atletas', 'comissao'].forEach(function (tipo) {
        (equipe && Array.isArray(equipe[tipo]) ? equipe[tipo] : []).forEach(function (pessoa) {
          linha.amarelos += Number.isInteger(pessoa.amarelos) ? pessoa.amarelos : 0;
          if (pessoa.vermelho === true) linha.vermelhos++;
        });
      });
    });
  });
  linhas.forEach(function (linha) {
    linha.saldoGols = linha.golsPro - linha.golsContra;
    linha.aproveitamento = linha.jogos && criterios.pontosVitoria
      ? Math.round(linha.pontos * 10000 / (linha.jogos * criterios.pontosVitoria)) / 100 : 0;
  });
  let buckets = [];
  const porPontos = {};
  linhas.forEach(function (linha) {
    const chave = String(linha.pontos);
    (porPontos[chave] = porPontos[chave] || []).push(linha);
  });
  Object.keys(porPontos).sort(function (a, b) { return Number(b) - Number(a); })
    .forEach(function (chave) { buckets.push(porPontos[chave]); });
  criterios.desempates.forEach(function (criterio) {
    buckets = buckets.reduce(function (resultado, bucket) {
      if (criterio === 'confrontoDireto') {
        if (bucket.length !== 2) { resultado.push(bucket); return resultado; }
        const ids = bucket.map(function (linha) { return linha.equipeId; });
        const confrontos = jogosClassificacao.filter(function (jogo) {
          return ids.indexOf(jogo.mandanteId) !== -1 && ids.indexOf(jogo.visitanteId) !== -1;
        });
        if (!confrontos.length) { resultado.push(bucket); return resultado; }
        const diretos = {};
        ids.forEach(function (id) { diretos[id] = 0; });
        confrontos.forEach(function (jogo) {
          if (jogo.golsMandante > jogo.golsVisitante) {
            diretos[jogo.mandanteId] += criterios.pontosVitoria;
            diretos[jogo.visitanteId] += criterios.pontosDerrota;
          } else if (jogo.golsMandante < jogo.golsVisitante) {
            diretos[jogo.visitanteId] += criterios.pontosVitoria;
            diretos[jogo.mandanteId] += criterios.pontosDerrota;
          }
          else {
            diretos[jogo.mandanteId] += criterios.pontosEmpate;
            diretos[jogo.visitanteId] += criterios.pontosEmpate;
          }
        });
        const particoes = {};
        bucket.forEach(function (linha) {
          const chave = String(diretos[linha.equipeId]);
          (particoes[chave] = particoes[chave] || []).push(linha);
        });
        Object.keys(particoes).sort(function (a, b) { return Number(b) - Number(a); })
          .forEach(function (chave) { resultado.push(particoes[chave]); });
        return resultado;
      }
      const particoes = {};
      bucket.forEach(function (linha) {
        const chave = String(linha[criterio]);
        (particoes[chave] = particoes[chave] || []).push(linha);
      });
      const ascendente = TABELA_DESEMPATES_ASC.indexOf(criterio) !== -1;
      Object.keys(particoes).sort(function (a, b) {
        return (Number(a) - Number(b)) * (ascendente ? 1 : -1);
      }).forEach(function (chave) { resultado.push(particoes[chave]); });
      return resultado;
    }, []);
  });

  const empates = [];
  const ranqueados = [];
  buckets.forEach(function (bucket) {
    if (bucket.length < 2) { ranqueados.push({ bucket: bucket, decisao: false }); return; }
    const assinatura = assinaturaEmpateTabela_(escopo, bucket.map(function (linha) {
      return linha.equipeId;
    }), jogosClassificacao, criterios);
    const decisao = (decisoes || []).find(function (item) {
      return item.escopo === escopo.id && item.assinaturaEmpate === assinatura
        && item.equipeIds.length === bucket.length
        && item.equipeIds.every(function (id) {
          return bucket.some(function (linha) { return linha.equipeId === id; });
        });
    }) || null;
    empates.push({
      escopo: escopo.id, escopoNome: escopo.nome, assinaturaEmpate: assinatura,
      equipes: bucket.map(function (linha) { return { id: linha.equipeId, nome: linha.equipeNome }; }),
      decisao: decisao ? {
        equipeIds: decisao.equipeIds.slice(), motivo: decisao.motivo,
        registradoEm: decisao.registradoEm, registradoPor: decisao.registradoPor
      } : null
    });
    if (decisao) {
      const porEquipe = {};
      bucket.forEach(function (linha) { porEquipe[linha.equipeId] = linha; });
      ranqueados.push({ bucket: decisao.equipeIds.map(function (id) { return porEquipe[id]; }), decisao: true });
    } else {
      bucket.sort(function (a, b) { return a.equipeNome.localeCompare(b.equipeNome, 'pt-BR'); });
      ranqueados.push({ bucket: bucket, decisao: false });
    }
  });
  let proximaPosicao = 1;
  ranqueados.forEach(function (grupo) {
    grupo.bucket.forEach(function (linha, indice) {
      linha.posicao = grupo.decisao ? proximaPosicao + indice : proximaPosicao;
    });
    proximaPosicao += grupo.bucket.length;
  });
  return {
    linhas: linhas.slice().sort(function (a, b) {
      return a.posicao - b.posicao || a.equipeNome.localeCompare(b.equipeNome, 'pt-BR');
    }),
    empates: empates
  };
}

function calcularClassificacaoTabela_(equipes, jogos, criterios, escopo, decisoes) {
  return resultadoClassificacaoTabela_(equipes, jogos, criterios,
    escopo || { id: 'geral', nome: 'Classificação geral' }, decisoes).linhas;
}

function montarTelaTabela_(lista, contexto) {
  const criterios = contexto ? contexto.criterios : criteriosPadraoTabela_();
  const equipes = contexto ? contexto.equipes : [];
  const jogos = contexto ? contexto.jogos : [];
  const grupos = contexto ? contexto.grupos : [];
  const temClassificacao = contexto && contexto.fases.some(function (fase) { return fase.tipo === 'classificacao'; });
  const resultadoGeral = temClassificacao ? resultadoClassificacaoTabela_(equipes, jogos, criterios,
    { id: 'geral', nome: 'Classificação geral', equipeIds: equipes.map(function (item) { return item.id; }),
      contexto: grupos.map(function (grupo) { return [grupo.id, grupo.equipeIds.slice().sort()]; }) },
    contexto.doc.desempatesOrganizacao) : { linhas: [], empates: [] };
  const resultadoGrupos = grupos.map(function (grupo) {
    const grupoEquipes = equipes.filter(function (equipe) { return grupo.equipeIds.indexOf(equipe.id) !== -1; });
    const resultado = resultadoClassificacaoTabela_(grupoEquipes, jogos, criterios,
      { id: grupo.id, nome: grupo.nome, equipeIds: grupo.equipeIds },
      contexto.doc.desempatesOrganizacao);
    return { grupoId: grupo.id, nome: grupo.nome, linhas: resultado.linhas, empatesOrganizacao: resultado.empates };
  });
  const avisosLegado = [];
  if (contexto) {
    jogos.forEach(function (jogo) {
      if (jogo.faseId !== 'fase-classificacao' || jogo.status !== 'encerrado') return;
      if (!jogo.resultado || !Array.isArray(jogo.resultado.equipes)
          || jogo.resultado.equipes.some(function (item) {
            return !Array.isArray(item.atletas) || !Array.isArray(item.comissao)
              || item.atletas.concat(item.comissao).some(function (pessoa) {
                return !Number.isInteger(pessoa.amarelos) || typeof pessoa.vermelho !== 'boolean';
              });
          })) {
        avisosLegado.push('O jogo ' + jogo.id
          + ' não possui todos os snapshots de cartões; cartões históricos ausentes foram considerados zero.');
      }
    });
  }
  return {
    campeonatos: lista.map(function (item) { return { id: item.id, nome: item.nome, temporada: item.temporada, status: item.status }; }),
    campeonatoId: contexto ? contexto.campeonato.id : '',
    campeonato: contexto ? { id: contexto.campeonato.id, nome: contexto.campeonato.nome,
      temporada: contexto.campeonato.temporada, status: contexto.campeonato.status } : null,
    estrutura: contexto ? contexto.estrutura : null, grupos: grupos, fases: contexto ? contexto.fases : [],
    equipes: equipes, campos: contexto ? contexto.campos : lerCamposTabela_().campos,
    // Os snapshots permanecem no Drive e nos endpoints de resultado, nao na lista de jogos.
    jogos: jogos.map(function (jogo) {
      const resumo = Object.assign({}, jogo);
      delete resumo.resultado;
      return resumo;
    }), criterios: criterios,
    criterioOpcoes: TABELA_CRITERIO_OPCOES.map(function (item) { return { id: item.id, nome: item.nome }; }),
    avisos: avisosLegado,
    empatesOrganizacao: resultadoGeral.empates.concat.apply(resultadoGeral.empates,
      resultadoGrupos.map(function (grupo) { return grupo.empatesOrganizacao; })),
    classificacao: {
      geral: resultadoGeral.linhas.map(resumirLinhaClassificacao_),
      empatesOrganizacao: resultadoGeral.empates,
      grupos: resultadoGrupos.map(function (grupo) {
        return Object.assign({}, grupo, { linhas: grupo.linhas.map(resumirLinhaClassificacao_) });
      })
    },
    revisao: contexto ? revisaoTabela_(contexto) : '', podeEditar: true
  };
}

function resumirLinhaClassificacao_(linha) {
  const resumo = Object.assign({}, linha);
  // O cliente resolve o escudo pelo equipeId na colecao unica de equipes.
  delete resumo.escudo;
  return resumo;
}

function carregarTabelaCampeonatoAtual(campeonatoId) {
  sessaoCampeonato_();
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const lista = campeonatos_();
    const id = String(campeonatoId || '').trim() || (lista.length ? lista[0].id : '');
    const recursos = recursosTabelaCampeonato_(true);
    return respostaEsportivaAtual_(montarTelaTabela_(lista, id ? contextoTabela_(id, lista, true, recursos) : null));
  } finally { lock.releaseLock(); }
}

function recursosTabelaCampeonato_(garantirRegistro) {
  return { camposDoc: lerCamposTabela_(),
    registro: garantirRegistro ? equipesRegistro_(true) : lerRegistroEquipes_(),
    ativas: obterEquipes_().map(chaveEquipe_) };
}

function listarSumulasCampeonato() {
  sessaoCampeonato_();
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const lista = campeonatos_(), recursos = recursosTabelaCampeonato_();
    const jogos = [];
    const equipes = {};
    lista.forEach(function (campeonato) {
      const contexto = contextoTabela_(campeonato.id, lista, true, recursos);
      contexto.jogos.forEach(function (jogo) {
        if (jogo.status !== 'encerrado' || !jogo.resultado) return;
        [jogo.mandanteId, jogo.visitanteId].forEach(function (id) {
          equipes[id] = contexto.equipes.find(function (item) { return item.id === id; });
        });
        jogos.push({
          id: jogo.id, campeonatoId: campeonato.id, campeonatoNome: campeonato.nome, temporada: campeonato.temporada,
          mandanteId: jogo.mandanteId, visitanteId: jogo.visitanteId, rodada: jogo.rodada,
          faseNome: contexto.fases.find(function (item) { return item.id === jogo.faseId; }).nome,
          grupoNome: (contexto.grupos.find(function (item) { return item.id === jogo.grupoId; }) || {}).nome || '',
          campoNome: contexto.campos.find(function (item) { return item.id === jogo.campoId; }).nome,
          data: jogo.data, hora: jogo.hora, golsMandante: jogo.golsMandante, golsVisitante: jogo.golsVisitante,
          resultadoDisponivel: true
        });
      });
    });
    jogos.sort(function (a, b) { return (b.data + b.hora).localeCompare(a.data + a.hora) || a.id.localeCompare(b.id); });
    return {
      campeonatos: lista.map(function (item) { return { id: item.id, nome: item.nome, temporada: item.temporada }; }),
      equipes: Object.keys(equipes).map(function (id) { return equipes[id]; }), jogos: jogos, podeEditar: true
    };
  } finally { lock.releaseLock(); }
}

function consultarSumulaCampeonato(payload) {
  sessaoCampeonato_();
  const dados = payload || {}, lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const contexto = contextoTabela_(String(dados.campeonatoId || '').trim(), campeonatos_(), true, recursosTabelaCampeonato_());
    const jogo = contexto.jogos.find(function (item) { return item.id === dados.id; });
    if (!jogo || jogo.status !== 'encerrado' || !jogo.resultado) throw new Error('Súmula finalizada não encontrada. Atualize a lista.');
    const equipes = [jogo.mandanteId, jogo.visitanteId].map(function (id, indice) {
      const equipe = contexto.equipes.find(function (item) { return item.id === id; });
      const salvo = jogo.resultado.equipes.find(function (item) { return item.id === id; });
      const resposta = { id: id, nome: equipe.nome, escudo: equipe.escudo, lado: indice ? 'visitante' : 'mandante' };
      ['atletas', 'comissao'].forEach(function (tipo) {
        resposta[tipo] = salvo[tipo].map(function (pessoa) {
          const retorno = Object.assign({ numeroJogo: '', participou: false, golsContra: 0, amarelos: 0, vermelho: false }, pessoa);
          if (tipo === 'atletas' && retorno.vermelho === true && !retorno.vermelhoTipo) retorno.vermelhoTipo = 'direto';
          return retorno;
        });
      });
      anotarDisciplinaAutomaticaResultadoTabela_(contexto.jogos, jogo, [resposta]);
      return resposta;
    });
    return {
      campeonatoId: contexto.campeonato.id, campeonato: { id: contexto.campeonato.id, nome: contexto.campeonato.nome, temporada: contexto.campeonato.temporada },
      fase: contexto.fases.find(function (item) { return item.id === jogo.faseId; }),
      jogo: jogo, resultado: jogo.resultado, equipes: equipes, podeEditar: false,
      avisos: avisosResultadoTabela_(jogo, equipes).concat(avisosDisciplinaLegadaTabela_(contexto.jogos, jogo))
    };
  } finally { lock.releaseLock(); }
}

function mutarTabelaCampeonato_(payload, operacao, global) {
  sessaoCampeonato_();
  const dados = payload || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const lista = campeonatos_();
    const contexto = contextoTabela_(String(dados.campeonatoId || '').trim(), lista, true, recursosTabelaCampeonato_(true));
    if (typeof dados.revisao !== 'string' || dados.revisao !== revisaoTabela_(contexto)) {
      throw new Error('A tabela foi alterada. Recarregue antes de salvar novamente.');
    }
    const infracoesAntes = infracoesDisciplinaTabela_(contexto.doc.jogos);
    operacao(contexto, dados, lista);
    validarNovasInfracoesDisciplinaTabela_(infracoesAntes, contexto.doc.jogos);
    // Toda a validação precede a única operação de persistência.
    contexto.jogos = contexto.doc.jogos;
    contexto.criterios = contexto.doc.criterios;
    contexto.campos = contexto.camposDoc.campos;
    contexto.grupos = gruposTabela_(contexto.doc, esqueletoTabela_(contexto.estrutura), contexto.equipes, contexto.estrutura);
    contexto.doc.jogos.forEach(function (jogo) { validarJogoTabela_(jogo, contexto, jogo); });
    if (global) {
      contexto.camposDoc.revisao = Utilities.getUuid();
      gravarListaCadastroDrive_(TABELA_CAMPOS_ARQUIVO, TABELA_CAMPOS_CHAVE, [contexto.camposDoc]);
    } else {
      contexto.doc.revisao = Utilities.getUuid();
      gravarListaCadastroDrive_(arquivoTabelaCampeonato_(contexto.campeonato.id),
        chaveTabelaCampeonato_(contexto.campeonato.id), [contexto.doc]);
    }
    return respostaEsportivaAtual_(montarTelaTabela_(lista, contexto));
  } finally { lock.releaseLock(); }
}

function salvarJogoCampeonato(payload) {
  return mutarTabelaCampeonato_(payload, function (contexto, dados) {
    const id = String(dados.id || '').trim();
    const existente = contexto.doc.jogos.find(function (item) { return item.id === id; });
    if (id && !existente) throw new Error('Jogo não encontrado.');
    const entrada = Object.assign({}, existente || {}, dados);
    const fechado = existente && (existente.status === 'encerrado' || existente.resultado);
    ['golsMandante', 'golsVisitante', 'resultado'].forEach(function (chave) {
      if (!Object.prototype.hasOwnProperty.call(dados, chave)) return;
      const esperado = existente ? existente[chave] : (chave === 'resultado' ? undefined : null);
      if (JSON.stringify(dados[chave]) !== JSON.stringify(esperado)) {
        throw new Error('Lance ou corrija o placar pela tela de resultado, não pela edição do jogo.');
      }
    });
    if (fechado) {
      ['status', 'faseId', 'grupoId', 'mandanteId', 'visitanteId'].forEach(function (chave) {
        if (Object.prototype.hasOwnProperty.call(dados, chave) && dados[chave] !== existente[chave]) {
          throw new Error('Não é possível alterar status, fase, grupo ou equipes de um jogo encerrado.');
        }
      });
    } else if (['agendado', 'adiado', 'cancelado'].indexOf(entrada.status) === -1) {
      throw new Error('Encerre o jogo pela tela de resultado.');
    }
    const jogo = validarJogoTabela_(entrada, contexto, existente);
    if (existente) contexto.doc.jogos[contexto.doc.jogos.indexOf(existente)] = jogo;
    else contexto.doc.jogos.push(jogo);
  }, false);
}

function booleanoResultadoTabela_(valor, nome) {
  if (typeof valor !== 'boolean') throw new Error(nome + ' deve ser verdadeiro ou falso.');
  return valor;
}

function inteiroResultadoTabela_(valor, maximo, nome) {
  if (typeof valor !== 'number') throw new Error(nome + ' deve ser um número inteiro.');
  return inteiroTabela_(valor, 0, maximo, nome);
}

function eventosResultadoTabela_(dados, atleta, legado) {
  if (!dados || typeof dados !== 'object') throw new Error('Informe os eventos de cada participante.');
  const eventos = {
    participou: booleanoResultadoTabela_(dados.participou, 'Participação'),
    amarelos: inteiroResultadoTabela_(dados.amarelos, 2, 'Cartões amarelos'),
    vermelho: booleanoResultadoTabela_(dados.vermelho, 'Cartão vermelho')
  };
  if (atleta) {
    const tipoVermelho = dados.vermelhoTipo == null ? '' : dados.vermelhoTipo;
    if (eventos.vermelho && !tipoVermelho && !legado) {
      throw new Error('Informe se o cartão vermelho foi direto ou por segundo amarelo.');
    }
    if (tipoVermelho && ['direto', 'segundo-amarelo'].indexOf(tipoVermelho) === -1) {
      throw new Error('O tipo de cartão vermelho é inválido.');
    }
    if (eventos.vermelho && tipoVermelho === 'segundo-amarelo' && eventos.amarelos !== 2) {
      throw new Error('Expulsão por segundo amarelo exige dois cartões amarelos na partida.');
    }
    eventos.vermelhoTipo = eventos.vermelho ? (tipoVermelho || 'direto') : '';
    eventos.numeroJogo = dados.numeroJogo === undefined || dados.numeroJogo === ''
      ? '' : inteiroResultadoTabela_(dados.numeroJogo, 999, 'Número do atleta na partida');
    eventos.gols = inteiroResultadoTabela_(dados.gols, 999, 'Gols do atleta');
    eventos.golsContra = inteiroResultadoTabela_(dados.golsContra, 999, 'Gols contra');
  }
  return eventos;
}

function informacoesResultadoTabela_(dados, jogo) {
  if (!dados || typeof dados !== 'object' || Array.isArray(dados)) throw new Error('Informe os detalhes do resultado.');
  const wo = booleanoResultadoTabela_(dados.wo, 'WO');
  const penaltis = booleanoResultadoTabela_(dados.penaltis, 'Pênaltis');
  const prorrogacao = booleanoResultadoTabela_(dados.prorrogacao, 'Prorrogação');
  if (typeof dados.woEquipeId !== 'string' || (wo && [jogo.mandanteId, jogo.visitanteId].indexOf(dados.woEquipeId) === -1)) {
    throw new Error('Informe a equipe ausente no WO.');
  }
  if (typeof dados.observacoes !== 'string' || dados.observacoes.length > 2000) {
    throw new Error('As observações devem ter no máximo 2000 caracteres.');
  }
  return {
    wo: wo, woEquipeId: wo ? dados.woEquipeId : '', prorrogacao: prorrogacao, penaltis: penaltis,
    golsPenaltisMandante: penaltis ? inteiroResultadoTabela_(dados.golsPenaltisMandante, 999, 'Pênaltis do mandante') : null,
    golsPenaltisVisitante: penaltis ? inteiroResultadoTabela_(dados.golsPenaltisVisitante, 999, 'Pênaltis do visitante') : null,
    observacoes: dados.observacoes
  };
}

function equipesResultadoValidasTabela_(equipes, jogo) {
  idsUnicosTabela_(equipes, 'equipes do resultado');
  if (equipes.length !== 2 || ![jogo.mandanteId, jogo.visitanteId].every(function (id) {
    return equipes.some(function (equipe) { return equipe.id === id; });
  })) throw new Error('Informe exatamente as duas equipes do jogo.');
  equipes.forEach(function (equipe) {
    ['atletas', 'comissao'].forEach(function (tipo) { idsUnicosTabela_(equipe[tipo], tipo + ' do resultado'); });
  });
}

function validarResultadoSalvoTabela_(resultado, jogo) {
  if (jogo.status !== 'encerrado') throw new Error('Um resultado detalhado exige jogo encerrado.');
  const info = informacoesResultadoTabela_(resultado, jogo);
  Object.keys(info).forEach(function (chave) {
    if (info[chave] !== resultado[chave]) throw new Error('O resultado armazenado está inválido.');
  });
  equipesResultadoValidasTabela_(resultado.equipes, jogo);
  const ids = new Set();
  resultado.equipes.forEach(function (equipe) {
    ['atletas', 'comissao'].forEach(function (tipo) {
      equipe[tipo].forEach(function (pessoa) {
        if (ids.has(pessoa.id) || typeof pessoa.nome !== 'string' || !pessoa.nome.trim()) {
          throw new Error('Participantes armazenados inválidos ou repetidos.');
        }
        ids.add(pessoa.id);
        const eventos = eventosResultadoTabela_(
          Object.assign({ golsContra: 0, amarelos: 0, vermelho: false, participou: false }, pessoa),
          tipo === 'atletas', true);
        Object.keys(eventos).forEach(function (chave) {
          if (chave === 'numeroJogo' && pessoa.numeroJogo === undefined) return;
          if (chave === 'participou' && tipo === 'comissao' && pessoa.participou === undefined) return;
          if (chave === 'golsContra' && pessoa.golsContra === undefined) return;
          if ((chave === 'amarelos' || chave === 'vermelho') && pessoa[chave] === undefined) return;
          if (chave === 'vermelhoTipo' && pessoa.vermelhoTipo === undefined && pessoa.vermelho !== true) return;
          if (chave === 'vermelhoTipo' && pessoa.vermelhoTipo === undefined && pessoa.vermelho === true) return;
          if (eventos[chave] !== pessoa[chave]) throw new Error('Eventos armazenados inválidos.');
        });
        if (pessoa.cpf !== undefined && typeof pessoa.cpf !== 'string') {
          throw new Error('CPF armazenado do participante inválido.');
        }
        if (tipo === 'atletas') {
          if (typeof pessoa.dataNascimento !== 'string'
              || (typeof pessoa.numero !== 'string' && typeof pessoa.numero !== 'number')
              || (typeof pessoa.numero === 'number' && !Number.isFinite(pessoa.numero))) {
            throw new Error('Identificação do atleta armazenada inválida.');
          }
        } else if (typeof pessoa.cargo !== 'string') throw new Error('Cargo armazenado inválido.');
      });
    });
  });
}

function ordemJogoDisciplinaTabela_(jogo) {
  return String(jogo.data || '') + String(jogo.hora || '') + String(jogo.id || '');
}

function aliasesDisciplinaTabela_(jogos, identidades) {
  const pais = Object.create(null);
  function raiz(alias) {
    if (!pais[alias]) pais[alias] = alias;
    if (pais[alias] !== alias) pais[alias] = raiz(pais[alias]);
    return pais[alias];
  }
  function unir(a, b) {
    const raizA = raiz(a), raizB = raiz(b);
    if (raizA !== raizB) {
      if (raizA < raizB) pais[raizB] = raizA;
      else pais[raizA] = raizB;
    }
  }
  function adicionar(equipeId, pessoa) {
    if (!pessoa.id) return;
    const id = JSON.stringify([equipeId, 'id', String(pessoa.id)]);
    raiz(id);
    const cpf = somenteDigitos_(pessoa.cpf || '');
    if (cpfValido_(cpf)) unir(id, JSON.stringify([equipeId, 'cpf', cpf]));
  }
  (jogos || []).forEach(function (partida) {
    (partida.resultado && partida.resultado.equipes || []).forEach(function (equipe) {
      (equipe.atletas || []).forEach(function (pessoa) { adicionar(equipe.id, pessoa); });
    });
  });
  (identidades || []).forEach(function (pessoa) {
    adicionar(pessoa.equipeId, pessoa);
  });
  Object.keys(pais).forEach(function (alias) { pais[alias] = raiz(alias); });
  return pais;
}

function identidadeDisciplinaTabela_(equipeId, pessoa, aliases) {
  const id = pessoa && pessoa.id ? JSON.stringify([equipeId, 'id', String(pessoa.id)]) : '';
  const cpf = somenteDigitos_(pessoa && pessoa.cpf || '');
  const cpfAlias = cpfValido_(cpf) ? JSON.stringify([equipeId, 'cpf', cpf]) : '';
  return (id && aliases[id]) || (cpfAlias && aliases[cpfAlias]) || id || cpfAlias;
}

function calcularDisciplinaAutomaticaTabela_(jogos, antesDe, identidades) {
  const partidas = (jogos || []).filter(function (jogo) {
    return jogo.status === 'encerrado' && jogo.resultado && Array.isArray(jogo.resultado.equipes)
      && (!antesDe || ordemJogoDisciplinaTabela_(jogo) < ordemJogoDisciplinaTabela_(antesDe));
  }).slice().sort(function (a, b) {
    return ordemJogoDisciplinaTabela_(a).localeCompare(ordemJogoDisciplinaTabela_(b));
  });
  const aliases = aliasesDisciplinaTabela_(partidas, identidades);
  const estados = Object.create(null), infracoes = [];
  function chaveEstado(equipeId, pessoa) {
    return JSON.stringify([equipeId, identidadeDisciplinaTabela_(equipeId, pessoa, aliases)]);
  }
  partidas.forEach(function (jogo) {
    [jogo.mandanteId, jogo.visitanteId].forEach(function (equipeId) {
      const eventosEquipe = jogo.resultado.equipes.find(function (item) { return item.id === equipeId; });
      if (!eventosEquipe || !Array.isArray(eventosEquipe.atletas)) return;
      eventosEquipe.atletas.forEach(function (pessoa) {
        const chave = chaveEstado(equipeId, pessoa);
        const estado = estados[chave] || (estados[chave] = { amarelos: 0, pendencias: [] });
        const motivosAntes = estado.pendencias.slice();
        if (motivosAntes.length && pessoa.participou === true) {
          infracoes.push({
            jogoId: jogo.id, equipeId: equipeId, identidade: chave,
            atletaId: String(pessoa.id || ''), atleta: String(pessoa.nome || pessoa.id || 'Atleta'),
            pendencias: motivosAntes.slice()
          });
        } else if (motivosAntes.length && pessoa.participou === false) {
          estado.pendencias.shift();
        }
        const vermelho = pessoa.vermelho === true;
        const tipoVermelho = pessoa.vermelhoTipo || 'direto';
        const amarelos = Number.isInteger(pessoa.amarelos) ? pessoa.amarelos : 0;
        if (!(vermelho && tipoVermelho === 'segundo-amarelo')) estado.amarelos += amarelos;
        while (estado.amarelos >= 3) {
          estado.amarelos -= 3;
          estado.pendencias.push('3 cartões amarelos');
        }
        if (vermelho) {
          estado.pendencias.push(tipoVermelho === 'segundo-amarelo'
            ? 'expulsão por segundo amarelo' : 'cartão vermelho direto');
        }
      });
    });
  });
  return { estados: estados, infracoes: infracoes, aliases: aliases };
}

function infracoesDisciplinaTabela_(jogos) {
  return calcularDisciplinaAutomaticaTabela_(jogos).infracoes;
}

function validarNovasInfracoesDisciplinaTabela_(infracoesAntes, jogos) {
  const existentes = new Set((infracoesAntes || []).map(function (item) {
    return JSON.stringify([item.jogoId, item.equipeId, item.atletaId, item.pendencias.length]);
  }));
  const nova = infracoesDisciplinaTabela_(jogos).find(function (item) {
    return !existentes.has(JSON.stringify([item.jogoId, item.equipeId, item.atletaId, item.pendencias.length]));
  });
  if (nova) {
    throw new Error('Alteração não salva: ' + nova.atleta + ' está suspenso em ' + nova.jogoId
      + ' e participou. Pendência: ' + nova.pendencias.join(' + ') + '.');
  }
}

function elencosResultadoTabela_(contexto, jogo, persistirIds) {
  // A lista bruta preserva a situação ativa omitida pelo normalizador legado da comissão.
  const listas = { atletas: atletasCampeonato_(contexto.campeonato.id, persistirIds !== false),
    comissao: lerElencoBrutoOperacao_(contexto.campeonato.id, 'comissao') };
  garantirIdsHistoricoElenco_(contexto.campeonato.id, 'comissao', listas.comissao, persistirIds !== false);
  const identidades = new Set();
  const metadadosAtuais = [];
  const equipes = [jogo.mandanteId, jogo.visitanteId].map(function (id, indice) {
    const equipe = contexto.equipes.find(function (item) { return item.id === id; });
    const salvo = jogo.resultado && jogo.resultado.equipes.find(function (item) { return item.id === id; });
    const resposta = { id: id, nome: equipe.nome, escudo: equipe.escudo,
      lado: indice ? 'visitante' : 'mandante' };
    ['atletas', 'comissao'].forEach(function (tipo) {
      const atuais = listas[tipo].filter(function (pessoa) {
        return pessoa && String(pessoa.nome || '').trim() && pessoa.ativo !== false
          && chaveEquipe_(pessoa.timeVinculado) === chaveEquipe_(equipe.nome);
      });
      idsUnicosTabela_(atuais, tipo + ' do elenco');
      metadadosAtuais.push({ equipeId: id, tipo: tipo, pessoas: atuais.map(function (pessoa) {
        return tipo === 'atletas' ? { id: pessoa.id, nome: pessoa.nome, cpf: String(pessoa.cpf || ''), numero: pessoa.numero == null ? '' : pessoa.numero,
          dataNascimento: String(pessoa.dataNascimento || '') }
          : { id: pessoa.id, nome: pessoa.nome, cpf: String(pessoa.cpf || ''), cargo: String(pessoa.cargo || 'Comissão Técnica') };
      }) });
      const anteriores = salvo ? salvo[tipo] : [];
      const pessoas = anteriores.concat(atuais.filter(function (pessoa) {
        return !anteriores.some(function (anterior) { return anterior.id === pessoa.id; });
      }));
      resposta[tipo] = pessoas.map(function (pessoa) {
        if (identidades.has(pessoa.id)) throw new Error('Elencos com identificadores de participantes repetidos.');
        identidades.add(pessoa.id);
        const anterior = anteriores.find(function (item) { return item.id === pessoa.id; });
        const atual = listas[tipo].find(function (item) {
          return item.id === pessoa.id && chaveEquipe_(item.timeVinculado) === chaveEquipe_(equipe.nome);
        });
        const snapshot = anterior || pessoa;
        const item = {
          id: pessoa.id, nome: String(snapshot.nome), disponivel: atuais.some(function (atual) { return atual.id === pessoa.id; }),
          cpf: String(snapshot.cpf || (atual ? atual.cpf : '') || ''),
          participou: anterior && typeof anterior.participou === 'boolean' ? anterior.participou : false,
          amarelos: anterior && Number.isInteger(anterior.amarelos) ? anterior.amarelos : 0,
          vermelho: anterior && typeof anterior.vermelho === 'boolean' ? anterior.vermelho : false
        };
        if (tipo === 'atletas') {
          item.vermelhoTipo = anterior && anterior.vermelho === true
            ? (anterior.vermelhoTipo || 'direto') : '';
          item.numero = snapshot.numero == null ? '' : snapshot.numero;
          item.numeroJogo = anterior && anterior.numeroJogo !== undefined ? anterior.numeroJogo : '';
          item.dataNascimento = String(snapshot.dataNascimento || '');
          item.gols = anterior ? anterior.gols : 0;
          item.golsContra = anterior && anterior.golsContra !== undefined ? anterior.golsContra : 0;
          if (anterior && anterior.assistencias !== undefined) item.assistencias = anterior.assistencias;
        } else item.cargo = String(snapshot.cargo || 'Comissão Técnica');
        return item;
      });
    });
    return resposta;
  });
  const snapshots = equipes.map(function (equipe) {
    const snapshot = { id: equipe.id };
    ['atletas', 'comissao'].forEach(function (tipo) {
      snapshot[tipo] = equipe[tipo].map(function (pessoa) {
        return tipo === 'atletas' ? { id: pessoa.id, nome: pessoa.nome, cpf: pessoa.cpf, numero: pessoa.numero,
          dataNascimento: pessoa.dataNascimento, disponivel: pessoa.disponivel }
          : { id: pessoa.id, nome: pessoa.nome, cpf: pessoa.cpf, cargo: pessoa.cargo, disponivel: pessoa.disponivel };
      });
    });
    return snapshot;
  });
  Object.defineProperty(equipes, 'revisaoElencos', { value: JSON.stringify([metadadosAtuais, snapshots]) });
  return equipes;
}

function revisaoElencosResultadoTabela_(equipes) {
  // Detecta mudanças no cadastro atual mesmo quando a tela exibe a identificação histórica.
  return equipes.revisaoElencos;
}

function avisosResultadoTabela_(jogo, equipes) {
  const avisos = equipes.reduce(function (lista, equipe) {
    const adversaria = equipes.find(function (item) { return item.id !== equipe.id; });
    const total = equipe.atletas.reduce(function (soma, pessoa) { return soma + pessoa.gols; }, 0)
      + adversaria.atletas.reduce(function (soma, pessoa) { return soma + (pessoa.golsContra || 0); }, 0);
    const placar = equipe.id === jogo.mandanteId ? jogo.golsMandante : jogo.golsVisitante;
    if (placar !== null && total !== placar) lista.push('O total de gols de ' + equipe.nome + ', incluindo gols contra do adversário,'
      + ' (' + total + ') difere do placar manual (' + placar + '). O placar manual foi mantido.');
    return lista;
  }, []);
  if (jogo.resultado && jogo.resultado.equipes.some(function (equipe) {
    return (equipe.atletas || []).some(function (atleta) {
      return atleta.vermelho === true && !atleta.vermelhoTipo;
    });
  })) avisos.push('Cartão vermelho legado sem tipo explícito foi tratado como vermelho direto; revise a súmula se a expulsão foi por segundo amarelo.');
  return avisos;
}

function avisosDisciplinaLegadaTabela_(jogos, jogo) {
  const avisos = [];
  (jogos || []).filter(function (partida) {
    return partida.status === 'encerrado' && partida.resultado && Array.isArray(partida.resultado.equipes)
      && ordemJogoDisciplinaTabela_(partida) < ordemJogoDisciplinaTabela_(jogo);
  }).forEach(function (partida) {
    partida.resultado.equipes.forEach(function (equipe) {
      (equipe.atletas || []).forEach(function (atleta) {
        if (atleta.vermelho === true && !atleta.vermelhoTipo) {
          avisos.push('Jogo ' + partida.id + ': o vermelho legado de ' + String(atleta.nome || 'atleta')
            + ' foi tratado como direto. Revise o tipo se necessário.');
        }
      });
    });
  });
  return avisos;
}

function anotarDisciplinaAutomaticaResultadoTabela_(jogos, jogo, equipes) {
  const identidades = [];
  equipes.forEach(function (equipe) {
    equipe.atletas.forEach(function (atleta) {
      identidades.push({ equipeId: equipe.id, id: atleta.id, cpf: atleta.cpf });
    });
  });
  const calculo = calcularDisciplinaAutomaticaTabela_(jogos, jogo, identidades);
  equipes.forEach(function (equipe) {
    equipe.atletas.forEach(function (atleta) {
      const chave = JSON.stringify([equipe.id,
        identidadeDisciplinaTabela_(equipe.id, atleta, calculo.aliases)]);
      const estado = calculo.estados[chave] || { amarelos: 0, pendencias: [] };
      Object.assign(atleta, {
        amarelosAcumulados: estado.amarelos,
        jogosSuspensaoPendentes: estado.pendencias.length,
        motivoSuspensaoAutomatica: estado.pendencias.join(' + '),
        suspensaoAutomatica: estado.pendencias.length > 0
      });
    });
  });
  return equipes;
}

function listarResultadoJogoCampeonato(payload) {
  sessaoCampeonato_();
  equipesRegistro_();
  const dados = payload || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const contexto = contextoTabela_(String(dados.campeonatoId || '').trim(), campeonatos_(), true);
    const jogo = contexto.jogos.find(function (item) { return item.id === dados.id; });
    if (!jogo) throw new Error('Jogo não encontrado.');
    const equipes = anotarDisciplinaAutomaticaResultadoTabela_(
      contexto.jogos, jogo, elencosResultadoTabela_(contexto, jogo));
    const fase = contexto.fases.find(function (item) { return item.id === jogo.faseId; });
    const resultado = jogo.resultado || { wo: false, woEquipeId: '', prorrogacao: false, penaltis: false,
      golsPenaltisMandante: null, golsPenaltisVisitante: null, observacoes: '' };
    const info = {};
    ['wo', 'woEquipeId', 'prorrogacao', 'penaltis', 'golsPenaltisMandante', 'golsPenaltisVisitante', 'observacoes']
      .forEach(function (chave) { info[chave] = resultado[chave]; });
    return { campeonatoId: contexto.campeonato.id, jogo: jogo,
      campeonato: { id: contexto.campeonato.id, nome: contexto.campeonato.nome, temporada: contexto.campeonato.temporada },
      fase: { id: fase.id, nome: fase.nome, tipo: fase.tipo }, revisao: revisaoTabela_(contexto),
      revisaoElencos: revisaoElencosResultadoTabela_(equipes), podeEditar: true,
      equipes: equipes, resultado: info,
      avisos: avisosResultadoTabela_(jogo, equipes).concat(avisosDisciplinaLegadaTabela_(contexto.jogos, jogo)) };
  } finally { lock.releaseLock(); }
}

function salvarResultadoJogoCampeonato(payload) {
  let avisos;
  const tela = mutarTabelaCampeonato_(payload, function (contexto, dados) {
    const jogo = contexto.jogos.find(function (item) { return item.id === dados.id; });
    if (!jogo) throw new Error('Jogo não encontrado.');
    const elencos = elencosResultadoTabela_(contexto, jogo, false);
    if (typeof dados.revisaoElencos !== 'string' || dados.revisaoElencos !== revisaoElencosResultadoTabela_(elencos)) {
      throw new Error('Os elencos foram alterados. Recarregue o resultado antes de salvar.');
    }
    equipesResultadoValidasTabela_(dados.equipes, jogo);
    const resultado = informacoesResultadoTabela_(dados.resultado, jogo);
    resultado.equipes = elencos.map(function (equipe) {
      const entrada = dados.equipes.find(function (item) { return item.id === equipe.id; });
      const snapshot = { id: equipe.id };
      ['atletas', 'comissao'].forEach(function (tipo) {
        if (entrada[tipo].length !== equipe[tipo].length) throw new Error('Envie todos os participantes exibidos no resultado.');
        snapshot[tipo] = entrada[tipo].map(function (pessoa) {
          const confiavel = equipe[tipo].find(function (item) { return item.id === pessoa.id; });
          if (!confiavel) throw new Error('Participante não pertence a este elenco e tipo de cadastro.');
          const salvo = Object.assign({}, confiavel, eventosResultadoTabela_(pessoa, tipo === 'atletas'));
          delete salvo.disponivel;
          delete salvo.suspensaoAutomatica;
          delete salvo.motivoSuspensaoAutomatica;
          delete salvo.jogosSuspensaoPendentes;
          delete salvo.amarelosAcumulados;
          return salvo;
        });
      });
      return snapshot;
    });
    const atualizado = Object.assign({}, jogo, {
      status: 'encerrado',
      golsMandante: inteiroResultadoTabela_(dados.golsMandante, 999, 'Gols do mandante'),
      golsVisitante: inteiroResultadoTabela_(dados.golsVisitante, 999, 'Gols do visitante'),
      resultado: resultado
    });
    validarJogoTabela_(atualizado, contexto, jogo);
    contexto.doc.jogos[contexto.doc.jogos.indexOf(jogo)] = atualizado;
    const infracaoNoJogo = infracoesDisciplinaTabela_(contexto.doc.jogos).find(function (item) {
      return item.jogoId === atualizado.id;
    });
    if (infracaoNoJogo) {
      throw new Error('Resultado não salvo: ' + infracaoNoJogo.atleta + ' está suspenso e participou. Pendência: '
        + infracaoNoJogo.pendencias.join(' + ') + '.');
    }
    avisos = avisosResultadoTabela_(atualizado, elencos.map(function (equipe, indice) {
      return Object.assign({}, equipe, { atletas: resultado.equipes[indice].atletas });
    }));
  }, false);
  tela.avisos = tela.avisos.concat(avisos);
  tela.recado = 'Resultado salvo. O placar manual inclui a prorrogação. Suspensões automáticas são recalculadas pelos cartões e jogos finalizados.';
  return tela;
}

function removerJogoCampeonato(payload) {
  return mutarTabelaCampeonato_(payload, function (contexto, dados) {
    const indice = contexto.doc.jogos.findIndex(function (jogo) { return jogo.id === dados.id; });
    if (indice === -1) throw new Error('Jogo não encontrado.');
    contexto.doc.jogos.splice(indice, 1);
  }, false);
}

function salvarGruposTabelaCampeonato(payload) {
  return mutarTabelaCampeonato_(payload, function (contexto, dados) {
    idsUnicosTabela_(dados.grupos, 'grupos');
    if (dados.grupos.length !== contexto.grupos.length || dados.grupos.some(function (grupo) {
      return !contexto.grupos.some(function (item) { return item.id === grupo.id; }) || !Array.isArray(grupo.equipeIds);
    })) throw new Error('Informe todos os grupos configurados, sem incluir outros.');
    contexto.doc.grupos = dados.grupos.map(function (grupo) { return { id: grupo.id, equipeIds: grupo.equipeIds.slice() }; });
    // Os jogos existentes, mesmo não encerrados, devem continuar no mesmo grupo.
  }, false);
}

function salvarCriteriosTabelaCampeonato(payload) {
  return mutarTabelaCampeonato_(payload, function (contexto, dados) {
    contexto.doc.criterios = validarCriteriosTabela_(dados.criterios);
  }, false);
}

function salvarDesempateOrganizacaoTabela(payload) {
  const sessao = sessaoCampeonato_();
  const tela = mutarTabelaCampeonato_(payload, function (contexto, dados, lista) {
    if (typeof dados.escopo !== 'string' || typeof dados.assinaturaEmpate !== 'string'
        || !dados.assinaturaEmpate || !Array.isArray(dados.equipeIds)
        || !dados.equipeIds.length || dados.equipeIds.some(function (id) {
          return typeof id !== 'string' || !id;
        }) || new Set(dados.equipeIds).size !== dados.equipeIds.length) {
      throw new Error('Informe um desempate e uma ordem de equipes válidos.');
    }
    if (typeof dados.motivo !== 'string' || !dados.motivo.trim() || dados.motivo.length > 1000) {
      throw new Error('Informe o motivo da organização manual (até 1000 caracteres).');
    }
    const tela = montarTelaTabela_(lista, contexto);
    const empate = tela.empatesOrganizacao.find(function (item) {
      return item.escopo === dados.escopo && item.assinaturaEmpate === dados.assinaturaEmpate;
    });
    if (!empate) throw new Error('O empate esportivo foi alterado. Recarregue a tabela antes de organizar.');
    if (dados.equipeIds.length !== empate.equipes.length
        || dados.equipeIds.some(function (id) {
          return !empate.equipes.some(function (equipe) { return equipe.id === id; });
        })) throw new Error('A ordem deve incluir exatamente todas as equipes empatadas.');
    const decisao = {
      escopo: empate.escopo, assinaturaEmpate: empate.assinaturaEmpate,
      equipeIds: dados.equipeIds.slice(), motivo: dados.motivo.trim(),
      registradoEm: new Date().toISOString(), registradoPor: sessao.usuario.nome
    };
    const indice = contexto.doc.desempatesOrganizacao.findIndex(function (item) {
      return item.escopo === decisao.escopo && item.assinaturaEmpate === decisao.assinaturaEmpate;
    });
    if (indice === -1) contexto.doc.desempatesOrganizacao.push(decisao);
    else contexto.doc.desempatesOrganizacao[indice] = decisao;
  }, false);
  tela.recado = 'Organização manual do empate registrada.';
  return tela;
}

function removerDesempateOrganizacaoTabela(payload) {
  const dados = payload || {};
  const tela = mutarTabelaCampeonato_(dados, function (contexto, entrada, lista) {
    if (typeof entrada.escopo !== 'string' || typeof entrada.assinaturaEmpate !== 'string'
        || !entrada.assinaturaEmpate) throw new Error('Informe o empate cuja decisão será removida.');
    const tela = montarTelaTabela_(lista, contexto);
    const empate = tela.empatesOrganizacao.find(function (item) {
      return item.escopo === entrada.escopo && item.assinaturaEmpate === entrada.assinaturaEmpate;
    });
    if (!empate) throw new Error('O empate esportivo foi alterado. Recarregue a tabela antes de remover a decisão.');
    const indice = contexto.doc.desempatesOrganizacao.findIndex(function (item) {
      return item.escopo === empate.escopo && item.assinaturaEmpate === empate.assinaturaEmpate;
    });
    if (indice === -1) throw new Error('Não há decisão manual registrada para este empate.');
    contexto.doc.desempatesOrganizacao.splice(indice, 1);
  }, false);
  tela.recado = 'Decisão manual removida.';
  return tela;
}

function salvarCampoCampeonato(payload) {
  return mutarTabelaCampeonato_(payload, function (contexto, dados) {
    const nome = limparCampo_(dados.nome || '', 120);
    const endereco = limparCampo_(dados.endereco || '', 300);
    if (!nome) throw new Error('Informe o nome do campo.');
    if (typeof dados.ativo !== 'boolean') throw new Error('Informe se o campo está ativo.');
    const id = String(dados.id || '').trim();
    const indice = contexto.campos.findIndex(function (campo) { return campo.id === id; });
    if (id && indice === -1) throw new Error('Campo não encontrado.');
    if (contexto.campos.some(function (campo) { return campo.id !== id && chaveEquipe_(campo.nome) === chaveEquipe_(nome); })) {
      throw new Error('Já existe um campo com esse nome.');
    }
    const campo = { id: id || Utilities.getUuid(), nome: nome, endereco: endereco, ativo: dados.ativo };
    if (indice === -1) contexto.campos.push(campo);
    else contexto.campos[indice] = campo;
  }, true);
}

function removerCampoCampeonato(payload) {
  return mutarTabelaCampeonato_(payload, function (contexto, dados, lista) {
    const indice = contexto.campos.findIndex(function (campo) { return campo.id === dados.id; });
    if (indice === -1) throw new Error('Campo não encontrado.');
    if (lista.some(function (campeonato) {
      return lerTabelaCampeonato_(campeonato.id).jogos.some(function (jogo) { return jogo.campoId === dados.id; });
    })) throw new Error('Este campo está em uso em jogos. Inative-o para preservar o histórico.');
    contexto.campos.splice(indice, 1);
  }, true);
}

function validarAlteracaoEstruturaTabela_(campeonato) {
  const doc = lerTabelaCampeonato_(campeonato.id);
  const estrutura = estruturaCampeonato_(campeonato.id, campeonato);
  const esqueleto = esqueletoTabela_(estrutura);
  const contexto = {
    fases: esqueleto.fases, grupos: gruposTabela_(doc, esqueleto, equipesTabela_(campeonato.id, true), estrutura),
    equipes: equipesTabela_(campeonato.id, true), campos: lerCamposTabela_().campos, jogos: doc.jogos
  };
  doc.jogos.forEach(function (jogo) { validarJogoTabela_(jogo, contexto, jogo); });
}

function impedirRemocaoEquipeTabela_(campeonatoId, nomeChave) {
  const equipe = lerRegistroEquipes_().find(function (item) { return chaveEquipe_(item.nome) === nomeChave; });
  if (!equipe) return;
  const lista = campeonatos_().filter(function (item) { return !campeonatoId || item.id === campeonatoId; });
  lista.forEach(function (campeonato) {
    const doc = lerTabelaCampeonato_(campeonato.id);
    if (doc.jogos.some(function (jogo) { return jogo.mandanteId === equipe.id || jogo.visitanteId === equipe.id; })
        || doc.grupos.some(function (grupo) { return grupo.equipeIds.indexOf(equipe.id) !== -1; })) {
      throw new Error('Esta equipe está em uso na tabela. Remova seus jogos e sua atribuição de grupo antes de desvincular.');
    }
  });
}

function removerCadastroTabelaCampeonato_(id) {
  invalidarIndiceValidacao_(id);
  const arquivos = pastaRaizProjeto_().getFilesByName(arquivoTabelaCampeonato_(id));
  while (arquivos.hasNext()) arquivos.next().setTrashed(true);
  PropertiesService.getScriptProperties().deleteProperty(chaveTabelaCampeonato_(id));
}

function escaparSumulaTabela_(valor) {
  return String(valor === undefined || valor === null ? '' : valor).replace(/[&<>"']/g, function (caractere) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[caractere];
  });
}

function cpfSumulaTabela_(valor) {
  const digitos = String(valor || '').replace(/\D/g, '');
  return digitos.length === 11 ? '***' + digitos.slice(3, 7) + '****' : '—';
}

function suspensosSumulaTabela_(controle, campeonato) {
  const competicao = chaveEquipe_(campeonato.nome);
  const suspensos = Object.create(null);
  controle.registros.forEach(function (item) {
    const equipe = chaveEquipe_(item.equipe);
    const pessoa = chaveEquipe_(item.punido);
    const tipo = chaveEquipe_(item.tipo);
    // Só punições APROVADAS pela diretoria suspendem na tabela de súmulas.
    if (!item.aprovada || !competicao || !equipe || !pessoa || chaveEquipe_(item.competicao) !== competicao
        || chaveEquipe_(item.status) !== 'DEFINIDA'
        || !/^A CUMPRIR(?:\b|$)/.test(chaveEquipe_(item.situacao))
        || (tipo !== 'ATLETA' && tipo !== 'COMISSAO TECNICA')) return;
    suspensos[JSON.stringify([equipe, tipo, pessoa])] = true;
  });
  return suspensos;
}

function suspensoesAutomaticasSumulaTabela_(jogos, jogo, equipes, calculo) {
  calculo = calculo || calcularDisciplinaAutomaticaTabela_(jogos, jogo, equipes.reduce(function (lista, item) {
    return lista.concat(item.atletas.map(function (atleta) {
      return { equipeId: item.equipe.id, id: atleta.id, cpf: atleta.cpf };
    }));
  }, []));
  const suspensos = Object.create(null);
  equipes.forEach(function (item) {
    item.atletas.forEach(function (atleta) {
      const chave = JSON.stringify([item.equipe.id,
        identidadeDisciplinaTabela_(item.equipe.id, atleta, calculo.aliases)]);
      const estado = calculo.estados[chave];
      if (estado && estado.pendencias.length) {
        suspensos[chave] = { jogos: estado.pendencias.length, motivo: estado.pendencias.join(' + ') };
      }
    });
  });
  return suspensos;
}

const SUMULA_ATLETAS_POR_FOLHA = 18;

function painelSumulaTabela_(equipe, atletas, comissao, suspensos, automaticos, aliases, pagina) {
  if (pagina === undefined) {
    pagina = automaticos;
    automaticos = Object.create(null);
    aliases = Object.create(null);
  }
  automaticos = automaticos || Object.create(null);
  aliases = aliases || Object.create(null);
  const e = escaparSumulaTabela_;
  const chave = chaveEquipe_(equipe.nome);
  function nomePessoa(item, tipo) {
    const suspensoManual = suspensos[JSON.stringify([chave, tipo, chaveEquipe_(item.nome)])];
    const identidade = tipo === 'ATLETA'
      ? identidadeDisciplinaTabela_(equipe.id, item, aliases) : '';
    const suspensoAutomatico = tipo === 'ATLETA' && automaticos[JSON.stringify([equipe.id, identidade])];
    const suspenso = suspensoManual || suspensoAutomatico;
    const detalhe = suspensoAutomatico
      ? ' — ' + suspensoAutomatico.motivo + ' (' + suspensoAutomatico.jogos + ' jogo(s))'
      : '';
    return {
      classe: suspenso ? ' class="suspenso"' : '',
      nome: e(item.nome) + (suspenso ? ' <strong>SUSPENSO' + e(detalhe) + '</strong>' : '')
    };
  }
  function vazias(quantidade, colunas) {
    let linhas = '';
    for (let i = 0; i < quantidade; i++) {
      linhas += '<tr class="linha"><td>&nbsp;</td>' + '<td></td>'.repeat(colunas - 1) + '</tr>';
    }
    return linhas;
  }
  const membros = comissao.slice(pagina * 4, (pagina + 1) * 4);
  const elenco = atletas.slice(pagina * SUMULA_ATLETAS_POR_FOLHA, (pagina + 1) * SUMULA_ATLETAS_POR_FOLHA);
  let html = '<table class="identidade"><tr><td>'
    + (equipe.escudo ? '<img class="escudo" alt="Escudo da equipe" src="' + e(equipe.escudo) + '">' : '')
    + '<strong>' + e(equipe.nome) + '</strong></td></tr></table>'
    + '<table class="comissao"><colgroup><col style="width:18%"><col style="width:42%">'
    + '<col style="width:28%"><col style="width:6%"><col style="width:6%"></colgroup>'
    + '<thead><tr><th colspan="5">COMISSÃO TÉCNICA</th></tr>'
    + '<tr><th>CPF</th><th>Nome — Cargo</th><th>Assinatura</th><th>CA</th><th>CV</th></tr></thead><tbody>';
  membros.forEach(function (item) {
    const pessoa = nomePessoa(item, 'COMISSAO TECNICA');
    html += '<tr' + pessoa.classe + '><td>' + e(cpfSumulaTabela_(item.cpf)) + '</td><td class="nome">'
      + pessoa.nome + ' — ' + e(item.cargo || 'Comissão Técnica') + '</td><td></td><td></td><td></td></tr>';
  });
  html += vazias(4 - membros.length, 5) + '</tbody></table>'
    + '<table class="atletas"><colgroup><col style="width:16%"><col style="width:40%">'
    + '<col style="width:6%"><col style="width:11%"><col style="width:11%">'
    + '<col style="width:5%"><col style="width:5%"><col style="width:6%"></colgroup>'
    + '<thead><tr><th colspan="8">ATLETAS</th></tr><tr><th rowspan="2">CPF</th><th rowspan="2">Nome</th>'
    + '<th rowspan="2">Nº</th><th colspan="2">Substituições</th><th rowspan="2">CA</th><th rowspan="2">CV</th>'
    + '<th rowspan="2">Gols</th></tr><tr><th>Entrada</th><th>Saída</th></tr></thead><tbody>';
  elenco.forEach(function (item) {
    const pessoa = nomePessoa(item, 'ATLETA');
    html += '<tr' + pessoa.classe + '><td>' + e(cpfSumulaTabela_(item.cpf)) + '</td><td class="nome">'
      + pessoa.nome + '</td><td>' + e(item.numero) + '</td>' + '<td></td>'.repeat(5) + '</tr>';
  });
  html += vazias(SUMULA_ATLETAS_POR_FOLHA - elenco.length, 8) + '</tbody></table>'
    + '<table class="substituicoes"><colgroup><col style="width:8%"><col style="width:21%"><col style="width:21%">'
    + '<col style="width:8%"><col style="width:21%"><col style="width:21%"></colgroup>'
    + '<thead><tr><th colspan="6">SUBSTITUIÇÕES — NÚMEROS DOS ATLETAS</th></tr>'
    + '<tr><th>Nº</th><th>Entra</th><th>Sai</th><th>Nº</th><th>Entra</th><th>Sai</th></tr></thead><tbody>';
  for (let i = 1; i <= 5; i++) {
    html += '<tr><td>' + i + '</td><td></td><td></td><td>' + (i + 5) + '</td><td></td><td></td></tr>';
  }
  html += '</tbody></table><table class="suplemento"><thead><tr><th>GOLS CONTRA — JOGADOR / QUANTIDADE</th></tr></thead>'
    + '<tbody><tr class="anotacao"><td></td></tr></tbody></table>'
    + '<table><tr class="assinatura"><td>Capitão(ã) / assinatura:</td></tr></table>';
  return html;
}

function gerarSumulaJogoCampeonato(payload) {
  sessaoCampeonato_();
  equipesRegistro_();
  const dados = payload || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  let html;
  let nome;
  try {
    const contexto = contextoTabela_(String(dados.campeonatoId || '').trim(), campeonatos_(), true);
    const jogo = contexto.jogos.find(function (item) { return item.id === dados.id; });
    if (!jogo) throw new Error('Jogo não encontrado.');
    const campo = contexto.campos.find(function (item) { return item.id === jogo.campoId; });
    const fase = contexto.fases.find(function (item) { return item.id === jogo.faseId; });
    const grupo = contexto.grupos.find(function (item) { return item.id === jogo.grupoId; });
    const atletas = atletasCampeonato_(contexto.campeonato.id);
    // O normalizador público da comissão legada não expõe o campo ativo.
    const comissao = lerElencoBrutoOperacao_(contexto.campeonato.id, 'comissao');
    const e = escaparSumulaTabela_;
    // A leitura é obrigatória: uma falha não pode aparentar ausência de suspensões.
    const controle = listarPunicoes();
    const suspensos = suspensosSumulaTabela_(controle, contexto.campeonato);
    const jogoEquipes = [jogo.mandanteId, jogo.visitanteId].map(function (id) {
      const equipe = contexto.equipes.find(function (item) { return item.id === id; });
      return {
        equipe: equipe,
        atletas: atletas.filter(function (item) {
          return item.ativo !== false && chaveEquipe_(item.timeVinculado) === chaveEquipe_(equipe.nome);
        })
      };
    });
    const identidadesDisciplina = jogoEquipes.reduce(function (lista, item) {
      return lista.concat(item.atletas.map(function (atleta) {
        return { equipeId: item.equipe.id, id: atleta.id, cpf: atleta.cpf };
      }));
    }, []);
    const calculoDisciplina = calcularDisciplinaAutomaticaTabela_(contexto.jogos, jogo, identidadesDisciplina);
    const suspensosAutomaticos = suspensoesAutomaticasSumulaTabela_(
      contexto.jogos, jogo, jogoEquipes, calculoDisciplina);
    const avisosLegadoDisciplina = avisosDisciplinaLegadaTabela_(contexto.jogos, jogo);
    const fuso = Session.getScriptTimeZone();
    const emitidoEm = Utilities.formatDate(new Date(), fuso, 'dd/MM/yyyy HH:mm:ss');
    const logoBlob = DriveApp.getFileById(CONFIG.logoFileId).getBlob();
    const logo = 'data:' + logoBlob.getContentType() + ';base64,' + Utilities.base64Encode(logoBlob.getBytes());
    html = '<!doctype html><html><head><meta charset="UTF-8"><style>'
      + '@page{size:A4 landscape;margin:5mm 10mm}body{margin:0;font:7.5pt Arial,sans-serif;line-height:1.05;color:#000}'
      + 'table{width:100%;border-collapse:collapse;table-layout:fixed;margin:0 0 1mm}'
      + 'th,td{border:0.2mm solid #000;padding:0.15mm 0.6mm;text-align:center;vertical-align:middle;overflow-wrap:break-word;word-wrap:break-word}'
      + 'th{font-size:7pt;background:#fff;color:#000}thead tr:first-child th{padding:0.7mm 0.6mm}td.nome{text-align:left;font-size:8pt}'
      + 'thead{display:table-header-group}tr{page-break-inside:avoid;break-inside:avoid}'
      + '.folha{page-break-before:always}.folha.primeira{page-break-before:auto}'
      + '.cabecalho td,.paineis>tbody>tr>td,.identidade td{border:0}'
      + '.cabecalho{margin-bottom:1mm;border-bottom:0.5mm solid #000}.cabecalho .marca{width:17mm}.logo{width:15mm;height:15mm}'
      + '.cabecalho .emissao{width:47mm;text-align:right;vertical-align:top;font-size:7pt}'
      + 'h1{font-size:12pt;margin:0.5mm 0;color:#000}'
      + '.placar{font-size:10pt;padding:0.8mm;margin-bottom:1mm}.caixa{display:inline-block;border:0.3mm solid #000;background:#fff;width:10mm;height:6mm;vertical-align:middle}'
      + '.paineis>tbody>tr>td{width:50%;padding:0 1mm;vertical-align:top}.paineis>tbody>tr{page-break-inside:auto}'
      + '.identidade td{height:11mm;font-size:10pt;color:#000}.escudo{width:10mm;height:10mm;vertical-align:middle;margin-right:2mm}'
      + '.atletas td,.comissao td{height:2.8mm}.linha{height:3.3mm}'
      + '.suspenso td{color:#b00020;background:#ffe6e6}.suspenso strong{font-size:7pt}'
      + '.substituicoes td{height:3.5mm}.anotacao{height:5mm}.assinatura{height:6mm;text-align:left}.relatorio{height:8mm}'
      + '.rodape{text-align:left;font-size:7pt;margin:1mm 0}'
      + '</style></head><body>';
    const equipes = [jogo.mandanteId, jogo.visitanteId].map(function (id) {
      const equipe = contexto.equipes.find(function (item) { return item.id === id; });
      const chave = chaveEquipe_(equipe.nome);
      const elenco = atletas.filter(function (item) { return item.ativo !== false && chaveEquipe_(item.timeVinculado) === chave; });
      const membros = comissao.filter(function (item) {
        return item && item.ativo !== false && String(item.nome || '').trim() && chaveEquipe_(item.timeVinculado) === chave;
      });
      return { equipe: equipe, atletas: elenco, comissao: membros };
    });
    // Blocos limitados por folha preservam todos os inscritos sem reduzir a fonte.
    const paginas = Math.max.apply(null, equipes.map(function (item) {
      return Math.max(1, Math.ceil(item.atletas.length / SUMULA_ATLETAS_POR_FOLHA), Math.ceil(item.comissao.length / 4));
    }));
    const dataJogo = String(jogo.data || '').replace(/^(\d{4})-(\d{2})-(\d{2})$/, '$3/$2/$1');
    for (let pagina = 0; pagina < paginas; pagina++) {
      html += '<section class="folha' + (pagina === 0 ? ' primeira' : '') + '">'
        + '<table class="cabecalho"><tr><td class="marca"><img class="logo" alt="AEUV" src="' + e(logo) + '"></td>'
        + '<td><strong>' + e(ASSOCIACAO_NOME) + '</strong><h1>' + e(contexto.campeonato.nome)
        + ' — ' + e(contexto.campeonato.temporada) + '</h1>'
        + e(fase.nome) + (grupo ? ' / ' + e(grupo.nome) : '') + ' / Rodada ' + e(jogo.rodada)
        + '<br>Local: ' + e(campo.nome) + ' — ' + e(campo.endereco)
        + '<br>Data: ' + e(dataJogo) + ' — Horário: ' + e(jogo.hora) + '</td>'
        + '<td class="emissao"><strong>SÚMULA — MANUAL</strong><br>Gerada em: ' + e(emitidoEm) + '<br>Fuso: ' + e(fuso)
        + '<br>Jogo: ' + e(jogo.id) + '<br>Folha ' + (pagina + 1) + '/' + paginas + '</td></tr></table>'
        + '<div class="placar" style="text-align:center">PLACAR: <span class="caixa">&nbsp;</span>'
        + ' × <span class="caixa">&nbsp;</span></div><table class="paineis"><tbody><tr>';
      equipes.forEach(function (item) {
        html += '<td>' + painelSumulaTabela_(item.equipe, item.atletas, item.comissao,
          suspensos, suspensosAutomaticos, calculoDisciplina.aliases, pagina) + '</td>';
      });
      html += '</tr></tbody></table>'
        + '<table><thead><tr><th>ARBITRAGEM — função</th><th>Nome</th><th>Documento</th><th>Assinatura</th>'
        + '<th>PERÍODO</th><th>Início</th><th>Fim</th></tr></thead><tbody>'
        + '<tr><td>Árbitro(a)</td><td></td><td></td><td></td><td>1º tempo</td><td></td><td></td></tr>'
        + '<tr><td>Auxiliar 1</td><td></td><td></td><td></td><td>2º tempo</td><td></td><td></td></tr>'
        + '<tr><td>Auxiliar 2</td><td></td><td></td><td></td><td>Prorrogação</td><td></td><td></td></tr>'
        + '<tr><td>Mesário(a)</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>'
        + '</tbody></table><table><thead><tr><th>RELATÓRIO / OBSERVAÇÕES</th></tr></thead>'
        + '<tbody><tr class="relatorio"><td></td></tr></tbody></table>'
        + '<p class="rodape">CA: cartão amarelo · CV: cartão vermelho · CPF parcialmente mascarado. '
        + 'Elencos e suspensões atuais, consultados na emissão; não representam o histórico na data do jogo.'
        + '<br>Suspensões: Controle de punições — atualizado em ' + e(controle.atualizadoEm || 'data não informada')
        + '. Somente DEFINIDA / A CUMPRIR, por competição, equipe, tipo e nome.'
        + (avisosLegadoDisciplina.length ? '<br><strong>AVISO:</strong> ' + e(avisosLegadoDisciplina.join(' ')) : '')
        + '</p></section>';
    }
    html += '</body></html>';
    nome = 'Sumula-' + String(jogo.id).replace(/[^A-Za-z0-9_-]/g, '-') + '.pdf';
  } finally { lock.releaseLock(); }
  const pdf = Utilities.newBlob(html, 'text/html', 'Sumula.html').getAs('application/pdf').setName(nome);
  return { nome: nome, mimeType: 'application/pdf', base64: Utilities.base64Encode(pdf.getBytes()) };
}

 /******************************************************
  * TIMES DO CAMPEONATO
  ******************************************************/

 function chaveTimesCampeonato_(campeonatoId) {
   return CAMPEONATO_TIMES_CHAVE + String(campeonatoId || '').trim();
 }

 function timesCampeonato_(campeonatoId) {
   const chave = chaveTimesCampeonato_(campeonatoId);

   try {
     const bruto = PropertiesService.getScriptProperties().getProperty(chave);

     if (!bruto) {
       return [];
     }

     const lista = JSON.parse(bruto);

    if (!Array.isArray(lista) || !lista.length) {
       return [];
     }

    const nomes = lista.map(function (item) {
      if (item && typeof item === 'object') {
        return limparEspacos_(item.nome || item.time || item.equipe || '');
      }

      return limparEspacos_(item);
    }).filter(function (nome) {
      return !!nome;
    });

    return nomes.length ? higienizarEquipes_(nomes) : [];
   } catch (e) {
     return [];
   }
 }

 function gravarTimesCampeonato_(campeonatoId, lista) {
   marcarSnapshotsEsportivosPendentes_();
   const validos = lista.length ? higienizarEquipes_(lista) : [];

   const ativo = elencosParticionadosCutoverAtivo_();
   // Capture removed empty enrollments before unlinking. Additions can capture
   // both existing and new enrollments in the single post-write journal.
   if (!ativo || timesCampeonato_(campeonatoId).some(function (nome) {
     return !validos.some(function (atual) { return chaveEquipe_(atual) === chaveEquipe_(nome); });
   })) prepararHistoricoElenco_(null, null, ativo ? campeonatoId : null);
   PropertiesService.getScriptProperties()
     .setProperty(chaveTimesCampeonato_(campeonatoId), JSON.stringify(validos));
   prepararHistoricoElenco_(null, null, elencosParticionadosCutoverAtivo_() ? campeonatoId : null);
 }

  function detalharTimesCampeonato_(campeonatoId, times, registroEquipes, somenteResumo) {
    if (!(times || []).length) return [];
    const atletas = atletasCampeonato_(campeonatoId);
    const comissao = comissaoTecnicaCampeonato_(campeonatoId);
    const equipes = registroEquipes || equipesRegistro_();

    return (times || []).map(function (nomeTime) {
      const chaveTime = chaveEquipe_(nomeTime);
      const atletasVinculados = atletas.filter(function (atleta) {
        return chaveEquipe_(atleta.timeVinculado) === chaveTime;
      });
      const equipe = equipes.find(function (item) { return chaveEquipe_(item.nome) === chaveTime; }) || {};
      const resumo = {
        id: equipe.id || '',
        escudo: equipe.escudo || '',
        nome: nomeTime,
        totalAtletas: atletasVinculados.length,
        totalComissao: comissao.filter(function (item) { return chaveEquipe_(item.timeVinculado) === chaveTime; }).length
      };
      if (!somenteResumo) resumo.atletas = atletasVinculados.map(function (atleta) {
        return { id: atleta.id, nome: atleta.nome, apelido: atleta.apelido, cpf: atleta.cpf, foto: atleta.foto };
      });
      return resumo;
    });
  }

 function carregarEquipesParticipantesAtual(campeonatoId) {
   sessaoCampeonato_();
   return comLockSnapshotEsportivo_(function () {
     return respostaEsportivaAtual_(construirEquipesParticipantesAtual_(campeonatoId, true));
   });
 }

 function construirEquipesParticipantesAtual_(campeonatoId, lockJaAdquirido) {
   const sessao = identificarUsuario_();
   if (!sessao.autorizado || !sessao.usuario || ['admin', 'diretoria', 'associado'].indexOf(sessao.usuario.perfil) === -1) {
     throw new Error('Você não tem permissão para consultar os elencos.');
   }
   const associado = sessao.usuario.perfil === 'associado';
   const globais = equipesRegistro_(lockJaAdquirido);
   const ativas = obterEquipes_().map(chaveEquipe_);
   const bloqueios = lerBloqueiosElenco_();
   const campeonatos = campeonatosResumo_().filter(function (campeonato) {
     return !associado || timesCampeonato_(campeonato.id).some(function (nome) {
       return chaveEquipe_(nome) === chaveEquipe_(sessao.usuario.equipe);
     });
   });
   const selecionado = campeonatos.find(function (item) { return item.id === String(campeonatoId || '').trim(); })
     || campeonatos[0];
   return {
     campeonatos: campeonatos,
     campeonatoId: selecionado ? selecionado.id : '',
     equipesGlobais: associado ? [] : globais.filter(function (item) {
       return ativas.indexOf(chaveEquipe_(item.nome)) !== -1;
     }).map(function (item) { return { id: item.id, nome: item.nome }; }),
     podeEditar: !associado,
     registros: (selecionado ? [selecionado] : []).map(function (campeonato) {
       const nomes = timesCampeonato_(campeonato.id).filter(function (nome) {
         return !associado || chaveEquipe_(nome) === chaveEquipe_(sessao.usuario.equipe);
       });
       return {
         campeonatoId: campeonato.id, campeonatoNome: campeonato.nome,
         times: nomes,
         timesDetalhados: detalharTimesCampeonato_(campeonato.id, nomes, globais, true).map(function (time) {
           return { id: time.id, nome: time.nome, escudo: time.escudo,
             bloqueado: elencoBloqueado_(campeonato.id, time.id, bloqueios),
             totalAtletas: time.totalAtletas, totalComissao: time.totalComissao };
         })
       };
     })
   };
 }

 function vincularEquipeParticipante(payload) {
   sessaoCampeonato_();
   const dados = payload || {};
   equipesRegistro_();
   const lock = LockService.getScriptLock();
   lock.waitLock(30000);
   try {
     const equipe = equipesRegistro_(true).find(function (item) { return item.id === dados.equipeId; });
     if (!equipe || !obterEquipes_().some(function (nome) { return chaveEquipe_(nome) === chaveEquipe_(equipe.nome); })) {
       throw new Error('Escolha uma equipe do Banco de Dados de Equipes.');
     }
     salvarTimeCampeonatoInterno_({ campeonatoId: dados.campeonatoId, equipeExistente: equipe.nome }, true);
   } finally {
     lock.releaseLock();
   }
   return carregarEquipesParticipantesAtual(dados.campeonatoId);
 }

 function listarTimesCampeonato(campeonatoId) {
   sessaoCampeonato_();

   const campeonatos = campeonatosResumo_();

   return {
     campeonatos: campeonatos,
     equipesGlobais: obterEquipes_(),
     registros: campeonatos.filter(function (campeonato) {
       return !campeonatoId || campeonato.id === campeonatoId;
     }).map(function (campeonato) {
       const times = timesCampeonato_(campeonato.id);

       return {
         campeonatoId: campeonato.id,
         campeonatoNome: campeonato.nome,
         temporada: campeonato.temporada,
         status: campeonato.status,
         total: times.length,
          times: times,
          timesDetalhados: detalharTimesCampeonato_(campeonato.id, times)
       };
     }),
     podeEditar: true
   };
 }

 function salvarTimeCampeonato(payload) {
   sessaoCampeonato_();
   equipesRegistro_();
   const lock = LockService.getScriptLock();
   lock.waitLock(30000);
   try {
     return salvarTimeCampeonatoInterno_(payload);
   } finally {
     lock.releaseLock();
   }
 }

 function salvarTimeCampeonatoInterno_(payload, semResposta) {
   const sessao = sessaoCampeonato_();
   const dados = payload || {};
   const campeonatoId = String(dados.campeonatoId || '').trim();
   const campeonatos = campeonatos_();
   const campeonato = campeonatos.filter(function (item) {
     return item.id === campeonatoId;
   })[0];

   if (!campeonato) {
     throw new Error('Escolha um campeonato válido.');
   }

   const existente = limparEspacos_(dados.equipeExistente);
   const novo = limparEspacos_(dados.equipeNova);

   if (!existente && !novo) {
     throw new Error('Escolha uma equipe existente ou informe um novo time.');
   }

   if (existente && novo) {
     throw new Error('Escolha uma equipe existente ou digite uma nova, não os dois ao mesmo tempo.');
   }

   const nomeFinal = novo || existente;
   const globais = obterEquipes_().slice();
   const jaExisteGlobal = globais.some(function (nome) {
     return chaveEquipe_(nome) === chaveEquipe_(nomeFinal);
   });

   if (!jaExisteGlobal) {
     marcarSnapshotsEsportivosPendentes_();
     globais.push(nomeFinal);

     const validas = higienizarEquipes_(globais);

     PropertiesService.getScriptProperties()
       .setProperty(CONFIG.equipes.chaveLista, JSON.stringify(validas));

     publicarEquipes_(validas);
   }

   const lista = timesCampeonato_(campeonatoId).slice();
   const repetido = lista.some(function (nome) {
     return chaveEquipe_(nome) === chaveEquipe_(nomeFinal);
   });

   if (repetido) {
     throw new Error('Este time já está vinculado a este campeonato.');
   }

   lista.push(nomeFinal);

   gravarTimesCampeonato_(campeonatoId, lista);
   equipesRegistro_(true);

   if (semResposta) return;
   const tela = listarTimesCampeonato(campeonatoId);
   tela.recado = 'Time vinculado ao campeonato: ' + nomeFinal;
   return tela;
 }

 function removerTimeCampeonato(campeonatoId, nome) {
   sessaoCampeonato_();
   equipesRegistro_();
   const lock = LockService.getScriptLock();
   lock.waitLock(30000);
   try {
     return removerTimeCampeonatoInterno_(campeonatoId, nome);
   } finally {
     lock.releaseLock();
   }
 }

 function removerTimeCampeonatoInterno_(campeonatoId, nome) {
   sessaoCampeonato_();

   const id = String(campeonatoId || '').trim();
   const alvo = chaveEquipe_(nome);

   if (!id || !alvo) {
     throw new Error('Informe o campeonato e o time a remover.');
   }
   if (!campeonatos_().some(function (item) { return item.id === id; })
       || !timesCampeonato_(id).some(function (item) { return chaveEquipe_(item) === alvo; })) {
     throw new Error('Esta equipe não está vinculada a este campeonato.');
   }
   impedirRemocaoEquipeTabela_(id, alvo);

    const atletasVinculados = atletasCampeonato_(id).filter(function (item) {
      return chaveEquipe_(item.timeVinculado) === alvo;
    });
    const membrosVinculados = comissaoTecnicaCampeonato_(id).filter(function (item) {
      return chaveEquipe_(item.timeVinculado) === alvo;
    });

    if (atletasVinculados.length || membrosVinculados.length) {
      throw new Error('Não é possível remover este time porque ele possui '
        + atletasVinculados.length + ' atleta(s) e '
        + membrosVinculados.length + ' membro(s) da comissão vinculados.');
    }

   const lista = timesCampeonato_(id).filter(function (item) {
     return chaveEquipe_(item) !== alvo;
   });
   gravarTimesCampeonato_(id, lista);

   const tela = listarTimesCampeonato(id);
   tela.recado = 'Time removido do campeonato: ' + nome;
   return tela;
 }

 /******************************************************
  * ATLETAS DO CAMPEONATO
  ******************************************************/

  const ATLETAS_CAMPEONATO_POSICOES = ['Indefinida', 'Goleiro', 'Zagueiro', 'Lateral', 'Meia', 'Atacante'];

 function chaveAtletasCampeonato_(campeonatoId) {
   return CAMPEONATO_ATLETAS_CHAVE + String(campeonatoId || '').trim();
 }

 function atletasCampeonato_(campeonatoId, persistirIds, recursos) {
   const lista = lerElencoBrutoOperacao_(campeonatoId, 'atletas', recursos);
   garantirIdsHistoricoElenco_(campeonatoId, 'atletas', lista, persistirIds, recursos);

      return lista.filter(function (item) {
        return item && typeof item === 'object' && String(item.nome || '').trim();
      }).map(function (item) {
        return {
          id: String(item.id || '').trim() || gerarIdUnico_(),
          nome: limparCampo_(item.nome || '', 100),
          apelido: limparCampo_(item.apelido || '', 50),
          numero: String(item.numero || '').trim() === '' ? '' : Number(item.numero),
          posicao: String(item.posicao || '').trim() || 'Indefinida',
          timeVinculado: String(item.timeVinculado || '').trim(),
          cpf: String(item.cpf || '').trim(),
          rg: String(item.rg || '').trim(),
          foto: String(item.foto || '').trim(),
          dataNascimento: String(item.dataNascimento || '').trim(),
          ativo: Boolean(item.ativo !== false)
        };
      });
 }

  function gravarAtletasCampeonato_(campeonatoId, lista, recursos, historicoPreparado, listasPreparadas) {
    const validos = (lista || []).filter(function (item) {
      return item && typeof item === 'object' && String(item.nome || '').trim();
    }).map(function (item) {
      return {
        id: String(item.id || '').trim() || gerarIdUnico_(),
        nome: limparCampo_(item.nome || '', 100),
        apelido: limparCampo_(item.apelido || '', 50),
        numero: String(item.numero || '').trim() === '' ? '' : Number(item.numero),
        posicao: String(item.posicao || '').trim() || 'Indefinida',
        timeVinculado: String(item.timeVinculado || '').trim(),
        cpf: String(item.cpf || '').trim(),
        rg: String(item.rg || '').trim(),
        foto: String(item.foto || '').trim(),
        dataNascimento: String(item.dataNascimento || '').trim(),
        ativo: Boolean(item.ativo !== false)
      };
    });

    gravarElencoComHistorico_(campeonatoId, 'atletas', validos, historicoPreparado, listasPreparadas, recursos);
  }

 function listarAtletasCampeonato() {
   sessaoCampeonato_();

   const campeonatos = campeonatosResumo_();

   return {
     campeonatos: campeonatos,
     times: (function () {
       const times = {};

       campeonatos.forEach(function (campeonato) {
         times[campeonato.id] = timesCampeonato_(campeonato.id) || [];
       });

       return times;
     })(),
     registros: campeonatos.map(function (campeonato) {
       const atletas = atletasCampeonato_(campeonato.id);
       const times = timesCampeonato_(campeonato.id) || [];
       anotarVinculoCompeticaoAtletas_(campeonato, atletas, atletas.length ? jogosParticipacaoOperacao_(campeonato.id) : []);

       return {
         campeonatoId: campeonato.id,
         campeonatoNome: campeonato.nome,
         temporada: campeonato.temporada,
         status: campeonato.status,
         total: atletas.length,
         atletas: atletas,
         times: times
       };
     }),
      posicoes: ATLETAS_CAMPEONATO_POSICOES.slice(),
     podeEditar: true
   };
 }

function validarDataNascimentoCampeonato_(valor, contexto) {
  const texto = limparCampo_(valor, 10);
  const partes = texto.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (!partes) {
    throw new Error('Informe a data de nascimento ' + contexto + '.');
  }

  const ano = Number(partes[1]);
  const mes = Number(partes[2]);
  const dia = Number(partes[3]);
  const data = new Date(ano, mes - 1, dia);

  if (data.getFullYear() !== ano || data.getMonth() !== mes - 1 || data.getDate() !== dia) {
    throw new Error('A data de nascimento informada ' + contexto + ' não existe no calendário.');
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  if (data > hoje) {
    throw new Error('A data de nascimento informada ' + contexto + ' não pode ser futura.');
  }

  if (ano < 1900) {
    throw new Error('Confira a data de nascimento informada ' + contexto + '.');
  }

  return partes[1] + '-' + partes[2] + '-' + partes[3];
}

function validarCpfCadastroCampeonato_(valor, contexto) {
  const cpf = somenteDigitos_(valor || '');

  if (!cpfValido_(cpf)) {
    throw new Error('Informe um CPF válido ' + contexto + '.');
  }

  return cpf;
}

function validarTimeVinculadoCampeonato_(campeonatoId, valor, contexto, recursos) {
  const timeVinculado = limparCampo_(valor || '', 100);

  if (!timeVinculado) {
    throw new Error('Selecione o time vinculado ' + contexto + '.');
  }

  const times = timesCampeonatoOperacao_(campeonatoId, recursos) || [];
  if (!times.some(function (t) {
    return chaveEquipe_(t) === chaveEquipe_(timeVinculado);
  })) {
    throw new Error('Time não encontrado neste campeonato.');
  }

  return timeVinculado;
}

function existeCpfNoCadastro_(lista, cpf, idIgnorado) {
  return (lista || []).some(function (item) {
    if (idIgnorado && item.id === idIgnorado) {
      return false;
    }

    return somenteDigitos_(item.cpf || '') === cpf;
  });
}

function validarCpfUnicoEntreCadastros_(campeonatoId, cpf, origem, idIgnorado, recursos) {
  const indice = consultarIndiceValidacao_(campeonatoId, recursos, origem === 'atleta' ? 'comissao' : 'atletas');
  if (indice) {
    const tipo = origem === 'atleta' ? 'comissao' : 'atletas';
    const duplicado = (indice.cadastros[tipo][somenteDigitos_(cpf)] || []).some(function (item) {
      return !idIgnorado || item[0] !== idIgnorado;
    });
    if (duplicado) throw new Error('Este CPF já está cadastrado na '
      + (origem === 'atleta' ? 'comissão técnica' : 'lista de atletas') + ' deste campeonato.');
    return;
  }
  const outraLista = medirRecursoCadastro_(recursos, 'lock_cpf_categorias', function () {
    if (elencosParticionadosCutoverAtivo_()) {
      return lerElencoParticionado_(campeonatoId, origem === 'atleta' ? 'comissao' : 'atletas');
    }
    return origem === 'atleta'
      ? comissaoTecnicaCampeonato_(campeonatoId, false, recursos)
      : atletasCampeonato_(campeonatoId, false, recursos);
  });

  if (existeCpfNoCadastro_(outraLista, cpf, idIgnorado)) {
    throw new Error('Este CPF já está cadastrado na ' + (origem === 'atleta' ? 'comissão técnica' : 'lista de atletas') + ' deste campeonato.');
  }
}

function validarDuplicataCadastroOperacao_(campeonatoId, tipo, nome, cpf, lista, idIgnorado, recursos) {
  const duplicataLocal = tipo === 'atletas'
    ? validarDuplicataAtleta_(nome, cpf, lista, idIgnorado)
    : validarDuplicataComissao_(nome, cpf, lista, idIgnorado);
  if (!duplicataLocal.ok) return duplicataLocal;
  if (!elencosParticionadosCutoverAtivo_()) {
    return duplicataLocal;
  }
  const indice = consultarIndiceValidacao_(campeonatoId, recursos, tipo);
  if (!indice) {
    const completa = lerElencoParticionado_(campeonatoId, tipo);
    return tipo === 'atletas'
      ? validarDuplicataAtleta_(nome, cpf, completa, idIgnorado)
      : validarDuplicataComissao_(nome, cpf, completa, idIgnorado);
  }
  const cpfLimpo = somenteDigitos_(cpf || '');
  const duplicadoCpf = (indice.cadastros[tipo][cpfLimpo] || []).some(function (item) {
    return !idIgnorado || item[0] !== idIgnorado;
  });
  if (duplicadoCpf) {
    return { ok: false, motivo: tipo === 'atletas'
      ? 'CPF já cadastrado: este CPF já pertence a outro atleta neste campeonato.'
      : 'CPF já cadastrado: este CPF já pertence a outro comissionado neste campeonato.' };
  }
  const nomeSimilar = Object.keys(indice.nomes[tipo]).some(function (nomeIndice) {
    return nomeSimilar_(nome, nomeIndice) && indice.nomes[tipo][nomeIndice].some(function (item) {
      return !idIgnorado || item[0] !== idIgnorado;
    });
  });
  if (nomeSimilar) {
    return { ok: false, motivo: tipo === 'atletas'
      ? 'Nome similar já cadastrado: existe um atleta com nome muito parecido. Verifique se não é duplicata.'
      : 'Nome similar já cadastrado: existe um comissionado com nome muito parecido. Verifique se não é duplicata.' };
  }
  return { ok: true, motivo: '' };
}

function contatoResponsavelEquipeConflito_(equipe) {
  const bruto = PropertiesService.getScriptProperties().getProperty(chaveConsultaAssociado_(equipe));
  if (!bruto) return { nome: 'responsável não cadastrado', telefone: 'telefone não informado' };
  let registro;
  try { registro = JSON.parse(bruto); }
  catch (e) { throw new Error('O cadastro publicado de contato da equipe ' + equipe + ' está inválido. Peça à administração que o corrija.'); }
  if (!registro || typeof registro !== 'object' || Array.isArray(registro)
      || typeof registro.equipe !== 'string' || chaveEquipe_(registro.equipe) !== chaveEquipe_(equipe)) {
    throw new Error('O cadastro publicado de contato da equipe ' + equipe + ' está inconsistente. Peça à administração que o corrija.');
  }
  return {
    nome: typeof registro.nome === 'string' && registro.nome.trim() ? registro.nome.trim() : 'responsável não cadastrado',
    telefone: typeof registro.telefone === 'string' && registro.telefone.trim()
      ? registro.telefone.trim() : 'telefone não informado'
  };
}

function bloquearCpfAtletaEmOutraEquipe_(contexto, cpf, lista, atletaIdIgnorado, recursos) {
  if (!contexto || contexto.sessao.usuario.perfil !== 'associado') return;
  let atual;
  const indice = elencosParticionadosCutoverAtivo_()
    ? consultarIndiceValidacao_(contexto.campeonato.id, recursos, 'atletas') : null;
  if (indice) {
    const conflito = (indice.cadastros.atletas[somenteDigitos_(cpf)] || []).find(function (item) {
      return (!atletaIdIgnorado || item[0] !== atletaIdIgnorado)
        && item[1] !== chaveEquipe_(contexto.equipe.nome) && item[2];
    });
    if (conflito) atual = { timeVinculado: conflito[2] };
  } else {
    const candidatos = elencosParticionadosCutoverAtivo_()
      ? lerElencoParticionado_(contexto.campeonato.id, 'atletas') : lista;
    atual = candidatos.find(function (item) {
      return (!atletaIdIgnorado || item.id !== atletaIdIgnorado)
        && somenteDigitos_(item.cpf || '') === somenteDigitos_(cpf)
        && String(item.timeVinculado || '').trim()
        && chaveEquipe_(item.timeVinculado) !== chaveEquipe_(contexto.equipe.nome);
    });
  }
  if (!atual) return;
  const contato = contatoResponsavelEquipeConflito_(atual.timeVinculado);
  throw new Error('Este atleta já está cadastrado na equipe ' + atual.timeVinculado
    + ' neste campeonato. Responsável: ' + contato.nome + '. Telefone: ' + contato.telefone + '.');
}

 function salvarAtletaCampeonato(payload) {
   sessaoCampeonato_();
   return salvarAtletaCampeonatoInterno_(payload);
 }

 function salvarAtletaCampeonatoInterno_(payload, contexto, solicitacaoElenco) {
   let inicioValidacao = Date.now();
   const dados = payload || {};
   const campeonatoId = String(dados.campeonatoId || '').trim();
   // No salvamento do elenco, só a validação sob lock produz o campeonato autorizado.
   const campeonato = solicitacaoElenco ? null
     : contexto && contexto.campeonato.id === campeonatoId ? contexto.campeonato
     : campeonatos_().filter(function (item) {
       return item.id === campeonatoId;
     })[0];

   if (!solicitacaoElenco && !campeonato) {
     throw new Error('Escolha um campeonato válido.');
   }

   const nome = limparCampo_(dados.nome || '', 100);
   const apelido = limparCampo_(dados.apelido || '', 50);
    const numeroInformado = String(dados.numero || '').trim();
    const numero = numeroInformado === '' ? '' : Number(numeroInformado);
   const posicao = String(dados.posicao || 'Indefinida').trim();
    let timeVinculado = solicitacaoElenco ? '' : validarTimeVinculadoCampeonato_(campeonatoId, dados.timeVinculado, 'do atleta');
    const cpf = validarCpfCadastroCampeonato_(dados.cpf, 'do atleta');
   const rg = limparCampo_(dados.rg || '', 30);
   const foto = String(dados.foto || '').trim();
    const dataNascimento = validarDataNascimentoCampeonato_(dados.dataNascimento, 'do atleta');

   if (!nome) {
     throw new Error('Informe o nome do atleta.');
   }

    if (ATLETAS_CAMPEONATO_POSICOES.indexOf(posicao) === -1) {
      throw new Error('Escolha uma posição válida para o atleta.');
   }

    if (numeroInformado !== '' && (isNaN(numero) || numero < 0 || numero > 99)) {
     throw new Error('O número da camisa deve ficar entre 0 e 99.');
   }


    if (!foto) {
      throw new Error('Envie a foto do atleta.');
   }

   const lock = LockService.getScriptLock();
   registrarTempoCadastro_('validacao_leitura', inicioValidacao);
   medirFaseCadastro_('espera_lock', function () { lock.waitLock(30000); });
   let tela;
   const recursos = {};

   try {
     inicioValidacao = Date.now();
     const contextoAtual = validarAlvoElenco_(contexto, 'atletas', '', recursos, solicitacaoElenco);
     if (solicitacaoElenco) timeVinculado = validarTimeVinculadoCampeonato_(
       campeonatoId, contextoAtual.equipe.nome, 'do atleta', recursos);
     const campeonatoAtual = contextoAtual ? contextoAtual.campeonato : campeonato;
     const lista = medirRecursoCadastro_(recursos, 'lock_elenco_leitura', function () {
       return atletasCampeonato_(campeonatoId, false, recursos).slice();
     });
      bloquearCpfAtletaEmOutraEquipe_(contextoAtual, cpf, lista, '', recursos);
      const validacaoDuplicata = validarDuplicataCadastroOperacao_(
        campeonatoId, 'atletas', nome, cpf, lista, '', recursos);

      if (!validacaoDuplicata.ok) {
        throw new Error(validacaoDuplicata.motivo);
     }

      validarCpfUnicoEntreCadastros_(campeonatoId, cpf, 'atleta', '', recursos);
      medirRecursoCadastro_(recursos, 'lock_participacao', function () {
        bloquearVinculoAtletaParticipante_(campeonatoAtual, jogosParticipacaoOperacao_(campeonatoId, recursos),
          cpf, timeVinculado, contextoAtual, contextoAtual ? recursos.equipes : null);
      });

     const novoAtleta = {
       id: gerarIdUnico_(),
       nome: nome,
       apelido: apelido,
       numero: numero,
       posicao: posicao,
       timeVinculado: timeVinculado,
       cpf: cpf,
       rg: rg,
       foto: foto,
        dataNascimento: dataNascimento,
       ativo: true
     };

     lista.push(novoAtleta);

     registrarTempoCadastro_('validacao_leitura', inicioValidacao);
     gravarAtletasCampeonato_(campeonatoId, lista, recursos);
     if (contextoAtual) tela = medirFaseCadastro_('resposta', function () {
       return montarRespostaElenco_(contextoAtual, recursos.listas[campeonatoId], recursos);
     });
   } finally {
     delete recursos.arquivosDrive;
     lock.releaseLock();
   }

    if (!tela) tela = medirFaseCadastro_('resposta', function () { return respostaCadastro_(contexto); });
   tela.recado = 'Atleta ' + nome + ' adicionado ao campeonato. O histórico será consolidado em segundo plano.';
   return tela;
 }

 function removerAtletaCampeonato(campeonatoId, atletaId) {
   sessaoCampeonato_();
   return removerAtletaCampeonatoInterno_(campeonatoId, atletaId);
 }

 function removerAtletaCampeonatoInterno_(campeonatoId, atletaId, contexto, solicitacaoElenco) {
   return removerPessoaCampeonatoInterno_(campeonatoId, atletaId, 'atletas', contexto, solicitacaoElenco);
 }

  function atualizarAtletaCampeonato(payload) {
     sessaoCampeonato_();
     return atualizarAtletaCampeonatoInterno_(payload);
   }

  function atualizarAtletaCampeonatoInterno_(payload, contexto, solicitacaoElenco) {
     let inicioValidacao = Date.now();
     const dados = payload || {};
     const campeonatoId = String(dados.campeonatoId || '').trim();
     const atletaId = String(dados.atletaId || '').trim();

     if (!campeonatoId || !atletaId) {
       throw new Error('Informe campeonato e atleta válidos.');
     }

     const nome = limparCampo_(dados.nome || '', 100);
     const apelido = limparCampo_(dados.apelido || '', 50);
      const numeroInformado = String(dados.numero || '').trim();
      const numero = numeroInformado === '' ? '' : Number(numeroInformado);
     const posicao = String(dados.posicao || 'Indefinida').trim();
      let timeVinculado = solicitacaoElenco ? '' : validarTimeVinculadoCampeonato_(campeonatoId, dados.timeVinculado, 'do atleta');
      const cpf = validarCpfCadastroCampeonato_(dados.cpf, 'do atleta');
     const ativo = Boolean(dados.ativo !== false);
     const rg = limparCampo_(dados.rg || '', 30);
     const foto = String(dados.foto || '').trim();
      const dataNascimento = validarDataNascimentoCampeonato_(dados.dataNascimento, 'do atleta');

     if (!nome) {
       throw new Error('Informe o nome do atleta.');
     }

      if (ATLETAS_CAMPEONATO_POSICOES.indexOf(posicao) === -1) {
        throw new Error('Escolha uma posição válida para o atleta.');
      }

      if (numeroInformado !== '' && (isNaN(numero) || numero < 0 || numero > 99)) {
       throw new Error('O número da camisa deve ficar entre 0 e 99.');
     }


     const lock = LockService.getScriptLock();
     registrarTempoCadastro_('validacao_leitura', inicioValidacao);
     medirFaseCadastro_('espera_lock', function () { lock.waitLock(30000); });
     let tela;
     const recursos = {};

     try {
       inicioValidacao = Date.now();
       const contextoAtual = validarAlvoElenco_(contexto, 'atletas', atletaId, recursos, solicitacaoElenco);
       if (solicitacaoElenco) timeVinculado = validarTimeVinculadoCampeonato_(
         campeonatoId, contextoAtual.equipe.nome, 'do atleta', recursos);
       const lista = recursos.listaValidacao || medirRecursoCadastro_(recursos, 'lock_elenco_leitura', function () {
         return atletasCampeonato_(campeonatoId, false, recursos);
       });
       const atletaExistente = lista.find(function (a) { return a.id === atletaId; });

       if (!atletaExistente) {
         throw new Error('Atleta não encontrado neste campeonato.');
       }

        if (!foto && !atletaExistente.foto) {
          throw new Error('Envie a foto do atleta.');
       }

        bloquearCpfAtletaEmOutraEquipe_(contextoAtual, cpf, lista, atletaId, recursos);
        const validacaoDuplicata = validarDuplicataCadastroOperacao_(
          campeonatoId, 'atletas', nome, cpf, lista, atletaId, recursos);
        if (!validacaoDuplicata.ok) {
          throw new Error(validacaoDuplicata.motivo);
        }

        validarCpfUnicoEntreCadastros_(campeonatoId, cpf, 'atleta', '', recursos);

        // A identidade de origem (ID/CPF atuais) é verificada antes de aceitar novo CPF ou equipe.
        if (cpf !== somenteDigitos_(atletaExistente.cpf || '')
            || chaveEquipe_(timeVinculado) !== chaveEquipe_(atletaExistente.timeVinculado)) {
          medirRecursoCadastro_(recursos, 'lock_participacao', function () {
            // Com contexto, campeonatos e equipes foram relidos sob este mesmo lock.
            const campeonato = (contextoAtual ? recursos.campeonatos : campeonatos_())
              .find(function (item) { return item.id === campeonatoId; });
            if (!campeonato) {
              throw new Error('Campeonato não encontrado.');
            }
            const jogos = jogosParticipacaoOperacao_(campeonatoId, recursos);
            if (atletaParticipouCompeticao_(jogos, atletaExistente)) {
              throw new Error(mensagemVinculoCompeticao_(atletaExistente, campeonato, 'não pode ter a equipe nem o CPF alterados'));
            }
            bloquearVinculoAtletaParticipante_(campeonato, jogos, cpf, timeVinculado, contextoAtual,
              contextoAtual ? recursos.equipes : null);
          });
        }

       const novaLista = lista.map(function (item) {
         if (item.id === atletaId) {
           return {
             id: atletaId,
             nome: nome,
             apelido: apelido,
             numero: numero,
             posicao: posicao,
             timeVinculado: timeVinculado,
              cpf: cpf,
              rg: rg,
              foto: foto || item.foto,
              dataNascimento: dataNascimento,
             ativo: ativo
           };
         }

         return item;
       });

       registrarTempoCadastro_('validacao_leitura', inicioValidacao);
       gravarAtletasCampeonato_(campeonatoId, novaLista, recursos);
       if (contextoAtual) tela = medirFaseCadastro_('resposta', function () {
         return montarRespostaElenco_(contextoAtual, recursos.listas[campeonatoId], recursos);
       });
     } finally {
       delete recursos.arquivosDrive;
       lock.releaseLock();
     }

      if (!tela) tela = medirFaseCadastro_('resposta', function () { return respostaCadastro_(contexto); });
     tela.recado = 'Atleta ' + nome + ' atualizado com sucesso. O histórico será consolidado em segundo plano.';
     return tela;
   }

  /******************************************************
   * COMISSÃO TÉCNICA DO CAMPEONATO
   ******************************************************/

  const COMISSAO_CARGOS = ['Massagista', 'Médico', 'Diretoria', 'Treinador', 'Auxiliar Técnico', 'Preparador Físico', 'Preparador de Goleiros', 'Fisioterapeuta'];

  function validarCargoComissao_(valor, membroExistente) {
    const cargo = String(valor || '').trim();
    if (COMISSAO_CARGOS.indexOf(cargo) !== -1
        || (membroExistente && cargo === membroExistente.cargo)) return cargo;
    throw new Error('Selecione um cargo válido para a comissão técnica.');
  }

  function chaveComissaoCampeonato_(campeonatoId) {
    return chaveComissaoTecnicaCampeonato_(campeonatoId);
  }

function listarCadastroPessoasCampeonato() {
  sessaoCampeonato_();

  const campeonatos = campeonatosResumo_();
  const times = {};

  const registros = campeonatos.map(function (campeonato) {
    const timesDoCampeonato = timesCampeonato_(campeonato.id) || [];
    times[campeonato.id] = timesDoCampeonato;
    const atletas = atletasCampeonato_(campeonato.id);
    anotarVinculoCompeticaoAtletas_(campeonato, atletas, atletas.length ? jogosParticipacaoOperacao_(campeonato.id) : []);

    return {
      campeonatoId: campeonato.id,
      campeonatoNome: campeonato.nome,
      temporada: campeonato.temporada,
      status: campeonato.status,
      times: timesDoCampeonato,
      atletas: atletas,
      comissao: comissaoTecnicaCampeonato_(campeonato.id)
    };
  });

  return {
    campeonatos: campeonatos,
    times: times,
    registros: registros,
    posicoes: ATLETAS_CAMPEONATO_POSICOES.slice(),
    cargos: COMISSAO_CARGOS.slice(),
    podeEditar: true
  };
}

  function comissaoCampeonato_(campeonatoId) {
    const lista = lerElencoBrutoOperacao_(campeonatoId, 'comissao');

      return lista.filter(function (item) {
        return item && typeof item === 'object' && String(item.nome || '').trim();
      }).map(function (item) {
        return {
          id: String(item.id || '').trim() || gerarIdUnico_(),
          nome: limparCampo_(item.nome || '', 100),
          cargo: String(item.cargo || '').trim() || 'Comissão Técnica',
          cpf: String(item.cpf || '').trim(),
          foto: String(item.foto || '').trim(),
          dataNascimento: String(item.dataNascimento || '').trim(),
          telefone: String(item.telefone || '').trim(),
          email: String(item.email || '').trim(),
          timeVinculado: String(item.timeVinculado || '').trim(),
          ativo: Boolean(item.ativo !== false)
        };
      });
  }

  function gravarComissaoCampeonato_(campeonatoId, lista) {
    const validos = (lista || []).filter(function (item) {
      return item && typeof item === 'object' && String(item.nome || '').trim();
    }).map(function (item) {
      return {
        id: String(item.id || '').trim() || gerarIdUnico_(),
        nome: limparCampo_(item.nome || '', 100),
        cargo: String(item.cargo || '').trim() || 'Comissão Técnica',
        cpf: somenteDigitos_(item.cpf || ''),
        rg: limparCampo_(item.rg || '', 30),
        foto: String(item.foto || '').trim(),
        dataNascimento: String(item.dataNascimento || '').trim(),
        telefone: somenteDigitos_(item.telefone || ''),
        email: String(item.email || '').trim().toLowerCase(),
        timeVinculado: String(item.timeVinculado || '').trim(),
        ativo: Boolean(item.ativo !== false)
      };
    });

    gravarElencoComHistorico_(campeonatoId, 'comissao', validos);
  }

  function listarComissaoCampeonato() {
    sessaoCampeonato_();

    const campeonatos = campeonatosResumo_();

    return {
      campeonatos: campeonatos,
      times: (function () {
        const times = {};

        campeonatos.forEach(function (campeonato) {
          times[campeonato.id] = timesCampeonato_(campeonato.id) || [];
        });

        return times;
      })(),
      cargos: COMISSAO_CARGOS.map(function (cargo) {
        return { id: cargo, nome: cargo };
      }),
      registros: campeonatos.map(function (campeonato) {
        const comissao = comissaoCampeonato_(campeonato.id);
        const times = timesCampeonato_(campeonato.id) || [];

        return {
          campeonatoId: campeonato.id,
          campeonatoNome: campeonato.nome,
          temporada: campeonato.temporada,
          status: campeonato.status,
          total: comissao.length,
          membros: comissao,
          times: times
        };
      })
    };
  }

  /******************************************************
   * SOLICITACOES DE INSCRICAO, REMOCAO E PORTABILIDADE
 *
 * Somente leitura. Quem escreve os arquivos e o formulario publico
 * (apps-scripts/inscricao-portabilidade), que grava o TXT em "Entrada";
 * depois a automacao em Python move o arquivo para "Processados" ou
 * "Falhas" conforme o resultado. Por isso a pasta onde o arquivo esta
 * e o proprio status da solicitacao: nao existe outro lugar guardando
 * esse estado, e nada precisa ser sincronizado.
 ******************************************************/

/**
 * Pastas lidas, na ordem em que aparecem no filtro da tela.
 * A ordem tambem define a prioridade quando o mesmo protocolo aparece
 * em duas pastas (situacao rara, so acontece durante uma movimentacao).
 */
const SOLICITACOES_PASTAS = [
  { pasta: 'Entrada', situacao: 'Aguardando', icone: '🕒' },
  { pasta: 'Processados', situacao: 'Processada', icone: '🟢' },
  { pasta: 'Falhas', situacao: 'Falha', icone: '🔴' }
];

/** Acoes possiveis em cada registro, como gravadas no TXT pelo formulario. */
const SOLICITACOES_ACOES = ['Inclusao', 'Remocao', 'Portabilidade'];

/**
 * Devolve as solicitacoes para a tela de consulta.
 * Chamada pelo cliente; refaz a verificacao de permissao no servidor.
 * @return {{registros: Array<Object>, situacoes: Array<Object>, total: number,
 *           limite: number, pastaUrl: string}}
 */
const SOLICITACOES_PROCESSADAS_ESTADO = 'SOLICITACOES_PROCESSADAS_SNAPSHOT_V1';
const SOLICITACOES_SNAPSHOT_LEASE_MS = 10 * 60 * 1000;
const SOLICITACOES_SNAPSHOT_STALE_MS = 30 * 60 * 1000;
const SOLICITACOES_SNAPSHOT_VALIDADE_MS = 24 * 60 * 60 * 1000;
const SOLICITACOES_TXT_MAX_BYTES = 256 * 1024;
const SOLICITACOES_SNAPSHOT_MAX_BYTES = 8 * 1024 * 1024;
const SOLICITACOES_MAX_REGISTROS = 200;
const SOLICITACOES_MAX_PESSOAS = 30;
const SOLICITACOES_ERRO_CONSULTA = 'Não foi possível consultar as solicitações atuais. Tente novamente; se o problema continuar, contate a administração.';
const SOLICITACOES_DADOS_CAMPOS = [
  'situacao', 'protocolo', 'dataHora', 'ordem', 'competicao', 'equipe', 'responsavel',
  'arquivoUrl', 'resultadoTxtUrl', 'resultadoPdfUrl', 'pessoas', 'icone', 'telefone',
  'comprovanteUrl', 'arquivoNome', 'quantidade', 'resumo'
];
const SOLICITACOES_PESSOA_CAMPOS = [
  'acao', 'tipo', 'nome', 'nascimento', 'cpf', 'competicaoAnterior'
];
const SOLICITACOES_FINGERPRINT_CAMPOS = [
  'arquivoNome', 'arquivoId', 'parentId', 'modifiedTime', 'size', 'version', 'md5Checksum'
];
let bancoAtletasLendoSolicitacoes_ = false;

function erroSolicitacoes_(codigo) {
  const erro = new Error(codigo);
  erro.codigo = codigo;
  return erro;
}

function criarMetricasSolicitacoes_() {
  return CADASTRO_METRICAS_ATIVAS && typeof Drive !== 'undefined' && Drive.Files
    && typeof Drive.Files.get === 'function' && typeof Drive.Files.list === 'function' ? {
    fases: {}, inventariados: 0, selecionados: 0, ativosLidos: 0, hits: 0, misses: 0, bytes: 0,
    inventarioConcluido: false
  } : null;
}

function medirFaseSolicitacoes_(metricas, fase, acao) {
  if (!metricas) return acao();
  const inicio = Date.now();
  try { return acao(); }
  finally { metricas.fases[fase] = (metricas.fases[fase] || 0) + Date.now() - inicio; }
}

function registrarMetricasSolicitacoes_(metricas, resultado) {
  if (!metricas) return;
  Object.keys(metricas.fases).forEach(function (fase) {
    console.log(JSON.stringify({
      metrica: 'solicitacoes', fase: fase, duracaoMs: metricas.fases[fase],
      inventariados: metricas.inventariados, selecionados: metricas.selecionados,
      ativosLidos: metricas.ativosLidos, hits: metricas.hits, misses: metricas.misses,
      bytes: metricas.bytes, resultado: resultado
    }));
  });
  console.log(JSON.stringify({
    metrica: 'solicitacoes', fase: 'total',
    duracaoMs: Object.keys(metricas.fases).reduce(function (total, fase) {
      return total + metricas.fases[fase];
    }, 0), inventariados: metricas.inventariados, selecionados: metricas.selecionados,
    ativosLidos: metricas.ativosLidos, hits: metricas.hits, misses: metricas.misses,
    bytes: metricas.bytes, resultado: resultado
  }));
}

function exigirLeituraSolicitacoes_() {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !sessao.usuario || !moduloLiberado_('solicitacoes', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para consultar as solicitacoes de inscrição.');
  }
  return sessao;
}

// UTF-8 real, inclusive pares substitutos. Os limites abaixo sao medidos em
// bytes, nao em unidades UTF-16 do JavaScript.
function bytesUtf8Solicitacoes_(texto) {
  let bytes = 0;
  texto = String(texto == null ? '' : texto);
  for (let i = 0; i < texto.length; i++) {
    const codigo = texto.charCodeAt(i);
    if (codigo < 0x80) bytes++;
    else if (codigo < 0x800) bytes += 2;
    else if (codigo >= 0xD800 && codigo <= 0xDBFF && i + 1 < texto.length
        && texto.charCodeAt(i + 1) >= 0xDC00 && texto.charCodeAt(i + 1) <= 0xDFFF) {
      bytes += 4;
      i++;
    } else bytes += 3;
  }
  return bytes;
}

function objetoSolicitacoes_(valor) {
  return !!valor && typeof valor === 'object' && !Array.isArray(valor);
}

function chavesExatasSolicitacoes_(valor, campos) {
  if (!objetoSolicitacoes_(valor)) return false;
  const chaves = Object.keys(valor).sort();
  const esperadas = campos.slice().sort();
  return chaves.length === esperadas.length && chaves.every(function (chave, indice) {
    return chave === esperadas[indice];
  });
}

function stringLimitadaSolicitacoes_(valor, maximo, permiteVazia) {
  return typeof valor === 'string' && (permiteVazia || !!valor)
    && bytesUtf8Solicitacoes_(valor) <= maximo;
}

function dataIsoSolicitacoes_(valor) {
  return typeof valor === 'string' && Number.isFinite(Date.parse(valor))
    && new Date(valor).toISOString() === valor;
}

function numeroDriveSolicitacoes_(valor, maximo) {
  if (typeof valor !== 'string' && typeof valor !== 'number') return null;
  const texto = String(valor);
  if (!/^\d+$/.test(texto)) return null;
  const numero = Number(texto);
  return Number.isSafeInteger(numero) && numero >= 0 && (maximo === undefined || numero <= maximo)
    ? numero : null;
}

function escaparConsultaDriveSolicitacoes_(valor) {
  return String(valor).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function contextoDriveSolicitacoes_() {
  if (typeof Drive === 'undefined' || !Drive.Files || typeof Drive.Files.get !== 'function'
      || typeof Drive.Files.list !== 'function') {
    throw erroSolicitacoes_('DRIVE_V3_INDISPONIVEL');
  }
  const id = CONFIG.solicitacoes.pastaRaizId;
  const meta = Drive.Files.get(id, {
    fields: 'id,mimeType,trashed,driveId', supportsAllDrives: true
  });
  if (!objetoSolicitacoes_(meta) || meta.id !== id
      || meta.mimeType !== 'application/vnd.google-apps.folder' || meta.trashed !== false
      || (meta.driveId !== undefined && typeof meta.driveId !== 'string')) {
    throw erroSolicitacoes_('PASTA_RAIZ_INVALIDA');
  }
  return {
    raizId: id,
    driveId: meta.driveId || '',
    pastaUrl: 'https://drive.google.com/drive/folders/' + encodeURIComponent(id)
  };
}

function listarFilhosDriveSolicitacoes_(parentId, contexto) {
  const arquivos = [];
  const tokens = {};
  let token;
  let paginas = 0;
  do {
    paginas++;
    if (paginas > 100) throw erroSolicitacoes_('PAGINACAO_EXCEDIDA');
    const opcoes = {
      q: "'" + escaparConsultaDriveSolicitacoes_(parentId) + "' in parents and trashed = false",
      spaces: 'drive', pageSize: 1000,
      fields: 'nextPageToken,incompleteSearch,files(id,name,mimeType,modifiedTime,size,webViewLink,parents,trashed,version,md5Checksum)',
      supportsAllDrives: true
    };
    if (contexto.driveId) {
      opcoes.corpora = 'drive';
      opcoes.driveId = contexto.driveId;
      opcoes.includeItemsFromAllDrives = true;
    } else {
      opcoes.corpora = 'user';
    }
    if (token) opcoes.pageToken = token;
    const pagina = Drive.Files.list(opcoes);
    if (!objetoSolicitacoes_(pagina)
        || (pagina.incompleteSearch !== undefined && pagina.incompleteSearch !== false)
        || (pagina.files !== undefined && !Array.isArray(pagina.files))) {
      throw erroSolicitacoes_('RESPOSTA_DRIVE_INVALIDA');
    }
    (pagina.files || []).forEach(function (meta) {
      if (!objetoSolicitacoes_(meta) || !stringLimitadaSolicitacoes_(meta.id, 256, false)
          || !stringLimitadaSolicitacoes_(meta.name, 512, false)
          || typeof meta.mimeType !== 'string' || meta.trashed !== false
          || !Array.isArray(meta.parents) || meta.parents.length !== 1 || meta.parents[0] !== parentId) {
        throw erroSolicitacoes_('METADADO_DRIVE_INVALIDO');
      }
      arquivos.push(meta);
    });
    if (Object.prototype.hasOwnProperty.call(pagina, 'nextPageToken')) {
      if (typeof pagina.nextPageToken !== 'string' || !pagina.nextPageToken || tokens[pagina.nextPageToken]) {
        throw erroSolicitacoes_('TOKEN_DRIVE_INVALIDO');
      }
      token = pagina.nextPageToken;
      tokens[token] = true;
    } else {
      token = '';
    }
  } while (token);
  return arquivos;
}

function normalizarDescritorSolicitacao_(meta, parentId, situacao, icone, prioridade) {
  const ordem = carimboDoNome_(meta.name);
  if (!Number.isSafeInteger(ordem) || ordem <= 0) return null;
  if (!dataIsoSolicitacoes_(meta.modifiedTime)) throw erroSolicitacoes_('METADADO_DATA_INVALIDO');
  const tamanho = numeroDriveSolicitacoes_(meta.size, SOLICITACOES_TXT_MAX_BYTES);
  const versao = meta.version == null ? '' : String(meta.version);
  const md5 = meta.md5Checksum == null ? '' : String(meta.md5Checksum).toLowerCase();
  if (tamanho === null || !/^\d+$/.test(versao) || !stringLimitadaSolicitacoes_(versao, 32, false)
      || (md5 && !/^[a-f0-9]{32}$/.test(md5))) {
    throw erroSolicitacoes_('METADADO_FINGERPRINT_INVALIDO');
  }
  const url = meta.webViewLink == null || meta.webViewLink === ''
    ? 'https://drive.google.com/open?id=' + encodeURIComponent(meta.id) : meta.webViewLink;
  if (!stringLimitadaSolicitacoes_(url, 2048, false)) throw erroSolicitacoes_('URL_DRIVE_INVALIDA');
  return {
    id: meta.id,
    nome: meta.name,
    parentId: parentId,
    modifiedTime: meta.modifiedTime,
    size: tamanho,
    version: versao,
    md5Checksum: md5,
    arquivoUrl: url,
    situacao: situacao,
    icone: icone,
    ordem: ordem,
    prioridade: prioridade
  };
}

function compararDescritoresSolicitacoes_(a, b) {
  return b.ordem - a.ordem || a.prioridade - b.prioridade
    || Date.parse(b.modifiedTime) - Date.parse(a.modifiedTime) || String(a.id).localeCompare(String(b.id));
}

function consolidarDescritoresSolicitacoes_(descritores) {
  const mapa = {};
  descritores.forEach(function (descritor) {
    const atual = mapa[descritor.nome];
    if (!atual || descritor.prioridade < atual.prioridade
        || (descritor.prioridade === atual.prioridade
          && (Date.parse(descritor.modifiedTime) > Date.parse(atual.modifiedTime)
            || (descritor.modifiedTime === atual.modifiedTime
              && String(descritor.id).localeCompare(String(atual.id)) < 0)))) {
      mapa[descritor.nome] = descritor;
    }
  });
  return Object.keys(mapa).map(function (nome) { return mapa[nome]; }).sort(compararDescritoresSolicitacoes_);
}

function resolverPastaReservadaSolicitacoes_(raiz, nome) {
  const pastas = raiz.filter(function (meta) {
    return meta.name === nome && meta.mimeType === 'application/vnd.google-apps.folder';
  });
  if (pastas.length > 1) throw erroSolicitacoes_('PASTA_RESERVADA_DUPLICADA');
  return pastas.length ? pastas[0] : null;
}

function inventariarSolicitacoes_() {
  const contexto = contextoDriveSolicitacoes_();
  const raiz = listarFilhosDriveSolicitacoes_(contexto.raizId, contexto);
  const configuracoes = [
    { pasta: 'Entrada', situacao: 'Aguardando', icone: '🕒', prioridade: 0 },
    { pasta: '', situacao: 'Aguardando', icone: '🕒', prioridade: 1 },
    { pasta: 'Falhas', situacao: 'Falha', icone: '🔴', prioridade: 2 },
    { pasta: 'Processados', situacao: 'Processada', icone: '🟢', prioridade: 3 }
  ];
  const pastas = {};
  ['Entrada', 'Falhas', 'Processados', 'Resultados'].forEach(function (nome) {
    pastas[nome] = resolverPastaReservadaSolicitacoes_(raiz, nome);
  });
  const descritores = [];
  configuracoes.forEach(function (origem) {
    const pasta = origem.pasta ? pastas[origem.pasta] : null;
    const parentId = origem.pasta ? (pasta && pasta.id) : contexto.raizId;
    if (!parentId) return;
    const arquivos = origem.pasta ? listarFilhosDriveSolicitacoes_(parentId, contexto) : raiz;
    arquivos.forEach(function (meta) {
      if (meta.mimeType === 'application/vnd.google-apps.folder') return;
      const descritor = normalizarDescritorSolicitacao_(
        meta, parentId, origem.situacao, origem.icone, origem.prioridade);
      if (descritor) descritores.push(descritor);
    });
  });
  const resultados = pastas.Resultados
    ? listarFilhosDriveSolicitacoes_(pastas.Resultados.id, contexto) : [];
  const consolidados = consolidarDescritoresSolicitacoes_(descritores);
  return {
    contexto: contexto,
    descritores: consolidados,
    selecionados: consolidados.slice(0, Math.min(CONFIG.solicitacoes.maxLeitura, SOLICITACOES_MAX_REGISTROS)),
    total: consolidados.length,
    resultados: resultados
  };
}

function indexarResultadosSolicitacoes_(arquivos, descritores) {
  const bases = {};
  descritores.forEach(function (descritor) { bases[nomeBase_(descritor.nome)] = true; });
  const indice = {};
  arquivos.forEach(function (meta) {
    if (meta.mimeType === 'application/vnd.google-apps.folder') return;
    const achado = String(meta.name).match(/^(.+)-resultado-\d{8}-\d{6}\.(txt|pdf)$/i);
    if (!achado || !bases[achado[1]]) return;
    const url = meta.webViewLink == null || meta.webViewLink === ''
      ? 'https://drive.google.com/open?id=' + encodeURIComponent(meta.id) : meta.webViewLink;
    if (!stringLimitadaSolicitacoes_(url, 2048, false)) throw erroSolicitacoes_('URL_RESULTADO_INVALIDA');
    const campo = achado[2].toLowerCase() === 'pdf' ? 'pdfUrl' : 'txtUrl';
    if (!indice[achado[1]]) indice[achado[1]] = { txtUrl: '', pdfUrl: '' };
    if (!indice[achado[1]][campo] || meta.name > indice[achado[1]][campo + 'Nome']) {
      indice[achado[1]][campo] = url;
      indice[achado[1]][campo + 'Nome'] = meta.name;
    }
  });
  return indice;
}

function fingerprintSolicitacao_(descritor) {
  return {
    arquivoNome: descritor.nome,
    arquivoId: descritor.id,
    parentId: descritor.parentId,
    modifiedTime: descritor.modifiedTime,
    size: descritor.size,
    version: descritor.version,
    md5Checksum: descritor.md5Checksum
  };
}

function validarFingerprintSolicitacao_(fingerprint) {
  if (!chavesExatasSolicitacoes_(fingerprint, SOLICITACOES_FINGERPRINT_CAMPOS)
      || !stringLimitadaSolicitacoes_(fingerprint.arquivoNome, 512, false)
      || !stringLimitadaSolicitacoes_(fingerprint.arquivoId, 256, false)
      || !stringLimitadaSolicitacoes_(fingerprint.parentId, 256, false)
      || !dataIsoSolicitacoes_(fingerprint.modifiedTime)
      || !Number.isSafeInteger(fingerprint.size) || fingerprint.size < 0
      || fingerprint.size > SOLICITACOES_TXT_MAX_BYTES
      || !stringLimitadaSolicitacoes_(fingerprint.version, 32, false) || !/^\d+$/.test(fingerprint.version)
      || typeof fingerprint.md5Checksum !== 'string' || bytesUtf8Solicitacoes_(fingerprint.md5Checksum) > 32
      || (fingerprint.md5Checksum && !/^[a-f0-9]{32}$/.test(fingerprint.md5Checksum))) {
    throw erroSolicitacoes_('FINGERPRINT_INVALIDO');
  }
  return fingerprint;
}

function fingerprintsSolicitacaoIguais_(a, b) {
  try {
    validarFingerprintSolicitacao_(a);
    validarFingerprintSolicitacao_(b);
  } catch (e) {
    return false;
  }
  if (a.arquivoNome !== b.arquivoNome || a.arquivoId !== b.arquivoId
      || a.parentId !== b.parentId || a.modifiedTime !== b.modifiedTime
      || a.size !== b.size || a.version !== b.version) return false;
  if (a.md5Checksum || b.md5Checksum) {
    return !!a.md5Checksum && !!b.md5Checksum && a.md5Checksum === b.md5Checksum;
  }
  return true;
}

function lerDescritorSolicitacaoConfirmado_(descritor) {
  const meta = Drive.Files.get(descritor.id, {
    fields: 'id,name,modifiedTime,size,trashed,parents,version,md5Checksum', supportsAllDrives: true
  });
  const tamanho = meta && numeroDriveSolicitacoes_(meta.size, SOLICITACOES_TXT_MAX_BYTES);
  const versao = meta && meta.version != null ? String(meta.version) : '';
  const md5 = meta && meta.md5Checksum != null ? String(meta.md5Checksum).toLowerCase() : '';
  const confirmado = meta && {
    arquivoNome: meta.name,
    arquivoId: meta.id,
    parentId: Array.isArray(meta.parents) && meta.parents.length === 1 ? meta.parents[0] : '',
    modifiedTime: meta.modifiedTime,
    size: tamanho,
    version: versao,
    md5Checksum: md5
  };
  if (!objetoSolicitacoes_(meta) || meta.trashed !== false || tamanho === null
      || !fingerprintsSolicitacaoIguais_(fingerprintSolicitacao_(descritor), confirmado)) {
    throw erroSolicitacoes_('FONTE_ALTERADA_DURANTE_LEITURA');
  }
  const texto = DriveApp.getFileById(descritor.id).getBlob().getDataAsString('UTF-8');
  if (bytesUtf8Solicitacoes_(texto) > SOLICITACOES_TXT_MAX_BYTES) {
    throw erroSolicitacoes_('TXT_ACIMA_DO_LIMITE');
  }
  return texto;
}

function projetarDadosPublicosSolicitacao_(dados) {
  const pessoas = Array.isArray(dados && dados.pessoas) ? dados.pessoas.map(function (pessoa) {
    return {
      acao: pessoa && pessoa.acao,
      tipo: pessoa && pessoa.tipo,
      nome: pessoa && pessoa.nome,
      nascimento: pessoa && pessoa.nascimento,
      cpf: pessoa && pessoa.cpf,
      competicaoAnterior: pessoa && pessoa.competicaoAnterior
    };
  }) : dados && dados.pessoas;
  const resumo = dados && dados.resumo;
  const projetado = {
    situacao: dados && dados.situacao,
    protocolo: dados && dados.protocolo,
    dataHora: dados && dados.dataHora,
    ordem: dados && dados.ordem,
    competicao: dados && dados.competicao,
    equipe: dados && dados.equipe,
    responsavel: dados && dados.responsavel,
    arquivoUrl: dados && dados.arquivoUrl,
    resultadoTxtUrl: dados && dados.resultadoTxtUrl,
    resultadoPdfUrl: dados && dados.resultadoPdfUrl,
    pessoas: pessoas,
    icone: dados && dados.icone,
    telefone: dados && dados.telefone,
    comprovanteUrl: dados && dados.comprovanteUrl,
    arquivoNome: dados && dados.arquivoNome,
    quantidade: dados && dados.quantidade,
    resumo: resumo && {
      Inclusao: resumo.Inclusao,
      Remocao: resumo.Remocao,
      Portabilidade: resumo.Portabilidade
    }
  };
  return validarDadosPublicosSolicitacao_(projetado);
}

function validarDadosPublicosSolicitacao_(dados) {
  const limites = {
    situacao: 32, protocolo: 256, dataHora: 64, competicao: 256, equipe: 256,
    responsavel: 256, arquivoUrl: 2048, resultadoTxtUrl: 2048, resultadoPdfUrl: 2048,
    icone: 16, telefone: 128, comprovanteUrl: 2048, arquivoNome: 512
  };
  if (!chavesExatasSolicitacoes_(dados, SOLICITACOES_DADOS_CAMPOS)
      || !Number.isSafeInteger(dados.ordem) || dados.ordem < 0
      || !Number.isSafeInteger(dados.quantidade) || dados.quantidade < 0
      || !Array.isArray(dados.pessoas) || dados.pessoas.length > SOLICITACOES_MAX_PESSOAS
      || dados.quantidade !== dados.pessoas.length
      || !chavesExatasSolicitacoes_(dados.resumo, SOLICITACOES_ACOES)) {
    throw erroSolicitacoes_('DADOS_PUBLICOS_INVALIDOS');
  }
  Object.keys(limites).forEach(function (campo) {
    if (!stringLimitadaSolicitacoes_(dados[campo], limites[campo], true)) {
      throw erroSolicitacoes_('CAMPO_PUBLICO_INVALIDO');
    }
  });
  let soma = 0;
  SOLICITACOES_ACOES.forEach(function (acao) {
    if (!Number.isSafeInteger(dados.resumo[acao]) || dados.resumo[acao] < 0) {
      throw erroSolicitacoes_('RESUMO_INVALIDO');
    }
    soma += dados.resumo[acao];
  });
  if (soma !== dados.quantidade) throw erroSolicitacoes_('RESUMO_INCONSISTENTE');
  dados.pessoas.forEach(function (pessoa) {
    if (!chavesExatasSolicitacoes_(pessoa, SOLICITACOES_PESSOA_CAMPOS)) {
      throw erroSolicitacoes_('PESSOA_INVALIDA');
    }
    const limitesPessoa = { acao: 32, tipo: 64, nome: 256, nascimento: 64, cpf: 32, competicaoAnterior: 256 };
    Object.keys(limitesPessoa).forEach(function (campo) {
      if (!stringLimitadaSolicitacoes_(pessoa[campo], limitesPessoa[campo], true)) {
        throw erroSolicitacoes_('CAMPO_PESSOA_INVALIDO');
      }
    });
  });
  return dados;
}

function interpretarDescritorSolicitacao_(descritor, resultado, metricas) {
  const achado = {
    situacao: descritor.situacao,
    icone: descritor.icone,
    ordem: descritor.ordem,
    nome: descritor.nome,
    arquivoUrl: descritor.arquivoUrl,
    resultado: resultado || null
  };
  const texto = medirFaseSolicitacoes_(metricas, 'drive_ler', function () {
    return lerDescritorSolicitacaoConfirmado_(descritor);
  });
  if (metricas) metricas.bytes += bytesUtf8Solicitacoes_(texto);
  return medirFaseSolicitacoes_(metricas, 'interpretar', function () {
    return projetarDadosPublicosSolicitacao_(interpretarSolicitacao_(texto, achado, false, null));
  });
}

function lerEstadoSnapshotSolicitacoes_() {
  const texto = PropertiesService.getScriptProperties().getProperty(SOLICITACOES_PROCESSADAS_ESTADO);
  if (!texto) return {};
  let estado;
  try { estado = JSON.parse(texto); }
  catch (e) { throw erroSolicitacoes_('ESTADO_SNAPSHOT_INVALIDO'); }
  if (!objetoSolicitacoes_(estado)) throw erroSolicitacoes_('ESTADO_SNAPSHOT_INVALIDO');
  const permitidas = ['current', 'previous', 'lease', 'lastAttemptAt', 'lastError'];
  if (Object.keys(estado).some(function (chave) { return permitidas.indexOf(chave) === -1; })) {
    throw erroSolicitacoes_('ESTADO_SNAPSHOT_INVALIDO');
  }
  // Slots sao validados isoladamente ao serem lidos. Assim um current
  // corrompido nao impede a tentativa integral do previous.
  if (estado.lease !== undefined && (!chavesExatasSolicitacoes_(estado.lease, ['token', 'expiresAt'])
      || !stringLimitadaSolicitacoes_(estado.lease.token, 128, false)
      || !Number.isSafeInteger(estado.lease.expiresAt) || estado.lease.expiresAt < 0)) {
    throw erroSolicitacoes_('LEASE_SNAPSHOT_INVALIDO');
  }
  if (estado.lastAttemptAt !== undefined && !dataIsoSolicitacoes_(estado.lastAttemptAt)) {
    throw erroSolicitacoes_('TENTATIVA_SNAPSHOT_INVALIDA');
  }
  if (estado.lastError !== undefined && !stringLimitadaSolicitacoes_(estado.lastError, 512, true)) {
    throw erroSolicitacoes_('ERRO_SNAPSHOT_INVALIDO');
  }
  return estado;
}

function gravarEstadoSnapshotSolicitacoes_(estado) {
  PropertiesService.getScriptProperties().setProperty(
    SOLICITACOES_PROCESSADAS_ESTADO, JSON.stringify(estado));
}

function comLockSnapshotSolicitacoes_(acao) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try { return acao(); }
  finally { lock.releaseLock(); }
}

function exigirDonoSnapshotSolicitacoes_(sessao) {
  const configurado = normalizarEmail_(CONFIG.solicitacoes.snapshotOwnerEmail);
  const efetivo = normalizarEmail_(Session.getEffectiveUser().getEmail());
  if (!configurado || !efetivo || efetivo !== configurado || !sessao || sessao.email !== efetivo
      || !sessao.usuario || sessao.usuario.perfil !== 'admin') {
    throw new Error('Configure a pasta dedicada e a conta proprietária da pré-carga de solicitações; somente esse administrador pode publicá-la.');
  }
  return efetivo;
}

function validarPastaSnapshotSolicitacoes_(paraPublicar) {
  const id = CONFIG.solicitacoes.snapshotPastaId;
  if (!stringLimitadaSolicitacoes_(id, 256, false)) throw erroSolicitacoes_('PASTA_SNAPSHOT_NAO_CONFIGURADA');
  if (paraPublicar) exigirDonoSnapshotSolicitacoes_(exigirAdministracao_());
  const meta = Drive.Files.get(id, {
    fields: 'id,mimeType,trashed,driveId', supportsAllDrives: true
  });
  if (!objetoSolicitacoes_(meta) || meta.id !== id
      || meta.mimeType !== 'application/vnd.google-apps.folder' || meta.trashed !== false
      || (meta.driveId !== undefined && meta.driveId !== '')) {
    throw erroSolicitacoes_('PASTA_SNAPSHOT_INVALIDA');
  }
  return { id: id, pasta: DriveApp.getFolderById(id) };
}

function validarSnapshotSolicitacoes_(dados) {
  if (!chavesExatasSolicitacoes_(dados, [
    'schema', 'tipo', 'generatedAt', 'expiresAt', 'totalProcessadas', 'limite', 'pastaUrl', 'registros'
  ]) || dados.schema !== 1 || dados.tipo !== 'solicitacoes-processadas'
      || !dataIsoSolicitacoes_(dados.generatedAt) || !dataIsoSolicitacoes_(dados.expiresAt)
      || Date.parse(dados.expiresAt) !== Date.parse(dados.generatedAt) + SOLICITACOES_SNAPSHOT_VALIDADE_MS
      || !Number.isSafeInteger(dados.totalProcessadas) || dados.totalProcessadas < 0
      || dados.limite !== SOLICITACOES_MAX_REGISTROS
      || !stringLimitadaSolicitacoes_(dados.pastaUrl, 2048, true)
      || !Array.isArray(dados.registros) || dados.registros.length > SOLICITACOES_MAX_REGISTROS
      || dados.totalProcessadas < dados.registros.length) {
    throw erroSolicitacoes_('SNAPSHOT_INVALIDO');
  }
  const fingerprints = {};
  const nomes = {};
  dados.registros.forEach(function (registro) {
    if (!chavesExatasSolicitacoes_(registro, ['fingerprint', 'dados'])) {
      throw erroSolicitacoes_('REGISTRO_SNAPSHOT_INVALIDO');
    }
    validarFingerprintSolicitacao_(registro.fingerprint);
    validarDadosPublicosSolicitacao_(registro.dados);
    if (registro.dados.situacao !== 'Processada'
        || registro.dados.arquivoNome !== registro.fingerprint.arquivoNome) {
      throw erroSolicitacoes_('REGISTRO_SNAPSHOT_INCONSISTENTE');
    }
    const chave = JSON.stringify(registro.fingerprint);
    if (fingerprints[chave] || nomes[registro.fingerprint.arquivoNome]) {
      throw erroSolicitacoes_('REGISTRO_SNAPSHOT_DUPLICADO');
    }
    fingerprints[chave] = true;
    nomes[registro.fingerprint.arquivoNome] = true;
  });
  if (bytesUtf8Solicitacoes_(JSON.stringify(dados)) > SOLICITACOES_SNAPSHOT_MAX_BYTES) {
    throw erroSolicitacoes_('SNAPSHOT_ACIMA_DO_LIMITE');
  }
  return dados;
}

function lerVersaoSnapshotSolicitacoes_(slot, modo, pastaValidada) {
  if (!chavesExatasSolicitacoes_(slot, ['id', 'generatedAt', 'expiresAt'])
      || !stringLimitadaSolicitacoes_(slot.id, 256, false)
      || !dataIsoSolicitacoes_(slot.generatedAt) || !dataIsoSolicitacoes_(slot.expiresAt)
      || Date.parse(slot.expiresAt) !== Date.parse(slot.generatedAt) + SOLICITACOES_SNAPSHOT_VALIDADE_MS
      || (modo === 'provisorio' && Date.now() >= Date.parse(slot.expiresAt))) {
    throw erroSolicitacoes_('SLOT_SNAPSHOT_INVALIDO');
  }
  const pasta = pastaValidada || validarPastaSnapshotSolicitacoes_(false);
  const meta = Drive.Files.get(slot.id, {
    fields: 'id,name,mimeType,size,trashed,parents', supportsAllDrives: true
  });
  const tamanho = meta && numeroDriveSolicitacoes_(meta.size, SOLICITACOES_SNAPSHOT_MAX_BYTES);
  if (!objetoSolicitacoes_(meta) || meta.id !== slot.id || meta.trashed !== false
      || meta.mimeType !== 'application/json' || tamanho === null
      || !Array.isArray(meta.parents) || meta.parents.length !== 1 || meta.parents[0] !== pasta.id) {
    throw erroSolicitacoes_('ARQUIVO_SNAPSHOT_INVALIDO');
  }
  const texto = DriveApp.getFileById(slot.id).getBlob().getDataAsString('UTF-8');
  if (bytesUtf8Solicitacoes_(texto) > SOLICITACOES_SNAPSHOT_MAX_BYTES) {
    throw erroSolicitacoes_('SNAPSHOT_ACIMA_DO_LIMITE');
  }
  let dados;
  try { dados = JSON.parse(texto); }
  catch (e) { throw erroSolicitacoes_('JSON_SNAPSHOT_INVALIDO'); }
  validarSnapshotSolicitacoes_(dados);
  if (dados.generatedAt !== slot.generatedAt || dados.expiresAt !== slot.expiresAt) {
    throw erroSolicitacoes_('SLOT_DIVERGENTE');
  }
  return dados;
}

function statusPublicoSnapshotSolicitacoes_(estado, snapshot) {
  const generatedAt = snapshot && snapshot.generatedAt || '';
  const expiresAt = snapshot && snapshot.expiresAt || '';
  return {
    generatedAt: generatedAt,
    expiresAt: expiresAt,
    stale: !!generatedAt && Date.now() >= Date.parse(generatedAt) + SOLICITACOES_SNAPSHOT_STALE_MS,
    emRecalculo: !!(estado && estado.lease && estado.lease.expiresAt > Date.now())
  };
}

function statusAdminSnapshotSolicitacoes_(estado, agenda) {
  let snapshot = null;
  let pasta;
  try { pasta = validarPastaSnapshotSolicitacoes_(false); }
  catch (e) { pasta = null; }
  if (pasta) {
    ['current', 'previous'].some(function (campo) {
      if (!estado[campo]) return false;
      try {
        snapshot = lerVersaoSnapshotSolicitacoes_(estado[campo], 'hit', pasta);
        return true;
      } catch (e) {
        return false;
      }
    });
  }
  const publico = statusPublicoSnapshotSolicitacoes_(estado, snapshot);
  return {
    disponivel: !!snapshot,
    generatedAt: publico.generatedAt,
    expiresAt: publico.expiresAt,
    stale: publico.stale,
    emRecalculo: publico.emRecalculo,
    ultimaTentativaEm: estado.lastAttemptAt || '',
    ultimoErro: estado.lease && estado.lease.expiresAt <= Date.now()
      ? 'O último recálculo não terminou dentro do prazo. A cópia anterior foi preservada.'
      : (estado.lastError || ''),
    agendado: !!agenda.triggerId,
    responsavel: agenda.owner || '',
    agendaCompartilhada: true,
    configurado: !!(CONFIG.solicitacoes.snapshotPastaId && CONFIG.solicitacoes.snapshotOwnerEmail)
  };
}

function lerSnapshotsSolicitacoesParaHit_(estado) {
  const snapshots = [];
  let pasta;
  try { pasta = validarPastaSnapshotSolicitacoes_(false); }
  catch (e) { return snapshots; }
  ['current', 'previous'].forEach(function (campo) {
    if (!estado[campo]) return;
    try { snapshots.push(lerVersaoSnapshotSolicitacoes_(estado[campo], 'hit', pasta)); }
    catch (e) { /* Versao invalida e um miss integral; a consulta viva continua. */ }
  });
  return snapshots;
}

function lerSnapshotSolicitacoesApresentavel_(estado) {
  const pasta = validarPastaSnapshotSolicitacoes_(false);
  for (const campo of ['current', 'previous']) {
    if (!estado[campo]) continue;
    try { return lerVersaoSnapshotSolicitacoes_(estado[campo], 'provisorio', pasta); }
    catch (e) { /* Tenta o slot anterior completo. */ }
  }
  return null;
}

function respostaSolicitacoes_(dados, provisorio, estado, snapshotStatus) {
  const registros = (dados.registros || []).map(projetarDadosPublicosSolicitacao_);
  if (registros.length > SOLICITACOES_MAX_REGISTROS
      || !Number.isSafeInteger(dados.total) || dados.total < registros.length
      || !Number.isSafeInteger(dados.limite) || dados.limite !== SOLICITACOES_MAX_REGISTROS
      || !stringLimitadaSolicitacoes_(dados.pastaUrl || '', 2048, true)) {
    throw erroSolicitacoes_('RESPOSTA_SOLICITACOES_INVALIDA');
  }
  // Exclusão só para admin e só na resposta autoritativa (não na prévia do
  // snapshot), para o botão não "piscar" antes da conferência dos dados atuais.
  let podeExcluir = false;
  if (!provisorio) {
    try {
      const sessao = identificarUsuario_();
      podeExcluir = !!(sessao && sessao.autorizado && sessao.usuario && sessao.usuario.perfil === 'admin');
    } catch (e) {
      podeExcluir = false;
    }
  }
  return {
    registros: registros,
    situacoes: SOLICITACOES_PASTAS.map(function (item) {
      return { pasta: item.pasta, situacao: item.situacao, icone: item.icone };
    }),
    acoes: SOLICITACOES_ACOES.slice(),
    total: dados.total,
    limite: SOLICITACOES_MAX_REGISTROS,
    pastaUrl: dados.pastaUrl || '',
    provisorio: provisorio,
    podeExcluir: podeExcluir,
    consultadoEm: new Date().toISOString(),
    snapshotStatusPublico: snapshotStatus || statusPublicoSnapshotSolicitacoes_(estado || {}, null)
  };
}

function construirSolicitacoesHibridas_(estado, metricas) {
  const snapshots = medirFaseSolicitacoes_(metricas, 'snapshot', function () {
    return lerSnapshotsSolicitacoesParaHit_(estado);
  });
  const inventario = medirFaseSolicitacoes_(metricas, 'inventario', inventariarSolicitacoes_);
  if (metricas) {
    metricas.inventarioConcluido = true;
    metricas.inventariados = inventario.total;
    metricas.selecionados = inventario.selecionados.length;
  }
  const resultados = medirFaseSolicitacoes_(metricas, 'resultados', function () {
    return indexarResultadosSolicitacoes_(inventario.resultados, inventario.selecionados);
  });
  const candidatosPorNome = {};
  snapshots.forEach(function (snapshot) {
    snapshot.registros.forEach(function (registro) {
      const nome = registro.fingerprint.arquivoNome;
      if (!candidatosPorNome[nome]) candidatosPorNome[nome] = [];
      candidatosPorNome[nome].push(registro);
    });
  });
  const registros = inventario.selecionados.map(function (descritor) {
    const resultado = resultados[nomeBase_(descritor.nome)] || null;
    const fingerprint = fingerprintSolicitacao_(descritor);
    const candidato = descritor.situacao === 'Processada'
      ? (candidatosPorNome[descritor.nome] || []).find(function (registro) {
        return fingerprintsSolicitacaoIguais_(fingerprint, registro.fingerprint);
      }) : null;
    if (candidato) {
      if (metricas) metricas.hits++;
      const dados = projetarDadosPublicosSolicitacao_(candidato.dados);
      dados.situacao = descritor.situacao;
      dados.icone = descritor.icone;
      dados.ordem = descritor.ordem;
      dados.arquivoNome = descritor.nome;
      dados.arquivoUrl = descritor.arquivoUrl;
      dados.resultadoTxtUrl = resultado ? resultado.txtUrl : '';
      dados.resultadoPdfUrl = resultado ? resultado.pdfUrl : '';
      return validarDadosPublicosSolicitacao_(dados);
    }
    if (metricas) {
      metricas.misses++;
      if (descritor.situacao !== 'Processada') metricas.ativosLidos++;
    }
    return interpretarDescritorSolicitacao_(descritor, resultado, metricas);
  });
  return medirFaseSolicitacoes_(metricas, 'consolidar', function () {
    return respostaSolicitacoes_({
      registros: registros,
      total: inventario.total,
      limite: SOLICITACOES_MAX_REGISTROS,
      pastaUrl: inventario.contexto.pastaUrl
    }, false, estado, statusPublicoSnapshotSolicitacoes_(estado, snapshots[0] || null));
  });
}

/**
 * Consulta autoritativa: inventaria sempre as fontes atuais e so reaproveita
 * uma Processada cujo fingerprint vivo seja identico. Alteracoes externas nao
 * marcam dirty: aparecem nesta resposta final e entram no proximo build.
 */
function listarSolicitacoes() {
  if (bancoAtletasLendoSolicitacoes_) {
    const caminhoVivo = lerSolicitacoes_;
    return caminhoVivo(false);
  }
  const metricas = criarMetricasSolicitacoes_();
  medirFaseSolicitacoes_(metricas, 'autorizacao', exigirLeituraSolicitacoes_);
  let estado;
  try {
    estado = medirFaseSolicitacoes_(metricas, 'snapshot', lerEstadoSnapshotSolicitacoes_);
    const resposta = construirSolicitacoesHibridas_(estado, metricas);
    registrarMetricasSolicitacoes_(metricas, 'sucesso');
    return resposta;
  } catch (erro) {
    if (erro && erro.codigo === 'PASTA_RESERVADA_DUPLICADA') {
      registrarMetricasSolicitacoes_(metricas, 'configuracao');
      throw new Error('A configuração da pasta de solicitações possui pastas reservadas duplicadas. Contate a administração.');
    }
    try {
      const legado = medirFaseSolicitacoes_(metricas, 'fallback', function () {
        return lerSolicitacoes_(false);
      });
      if (metricas) {
        metricas.inventariados = legado.total;
        metricas.selecionados = legado.registros.length;
      }
      const resposta = respostaSolicitacoes_({
        registros: legado.registros,
        total: legado.total,
        limite: SOLICITACOES_MAX_REGISTROS,
        pastaUrl: legado.pastaUrl
      }, false, estado || {}, statusPublicoSnapshotSolicitacoes_(estado || {}, null));
      if (metricas && metricas.inventarioConcluido) registrarMetricasSolicitacoes_(metricas, 'fallback');
      return resposta;
    } catch (falhaLegada) {
      if (metricas && metricas.inventarioConcluido) registrarMetricasSolicitacoes_(metricas, 'falha');
      throw new Error(SOLICITACOES_ERRO_CONSULTA);
    }
  }
}

function listarSnapshotSolicitacoesProcessadas() {
  const metricas = criarMetricasSolicitacoes_();
  medirFaseSolicitacoes_(metricas, 'autorizacao', exigirLeituraSolicitacoes_);
  const estado = medirFaseSolicitacoes_(metricas, 'snapshot', lerEstadoSnapshotSolicitacoes_);
  let snapshot;
  try {
    snapshot = medirFaseSolicitacoes_(metricas, 'snapshot', function () {
      return lerSnapshotSolicitacoesApresentavel_(estado);
    });
  } catch (e) {
    snapshot = null;
  }
  if (!snapshot) {
    registrarMetricasSolicitacoes_(metricas, 'miss');
    throw new Error('A pré-carga das solicitações processadas está indisponível; os dados atuais continuam sendo consultados.');
  }
  if (metricas) {
    metricas.hits = snapshot.registros.length;
    metricas.selecionados = snapshot.registros.length;
    metricas.inventariados = snapshot.totalProcessadas;
  }
  const resposta = respostaSolicitacoes_({
    registros: snapshot.registros.map(function (registro) { return registro.dados; }),
    total: snapshot.totalProcessadas,
    limite: SOLICITACOES_MAX_REGISTROS,
    pastaUrl: snapshot.pastaUrl
  }, true, estado, statusPublicoSnapshotSolicitacoes_(estado, snapshot));
  registrarMetricasSolicitacoes_(metricas, 'sucesso');
  return resposta;
}

function obterStatusSnapshotSolicitacoes() {
  exigirAdministracao_();
  return statusAdminSnapshotSolicitacoes_(
    lerEstadoSnapshotSolicitacoes_(), lerEstadoBancoAtletas_(BANCO_ATLETAS_AGENDA));
}

function recalcularSnapshotSolicitacoes() {
  exigirDonoSnapshotSolicitacoes_(exigirAdministracao_());
  return gerarSnapshotSolicitacoesProcessadas_();
}

function gerarSnapshotSolicitacoesProcessadas_(opcoes) {
  const sessao = exigirAdministracao_();
  if (opcoes && opcoes.permitirNaoConfigurado
      && (!CONFIG.solicitacoes.snapshotPastaId || !CONFIG.solicitacoes.snapshotOwnerEmail)) {
    return { ignorado: true, motivo: 'nao-configurado' };
  }
  exigirDonoSnapshotSolicitacoes_(sessao);
  const pasta = validarPastaSnapshotSolicitacoes_(true);
  const token = Utilities.getUuid();
  comLockSnapshotSolicitacoes_(function () {
    const estado = lerEstadoSnapshotSolicitacoes_();
    const agora = Date.now();
    if (estado.lease && estado.lease.expiresAt > agora) {
      throw new Error('A pré-carga de solicitações já está sendo recalculada. Aguarde a cópia completa.');
    }
    estado.lease = { token: token, expiresAt: agora + SOLICITACOES_SNAPSHOT_LEASE_MS };
    estado.lastAttemptAt = new Date(agora).toISOString();
    gravarEstadoSnapshotSolicitacoes_(estado);
  });
  let novoArquivo;
  try {
    const estadoAnterior = lerEstadoSnapshotSolicitacoes_();
    let slotAnteriorValido = null;
    ['current', 'previous'].some(function (campo) {
      if (!estadoAnterior[campo]) return false;
      try {
        lerVersaoSnapshotSolicitacoes_(estadoAnterior[campo], 'hit', pasta);
        slotAnteriorValido = estadoAnterior[campo];
        return true;
      } catch (e) {
        return false;
      }
    });
    const inventario = inventariarSolicitacoes_();
    const processadas = inventario.descritores.filter(function (descritor) {
      return descritor.situacao === 'Processada';
    });
    const selecionadas = processadas.slice(0, SOLICITACOES_MAX_REGISTROS);
    const resultados = indexarResultadosSolicitacoes_(inventario.resultados, selecionadas);
    const generatedAt = new Date().toISOString();
    const dados = {
      schema: 1,
      tipo: 'solicitacoes-processadas',
      generatedAt: generatedAt,
      expiresAt: new Date(Date.parse(generatedAt) + SOLICITACOES_SNAPSHOT_VALIDADE_MS).toISOString(),
      totalProcessadas: processadas.length,
      limite: SOLICITACOES_MAX_REGISTROS,
      pastaUrl: inventario.contexto.pastaUrl,
      registros: selecionadas.map(function (descritor) {
        return {
          fingerprint: fingerprintSolicitacao_(descritor),
          dados: interpretarDescritorSolicitacao_(
            descritor, resultados[nomeBase_(descritor.nome)] || null)
        };
      })
    };
    validarSnapshotSolicitacoes_(dados);
    const texto = JSON.stringify(dados);
    if (bytesUtf8Solicitacoes_(texto) > SOLICITACOES_SNAPSHOT_MAX_BYTES) {
      throw erroSolicitacoes_('SNAPSHOT_ACIMA_DO_LIMITE');
    }
    novoArquivo = pasta.pasta.createFile(Utilities.newBlob(
      texto, 'application/json', 'AEUV - Solicitacoes Processadas - ' + token + '.json'));
    const slotNovo = { id: novoArquivo.getId(), generatedAt: dados.generatedAt, expiresAt: dados.expiresAt };
    const confirmado = lerVersaoSnapshotSolicitacoes_(slotNovo, 'hit', pasta);
    if (JSON.stringify(confirmado) !== texto) throw erroSolicitacoes_('READBACK_SNAPSHOT_DIVERGENTE');
    const publicado = comLockSnapshotSolicitacoes_(function () {
      const estado = lerEstadoSnapshotSolicitacoes_();
      if (!estado.lease || estado.lease.token !== token || estado.lease.expiresAt <= Date.now()) {
        throw new Error('O prazo do recálculo de solicitações expirou; a cópia anterior foi preservada.');
      }
      const obsoletos = ['current', 'previous'].map(function (campo) {
        return estado[campo] && typeof estado[campo].id === 'string' ? estado[campo].id : '';
      }).filter(function (id) {
        return id && (!slotAnteriorValido || id !== slotAnteriorValido.id);
      });
      if (slotAnteriorValido) estado.previous = slotAnteriorValido;
      else delete estado.previous;
      estado.current = slotNovo;
      estado.lastError = '';
      delete estado.lease;
      gravarEstadoSnapshotSolicitacoes_(estado);
      return { obsoletos: obsoletos };
    });
    publicado.obsoletos.forEach(limparVersaoSnapshotSolicitacoes_);
    return statusAdminSnapshotSolicitacoes_(
      lerEstadoSnapshotSolicitacoes_(), lerEstadoBancoAtletas_(BANCO_ATLETAS_AGENDA));
  } catch (erro) {
    try {
      comLockSnapshotSolicitacoes_(function () {
        const estado = lerEstadoSnapshotSolicitacoes_();
        if (estado.lease && estado.lease.token === token) {
          delete estado.lease;
          estado.lastError = 'O último recálculo falhou. A cópia anterior foi preservada; tente gerar novamente.';
          gravarEstadoSnapshotSolicitacoes_(estado);
        }
      });
    } catch (falhaEstado) {
      console.log('Solicitações: falha ao registrar o estado sanitizado do recálculo.');
    }
    if (novoArquivo) limparVersaoSnapshotSolicitacoes_(novoArquivo.getId());
    throw erro;
  }
}

function limparVersaoSnapshotSolicitacoes_(id) {
  try {
    const referenciado = comLockSnapshotSolicitacoes_(function () {
      const estado = lerEstadoSnapshotSolicitacoes_();
      return (estado.current && estado.current.id === id) || (estado.previous && estado.previous.id === id);
    });
    if (referenciado) return;
    const pastaId = CONFIG.solicitacoes.snapshotPastaId;
    const meta = Drive.Files.get(id, { fields: 'id,trashed,parents', supportsAllDrives: true });
    if (meta && meta.id === id && meta.trashed === false && Array.isArray(meta.parents)
        && meta.parents.length === 1 && meta.parents[0] === pastaId) {
      DriveApp.getFileById(id).setTrashed(true);
    }
  } catch (e) {
    console.log('Solicitações: uma versão obsoleta não pôde ser removida; cópias publicadas preservadas.');
  }
}

function lerTextoSolicitacaoLegada_(arquivo, metricas) {
  if (arquivo && typeof arquivo.getSize === 'function'
      && arquivo.getSize() > SOLICITACOES_TXT_MAX_BYTES) {
    throw erroSolicitacoes_('TXT_ACIMA_DO_LIMITE');
  }
  const texto = lerTextoFonteAtleta_(arquivo, metricas);
  if (bytesUtf8Solicitacoes_(texto) > SOLICITACOES_TXT_MAX_BYTES) {
    throw erroSolicitacoes_('TXT_ACIMA_DO_LIMITE');
  }
  return texto;
}

function lerSolicitacoes_(paraAtletas) {
  const metricas = criarMetricasFonteAtleta_(paraAtletas, 'solicitacoes');
  return medirFonteAtleta_(metricas, 'leitura', function () {
    medirFonteAtleta_(metricas, 'autorizacao', function () {
      const sessao = identificarUsuario_();

      if (!sessao.autorizado || !moduloLiberado_('solicitacoes', sessao.usuario.perfil)) {
        throw new Error('Você não tem permissão para consultar as solicitacoes de inscrição.');
      }
    });

    const raiz = medirFonteAtleta_(metricas, 'localizar', pastaSolicitacoes_);
    const achados = [];
    const nomesVistos = {};

    medirFonteAtleta_(metricas, 'enumerar', function () {
      SOLICITACOES_PASTAS.forEach(function (origem) {
        const pastas = raiz.getFoldersByName(origem.pasta);

        // A pasta tambem recebe PDFs e anexos; so os TXT das inscricoes interessam.
        // O formulario nomeia o arquivo como "<EQUIPE>-<data>-<milissegundos>.txt"
        if (!pastas.hasNext()) {
          return;
        }

        const iterador = pastas.next().getFiles();

        while (iterador.hasNext()) {
          const arquivo = iterador.next();
          const nome = arquivo.getName();

          // Arquivo de solicitacao tem carimbo de millisegundos no final do nome
          if (carimboDoNome_(nome) === 0) {
            continue;
          }

          nomesVistos[nome] = true;
          achados.push({
            arquivo: arquivo,
            nome: nome,
            situacao: origem.situacao,
            icone: origem.icone,
            ordem: carimboDoNome_(nome)
          });
        }
      });

      // Arquivos na raiz da pasta que ainda aguardam processamento pela automacao.
      const iteradorRaiz = raiz.getFiles();
      while (iteradorRaiz.hasNext()) {
        const arquivo = iteradorRaiz.next();
        const nome = arquivo.getName();

        if (carimboDoNome_(nome) === 0 || nomesVistos[nome]) {
          continue;
        }

        nomesVistos[nome] = true;
        achados.push({
          arquivo: arquivo,
          nome: nome,
          situacao: 'Aguardando',
          icone: '🕒',
          ordem: carimboDoNome_(nome)
        });
      }

      // Mais recentes primeiro. O nome do arquivo termina com o horario do
      // envio em milissegundos, entao da para ordenar sem abrir nenhum deles.
      achados.sort(function (a, b) {
        return b.ordem - a.ordem;
      });
    });

    const limite = CONFIG.solicitacoes.maxLeitura;
    const selecionados = achados.slice(0, limite);
    const nomesResultados = {};
    selecionados.forEach(function (achado) { nomesResultados[nomeBase_(achado.nome)] = true; });
    const resultados = medirFonteAtleta_(metricas, 'resultados', function () {
      return indiceResultados_(raiz, paraAtletas ? nomesResultados : null);
    });
    const registros = selecionados.map(function (achado) {
      achado.resultado = resultados[nomeBase_(achado.nome)] || null;
      const conteudo = lerTextoSolicitacaoLegada_(achado.arquivo, metricas);
      return medirFonteAtleta_(metricas, 'interpretar', function () {
        return interpretarSolicitacao_(conteudo, achado, paraAtletas, metricas);
      });
    });

    registrarMetricasFonteAtleta_(metricas, achados.length, registros.length);
    return {
      registros: registros,
      situacoes: SOLICITACOES_PASTAS,
      acoes: SOLICITACOES_ACOES,
      total: achados.length,
      limite: limite,
      pastaUrl: raiz.getUrl()
    };
  });
}

/**
 * Pasta raiz das inscricoes, a mesma usada pelo formulario publico e
 * pela automacao em Python (config.ini, secao [drive]).
 * @return {DriveApp.Folder}
 */
function pastaSolicitacoes_() {
  try {
    return DriveApp.getFolderById(CONFIG.solicitacoes.pastaRaizId);
  } catch (e) {
    throw new Error('Não foi possível abrir a pasta das inscricoes no Drive (id '
      + CONFIG.solicitacoes.pastaRaizId + '). Verifique se o seu e-mail tem acesso a ela. '
      + 'Detalhe: ' + (e && e.message ? e.message : e));
  }
}

// Subpasta onde as solicitações excluídas pela tela ficam guardadas (fora da
// listagem e do fluxo da automação, mas sem ir para a lixeira).
const SOLICITACOES_PASTA_EXCLUIDOS = 'Excluídos';

/**
 * Exclui uma solicitação: move o TXT para a subpasta "Excluídos" na pasta de
 * inscrições. Só admin. Localiza o arquivo pelo nome (TXT com carimbo de
 * milissegundos) na raiz e nas subpastas Entrada/Processados/Falhas.
 *
 * Solicitações já "Processadas" NÃO podem ser excluídas: a automação pode ter
 * aplicado o registro no iFut, então removê-las criaria inconsistência (mesma
 * regra das súmulas analisadas). O arquivo fica retido em "Excluídos" (não vai
 * para a lixeira), então é reversível.
 * @param {string} arquivoNome  Nome do arquivo da solicitação (registro.arquivoNome).
 * @return {{sucesso: boolean, mensagem: string}}
 */
function excluirSolicitacao(arquivoNome) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !moduloLiberado_('solicitacoes', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para consultar as solicitações de inscrição.');
  }
  if (sessao.usuario.perfil !== 'admin') {
    throw new Error('Somente o Administrador pode excluir solicitações.');
  }

  const alvo = String(arquivoNome || '').trim();
  // O que identifica um TXT de solicitação é terminar com o carimbo de
  // milissegundos do envio (o mesmo critério usado na leitura).
  if (!/\.txt$/i.test(alvo) || carimboDoNome_(alvo) === 0) {
    throw new Error('Solicitação inválida para exclusão.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const raiz = pastaSolicitacoes_();
    const existentes = raiz.getFoldersByName(SOLICITACOES_PASTA_EXCLUIDOS);
    const excluidos = existentes.hasNext() ? existentes.next() : raiz.createFolder(SOLICITACOES_PASTA_EXCLUIDOS);

    let removido = false;
    let bloqueadaProcessada = false;

    function moverParaExcluidos(arquivo) {
      excluidos.addFile(arquivo);
      const pais = arquivo.getParents();
      while (pais.hasNext()) {
        const pai = pais.next();
        if (pai.getId() !== excluidos.getId()) pai.removeFile(arquivo);
      }
      removido = true;
    }

    // Procura o arquivo pelo nome nas subpastas de situação e na raiz.
    SOLICITACOES_PASTAS.forEach(function (origem) {
      const pastas = raiz.getFoldersByName(origem.pasta);
      if (!pastas.hasNext()) return;
      const arquivos = pastas.next().getFilesByName(alvo);
      while (arquivos.hasNext()) {
        const arquivo = arquivos.next();
        if (origem.situacao === 'Processada') {
          bloqueadaProcessada = true;
          continue;
        }
        moverParaExcluidos(arquivo);
      }
    });

    // Arquivos soltos na raiz contam como "Aguardando" e podem ser excluídos.
    const naRaiz = raiz.getFilesByName(alvo);
    while (naRaiz.hasNext()) {
      moverParaExcluidos(naRaiz.next());
    }

    if (bloqueadaProcessada && !removido) {
      throw new Error('Solicitações já processadas não podem ser excluídas, pois podem já ter sido aplicadas no iFut.');
    }
    if (!removido) {
      throw new Error('Solicitação não encontrada; talvez já tenha sido removida. Use Atualizar.');
    }

    return { sucesso: true, mensagem: 'Solicitação movida para "' + SOLICITACOES_PASTA_EXCLUIDOS + '".' };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Indexa a pasta "Resultados" pelo nome do arquivo de origem.
 *
 * A automacao em Python publica ali o TXT e o PDF de cada processamento,
 * nomeados como "<arquivo de origem sem extensao>-resultado-<carimbo>".
 * E por esse indice que a tela consegue mostrar o resultado — e o motivo
 * de cada falha — ao lado da solicitacao correspondente.
 *
 * A pasta so existe depois da primeira execucao da automacao; a ausencia
 * dela nao e erro, apenas deixa as solicitacoes sem resultado anexado.
 *
 * @param {DriveApp.Folder} raiz Pasta raiz das inscricoes.
 * @return {Object<string, {txtUrl: string, pdfUrl: string}>}
 */
function indiceResultados_(raiz, nomesSelecionados) {
  const indice = {};
  const pastas = raiz.getFoldersByName('Resultados');

  if (!pastas.hasNext()) {
    return indice;
  }

  const arquivos = pastas.next().getFiles();

  while (arquivos.hasNext()) {
    const arquivo = arquivos.next();
    const nome = arquivo.getName();
    const achado = String(nome).match(/^(.+)-resultado-\d{8}-\d{6}\.(txt|pdf)$/i);

    if (!achado) {
      continue;
    }

    const chave = achado[1];
    if (nomesSelecionados && !nomesSelecionados[chave]) {
      continue;
    }
    const campo = achado[2].toLowerCase() === 'pdf' ? 'pdfUrl' : 'txtUrl';

    if (!indice[chave]) {
      indice[chave] = { txtUrl: '', pdfUrl: '' };
    }

    // Se houver mais de um processamento do mesmo arquivo, fica o mais
    // recente: o carimbo no nome cresce com o tempo.
    if (!indice[chave][campo] || nome > indice[chave][campo + 'Nome']) {
      indice[chave][campo] = arquivo.getUrl();
      indice[chave][campo + 'Nome'] = nome;
    }
  }

  return indice;
}

/**
 * Nome do arquivo sem a extensao, que e a chave usada pelo indice de resultados.
 * @param {string} nome
 * @return {string}
 */
function nomeBase_(nome) {
  return String(nome || '').replace(/\.[^.]+$/, '');
}

/**
 * O formulario nomeia o arquivo como "<EQUIPE>-<data>-<milissegundos>.txt".
 * Ler o carimbo do nome evita abrir o arquivo so para ordenar a lista.
 * @param {string} nome
 * @return {number} Milissegundos do envio, ou 0 quando o nome foge do padrao.
 */
function carimboDoNome_(nome) {
  const achado = String(nome || '').match(/-(\d{10,})\.txt$/i);

  return achado ? Number(achado[1]) : 0;
}

/**
 * Transforma o TXT gerado pelo formulario em um objeto.
 *
 * O arquivo tem duas partes: um cabecalho de linhas "CHAVE: valor" e,
 * depois de "ATLETAS E COMISSAO", um bloco por pessoa iniciado por
 * "REGISTRO 01". Linhas sem ":" (titulos e separadores) sao ignoradas.
 *
 * @param {string} conteudo
 * @param {{situacao: string, icone: string, arquivo: DriveApp.File}} achado
 * @return {Object}
 */
function interpretarSolicitacao_(conteudo, achado, paraAtletas, metricas) {
  const cabecalho = {};
  const pessoas = [];
  let atual = null;

  String(conteudo || '').split(/\r?\n/).forEach(function (linha) {
    const texto = linha.trim();

    if (!texto) {
      return;
    }

    if (/^REGISTRO\s+\d+/i.test(texto)) {
      atual = {};
      pessoas.push(atual);
      return;
    }

    const corte = texto.indexOf(':');

    if (corte === -1) {
      return;
    }

    const chave = texto.slice(0, corte).trim().toUpperCase();
    const valor = texto.slice(corte + 1).trim();

    if (atual) {
      atual[chave] = valor;
    } else {
      cabecalho[chave] = valor;
    }
  });

  const registros = pessoas.map(function (pessoa) {
    return {
      acao: pessoa['ACAO'] || '',
      tipo: pessoa['TIPO'] || '',
      nome: pessoa['NOME COMPLETO'] || '',
      nascimento: valorInformado_(pessoa['DATA DE NASCIMENTO']),
      cpf: valorInformado_(pessoa['CPF']),
      competicaoAnterior: valorInformado_(pessoa['COMPETICAO ANTERIOR'])
    };
  });

  const registro = {
    situacao: achado.situacao,
    protocolo: cabecalho['PROTOCOLO'] || '',
    dataHora: cabecalho['DATA/HORA'] || '',
    ordem: achado.ordem,
    competicao: cabecalho['COMPETICAO'] || '',
    equipe: cabecalho['EQUIPE'] || '',
    responsavel: cabecalho['RESPONSAVEL'] || '',
    arquivoUrl: achado.arquivoUrl === undefined
      ? medirFonteAtleta_(metricas, 'metadados', function () { return achado.arquivo.getUrl(); })
      : achado.arquivoUrl,
    resultadoTxtUrl: achado.resultado ? achado.resultado.txtUrl : '',
    resultadoPdfUrl: achado.resultado ? achado.resultado.pdfUrl : '',
    pessoas: registros
  };
  if (paraAtletas) return registro;

  const resumo = {};
  SOLICITACOES_ACOES.forEach(function (acao) {
    resumo[acao] = registros.filter(function (registro) {
      return registro.acao === acao;
    }).length;
  });

  registro.icone = achado.icone;
  registro.telefone = cabecalho['TELEFONE/WHATSAPP'] || '';
  registro.comprovanteUrl = cabecalho['COMPROVANTE PIX'] || '';
  registro.arquivoNome = achado.nome === undefined ? achado.arquivo.getName() : achado.nome;
  registro.quantidade = registros.length;
  registro.resumo = resumo;
  return registro;
}

/**
 * O formulario grava "NAO NECESSARIO" nos campos que a acao dispensa.
 * Na consulta isso vira vazio, para a tela mostrar um travessao.
 * @param {string} valor
 * @return {string}
 */
function valorInformado_(valor) {
  const texto = String(valor == null ? '' : valor).trim();

  return texto === 'NAO NECESSARIO' ? '' : texto;
}

/******************************************************
 * SUMULAS DIGITAIS
 *
 * Consulta as sumulas enviadas pela arbitragem. Segue a mesma ideia da
 * tela de solicitacoes: a pasta em que o arquivo esta e o proprio status,
 * e quem move os arquivos e a automacao em Python (sumula_disciplinar.py).
 * Esta tela so le.
 *
 * A pasta e a mesma usada pelo controle de punicoes
 * (CONFIG.punicoes.pastaSumulasId), so que aqui interessam as subpastas
 * Entrada, Processados e Falhas, e nao a subpasta do controle.
 ******************************************************/

/** Pastas lidas, na ordem em que aparecem no filtro da tela. */
const SUMULAS_PASTAS = [
  { pasta: 'Entrada', situacao: 'Aguardando', icone: '🕒' },
  { pasta: 'Processados', situacao: 'Analisada', icone: '🟢' },
  { pasta: 'Falhas', situacao: 'Falha', icone: '🔴' }
];

/**
 * Devolve as sumulas enviadas para a tela de consulta.
 * Chamada pelo cliente; refaz a verificacao de permissao no servidor.
 * @return {{registros: Array<Object>, situacoes: Array<Object>, equipes: Array<string>,
 *           total: number, limite: number, pastaUrl: string}}
 */
function listarSumulas() {
  return lerSumulas_(false);
}

const SUMULAS_SNAPSHOT_ESTADO = 'AEUV_SUMULAS_SNAPSHOT_V1';
const SUMULAS_SNAPSHOT_DIRTY = 'AEUV_SUMULAS_SNAPSHOT_DIRTY';
const SUMULAS_SNAPSHOT_VALIDADE_MS = 24 * 60 * 60 * 1000;
const SUMULAS_SNAPSHOT_MAX_BYTES = 8 * 1024 * 1024;

function exigirLeituraSnapshotSumulas_() {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !moduloLiberado_('sumulas', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para consultar as súmulas digitais.');
  }
  // A pré-carga não substitui a permissão atual na fonte.
  pastaSumulas_();
  return sessao;
}

function exigirDonoSnapshotSumulas_(sessao) {
  const email = normalizarEmail_(CONFIG.sumulas.snapshotOwnerEmail);
  if (!email || email !== normalizarEmail_(Session.getEffectiveUser().getEmail())
      || !sessao || sessao.email !== email || sessao.usuario.perfil !== 'admin') {
    throw new Error('Somente o administrador proprietário configurado pode gerar a pré-carga de súmulas.');
  }
}

function pastaSnapshotSumulas_(publicar) {
  const id = CONFIG.sumulas.snapshotPastaId;
  if (!id || id === CONFIG.solicitacoes.snapshotPastaId || id === CONFIG.sumulas.pastaRaizId) {
    throw new Error('Configure uma pasta dedicada e restrita para a pré-carga de súmulas.');
  }
  if (publicar) exigirDonoSnapshotSumulas_(exigirAdministracao_());
  const meta = Drive.Files.get(id, { fields: 'id,mimeType,trashed,driveId', supportsAllDrives: true });
  if (!meta || meta.id !== id || meta.trashed !== false
      || meta.mimeType !== 'application/vnd.google-apps.folder' || meta.driveId) {
    throw new Error('Pasta de pré-carga de súmulas inválida; use uma pasta My Drive dedicada.');
  }
  return { id: id, pasta: DriveApp.getFolderById(id) };
}

function lerEstadoSnapshotSumulas_() {
  const texto = PropertiesService.getScriptProperties().getProperty(SUMULAS_SNAPSHOT_ESTADO);
  if (!texto) return {};
  const estado = JSON.parse(texto);
  if (!objetoSolicitacoes_(estado)) throw new Error('Estado da pré-carga de súmulas inválido.');
  return estado;
}

function gravarEstadoSnapshotSumulas_(estado) {
  PropertiesService.getScriptProperties().setProperty(SUMULAS_SNAPSHOT_ESTADO, JSON.stringify(estado));
}

function fingerprintSumula_(achado) {
  const id = achado.arquivo.getId();
  // Não cachear este metadado: no build a segunda leitura detecta alterações
  // ocorridas entre a primeira conferência e a leitura do conteúdo.
  const meta = Drive.Files.get(id, {
    fields: 'id,name,parents,modifiedTime,createdTime,size,trashed', supportsAllDrives: true
  });
  const tamanho = meta && numeroDriveSolicitacoes_(meta.size);
  const modifiedAt = meta && Date.parse(meta.modifiedTime);
  const ordem = meta && Date.parse(meta.createdTime);
  if (!meta || meta.id !== id || meta.trashed !== false || meta.name !== achado.nome
      || !Array.isArray(meta.parents) || !meta.parents.length || tamanho === null
      || !Number.isSafeInteger(modifiedAt) || !Number.isSafeInteger(ordem) || ordem !== achado.ordem) {
    throw new Error('Metadados atuais da súmula inválidos ou alterados.');
  }
  return {
    id: id, nome: meta.name, pais: meta.parents.slice().sort(),
    modifiedAt: modifiedAt, size: tamanho, ordem: ordem, situacao: achado.situacao
  };
}

function validarSnapshotSumulas_(dados) {
  if (!objetoSolicitacoes_(dados) || dados.schema !== 1 || dados.tipo !== 'sumulas-analisadas'
      || dados.sourceId !== CONFIG.sumulas.pastaRaizId
      || !dataIsoSolicitacoes_(dados.generatedAt) || !dataIsoSolicitacoes_(dados.expiresAt)
      || Date.parse(dados.expiresAt) !== Date.parse(dados.generatedAt) + SUMULAS_SNAPSHOT_VALIDADE_MS
      || !Number.isSafeInteger(dados.total) || dados.total < 0
      || dados.limite !== CONFIG.sumulas.maxLeitura || !Array.isArray(dados.registros)
      || dados.registros.length > dados.limite || dados.total < dados.registros.length
      || !stringLimitadaSolicitacoes_(dados.pastaUrl, 2048, false)) {
    throw new Error('Pré-carga de súmulas inválida.');
  }
  const ids = new Set();
  dados.registros.forEach(function (item) {
    const f = item && item.fingerprint;
    const r = item && item.dados;
    if (!objetoSolicitacoes_(f) || !objetoSolicitacoes_(r)
        || !stringLimitadaSolicitacoes_(f.id, 256, false) || ids.has(f.id)
        || !/^SUMULA_.+\.txt$/i.test(f.nome) || !Array.isArray(f.pais) || !f.pais.length
        || !f.pais.every(function (id) { return stringLimitadaSolicitacoes_(id, 256, false); })
        || !Number.isSafeInteger(f.modifiedAt) || f.modifiedAt < 0
        || !Number.isSafeInteger(f.size) || f.size < 0
        || !Number.isSafeInteger(f.ordem) || f.situacao !== 'Analisada'
        || r.situacao !== 'Analisada' || r.arquivoNome !== f.nome || r.ordem !== f.ordem
        || !Array.isArray(r.envolvidos) || !Array.isArray(r.equipes)
        || !Number.isSafeInteger(r.quantidade) || r.quantidade !== r.envolvidos.length
        || !['protocolo', 'dataEnvio', 'confronto', 'dataJogo', 'pdfUrl', 'arquivoUrl', 'icone',
          'arbitro', 'documento', 'mandante', 'visitante', 'horaJogo', 'fatos'].every(function (chave) {
          return typeof r[chave] === 'string';
        }) || !r.envolvidos.every(function (p) {
          return objetoSolicitacoes_(p) && ['nome', 'equipe', 'tipo', 'camisa'].every(function (c) {
            return typeof p[c] === 'string';
          });
        }) || !r.equipes.every(function (e) { return typeof e === 'string'; })) {
      throw new Error('Registro da pré-carga de súmulas inválido.');
    }
    ids.add(f.id);
  });
  if (bytesUtf8Solicitacoes_(JSON.stringify(dados)) > SUMULAS_SNAPSHOT_MAX_BYTES) {
    throw new Error('Pré-carga de súmulas acima do limite de 8 MiB.');
  }
  return dados;
}

function lerVersaoSnapshotSumulas_(slot, pasta, provisorio) {
  if (!slot || !stringLimitadaSolicitacoes_(slot.id, 256, false)
      || !dataIsoSolicitacoes_(slot.generatedAt) || !dataIsoSolicitacoes_(slot.expiresAt)
      || (provisorio && Date.now() >= Date.parse(slot.expiresAt))) {
    throw new Error('Versão da pré-carga de súmulas indisponível.');
  }
  const meta = Drive.Files.get(slot.id, {
    fields: 'id,mimeType,size,trashed,parents', supportsAllDrives: true
  });
  if (!meta || meta.id !== slot.id || meta.trashed !== false || meta.mimeType !== 'application/json'
      || numeroDriveSolicitacoes_(meta.size, SUMULAS_SNAPSHOT_MAX_BYTES) === null
      || !Array.isArray(meta.parents) || meta.parents.length !== 1 || meta.parents[0] !== pasta.id) {
    throw new Error('Arquivo da pré-carga de súmulas inválido.');
  }
  const texto = DriveApp.getFileById(slot.id).getBlob().getDataAsString('UTF-8');
  if (bytesUtf8Solicitacoes_(texto) > SUMULAS_SNAPSHOT_MAX_BYTES) throw new Error('Pré-carga muito grande.');
  const dados = validarSnapshotSumulas_(JSON.parse(texto));
  if (dados.generatedAt !== slot.generatedAt || dados.expiresAt !== slot.expiresAt) {
    throw new Error('Versão da pré-carga de súmulas divergente.');
  }
  return dados;
}

function lerSnapshotSumulas_(provisorio) {
  if (!CONFIG.sumulas.snapshotPastaId || !CONFIG.sumulas.snapshotOwnerEmail) return null;
  try {
    const estado = lerEstadoSnapshotSumulas_();
    const pasta = pastaSnapshotSumulas_(false);
    const dirty = Number(PropertiesService.getScriptProperties().getProperty(SUMULAS_SNAPSHOT_DIRTY) || 0);
    for (const campo of ['current', 'previous']) {
      try {
        const dados = lerVersaoSnapshotSumulas_(estado[campo], pasta, provisorio);
        if (provisorio && Date.parse(dados.generatedAt) <= dirty) continue;
        return dados;
      } catch (e) { /* Tenta a versão anterior; sem cópia válida, usa a fonte viva. */ }
    }
  } catch (e) { /* Ausência, corrupção ou falta de acesso não impede a consulta viva. */ }
  return null;
}

function listarSnapshotSumulasAnalisadas() {
  const sessao = exigirLeituraSnapshotSumulas_();
  const snapshot = lerSnapshotSumulas_(true);
  if (!snapshot) throw new Error('Pré-carga de súmulas indisponível; consultando os dados atuais.');
  const registros = snapshot.registros.map(function (item) { return item.dados; });
  return {
    registros: registros, situacoes: SUMULAS_PASTAS, equipes: equipesDasSumulas_(registros),
    total: snapshot.total, limite: snapshot.limite, pastaUrl: snapshot.pastaUrl,
    provisorio: true, generatedAt: snapshot.generatedAt, podeExcluir: false, podeAnalisar: false,
    podeGerarPreCarga: sessao.usuario.perfil === 'admin'
  };
}

function obterStatusSnapshotSumulas() {
  exigirAdministracao_();
  const estado = lerEstadoSnapshotSumulas_();
  const snapshot = lerSnapshotSumulas_(true);
  const agenda = lerEstadoBancoAtletas_(BANCO_ATLETAS_AGENDA);
  return {
    configurado: !!(CONFIG.sumulas.snapshotPastaId && CONFIG.sumulas.snapshotOwnerEmail),
    disponivel: !!snapshot, generatedAt: snapshot ? snapshot.generatedAt : '',
    emRecalculo: !!(estado.lease && estado.lease.expiresAt > Date.now()),
    ultimoErro: estado.lastError || '', agendado: !!agenda.triggerId
  };
}

function limparVersaoSnapshotSumulas_(id) {
  try {
    comLockSnapshotSolicitacoes_(function () {
      const estado = lerEstadoSnapshotSumulas_();
      if ((estado.current && estado.current.id === id) || (estado.previous && estado.previous.id === id)) return;
      const meta = Drive.Files.get(id, { fields: 'id,parents,trashed', supportsAllDrives: true });
      if (meta && meta.id === id && meta.trashed === false && Array.isArray(meta.parents)
          && meta.parents.length === 1 && meta.parents[0] === CONFIG.sumulas.snapshotPastaId) {
        DriveApp.getFileById(id).setTrashed(true);
      }
    });
  } catch (e) { console.log('Súmulas: cópia obsoleta preservada por falha na limpeza.'); }
}

function recalcularSnapshotSumulas() {
  exigirDonoSnapshotSumulas_(exigirAdministracao_());
  return gerarSnapshotSumulasAnalisadas_();
}

function gerarSnapshotSumulasAnalisadas_() {
  exigirLeituraSnapshotSumulas_();
  const pasta = pastaSnapshotSumulas_(true);
  const token = Utilities.getUuid();
  comLockSnapshotSolicitacoes_(function () {
    const estado = lerEstadoSnapshotSumulas_();
    if (estado.lease && estado.lease.expiresAt > Date.now()) throw new Error('Pré-carga de súmulas já em recálculo.');
    estado.lease = { token: token, expiresAt: Date.now() + SOLICITACOES_SNAPSHOT_LEASE_MS };
    estado.lastAttemptAt = new Date().toISOString();
    gravarEstadoSnapshotSumulas_(estado);
  });
  let arquivo;
  try {
    const anterior = lerEstadoSnapshotSumulas_();
    let slotAnteriorValido = null;
    ['current', 'previous'].some(function (campo) {
      try {
        lerVersaoSnapshotSumulas_(anterior[campo], pasta, false);
        slotAnteriorValido = anterior[campo];
        return true;
      } catch (e) { return false; }
    });
    // A data inicial impede apresentar uma cópia se houver uma mutação durante o build.
    const generatedAt = new Date().toISOString();
    const leitura = lerSumulas_(false, { gerarSnapshot: true });
    const dados = validarSnapshotSumulas_({
      schema: 1, tipo: 'sumulas-analisadas', generatedAt: generatedAt,
      sourceId: CONFIG.sumulas.pastaRaizId,
      expiresAt: new Date(Date.parse(generatedAt) + SUMULAS_SNAPSHOT_VALIDADE_MS).toISOString(),
      total: leitura.total, limite: leitura.limite, pastaUrl: leitura.pastaUrl, registros: leitura.itensSnapshot
    });
    const texto = JSON.stringify(dados);
    arquivo = pasta.pasta.createFile(Utilities.newBlob(texto, 'application/json', 'AEUV - Sumulas Analisadas - ' + token + '.json'));
    const slot = { id: arquivo.getId(), generatedAt: dados.generatedAt, expiresAt: dados.expiresAt };
    if (JSON.stringify(lerVersaoSnapshotSumulas_(slot, pasta, false)) !== texto) throw new Error('Falha ao conferir a cópia de súmulas.');
    const obsoletos = comLockSnapshotSolicitacoes_(function () {
      const estado = lerEstadoSnapshotSumulas_();
      if (!estado.lease || estado.lease.token !== token || estado.lease.expiresAt <= Date.now()) {
        throw new Error('Prazo da pré-carga de súmulas expirou; cópia anterior preservada.');
      }
      const antigos = ['current', 'previous'].map(function (campo) {
        return estado[campo] && estado[campo].id;
      }).filter(function (id) { return id && (!slotAnteriorValido || id !== slotAnteriorValido.id); });
      if (slotAnteriorValido) estado.previous = slotAnteriorValido;
      else delete estado.previous;
      estado.current = slot;
      estado.lastError = '';
      delete estado.lease;
      gravarEstadoSnapshotSumulas_(estado);
      return antigos;
    });
    obsoletos.forEach(limparVersaoSnapshotSumulas_);
    return obterStatusSnapshotSumulas();
  } catch (e) {
    comLockSnapshotSolicitacoes_(function () {
      const estado = lerEstadoSnapshotSumulas_();
      if (estado.lease && estado.lease.token === token) {
        delete estado.lease;
        estado.lastError = 'Falha no recálculo das súmulas; cópia anterior preservada.';
        gravarEstadoSnapshotSumulas_(estado);
      }
    });
    if (arquivo) limparVersaoSnapshotSumulas_(arquivo.getId());
    throw new Error('Não foi possível gerar a pré-carga de súmulas. Confira a pasta, o proprietário e as permissões.');
  }
}

function invalidarSnapshotSumulas_() {
  PropertiesService.getScriptProperties().setProperty(SUMULAS_SNAPSHOT_DIRTY, String(Date.now()));
}

function lerSumulas_(paraAtletas, opcoes) {
  const metricas = criarMetricasFonteAtleta_(paraAtletas, 'sumulas');
  let perfil = '';
  return medirFonteAtleta_(metricas, 'leitura', function () {
    medirFonteAtleta_(metricas, 'autorizacao', function () {
      const sessao = identificarUsuario_();

      if (!sessao.autorizado || !moduloLiberado_('sumulas', sessao.usuario.perfil)) {
        throw new Error('Você não tem permissão para consultar as súmulas digitais.');
      }
      perfil = sessao.usuario.perfil;
    });

    const raiz = medirFonteAtleta_(metricas, 'localizar', pastaSumulas_);
    const achados = [];
    const nomesVistos = {};

    medirFonteAtleta_(metricas, 'enumerar', function () {
      SUMULAS_PASTAS.forEach(function (origem) {
        const pastas = raiz.getFoldersByName(origem.pasta);

        // "Processados" e "Falhas" so existem depois que a automacao roda
        // pela primeira vez; a ausencia delas nao e erro.
        if (!pastas.hasNext()) {
          return;
        }

        const iterador = pastas.next().getFiles();

        while (iterador.hasNext()) {
          const arquivo = iterador.next();
          const nome = arquivo.getName();

          // A pasta tambem recebe PDFs e anexos; so os TXT da sumula interessam.
          if (!/^SUMULA_.+\.txt$/i.test(nome)) {
            continue;
          }

          nomesVistos[nome] = true;
          achados.push({
            arquivo: arquivo,
            nome: nome,
            situacao: origem.situacao,
            icone: origem.icone,

            // O nome do arquivo tem a data, mas nao a hora, entao dois envios
            // do mesmo dia ficariam empatados. A data de criacao no Drive e
            // metadado: da para ordenar sem abrir o arquivo.
            ordem: arquivo.getDateCreated().getTime()
          });
        }
      });

      // Arquivos na raiz da pasta que ainda aguardam processamento pela automacao.
      const iteradorRaiz = raiz.getFiles();
      while (iteradorRaiz.hasNext()) {
        const arquivo = iteradorRaiz.next();
        const nome = arquivo.getName();

        if (!/^SUMULA_.+\.txt$/i.test(nome) || nomesVistos[nome]) {
          continue;
        }

        nomesVistos[nome] = true;
        achados.push({
          arquivo: arquivo,
          nome: nome,
          situacao: 'Aguardando',
          icone: '🕒',
          ordem: arquivo.getDateCreated().getTime()
        });
      }

      achados.sort(function (a, b) {
        return b.ordem - a.ordem;
      });
    });

    const build = !!(opcoes && opcoes.gerarSnapshot);
    const snapshot = !paraAtletas && !build ? lerSnapshotSumulas_(false) : null;
    const candidatos = new Map();
    if (snapshot) snapshot.registros.forEach(function (item) { candidatos.set(item.fingerprint.id, item); });
    const fontes = build ? achados.filter(function (a) { return a.situacao === 'Analisada'; }) : achados;
    const itensSnapshot = [];
    let hits = 0;
    const limite = CONFIG.sumulas.maxLeitura;
    const registros = fontes.slice(0, limite).map(function (achado) {
      let fingerprint = null;
      if (!paraAtletas && achado.situacao === 'Analisada' && (snapshot || build)) {
        try { fingerprint = fingerprintSumula_(achado); }
        catch (e) { if (build) throw e; }
      }
      const candidato = fingerprint && candidatos.get(fingerprint.id);
      if (candidato && JSON.stringify(candidato.fingerprint) === JSON.stringify(fingerprint)) {
        hits++;
        return JSON.parse(JSON.stringify(candidato.dados));
      }
      if (build && fingerprint.size > SOLICITACOES_TXT_MAX_BYTES) {
        throw new Error('TXT de súmula acima do limite da pré-carga.');
      }
      const conteudo = lerTextoFonteAtleta_(achado.arquivo, metricas);
      if (build && bytesUtf8Solicitacoes_(conteudo) > SOLICITACOES_TXT_MAX_BYTES) {
        throw new Error('TXT de súmula acima do limite da pré-carga.');
      }
      return medirFonteAtleta_(metricas, 'interpretar', function () {
        const registro = interpretarSumula_(conteudo, achado, paraAtletas, metricas);
        if (build) {
          if (JSON.stringify(fingerprintSumula_(achado)) !== JSON.stringify(fingerprint)) {
            throw new Error('Súmula alterada durante a geração; tente novamente.');
          }
          itensSnapshot.push({ fingerprint: fingerprint, dados: JSON.parse(JSON.stringify(registro)) });
        }
        return registro;
      });
    });

    // Notas/punidos enriquecem a tela de súmulas, mas o banco já usa listarPunicoes.
    if (!paraAtletas && !build) {
      const notas = indiceNotas_();
      // Motivo informado quando a súmula foi marcada como analisada à mão.
      const analisesManuais = indiceAnalisesManuais_();

      registros.forEach(function (registro) {
        const achado = notas[chaveProtocolo_(registro.protocolo)];

        registro.notas = achado ? achado.notas : [];
        registro.dataNota = achado ? achado.dataNota : '';
        registro.punidos = achado ? achado.punidos : [];

        const analise = analisesManuais[registro.arquivoNome];
        registro.analiseManual = analise || null;
      });
    }

    registrarMetricasFonteAtleta_(metricas, achados.length, registros.length);
    if (build) return { itensSnapshot: itensSnapshot, total: fontes.length, limite: limite, pastaUrl: raiz.getUrl() };
    return {
      registros: registros,
      situacoes: SUMULAS_PASTAS,
      equipes: paraAtletas ? [] : equipesDasSumulas_(registros),
      total: fontes.length,
      limite: limite,
      pastaUrl: raiz.getUrl(),
      provisorio: false,
      preCargaHits: hits,
      podeGerarPreCarga: perfil === 'admin',
      podeExcluir: perfil === 'admin',
      // Marcar como analisada: admin e diretoria (não precisa ser só admin,
      // como a exclusão, porque não apaga nada — só move para "Processados").
      podeAnalisar: perfil === 'admin' || perfil === 'diretoria'
    };
  });
}

// Subpasta onde as súmulas excluídas pela tela ficam guardadas (fora da
// listagem e do fluxo da automação, mas sem ir para a lixeira).
const SUMULAS_PASTA_EXCLUIDOS = 'Excluídos';

/**
 * Exclui uma súmula enviada: move o TXT para a subpasta "Excluídos" na pasta
 * de súmulas. Só admin. Localiza o arquivo pelo nome (SUMULA_*.txt) na raiz e
 * nas subpastas Entrada/Processados/Falhas. Reversível (o arquivo fica retido
 * em "Excluídos", não na lixeira).
 * @param {string} arquivoNome  Nome do arquivo da súmula (registro.arquivoNome).
 * @return {{sucesso: boolean, mensagem: string}}
 */
function excluirSumula(arquivoNome) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !moduloLiberado_('sumulas', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para consultar as súmulas digitais.');
  }
  if (sessao.usuario.perfil !== 'admin') {
    throw new Error('Somente o Administrador pode excluir súmulas.');
  }

  const alvo = String(arquivoNome || '').trim();
  if (!/^SUMULA_.+\.txt$/i.test(alvo)) {
    throw new Error('Súmula inválida para exclusão.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const raiz = pastaSumulas_();
    // Pasta de retenção: a súmula sai da listagem e do fluxo da automação
    // (que só lê a entrada), mas fica guardada aqui em vez de ir à lixeira.
    const existentes = raiz.getFoldersByName(SUMULAS_PASTA_EXCLUIDOS);
    const excluidos = existentes.hasNext() ? existentes.next() : raiz.createFolder(SUMULAS_PASTA_EXCLUIDOS);

    let removido = false;
    let bloqueadaAnalisada = false;

    function moverParaExcluidos(arquivo) {
      invalidarSnapshotSumulas_();
      excluidos.addFile(arquivo);
      const pais = arquivo.getParents();
      while (pais.hasNext()) {
        const pai = pais.next();
        if (pai.getId() !== excluidos.getId()) pai.removeFile(arquivo);
      }
      removido = true;
    }

    // Procura o arquivo pelo nome nas subpastas de situação e na raiz.
    // Súmulas "Analisadas" (pasta Processados) já geraram nota/punição: não
    // podem ser excluídas, para não criar inconsistência com o que foi julgado.
    SUMULAS_PASTAS.forEach(function (origem) {
      const pastas = raiz.getFoldersByName(origem.pasta);
      if (!pastas.hasNext()) return;
      const arquivos = pastas.next().getFilesByName(alvo);
      while (arquivos.hasNext()) {
        const arquivo = arquivos.next();
        if (origem.situacao === 'Analisada') {
          bloqueadaAnalisada = true;
          continue;
        }
        moverParaExcluidos(arquivo);
      }
    });

    const naRaiz = raiz.getFilesByName(alvo);
    while (naRaiz.hasNext()) {
      moverParaExcluidos(naRaiz.next());
    }

    if (bloqueadaAnalisada && !removido) {
      throw new Error('Súmulas já analisadas não podem ser excluídas, pois já geraram a nota/punição.');
    }

    if (!removido) {
      throw new Error('Súmula não encontrada; talvez já tenha sido removida. Use Atualizar.');
    }

    return { sucesso: true, mensagem: 'Súmula movida para "' + SUMULAS_PASTA_EXCLUIDOS + '".' };
  } finally {
    lock.releaseLock();
  }
}

// Subpasta onde a automação Python deposita as súmulas já analisadas. É a
// mesma pasta que define a situação "Analisada" na leitura (SUMULAS_PASTAS).
const SUMULAS_PASTA_ANALISADAS = 'Processados';

/**
 * Marca manualmente uma súmula como ANALISADA, sem rodar a automação Python.
 * Uso típico: súmulas que não geram punição/nota (nada a enquadrar), que só
 * precisam sair da fila de "Aguardando".
 *
 * Como a situação é derivada da pasta no Drive, "analisar" aqui significa
 * mover o TXT para a subpasta "Processados" — o mesmo destino que o Python
 * usaria. A justificativa é gravada na descrição do próprio arquivo (fica
 * junto da súmula, não atrapalha a listagem) e também num log lateral.
 *
 * Só admin e diretoria. Não gera nota, não cria análise e não mexe no
 * controle de punições — é apenas uma mudança de situação.
 * @param {string} arquivoNome   Nome do arquivo da súmula (SUMULA_*.txt).
 * @param {string} justificativa Motivo (obrigatório; ex.: "sem conduta a punir").
 * @return {{sucesso: boolean, mensagem: string}}
 */
function marcarSumulaAnalisada(arquivoNome, justificativa) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !moduloLiberado_('sumulas', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para consultar as súmulas digitais.');
  }
  if (sessao.usuario.perfil !== 'admin' && sessao.usuario.perfil !== 'diretoria') {
    throw new Error('Somente Administrador e Diretoria podem marcar súmulas como analisadas.');
  }

  const alvo = String(arquivoNome || '').trim();
  if (!/^SUMULA_.+\.txt$/i.test(alvo)) {
    throw new Error('Súmula inválida.');
  }

  const motivo = String(justificativa || '').trim();
  if (!motivo) {
    throw new Error('Informe a justificativa para marcar a súmula como analisada.');
  }
  if (motivo.length > 500) {
    throw new Error('A justificativa deve ter no máximo 500 caracteres.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const raiz = pastaSumulas_();
    // Destino: a mesma pasta "Processados" que a automação usa. Cria se faltar.
    const existentes = raiz.getFoldersByName(SUMULAS_PASTA_ANALISADAS);
    const analisadas = existentes.hasNext() ? existentes.next() : raiz.createFolder(SUMULAS_PASTA_ANALISADAS);

    let movido = false;
    let jaAnalisada = false;

    function moverParaAnalisadas(arquivo) {
      invalidarSnapshotSumulas_();
      analisadas.addFile(arquivo);
      const pais = arquivo.getParents();
      while (pais.hasNext()) {
        const pai = pais.next();
        if (pai.getId() !== analisadas.getId()) pai.removeFile(arquivo);
      }
      // Justificativa fica na descrição do arquivo, junto da súmula.
      try {
        arquivo.setDescription('Analisada manualmente por ' + sessao.email
          + ' em ' + formatarDataHora_(new Date()) + ': ' + motivo);
      } catch (e) {
        // A descrição é um extra; não impede a mudança de situação.
      }
      movido = true;
    }

    // Procura o alvo nas subpastas de situação (menos a própria Processados,
    // que já é "Analisada") e na raiz.
    SUMULAS_PASTAS.forEach(function (origem) {
      if (origem.situacao === 'Analisada') return; // já está analisada
      const pastas = raiz.getFoldersByName(origem.pasta);
      if (!pastas.hasNext()) return;
      const arquivos = pastas.next().getFilesByName(alvo);
      while (arquivos.hasNext()) {
        moverParaAnalisadas(arquivos.next());
      }
    });

    const naRaiz = raiz.getFilesByName(alvo);
    while (naRaiz.hasNext()) {
      moverParaAnalisadas(naRaiz.next());
    }

    if (!movido) {
      // Pode já estar em Processados (analisada) — confirma para dar uma
      // mensagem clara em vez de "não encontrada".
      const jaNaPasta = analisadas.getFilesByName(alvo);
      if (jaNaPasta.hasNext()) jaAnalisada = true;
    }

    if (jaAnalisada) {
      throw new Error('Esta súmula já está marcada como analisada.');
    }
    if (!movido) {
      throw new Error('Súmula não encontrada; talvez já tenha sido movida. Use Atualizar.');
    }

    // Log lateral opcional: registra quem/quando/por quê, para auditoria.
    try {
      registrarLogSumulaAnalisada_(alvo, sessao.email, motivo);
    } catch (e) {
      // Falha no log não invalida a operação (a súmula já foi movida).
    }

    return { sucesso: true, mensagem: 'Súmula marcada como analisada.' };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Anexa uma linha ao log de súmulas marcadas manualmente como analisadas,
 * num JSON na raiz do projeto. Serve para auditoria (quem/quando/justificativa).
 * @param {string} arquivoNome
 * @param {string} email
 * @param {string} motivo
 */
function registrarLogSumulaAnalisada_(arquivoNome, email, motivo) {
  const raiz = pastaRaizProjeto_();
  const nomeLog = 'AEUV - Sumulas Analisadas Manualmente.json';
  const existentes = raiz.getFilesByName(nomeLog);
  const arquivo = existentes.hasNext()
    ? existentes.next()
    : raiz.createFile(Utilities.newBlob('{"registros":[]}', 'application/json', nomeLog));

  let dados;
  try {
    dados = JSON.parse(arquivo.getBlob().getDataAsString('UTF-8') || '{}');
  } catch (e) {
    dados = {};
  }
  const lista = Array.isArray(dados.registros) ? dados.registros : [];
  lista.push({
    arquivo: arquivoNome,
    por: email,
    em: formatarDataHora_(new Date()),
    justificativa: motivo
  });
  dados.registros = lista;
  arquivo.setContent(JSON.stringify(dados));
}

/**
 * Índice arquivoNome -> última análise manual registrada { justificativa, por, em }.
 * Lê o log de súmulas marcadas manualmente como analisadas. Se o arquivo não
 * existir ou estiver corrompido, devolve um mapa vazio (não quebra a tela).
 * @return {Object<string, {justificativa: string, por: string, em: string}>}
 */
function indiceAnalisesManuais_() {
  const indice = {};
  try {
    const raiz = pastaRaizProjeto_();
    const existentes = raiz.getFilesByName('AEUV - Sumulas Analisadas Manualmente.json');
    if (!existentes.hasNext()) return indice;
    const dados = JSON.parse(existentes.next().getBlob().getDataAsString('UTF-8') || '{}');
    const lista = Array.isArray(dados.registros) ? dados.registros : [];
    // A última marcação de cada arquivo prevalece (a lista é só append).
    lista.forEach(function (r) {
      if (r && r.arquivo) {
        indice[r.arquivo] = {
          justificativa: String(r.justificativa || ''),
          por: String(r.por || ''),
          em: String(r.em || '')
        };
      }
    });
  } catch (e) {
    // Log ausente/ilegível não deve derrubar a listagem de súmulas.
  }
  return indice;
}

/**
 * Indice protocolo da sumula -> nota oficial que ela gerou.
 *
 * Nao e preciso abrir as notas uma a uma: o controle de punicoes que a
 * automacao publica ja traz a coluna NOTA ao lado da coluna SUMULA. E
 * uma leitura so, do mesmo arquivo que a tela de punicoes ja usa.
 *
 * O controle so existe depois da primeira nota publicada, e a sumula
 * analisada sem infracao nao gera linha nenhuma nele. Nos dois casos a
 * tela continua funcionando, apenas sem o vinculo.
 * @return {Object<string, {notas: Array<string>, dataNota: string, punidos: Array<Object>}>}
 */
function indiceNotas_() {
  let conteudo;

  try {
    conteudo = arquivoPunicoes_().getBlob().getDataAsString('UTF-8');
  } catch (e) {
    return {};
  }

  const indice = {};

  interpretarPunicoes_(conteudo).forEach(function (registro) {
    const chave = chaveProtocolo_(registro.sumula);

    if (!chave) {
      return;
    }

    if (!indice[chave]) {
      indice[chave] = { notas: [], dataNota: registro.dataNota || '', punidos: [] };
    }

    const item = indice[chave];

    // Uma sumula costuma gerar uma nota so, mas uma nota retificadora
    // sobre a mesma partida entraria aqui tambem.
    if (registro.nota && item.notas.indexOf(registro.nota) === -1) {
      item.notas.push(registro.nota);
    }

    item.punidos.push({
      nome: registro.punido,
      equipe: registro.equipe,
      tipo: registro.tipo,
      artigo: registro.artigo,
      decisao: registro.decisao,
      status: registro.status,
      situacao: registro.situacao
    });
  });

  return indice;
}

/**
 * Normaliza o protocolo para comparar a sumula com a coluna SUMULA do
 * controle, que e preenchida a partir do mesmo campo mas pode chegar
 * com espacos ou em caixa diferente.
 * @param {string} valor
 * @return {string}
 */
function chaveProtocolo_(valor) {
  return String(valor == null ? '' : valor).trim().toUpperCase();
}

/**
 * Pasta raiz das sumulas, a mesma usada pelo formulario da arbitragem e
 * pela automacao em Python (config.ini, secao [sumulas]).
 * @return {DriveApp.Folder}
 */
function pastaSumulas_() {
  try {
    return DriveApp.getFolderById(CONFIG.sumulas.pastaRaizId);
  } catch (e) {
    throw new Error('Não foi possível abrir a pasta das súmulas no Drive (id '
      + CONFIG.sumulas.pastaRaizId + '). Verifique se o seu e-mail tem acesso a ela. '
      + 'Detalhe: ' + (e && e.message ? e.message : e));
  }
}

/**
 * Todas as equipes citadas nas sumulas, em ordem alfabetica.
 * Alimenta o filtro por equipe, que considera tanto os times da partida
 * quanto a equipe de cada envolvido.
 * @param {Array<Object>} registros
 * @return {Array<string>}
 */
function equipesDasSumulas_(registros) {
  const equipes = [];

  registros.forEach(function (registro) {
    registro.equipes.forEach(function (equipe) {
      if (equipe && equipes.indexOf(equipe) === -1) {
        equipes.push(equipe);
      }
    });
  });

  return equipes.sort();
}

/**
 * Le o TXT da sumula gerado pelo formulario da arbitragem.
 *
 * O arquivo nao e uma lista de "CHAVE: valor" como o das inscricoes: ele
 * tem secoes, e uma delas ("DOS FATOS") e texto corrido, onde qualquer
 * linha pode ter ":" sem ser um campo. Por isso a leitura acompanha em
 * que secao esta, em vez de olhar linha a linha isoladamente.
 *
 * Secoes, na ordem em que o formulario grava:
 *   (topo)               PROTOCOLO, DATA ENVIO, ARBITRO, DOCUMENTO
 *   PARTIDA              "<MANDANTE> x <VISITANTE>", DATA, HORA
 *   DOS FATOS            relato da arbitragem, texto livre
 *   ENVOLVIDOS           blocos "REGISTRO n" com EQUIPE, TIPO, NOME, CAMISA
 *   SUMULA OFICIAL (PDF) link do PDF, presente so quando o PDF foi gerado
 *
 * @param {string} conteudo
 * @param {{situacao: string, icone: string, ordem: number, arquivo: DriveApp.File}} achado
 * @return {Object}
 */
function interpretarSumula_(conteudo, achado, paraAtletas, metricas) {
  const cabecalho = {};
  const partida = {};
  const pessoas = [];
  const fatos = [];
  const ocorrencias = [];
  let ocAtual = null;
  let secao = 'topo';
  let atual = null;
  let confronto = '';
  let pdfUrl = '';

  String(conteudo || '').split(/\r?\n/).forEach(function (linha) {
    const texto = linha.trim();

    // Linha de tracos que separa o titulo do conteudo da secao.
    if (/^-{3,}$/.test(texto)) {
      return;
    }

    const titulo = texto.toUpperCase();

    if (titulo === 'PARTIDA') {
      secao = 'partida';
      return;
    }

    if (titulo === 'DOS FATOS') {
      secao = 'fatos';
      return;
    }

    if (titulo === 'ENVOLVIDOS') {
      secao = 'envolvidos';
      atual = null;
      return;
    }

    // Seção estruturada de ocorrências (posterior a ENVOLVIDOS). Sem tratá-la,
    // suas linhas (QUEM/TIPO/EQUIPE/PAPEL/...) caíam no último envolvido e
    // sobrescreviam o TIPO dele ("Atleta" virava "Agressão por vias de fato").
    if (titulo.indexOf('OCORRENCIAS DISCIPLINARES') === 0 || titulo.indexOf('OCORRÊNCIAS DISCIPLINARES') === 0) {
      secao = 'ocorrencias';
      atual = null;
      ocAtual = null;
      return;
    }

    if (titulo.indexOf('SÚMULA OFICIAL') === 0 || titulo.indexOf('SUMULA OFICIAL') === 0) {
      secao = 'pdf';
      atual = null;
      return;
    }

    // O relato e copiado como veio, inclusive as quebras de linha: e o
    // texto que a comissao le para decidir a punicao.
    if (secao === 'fatos') {
      if (!paraAtletas) fatos.push(linha.replace(/\s+$/, ''));
      return;
    }

    if (!texto) {
      return;
    }

    if (secao === 'pdf') {
      if (!pdfUrl && /^https?:\/\//i.test(texto)) {
        pdfUrl = texto;
      }
      return;
    }

    // Ocorrências disciplinares: acumula num objeto por bloco "OCORRENCIA n".
    // Não contaminam os envolvidos nem o cabeçalho.
    if (secao === 'ocorrencias') {
      if (/^OCORR[EÊ]NCIA\s+\d+/i.test(texto)) {
        ocAtual = {};
        ocorrencias.push(ocAtual);
        return;
      }
      const corteOc = texto.indexOf(':');
      if (corteOc !== -1 && ocAtual) {
        ocAtual[texto.slice(0, corteOc).trim().toUpperCase()] = texto.slice(corteOc + 1).trim();
      }
      return;
    }

    if (/^REGISTRO\s+\d+/i.test(texto)) {
      atual = {};
      pessoas.push(atual);
      return;
    }

    const corte = texto.indexOf(':');

    if (corte === -1) {
      // Na secao PARTIDA a linha sem ":" e o confronto "<time> x <time>"
      if (secao === 'partida' && !confronto) {
        confronto = texto;
      }
      return;
    }

    const chave = texto.slice(0, corte).trim().toUpperCase();
    const valor = texto.slice(corte + 1).trim();

    if (atual) {
      atual[chave] = valor;
    } else if (secao === 'partida') {
      partida[chave] = valor;
    } else {
      cabecalho[chave] = valor;
    }
  });

  const times = separarConfronto_(confronto);
  const envolvidos = pessoas.map(function (pessoa) {
    return {
      equipe: pessoa['EQUIPE'] || '',
      tipo: pessoa['TIPO'] || '',
      nome: pessoa['NOME'] || '',
      camisa: pessoa['CAMISA'] || ''
    };
  });

  const registro = {
    situacao: achado.situacao,
    ordem: achado.ordem,
    protocolo: cabecalho['PROTOCOLO'] || '',
    dataEnvio: cabecalho['DATA ENVIO'] || '',
    confronto: confronto,
    dataJogo: partida['DATA'] || '',
    envolvidos: envolvidos,
    pdfUrl: pdfUrl,
    arquivoUrl: medirFonteAtleta_(metricas, 'metadados', function () { return achado.arquivo.getUrl(); })
  };
  if (paraAtletas) return registro;

  const equipes = times.slice();
  envolvidos.forEach(function (envolvido) {
    if (envolvido.equipe && equipes.indexOf(envolvido.equipe) === -1) {
      equipes.push(envolvido.equipe);
    }
  });

  registro.icone = achado.icone;
  registro.arbitro = cabecalho['ÁRBITRO'] || cabecalho['ARBITRO'] || '';
  registro.documento = cabecalho['DOCUMENTO'] || '';
  registro.mandante = times[0] || '';
  registro.visitante = times[1] || '';
  registro.horaJogo = partida['HORA'] || '';
  registro.fatos = aparar_(fatos).join('\n');
  registro.equipes = equipes;
  registro.quantidade = envolvidos.length;
  registro.ocorrencias = ocorrencias.map(function (o) {
    const quem = o['QUEM'] || '';
    const coletivo = quem.toUpperCase().indexOf('COLETIVO') === 0;
    return {
      quem: quem,
      coletivo: coletivo,
      equipe: o['EQUIPE'] || '',
      tipo: o['TIPO'] || '',
      papel: o['PAPEL'] || '',
      descricao: o['DESCRICAO'] || o['DESCRIÇÃO'] || ''
    };
  }).filter(function (o) { return o.tipo || o.quem; });
  registro.arquivoNome = achado.nome === undefined ? achado.arquivo.getName() : achado.nome;
  return registro;
}

/**
 * Separa "<mandante> x <visitante>". O corte e feito no primeiro " x "
 * isolado por espacos, para nao quebrar nomes que tenham a letra x.
 * @param {string} confronto
 * @return {Array<string>} Um ou dois nomes; vazio quando nao ha confronto.
 */
function separarConfronto_(confronto) {
  const texto = String(confronto || '').trim();

  if (!texto) {
    return [];
  }

  const achado = texto.match(/^(.+?)\s+x\s+(.+)$/i);

  return achado ? [achado[1].trim(), achado[2].trim()] : [texto];
}

/**
 * Tira as linhas em branco do comeco e do fim de um bloco de texto.
 * @param {Array<string>} linhas
 * @return {Array<string>}
 */
function aparar_(linhas) {
  const copia = linhas.slice();

  while (copia.length && !copia[0].trim()) {
    copia.shift();
  }

  while (copia.length && !copia[copia.length - 1].trim()) {
    copia.pop();
  }

  return copia;
}

/******************************************************
 * ATLETAS CONSOLIDADOS
 ******************************************************/

function medirFaseAtletaBanco_(fase, operacao) {
  if (!CADASTRO_METRICAS_ATIVAS) return operacao();
  const inicio = Date.now();
  try { return operacao(); }
  finally {
    console.log(JSON.stringify({ metrica: 'atleta_banco', fase: fase, duracaoMs: Date.now() - inicio }));
  }
}

function criarMetricasFonteAtleta_(ativa, categoria) {
  return ativa && CADASTRO_METRICAS_ATIVAS
    ? { categoria: categoria, fases: {}, arquivosLidos: 0, bytesLidos: 0 } : null;
}

function medirFonteAtleta_(metricas, fase, operacao) {
  if (!metricas) return operacao();
  const inicio = Date.now();
  try { return operacao(); }
  finally {
    metricas.fases[fase] = (metricas.fases[fase] || 0) + Date.now() - inicio;
    if (fase === 'leitura') {
      Object.keys(metricas.fases).forEach(function (nome) {
        console.log(JSON.stringify({
          metrica: 'atleta_banco', categoria: metricas.categoria, fase: nome,
          duracaoMs: metricas.fases[nome], arquivosLidos: metricas.arquivosLidos,
          bytesLidos: metricas.bytesLidos, total: metricas.total, selecionados: metricas.selecionados
        }));
      });
    }
  }
}

function lerTextoFonteAtleta_(arquivo, metricas) {
  const texto = medirFonteAtleta_(metricas, 'drive_ler', function () {
    return arquivo.getBlob().getDataAsString('UTF-8');
  });
  if (metricas) {
    metricas.arquivosLidos++;
    medirFonteAtleta_(metricas, 'tamanho_utf8', function () {
      metricas.bytesLidos += bytesUtf8Cadastro_(texto);
    });
  }
  return texto;
}

function registrarMetricasFonteAtleta_(metricas, total, selecionados) {
  if (!metricas) return;
  metricas.total = total;
  metricas.selecionados = selecionados;
}

// Server-only, bounded PropertiesService payloads: no Drive sharing or client CPF index.
const INDICE_VALIDACAO_PREFIXO = 'INDICE_VALIDACAO_V1_';
const INDICE_VALIDACAO_AGENDA = INDICE_VALIDACAO_PREFIXO + 'agenda';
const INDICE_VALIDACAO_STATUS = INDICE_VALIDACAO_PREFIXO + 'status';
const INDICE_VALIDACAO_HANDLER = 'reconciliarIndicesValidacaoAgendado';
const INDICE_VALIDACAO_CHUNK_BYTES = 8000;
const INDICE_VALIDACAO_LIMITE_BYTES = 180000;

function chaveIndiceValidacao_(id) {
  return INDICE_VALIDACAO_PREFIXO + 'c_' + digestIndiceValidacao_(String(id)) + '_';
}

function lerMetaIndiceValidacao_(id) {
  const texto = PropertiesService.getScriptProperties().getProperty(chaveIndiceValidacao_(id) + 'meta');
  if (!texto) return {};
  const meta = JSON.parse(texto);
  if (!meta || typeof meta !== 'object' || Array.isArray(meta)) throw new Error('Metadados do indice invalidos.');
  return meta;
}

function registrarFalhaIndiceValidacao_(fase) {
  // Never log source contents, CPF, IDs, or exception messages.
  console.log(JSON.stringify({ metrica: 'indice_validacao', fase: fase, resultado: 'fallback_fonte' }));
}

function fontesIndiceValidacao_(id) {
  return [
    { tipo: 'atletas', nome: arquivoCadastroPessoasCampeonato_(id, 'Atletas'), chave: chaveAtletasCampeonato_(id) },
    { tipo: 'comissao', nome: arquivoCadastroPessoasCampeonato_(id, 'Comissao Tecnica'), chave: chaveComissaoTecnicaCampeonato_(id) },
    { tipo: 'tabela', nome: arquivoTabelaCampeonato_(id), chave: chaveTabelaCampeonato_(id) }
  ];
}

function digestIndiceValidacao_(texto, algoritmo) {
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(
    algoritmo || Utilities.DigestAlgorithm.SHA_256, texto, Utilities.Charset.UTF_8));
}

function md5IndiceValidacao_(texto) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, texto, Utilities.Charset.UTF_8)
    .map(function (byte) { return ('0' + ((byte + 256) % 256).toString(16)).slice(-2); }).join('');
}

function versoesFontesIndiceValidacao_(id, recursos, posicoes, checkpoint) {
  const fontes = fontesIndiceValidacao_(id);
  let elenco = checkpoint;
  return (posicoes || [0, 1, 2]).map(function (posicao) {
    const fonte = fontes[posicao];
    if (elencosParticionadosCutoverAtivo_() && fonte.tipo !== 'tabela') {
      if (!elenco) elenco = checkpointElencoParticionado_(id);
      const estado = elenco.estado;
      return ['aeuv.elencos.particoes.v2', fonte.tipo, digestIndiceValidacao_(JSON.stringify([
        estado.pasta ? estado.pasta.getId() : null, estado.arquivo ? estado.arquivo.getId() : null,
        elenco.assinatura
      ]))];
    }
    if (typeof Drive === 'undefined') throw new Error('Ative o servico avancado Drive v3 para usar o indice.');
    const arquivo = localizarArquivoCadastro_(fonte.nome, recursos, fonte.tipo).arquivo;
    // Absence is resolved again on every request; never persist/cache a negative file lookup.
    if (!arquivo) {
      const legado = PropertiesService.getScriptProperties().getProperty(fonte.chave);
      return ['legado', digestIndiceValidacao_(JSON.stringify([fonte.chave, legado])), md5IndiceValidacao_(legado || '')];
    }
    const meta = Drive.Files.get(arquivo.getId(), {
      fields: 'id,name,trashed,parents,version,md5Checksum', supportsAllDrives: true
    });
    if (meta.name !== fonte.nome || meta.trashed || !meta.parents
        || meta.parents.indexOf(CONFIG.pastaRaizId) === -1 || !meta.version || !meta.md5Checksum) {
      throw new Error('Fonte do indice indisponivel ou sem versao verificavel.');
    }
    return [String(meta.id), String(meta.version), meta.md5Checksum];
  });
}

function compactarCadastroIndiceValidacao_(lista) {
  const mapa = Object.create(null);
  lista.forEach(function (pessoa) {
    if (!pessoa || typeof pessoa !== 'object' || !String(pessoa.nome || '').trim()) return;
    const cpf = somenteDigitos_(pessoa.cpf || '');
    const entrada = [String(pessoa.id || '').trim(), chaveEquipe_(pessoa.timeVinculado || ''),
      String(pessoa.timeVinculado || '').trim()];
    (mapa[cpf] || (mapa[cpf] = [])).push(entrada);
  });
  return mapa;
}

function chaveNomeIndiceValidacao_(nome) {
  return String(nome || '').trim().toLowerCase();
}

function compactarNomesCadastroIndiceValidacao_(lista) {
  const mapa = Object.create(null);
  lista.forEach(function (pessoa) {
    if (!pessoa || typeof pessoa !== 'object' || !String(pessoa.nome || '').trim()) return;
    const nome = chaveNomeIndiceValidacao_(pessoa.nome);
    (mapa[nome] || (mapa[nome] = [])).push([
      String(pessoa.id || '').trim(), chaveEquipe_(pessoa.timeVinculado || ''),
      String(pessoa.timeVinculado || '').trim()
    ]);
  });
  return mapa;
}

function compactarIdsCadastroIndiceValidacao_(lista) {
  const mapa = Object.create(null);
  lista.forEach(function (pessoa) {
    if (!pessoa || typeof pessoa !== 'object' || !String(pessoa.nome || '').trim()) return;
    const id = String(pessoa.id || '').trim();
    if (id) mapa[id] = chaveEquipe_(pessoa.timeVinculado || '');
  });
  return mapa;
}

function removerEntradaMapaIndiceValidacao_(mapa, chave, id, equipe) {
  const entradas = mapa[chave];
  if (!entradas) return;
  mapa[chave] = entradas.filter(function (entrada) {
    return entrada[0] !== id || entrada[1] !== equipe;
  });
  if (!mapa[chave].length) delete mapa[chave];
}

function aplicarDeltaCadastroIndiceValidacao_(indice, tipo, antes, depois) {
  [antes || [], depois || []].forEach(function (lista, posicao) {
    const adicionar = posicao === 1;
    lista.forEach(function (pessoa) {
      if (!pessoa || !String(pessoa.nome || '').trim()) return;
      const id = String(pessoa.id || '').trim();
      const equipe = chaveEquipe_(pessoa.timeVinculado || '');
      const equipeNome = String(pessoa.timeVinculado || '').trim();
      const cpf = somenteDigitos_(pessoa.cpf || '');
      const nome = chaveNomeIndiceValidacao_(pessoa.nome);
      if (adicionar) {
        (indice.cadastros[tipo][cpf] || (indice.cadastros[tipo][cpf] = [])).push([id, equipe, equipeNome]);
        (indice.nomes[tipo][nome] || (indice.nomes[tipo][nome] = [])).push([id, equipe, equipeNome]);
        indice.ids[tipo][id] = equipe;
      } else {
        removerEntradaMapaIndiceValidacao_(indice.cadastros[tipo], cpf, id, equipe);
        removerEntradaMapaIndiceValidacao_(indice.nomes[tipo], nome, id, equipe);
        if (indice.ids[tipo][id] === equipe) delete indice.ids[tipo][id];
      }
    });
  });
}

function compactarParticipacaoIndiceValidacao_(jogos) {
  const mapa = Object.create(null);
  let ordem = 0;
  jogos.forEach(function (jogo) {
    if (Object.prototype.hasOwnProperty.call(jogo, 'resultado')) validarResultadoSalvoTabela_(jogo.resultado, jogo);
    if (jogo.status !== 'encerrado' || !jogo.resultado) return;
    jogo.resultado.equipes.forEach(function (equipe) {
      const posicao = ordem++;
      equipe.atletas.forEach(function (pessoa) {
        if (pessoa.participou !== true) return;
        [['id', pessoa.id], ['cpf', somenteDigitos_(pessoa.cpf || '')]].forEach(function (par) {
          if (!par[1]) return;
          const chave = JSON.stringify(par), times = mapa[chave] || (mapa[chave] = []);
          if (!times.some(function (entrada) { return entrada[0] === equipe.id; })) times.push([equipe.id, posicao]);
        });
      });
    });
  });
  return mapa;
}

function lerPayloadIndiceValidacao_(id, meta) {
  const versao = elencosParticionadosCutoverAtivo_() ? 2 : 1;
  if (meta.versao !== versao || meta.dirty !== false || !meta.token
      || !Number.isInteger(meta.chunks) || meta.chunks < 1 || meta.chunks > 24
      || !Array.isArray(meta.fontes) || meta.fontes.length !== 3 || !meta.digest) return null;
  const props = PropertiesService.getScriptProperties(), prefixo = chaveIndiceValidacao_(id) + meta.token + '_';
  let texto = '';
  for (let i = 0; i < meta.chunks; i++) {
    const parte = props.getProperty(prefixo + i);
    if (parte === null) return null;
    texto += parte;
  }
  if (digestIndiceValidacao_(texto) !== meta.digest) return null;
  let indice;
  try { indice = JSON.parse(texto); }
  catch (e) {
    registrarFalhaIndiceValidacao_('payload_corrompido');
    return null;
  }
  if (indice.versao !== versao || indice.campeonatoId !== id || indice.token !== meta.token
      || !indice.cadastros || !indice.cadastros.atletas || !indice.cadastros.comissao || !indice.participacao) return null;
  if (versao === 2 && (!indice.nomes || !indice.nomes.atletas || !indice.nomes.comissao
      || !indice.ids || !indice.ids.atletas || !indice.ids.comissao)) return null;
  if (versao === 2 && ['atletas', 'comissao'].some(function (tipo) {
    return Object.keys(indice.ids[tipo]).some(function (registroId) {
      return !registroId || typeof indice.ids[tipo][registroId] !== 'string';
    }) || Object.keys(indice.nomes[tipo]).some(function (nome) {
      return !Array.isArray(indice.nomes[tipo][nome]) || indice.nomes[tipo][nome].some(function (item) {
        return !Array.isArray(item) || item.length < 2 || typeof item[0] !== 'string'
          || typeof item[1] !== 'string';
      });
    });
  })) return null;
  return indice;
}

function consultarIndiceValidacao_(id, recursos, tipo, checkpoint) {
  try {
    checkpoint = checkpoint || recursos && recursos.checkpointsValidacaoElenco
      && recursos.checkpointsValidacaoElenco[id];
    // Reuse only within the existing synchronous lock, never across requests.
    const reutilizar = !elencosParticionadosCutoverAtivo_() && recursos && LockService.getScriptLock().hasLock();
    const cache = checkpoint ? checkpoint.indicesValidacao : reutilizar && recursos.indicesValidacao;
    let entrada = cache && cache[id];
    if (checkpoint && entrada
        && JSON.stringify(lerMetaIndiceValidacao_(id)) !== JSON.stringify(entrada.meta)) entrada = null;
    if (!entrada) {
      const meta = lerMetaIndiceValidacao_(id);
      entrada = { meta: meta, indice: lerPayloadIndiceValidacao_(id, meta), verificadas: [] };
    }
    const posicoes = (tipo ? [['atletas', 'comissao', 'tabela'].indexOf(tipo)] : [0, 1, 2])
      .filter(function (posicao) { return entrada.verificadas.indexOf(posicao) === -1; });
    if (entrada.indice && posicoes.length) {
      const fontes = versoesFontesIndiceValidacao_(id, recursos, posicoes, checkpoint);
      if (fontes.some(function (fonte, i) {
        return JSON.stringify(fonte) !== JSON.stringify(entrada.meta.fontes[posicoes[i]]);
      }) || JSON.stringify(lerMetaIndiceValidacao_(id)) !== JSON.stringify(entrada.meta)) entrada.indice = null;
      else entrada.verificadas = entrada.verificadas.concat(posicoes);
    }
    if (checkpoint || reutilizar) {
      const destino = checkpoint || recursos;
      if (!destino.indicesValidacao) destino.indicesValidacao = Object.create(null);
      destino.indicesValidacao[id] = entrada;
    }
    return entrada.indice;
  } catch (e) {
    registrarFalhaIndiceValidacao_('leitura');
    return null;
  }
}

function invalidarIndiceValidacao_(id) {
  const checkpoint = Utilities.getUuid();
  PropertiesService.getScriptProperties().setProperty(chaveIndiceValidacao_(id) + 'meta',
    JSON.stringify({ versao: elencosParticionadosCutoverAtivo_() ? 2 : 1, dirty: true, checkpoint: checkpoint }));
  return checkpoint;
}

function limparIndiceValidacaoRemovido_(id) {
  try {
    const props = PropertiesService.getScriptProperties(), prefixo = chaveIndiceValidacao_(id);
    Object.keys(props.getProperties()).forEach(function (chave) {
      if (chave.indexOf(prefixo) === 0) props.deleteProperty(chave);
    });
  } catch (e) { registrarFalhaIndiceValidacao_('limpeza'); }
}

function alvoArquivoIndiceValidacao_(nome) {
  const elenco = nome.match(/^AEUV - Campeonato - (\S+) - (Atletas|Comissao Tecnica)\.json$/);
  if (elenco) return { id: decodeURIComponent(elenco[1]), tipo: elenco[2] === 'Atletas' ? 'atletas' : 'comissao' };
  const tabela = nome.match(/^AEUV - Campeonato - (\S+) - Tabela\.json$/);
  return tabela ? { id: decodeURIComponent(tabela[1]), tipo: 'tabela' } : null;
}

function iniciarMutacaoIndiceValidacao_(nome, recursos) {
  const alvo = alvoArquivoIndiceValidacao_(nome);
  if (!alvo) return null;
  let indice = null, fontes = null, meta = null;
  try {
    meta = lerMetaIndiceValidacao_(alvo.id);
    const entrada = recursos && recursos.indicesValidacao && recursos.indicesValidacao[alvo.id];
    indice = entrada && JSON.stringify(entrada.meta) === JSON.stringify(meta)
      ? entrada.indice : lerPayloadIndiceValidacao_(alvo.id, meta);
    if (indice) fontes = meta.fontes;
  } catch (e) { registrarFalhaIndiceValidacao_('pre_gravacao'); }
  const checkpoint = invalidarIndiceValidacao_(alvo.id);
  if (recursos) {
    delete recursos.indicesValidacao;
    if (alvo.tipo === 'tabela' && recursos.jogos) delete recursos.jogos[alvo.id];
  }
  return { alvo: alvo, indice: indice, fontes: fontes, meta: meta, checkpoint: checkpoint };
}

function publicarIndiceValidacao_(id, indice, fontes, checkpoint, anterior, validarFontes) {
  const props = PropertiesService.getScriptProperties(), prefixo = chaveIndiceValidacao_(id);
  function confirmarCheckpoint_() {
    const atual = lerMetaIndiceValidacao_(id);
    if (!atual.dirty || atual.checkpoint !== checkpoint) throw new Error('Indice alterado durante a reconciliacao.');
  }
  confirmarCheckpoint_();
  if (anterior && anterior.dirty === false) {
    indice.token = anterior.token;
    if (digestIndiceValidacao_(JSON.stringify(indice)) === anterior.digest
        && lerPayloadIndiceValidacao_(id, anterior)) {
      confirmarCheckpoint_();
      if (validarFontes) validarFontes();
      const meta = Object.assign({}, anterior, { fontes: fontes, checkpoint: checkpoint,
        atualizadoEm: new Date().toISOString() });
      props.setProperty(prefixo + 'meta', JSON.stringify(meta));
      return meta;
    }
  }
  const token = Utilities.getUuid();
  indice.token = token;
  const texto = JSON.stringify(indice), partes = [];
  // Chunk by UTF-8 bytes, not JS characters (team names can be non-ASCII).
  let parte = '', bytes = 0;
  for (const caractere of texto) {
    const tamanho = bytesUtf8Cadastro_(caractere);
    if (bytes + tamanho > INDICE_VALIDACAO_CHUNK_BYTES) { partes.push(parte); parte = ''; bytes = 0; }
    parte += caractere; bytes += tamanho;
  }
  partes.push(parte);
  if (partes.length > 24) throw new Error('Indice excede o limite compacto por campeonato.');
  const todas = props.getProperties();
  // Already dirty: discard only this championship's superseded/orphan chunks before reserving quota.
  Object.keys(todas).forEach(function (chave) {
    if (chave.indexOf(prefixo) === 0 && chave !== prefixo + 'meta') {
      props.deleteProperty(chave);
      delete todas[chave];
    }
  });
  let total = 0, indices = 0;
  Object.keys(todas).forEach(function (chave) {
    const tamanho = bytesUtf8Cadastro_(chave) + bytesUtf8Cadastro_(todas[chave]);
    total += tamanho;
    if (chave.indexOf(INDICE_VALIDACAO_PREFIXO) === 0) indices += tamanho;
  });
  const adicional = bytesUtf8Cadastro_(texto) + partes.length * (prefixo.length + token.length + 12) + 2000;
  if (indices + adicional > INDICE_VALIDACAO_LIMITE_BYTES || total + adicional > 450000) {
    throw new Error('Sem espaco seguro nas propriedades para publicar o indice.');
  }
  partes.forEach(function (valor, i) { props.setProperty(prefixo + token + '_' + i, valor); });
  const meta = { versao: elencosParticionadosCutoverAtivo_() ? 2 : 1, dirty: false, checkpoint: checkpoint, token: token, chunks: partes.length,
    fontes: fontes, digest: digestIndiceValidacao_(texto), atualizadoEm: new Date().toISOString() };
  if (!lerPayloadIndiceValidacao_(id, meta)) throw new Error('Falha na leitura de confirmacao do indice.');
  // Single publication point. Dirty metadata survives all earlier failures.
  confirmarCheckpoint_();
  if (validarFontes) validarFontes();
  props.setProperty(prefixo + 'meta', JSON.stringify(meta));
  return meta;
}

function iniciarMutacaoIndiceParticionado_(id, recursos, checkpointElenco) {
  let indice = null, meta = null;
  try {
    meta = lerMetaIndiceValidacao_(id);
    if (meta.versao === 2 && meta.dirty === false) {
      indice = consultarIndiceValidacao_(id, recursos, null, checkpointElenco);
      if (!indice || JSON.stringify(lerMetaIndiceValidacao_(id)) !== JSON.stringify(meta)) {
        indice = null;
        meta = null;
      } else {
        indice = JSON.parse(JSON.stringify(indice));
      }
    } else {
      meta = null;
    }
  } catch (e) {
    registrarFalhaIndiceValidacao_('incremental_pre_gravacao');
    indice = null;
    meta = null;
  }
  const mutacao = { indice: indice, meta: meta, checkpoint: invalidarIndiceValidacao_(id) };
  if (checkpointElenco) delete checkpointElenco.indicesValidacao;
  if (recursos) recursos.indiceBaseMutacao = indice;
  return mutacao;
}

function concluirMutacaoIndiceParticionado_(mutacao, id, deltas, recursos) {
  const checkpointInicial = recursos && recursos.elencoCheckpointPosCommit;
  if (recursos) delete recursos.elencoCheckpointPosCommit;
  if (!mutacao || !mutacao.indice || !mutacao.meta) {
    registrarFalhaIndiceValidacao_('incremental_sem_base_v2');
    return;
  }
  let fase = 'leitura_estado';
  try {
    const indice = mutacao.indice;
    fase = 'fingerprint_inicial';
    const equipesAlteradas = deltas.map(function (delta) { return delta.equipeId; })
      .filter(function (equipeId) { return !!equipeId; });
    if (!checkpointInicial || checkpointInicial.estado.manifesto.campeonatoId !== id
        || !recursos.elencoAssinaturaPosCommit
        || checkpointInicial.assinatura
          !== recursos.elencoAssinaturaPosCommit) {
      throw new Error('Fontes divergiram apos a publicacao.');
    }
    const fontes = medirFaseCadastro_('elenco_indice_baseline', function () {
      return versoesFontesIndiceValidacao_(id, null, [0, 1], checkpointInicial)
        .concat([mutacao.meta.fontes[2]]);
    });
    medirFaseCadastro_('elenco_indice_delta', function () { deltas.forEach(function (delta) {
      if (delta.antes === null || delta.antes === undefined) {
        throw new Error('Delta de elenco incompleto.');
      }
      aplicarDeltaCadastroIndiceValidacao_(indice, delta.tipo, delta.antes, delta.depois);
    }); });
    fase = 'publicacao';
    medirFaseCadastro_('elenco_indice_publicacao', function () {
      publicarIndiceValidacao_(id, indice, fontes, mutacao.checkpoint, mutacao.meta, function () {
        medirFaseCadastro_('elenco_indice_confirmacao_fontes', function () {
          // Chunks may invoke remote work: resolve ALL sources and associations
          // afresh here, including the unchanged table from the old index base.
          const estadoFinal = lerEstadoElencosParticionados_(id);
          const contextoFinal = validarAssociacoesPublicacaoElenco_(
            id, estadoFinal, equipesAlteradas, recursos);
          const checkpointFinal = checkpointElencoParticionado_(id, contextoFinal.equipes, estadoFinal);
          if (JSON.stringify(versoesFontesIndiceValidacao_(id, null, null, checkpointFinal))
              !== JSON.stringify(fontes)) {
            throw new Error('Fontes divergiram durante a publicacao incremental.');
          }
        });
      });
    });
  } catch (e) {
    // The manifest is already committed; stale or unavailable indexes stay dirty.
    registrarFalhaIndiceValidacao_('incremental_particionado_' + fase);
  }
}

function concluirMutacaoIndiceValidacao_(mutacao, lista, conteudo, recursos) {
  if (!mutacao || !mutacao.indice || !mutacao.fontes) return;
  try {
    const alvo = mutacao.alvo, antes = mutacao.fontes, depois = versoesFontesIndiceValidacao_(alvo.id, recursos);
    const posicao = ['atletas', 'comissao', 'tabela'].indexOf(alvo.tipo);
    if (depois.some(function (versao, i) {
      return i === posicao ? versao[2] !== md5IndiceValidacao_(conteudo)
        : JSON.stringify(versao) !== JSON.stringify(antes[i]);
    })) throw new Error('Fontes divergiram durante a gravacao.');
    const indice = mutacao.indice;
    if (alvo.tipo === 'tabela') indice.participacao = compactarParticipacaoIndiceValidacao_(lista[0].jogos);
    else indice.cadastros[alvo.tipo] = compactarCadastroIndiceValidacao_(lista);
    const meta = publicarIndiceValidacao_(alvo.id, indice, depois, mutacao.checkpoint, mutacao.meta);
    if (recursos) {
      recursos.indicesValidacao = Object.create(null);
      recursos.indicesValidacao[alvo.id] = { indice: indice, meta: meta, verificadas: [0, 1, 2] };
    }
  } catch (e) {
    // The source already committed. Index maintenance must not report a failed roster/result save.
    registrarFalhaIndiceValidacao_('incremental');
  }
}

function tentarLockIndiceValidacao_(operacao) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1)) return false;
  try { operacao(); return true; }
  finally { lock.releaseLock(); }
}

function reconciliarIndiceValidacao_(id) {
  const props = PropertiesService.getScriptProperties(), chaveMeta = chaveIndiceValidacao_(id) + 'meta';
  const brutoAntes = props.getProperty(chaveMeta);
  let antes;
  try { antes = lerMetaIndiceValidacao_(id); }
  catch (e) { registrarFalhaIndiceValidacao_('metadados'); antes = {}; }
  const fontes = versoesFontesIndiceValidacao_(id);
  try {
    if (lerPayloadIndiceValidacao_(id, antes)
        && JSON.stringify(fontes) === JSON.stringify(antes.fontes)) return 'atual';
  } catch (e) { registrarFalhaIndiceValidacao_('payload_reconciliacao'); }
  // Never hold ScriptLock while reading/parsing large roster/table files.
  const atletas = lerElencoBrutoOperacao_(id, 'atletas');
  const comissao = lerElencoBrutoOperacao_(id, 'comissao');
  const indice = { versao: elencosParticionadosCutoverAtivo_() ? 2 : 1, campeonatoId: id, cadastros: {
    atletas: compactarCadastroIndiceValidacao_(atletas),
    comissao: compactarCadastroIndiceValidacao_(comissao)
  }, participacao: compactarParticipacaoIndiceValidacao_(jogosParticipacaoCampeonato_(id)) };
  if (indice.versao === 2) {
    indice.nomes = {
      atletas: compactarNomesCadastroIndiceValidacao_(atletas),
      comissao: compactarNomesCadastroIndiceValidacao_(comissao)
    };
    indice.ids = {
      atletas: compactarIdsCadastroIndiceValidacao_(atletas),
      comissao: compactarIdsCadastroIndiceValidacao_(comissao)
    };
  }
  if (JSON.stringify(versoesFontesIndiceValidacao_(id)) !== JSON.stringify(fontes)) return 'concorrente';
  if (!campeonatos_().some(function (item) { return item.id === id; })) return 'concorrente';
  let publicado = false;
  const adquiriu = tentarLockIndiceValidacao_(function () {
    // App writes invalidate the checkpoint under this same lock. Keep Drive/API
    // calls and full championship reads outside it to avoid blocking user edits.
    if (props.getProperty(chaveMeta) !== brutoAntes) return;
    const checkpoint = invalidarIndiceValidacao_(id);
    publicarIndiceValidacao_(id, indice, fontes, checkpoint, antes);
    publicado = true;
  });
  return adquiriu && publicado ? 'reconciliado' : 'concorrente';
}

function obterStatusIndicesValidacao() {
  exigirAdministracao_();
  const props = PropertiesService.getScriptProperties();
  const agenda = JSON.parse(props.getProperty(INDICE_VALIDACAO_AGENDA) || '{}');
  const estado = JSON.parse(props.getProperty(INDICE_VALIDACAO_STATUS) || '{}');
  return { agendado: !!agenda.triggerId, responsavel: agenda.owner || '',
    ultimaExecucao: estado.ultimaExecucao || '', erro: estado.erro || '', resultados: estado.resultados || {},
    campeonatos: campeonatos_().map(function (campeonato) {
      let meta;
      try { meta = lerMetaIndiceValidacao_(campeonato.id); }
      catch (e) { registrarFalhaIndiceValidacao_('status'); meta = {}; }
      return { id: campeonato.id, nome: campeonato.nome, pendente: meta.dirty !== false,
        atualizadoEm: meta.atualizadoEm || '' };
    }) };
}

function executarReconciliacaoIndicesValidacao_() {
  try { return processarReconciliacaoIndicesValidacao_(); }
  catch (e) {
    const mensagem = 'Nao foi possivel concluir a reconciliacao do indice. Validacoes continuam pelas fontes atuais; confira acesso e quotas.';
    try {
      PropertiesService.getScriptProperties().setProperty(INDICE_VALIDACAO_STATUS,
        JSON.stringify({ ultimaExecucao: new Date().toISOString(), erro: mensagem }));
    } catch (falhaStatus) { registrarFalhaIndiceValidacao_('registro_status'); }
    const erro = new Error(mensagem);
    erro.cause = e;
    throw erro;
  }
}

function processarReconciliacaoIndicesValidacao_() {
  const props = PropertiesService.getScriptProperties(), inicio = Date.now();
  const resultados = { atual: 0, reconciliado: 0, concorrente: 0, falhas: 0 };
  const lista = campeonatos_();
  const anterior = JSON.parse(props.getProperty(INDICE_VALIDACAO_STATUS) || '{}');
  const cursor = Number.isInteger(anterior.cursor) ? anterior.cursor % Math.max(1, lista.length) : 0;
  let processados = 0;
  for (; processados < lista.length && Date.now() - inicio < 180000; processados++) {
    try { resultados[reconciliarIndiceValidacao_(lista[(cursor + processados) % lista.length].id)]++; }
    catch (e) { resultados.falhas++; registrarFalhaIndiceValidacao_('reconciliacao'); }
  }
  props.setProperty(INDICE_VALIDACAO_STATUS, JSON.stringify({
    ultimaExecucao: new Date().toISOString(), resultados: resultados,
    cursor: lista.length ? (cursor + processados) % lista.length : 0,
    erro: resultados.falhas ? 'Falha ao reconciliar fontes/indice. Validacoes continuam pelas fontes atuais; confira Drive v3, acesso e quotas.' : ''
  }));
  return obterStatusIndicesValidacao();
}

function reconciliarIndicesValidacaoAgora() {
  exigirAdministracao_();
  return executarReconciliacaoIndicesValidacao_();
}

function configurarAgendamentoIndicesValidacao() {
  const sessao = exigirAdministracao_();
  const executar = function () {
    const props = PropertiesService.getScriptProperties();
    const agenda = JSON.parse(props.getProperty(INDICE_VALIDACAO_AGENDA) || '{}');
    const owner = exigirDonoAgendaBancoAtletas_(sessao, agenda);
    const proprios = ScriptApp.getProjectTriggers().filter(function (trigger) {
      return trigger.getHandlerFunction() === INDICE_VALIDACAO_HANDLER && trigger.getEventType() === ScriptApp.EventType.CLOCK;
    });
    const trigger = proprios.find(function (item) { return String(item.getUniqueId()) === agenda.triggerId; })
      || proprios[0]
      || ScriptApp.newTrigger(INDICE_VALIDACAO_HANDLER).timeBased().everyMinutes(5).create();
    props.setProperty(INDICE_VALIDACAO_AGENDA, JSON.stringify({ owner: owner, triggerId: String(trigger.getUniqueId()) }));
    proprios.forEach(function (item) {
      if (item.getUniqueId() !== trigger.getUniqueId()) ScriptApp.deleteTrigger(item);
    });
  };
  if (!tentarLockIndiceValidacao_(executar)) throw new Error('Sistema ocupado. Tente configurar novamente.');
  return obterStatusIndicesValidacao();
}

function desativarAgendamentoIndicesValidacao() {
  const sessao = exigirAdministracao_();
  if (!tentarLockIndiceValidacao_(function () {
    const props = PropertiesService.getScriptProperties();
    exigirDonoAgendaBancoAtletas_(sessao, JSON.parse(props.getProperty(INDICE_VALIDACAO_AGENDA) || '{}'));
    ScriptApp.getProjectTriggers().filter(function (trigger) {
      return trigger.getHandlerFunction() === INDICE_VALIDACAO_HANDLER && trigger.getEventType() === ScriptApp.EventType.CLOCK;
    }).forEach(function (trigger) { ScriptApp.deleteTrigger(trigger); });
    props.deleteProperty(INDICE_VALIDACAO_AGENDA);
  })) throw new Error('Sistema ocupado. Tente desativar novamente.');
  return obterStatusIndicesValidacao();
}

function reconciliarIndicesValidacaoAgendado(evento) {
  const sessao = exigirAdministracao_();
  const props = PropertiesService.getScriptProperties();
  const agenda = JSON.parse(props.getProperty(INDICE_VALIDACAO_AGENDA) || '{}');
  validarGatilhoAgendado_(sessao, agenda, INDICE_VALIDACAO_HANDLER, evento,
    'Gatilho do indice de validacao nao configurado para esta conta.');
  const status = executarReconciliacaoIndicesValidacao_();
  if (status.erro) throw new Error(status.erro);
  return status;
}

const SNAPSHOTS_ESPORTIVOS = {
  tabela: { nome: 'Tabela de Classificação', minutos: 5, handler: 'atualizarTabelaAgendada' },
  participantes: { nome: 'Equipes Participantes', minutos: 15, handler: 'atualizarParticipantesAgendado' }
};
const SNAPSHOTS_ESPORTIVOS_REVISAO = 'SNAPSHOTS_ESPORTIVOS_REVISAO_V1';
const SNAPSHOTS_ESPORTIVOS_ORCAMENTO_MS = 210000;

function respostaEsportivaAtual_(dados) {
  dados.contextoAtual = true;
  dados.consultadoEm = new Date().toISOString();
  return dados;
}

function marcarSnapshotsEsportivosPendentes_() {
  // Antes da persistência, inclusive se uma gravação composta falhar parcialmente.
  PropertiesService.getScriptProperties().setProperty(SNAPSHOTS_ESPORTIVOS_REVISAO, Utilities.getUuid());
}

function revisaoSnapshotsEsportivos_() {
  return PropertiesService.getScriptProperties().getProperty(SNAPSHOTS_ESPORTIVOS_REVISAO) || 'inicial';
}

function chaveSnapshotEsportivo_(tipo, id) {
  if (!SNAPSHOTS_ESPORTIVOS[tipo]) throw new Error('Categoria de cópia inválida.');
  return 'SNAPSHOT_ESPORTIVO_V1_' + tipo + '_campeonato_' + encodeURIComponent(id);
}

function chaveMetaSnapshotEsportivo_(tipo, nome) {
  if (!SNAPSHOTS_ESPORTIVOS[tipo]) throw new Error('Categoria de cópia inválida.');
  return 'SNAPSHOT_ESPORTIVO_V1_' + tipo + '_meta_' + nome;
}

function lerEstadoSnapshotEsportivo_(chave) {
  const texto = PropertiesService.getScriptProperties().getProperty(chave);
  if (!texto) return {};
  try {
    const estado = JSON.parse(texto);
    if (estado && typeof estado === 'object' && !Array.isArray(estado)) return estado;
  } catch (e) {}
  throw new Error('Metadados da cópia esportiva inválidos. Peça ao administrador para corrigir a configuração.');
}

function gravarEstadoSnapshotEsportivo_(chave, estado) {
  PropertiesService.getScriptProperties().setProperty(chave, JSON.stringify(estado));
}

function comLockSnapshotEsportivo_(acao) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try { return acao(); } finally { lock.releaseLock(); }
}

function statusSnapshotEsportivo_(tipo, id) {
  const estado = lerEstadoSnapshotEsportivo_(chaveSnapshotEsportivo_(tipo, id));
  const agenda = lerEstadoSnapshotEsportivo_(chaveMetaSnapshotEsportivo_(tipo, 'agenda'));
  const execucao = lerEstadoSnapshotEsportivo_(chaveMetaSnapshotEsportivo_(tipo, 'execucao'));
  const agora = Date.now();
  return {
    disponivel: !!estado.currentId, generatedAt: estado.generatedAt || '',
    pendente: !estado.currentId || estado.sourceRevision !== revisaoSnapshotsEsportivos_(),
    emRecalculo: !!(execucao.lease && execucao.lease.expiresAt > agora),
    ultimaTentativaEm: estado.lastAttemptAt || '',
    ultimoErro: execucao.lease && execucao.lease.expiresAt <= agora
      ? 'O recálculo não terminou no prazo; a cópia anterior foi preservada.' : (estado.lastError || ''),
    agendado: !!agenda.triggerId, responsavel: agenda.owner || ''
  };
}

function validarSnapshotEsportivo_(tipo, id, documento) {
  const dados = documento && documento.dados;
  if (!documento || documento.schema !== 1 || documento.tipo !== tipo || documento.campeonatoId !== id
      || typeof documento.generatedAt !== 'string' || !Number.isFinite(Date.parse(documento.generatedAt))
      || typeof documento.sourceRevision !== 'string' || !dados || dados.campeonatoId !== id
      || !Array.isArray(dados.campeonatos)
      || (tipo === 'tabela' && (!Array.isArray(dados.jogos) || !Array.isArray(dados.equipes)
        || !Array.isArray(dados.grupos) || !Array.isArray(dados.fases) || !Array.isArray(dados.campos)
        || !Array.isArray(dados.criterioOpcoes) || !Array.isArray(dados.avisos)
        || typeof dados.revisao !== 'string' || !dados.campeonato || dados.campeonato.id !== id
        || !dados.criterios || !dados.classificacao || !Array.isArray(dados.classificacao.geral)
        || !Array.isArray(dados.classificacao.grupos)))
      || (tipo === 'participantes' && (!Array.isArray(dados.registros) || dados.registros.length !== 1
        || !dados.registros[0] || dados.registros[0].campeonatoId !== id
        || !Array.isArray(dados.registros[0].times) || !Array.isArray(dados.registros[0].timesDetalhados)
        || dados.registros[0].timesDetalhados.some(function (time) {
          return !time || typeof time.id !== 'string' || !time.id || typeof time.nome !== 'string'
            || typeof time.escudo !== 'string' || !Number.isSafeInteger(time.totalAtletas) || time.totalAtletas < 0
            || !Number.isSafeInteger(time.totalComissao) || time.totalComissao < 0;
        })))) {
    throw new Error('Cópia de ' + SNAPSHOTS_ESPORTIVOS[tipo].nome + ' inválida. Use Recalcular agora.');
  }
  return documento;
}

function lerSnapshotEsportivo_(tipo, id) {
  const estado = lerEstadoSnapshotEsportivo_(chaveSnapshotEsportivo_(tipo, id));
  if (!estado.currentId) throw new Error(SNAPSHOTS_ESPORTIVOS[tipo].nome
    + ' ainda não possui cópia para este campeonato. Admin/diretoria devem usar Recalcular agora.');
  try {
    const arquivo = DriveApp.getFileById(estado.currentId);
    if (arquivo.isTrashed() || !arquivoNaPastaRaiz_(arquivo)) throw new Error('Arquivo indisponível.');
    const documento = validarSnapshotEsportivo_(tipo, id, JSON.parse(arquivo.getBlob().getDataAsString('UTF-8')));
    if (documento.generatedAt !== estado.generatedAt || documento.sourceRevision !== estado.sourceRevision) {
      throw new Error('Versão da cópia inconsistente.');
    }
    return documento.dados;
  } catch (e) {
    throw new Error('Não foi possível ler a cópia de ' + SNAPSHOTS_ESPORTIVOS[tipo].nome
      + '. A cópia anterior foi preservada; admin/diretoria devem usar Recalcular agora.');
  }
}

function listarTabelaCampeonato(campeonatoId) {
  sessaoCampeonato_();
  const lista = campeonatos_();
  const id = String(campeonatoId || '').trim() || (lista[0] || {}).id || '';
  if (!id) return montarTelaTabela_(lista, null);
  if (!lista.some(function (item) { return item.id === id; })) throw new Error('Campeonato não encontrado. Atualize a lista.');
  const dados = lerSnapshotEsportivo_('tabela', id);
  dados.campeonatos = lista.map(function (item) {
    return { id: item.id, nome: item.nome, temporada: item.temporada, status: item.status };
  });
  dados.podeEditar = true;
  dados.snapshotStatus = statusSnapshotEsportivo_('tabela', id);
  return dados;
}

function listarEquipesParticipantes(campeonatoId) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !sessao.usuario || ['admin', 'diretoria', 'associado'].indexOf(sessao.usuario.perfil) === -1) {
    throw new Error('Você não tem permissão para consultar os elencos.');
  }
  const associado = sessao.usuario.perfil === 'associado';
  // Identidade, vínculos e bloqueios são sempre atuais, nunca autorizados pela cópia.
  const globais = equipesRegistro_(), ativas = obterEquipes_().map(chaveEquipe_);
  const bloqueios = lerBloqueiosElenco_();
  const campeonatos = campeonatosResumo_().filter(function (campeonato) {
    return !associado || timesCampeonato_(campeonato.id).some(function (nome) {
      return chaveEquipe_(nome) === chaveEquipe_(sessao.usuario.equipe);
    });
  });
  const selecionado = campeonatos.find(function (item) { return item.id === String(campeonatoId || '').trim(); }) || campeonatos[0];
  const resposta = {
    campeonatos: campeonatos, campeonatoId: selecionado ? selecionado.id : '',
    equipesGlobais: associado ? [] : globais.filter(function (item) {
      return ativas.indexOf(chaveEquipe_(item.nome)) !== -1;
    }).map(function (item) { return { id: item.id, nome: item.nome }; }),
    podeEditar: !associado, registros: []
  };
  if (!selecionado) return resposta;
  const nomes = timesCampeonato_(selecionado.id).filter(function (nome) {
    return !associado || chaveEquipe_(nome) === chaveEquipe_(sessao.usuario.equipe);
  });
  const identidades = globais.filter(function (item) {
    return nomes.some(function (nome) { return chaveEquipe_(nome) === chaveEquipe_(item.nome); });
  });
  const dados = lerSnapshotEsportivo_('participantes', selecionado.id);
  const times = dados.registros[0].timesDetalhados.filter(function (time) {
    return identidades.some(function (equipe) { return equipe.id === time.id; });
  }).map(function (time) {
    const equipe = identidades.find(function (item) { return item.id === time.id; });
    return { id: equipe.id, nome: equipe.nome, escudo: time.escudo,
      bloqueado: elencoBloqueado_(selecionado.id, equipe.id, bloqueios),
      totalAtletas: time.totalAtletas, totalComissao: time.totalComissao };
  });
  resposta.registros = [{ campeonatoId: selecionado.id, campeonatoNome: selecionado.nome,
    times: nomes, timesDetalhados: times }];
  resposta.snapshotStatus = statusSnapshotEsportivo_('participantes', selecionado.id);
  return resposta;
}

function limparVersaoSnapshotEsportivo_(tipo, campeonatoId, id) {
  if (!id) return;
  try {
    comLockSnapshotEsportivo_(function () {
      const estado = lerEstadoSnapshotEsportivo_(chaveSnapshotEsportivo_(tipo, campeonatoId));
      if (id === estado.currentId || id === estado.previousId) return;
      const arquivo = DriveApp.getFileById(id);
      if (arquivoNaPastaRaiz_(arquivo)) arquivo.setTrashed(true);
    });
  } catch (e) { console.log('Cópia esportiva: limpeza adiada; versões publicadas preservadas.'); }
}

function gerarSnapshotEsportivo_(tipo, campeonatoId) {
  sessaoCampeonato_();
  const id = String(campeonatoId || '').trim() || (campeonatos_()[0] || {}).id || '';
  if (!id || !campeonatos_().some(function (item) { return item.id === id; })) throw new Error('Escolha um campeonato válido.');
  const chave = chaveSnapshotEsportivo_(tipo, id), execucaoChave = chaveMetaSnapshotEsportivo_(tipo, 'execucao');
  const token = Utilities.getUuid();
  const sourceRevision = comLockSnapshotEsportivo_(function () {
    const execucao = lerEstadoSnapshotEsportivo_(execucaoChave);
    if (execucao.lease && execucao.lease.expiresAt > Date.now()) {
      throw new Error(SNAPSHOTS_ESPORTIVOS[tipo].nome + ' já está sendo recalculada. Aguarde e use Atualizar.');
    }
    execucao.lease = { token: token, expiresAt: Date.now() + 600000 };
    gravarEstadoSnapshotEsportivo_(execucaoChave, execucao);
    const estado = lerEstadoSnapshotEsportivo_(chave);
    estado.lastAttemptAt = new Date().toISOString();
    gravarEstadoSnapshotEsportivo_(chave, estado);
    return revisaoSnapshotsEsportivos_();
  });
  let novoArquivo;
  try {
    // Builders podem adquirir ScriptLock: não reter o lock da lease.
    const dados = tipo === 'tabela' ? carregarTabelaCampeonatoAtual(id) : carregarEquipesParticipantesAtual(id);
    delete dados.podeEditar;
    delete dados.equipesGlobais;
    delete dados.contextoAtual;
    delete dados.consultadoEm;
    const documento = { schema: 1, tipo: tipo, campeonatoId: id, sourceRevision: sourceRevision,
      generatedAt: new Date().toISOString(), dados: dados };
    validarSnapshotEsportivo_(tipo, id, documento);
    novoArquivo = pastaRaizProjeto_().createFile(Utilities.newBlob(JSON.stringify(documento),
      'application/json', 'AEUV - Copia ' + tipo + ' - ' + encodeURIComponent(id) + ' - ' + token + '.json'));
    const confirmado = validarSnapshotEsportivo_(tipo, id, JSON.parse(novoArquivo.getBlob().getDataAsString('UTF-8')));
    if (JSON.stringify(confirmado) !== JSON.stringify(documento)) throw new Error('A verificação da cópia completa falhou.');
    const obsoleto = comLockSnapshotEsportivo_(function () {
      const execucao = lerEstadoSnapshotEsportivo_(execucaoChave);
      if (!execucao.lease || execucao.lease.token !== token || execucao.lease.expiresAt <= Date.now()) {
        throw new Error('O prazo do recálculo expirou. Tente novamente.');
      }
      const estado = lerEstadoSnapshotEsportivo_(chave), anterior = estado.previousId;
      estado.previousId = estado.currentId || '';
      estado.currentId = novoArquivo.getId();
      estado.generatedAt = documento.generatedAt;
      // Não apagar marcações: a comparação com a revisão atual mantém writes concorrentes pendentes.
      estado.sourceRevision = sourceRevision;
      estado.lastError = '';
      gravarEstadoSnapshotEsportivo_(chave, estado);
      delete execucao.lease;
      try { gravarEstadoSnapshotEsportivo_(execucaoChave, execucao); }
      catch (e) { console.log('Cópia esportiva publicada; liberação da lease adiada até expirar.'); }
      return anterior;
    });
    limparVersaoSnapshotEsportivo_(tipo, id, obsoleto);
    return statusSnapshotEsportivo_(tipo, id);
  } catch (erro) {
    try {
      comLockSnapshotEsportivo_(function () {
        const execucao = lerEstadoSnapshotEsportivo_(execucaoChave);
        if (!execucao.lease || execucao.lease.token !== token) return;
        const estado = lerEstadoSnapshotEsportivo_(chave);
        estado.lastError = 'O último recálculo falhou; a cópia anterior foi preservada. Use Recalcular agora.';
        gravarEstadoSnapshotEsportivo_(chave, estado);
        delete execucao.lease;
        gravarEstadoSnapshotEsportivo_(execucaoChave, execucao);
      });
    } catch (e) { console.log('Cópia esportiva: não foi possível registrar a falha.'); }
    if (novoArquivo) limparVersaoSnapshotEsportivo_(tipo, id, novoArquivo.getId());
    throw erro;
  }
}

function recalcularTabelaCampeonato(id) { return gerarSnapshotEsportivo_('tabela', id); }
function recalcularEquipesParticipantes(id) { return gerarSnapshotEsportivo_('participantes', id); }

function obterStatusSnapshotsEsportivos() {
  sessaoCampeonato_();
  const campeonatos = campeonatosResumo_();
  return { campeonatos: campeonatos, categorias: Object.keys(SNAPSHOTS_ESPORTIVOS).map(function (tipo) {
    return { tipo: tipo, nome: SNAPSHOTS_ESPORTIVOS[tipo].nome,
      estado: statusSnapshotEsportivo_(tipo, (campeonatos[0] || {}).id || ''),
      campeonatos: campeonatos.map(function (item) { return { id: item.id, estado: statusSnapshotEsportivo_(tipo, item.id) }; }) };
  }) };
}

function agendaSnapshotEsportivo_(tipo, desativar) {
  const sessao = exigirAdministracao_(), config = SNAPSHOTS_ESPORTIVOS[tipo];
  return comLockSnapshotEsportivo_(function () {
    const chave = chaveMetaSnapshotEsportivo_(tipo, 'agenda'), agenda = lerEstadoSnapshotEsportivo_(chave);
    const owner = exigirDonoAgendaBancoAtletas_(sessao, agenda);
    const proprios = ScriptApp.getProjectTriggers().filter(function (trigger) {
      return trigger.getHandlerFunction() === config.handler && trigger.getEventType() === ScriptApp.EventType.CLOCK;
    });
    if (desativar) {
      proprios.forEach(function (trigger) { ScriptApp.deleteTrigger(trigger); });
      PropertiesService.getScriptProperties().deleteProperty(chave);
    } else {
      const trigger = proprios.find(function (item) { return String(item.getUniqueId()) === agenda.triggerId; })
        || proprios[0]
        || ScriptApp.newTrigger(config.handler).timeBased().everyMinutes(config.minutos).create();
      gravarEstadoSnapshotEsportivo_(chave, { owner: owner, triggerId: String(trigger.getUniqueId()),
        installedAt: agenda.installedAt || new Date().toISOString(), cursor: agenda.cursor || '' });
      proprios.forEach(function (item) { if (item.getUniqueId() !== trigger.getUniqueId()) ScriptApp.deleteTrigger(item); });
    }
    return { agendado: !desativar, responsavel: owner };
  });
}

function configurarAgendamentoTabela() { return agendaSnapshotEsportivo_('tabela', false); }
function desativarAgendamentoTabela() { return agendaSnapshotEsportivo_('tabela', true); }
function configurarAgendamentoParticipantes() { return agendaSnapshotEsportivo_('participantes', false); }
function desativarAgendamentoParticipantes() { return agendaSnapshotEsportivo_('participantes', true); }

function atualizarSnapshotEsportivoAgendado_(tipo, evento) {
  const sessao = exigirAdministracao_(), chave = chaveMetaSnapshotEsportivo_(tipo, 'agenda');
  const agenda = lerEstadoSnapshotEsportivo_(chave);
  validarGatilhoAgendado_(sessao, agenda, SNAPSHOTS_ESPORTIVOS[tipo].handler, evento,
    'Gatilho esportivo não configurado para esta conta.');
  const inicio = Date.now(), lista = campeonatos_();
  const anterior = lista.findIndex(function (item) { return item.id === agenda.cursor; });
  const resultados = [];
  let falhas = 0;
  for (let i = 0; i < lista.length && Date.now() - inicio < SNAPSHOTS_ESPORTIVOS_ORCAMENTO_MS; i++) {
    const campeonato = lista[(anterior + 1 + i) % lista.length];
    // Checkpoint antes da execução: se houver timeout, o próximo disparo não fica preso no mesmo campeonato.
    comLockSnapshotEsportivo_(function () {
      const atual = lerEstadoSnapshotEsportivo_(chave);
      if (atual.triggerId !== agenda.triggerId || atual.owner !== agenda.owner) throw new Error('Agendamento alterado durante a execução.');
      atual.cursor = campeonato.id;
      gravarEstadoSnapshotEsportivo_(chave, atual);
    });
    exigirAdministracao_();
    try {
      gerarSnapshotEsportivo_(tipo, campeonato.id);
      resultados.push({ campeonatoId: campeonato.id, atualizado: true });
    } catch (e) {
      falhas++;
      resultados.push({ campeonatoId: campeonato.id, atualizado: false });
      console.log('Cópia esportiva: tentativa não concluída; conferir status e Execuções.');
      const execucao = lerEstadoSnapshotEsportivo_(chaveMetaSnapshotEsportivo_(tipo, 'execucao'));
      if (execucao.lease && execucao.lease.expiresAt > Date.now()) break;
    }
  }
  if (falhas) {
    throw new Error(SNAPSHOTS_ESPORTIVOS[tipo].nome + ': ' + falhas
      + ' recálculo(s) não concluído(s). As demais tentativas foram realizadas e as cópias anteriores preservadas. Consulte os estados na Administração.');
  }
  return resultados;
}

function atualizarTabelaAgendada(evento) { return atualizarSnapshotEsportivoAgendado_('tabela', evento); }
function atualizarParticipantesAgendado(evento) { return atualizarSnapshotEsportivoAgendado_('participantes', evento); }

const BANCO_ATLETAS_ESTADO = 'BANCO_ATLETAS_SNAPSHOT_V1';
const BANCO_ATLETAS_AGENDA = 'BANCO_ATLETAS_AGENDA_V1';
const BANCO_ATLETAS_HANDLER = 'atualizarBancoAtletasAgendado';
// Superior ao limite de execução de seis minutos, inferior ao próximo disparo.
const BANCO_ATLETAS_LEASE_MS = 10 * 60 * 1000;

function exigirBancoAtletas_() {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !sessao.usuario || !moduloLiberado_('atletas', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para consultar o cadastro consolidado de atletas.');
  }
  return sessao;
}

function lerEstadoBancoAtletas_(chave) {
  const texto = PropertiesService.getScriptProperties().getProperty(chave);
  if (!texto) return {};
  let estado;
  try { estado = JSON.parse(texto); }
  catch (e) { throw new Error('Metadados do Banco de Atletas inválidos. Peça ao administrador para corrigir a configuração.'); }
  if (!estado || typeof estado !== 'object' || Array.isArray(estado)) {
    throw new Error('Metadados do Banco de Atletas inválidos. Peça ao administrador para corrigir a configuração.');
  }
  return estado;
}

function comLockBancoAtletas_(acao) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try { return acao(); }
  finally { lock.releaseLock(); }
}

function gravarEstadoBancoAtletas_(chave, estado) {
  PropertiesService.getScriptProperties().setProperty(chave, JSON.stringify(estado));
}

function statusBancoAtletas_(estado, agenda) {
  const agora = Date.now();
  return {
    disponivel: !!estado.currentId,
    generatedAt: estado.generatedAt || '',
    emRecalculo: !!(estado.lease && estado.lease.expiresAt > agora),
    ultimaTentativaEm: estado.lastAttemptAt || '',
    ultimoErro: estado.lease && estado.lease.expiresAt <= agora
      ? 'O último recálculo não terminou dentro do prazo. A cópia anterior foi preservada; use Recalcular agora.'
      : (estado.lastError || ''),
    agendado: !!agenda.triggerId,
    responsavel: agenda.owner || ''
  };
}

function obterStatusBancoAtletas() {
  exigirBancoAtletas_();
  return statusBancoAtletas_(lerEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO), lerEstadoBancoAtletas_(BANCO_ATLETAS_AGENDA));
}

function validarSnapshotBancoAtletas_(dados) {
  const invalido = function () {
    throw new Error('Snapshot do Banco de Atletas inválido. Use Recalcular agora para gerar uma nova cópia completa.');
  };
  const objeto = function (valor) { return valor && typeof valor === 'object' && !Array.isArray(valor); };
  const contagem = function (valor) { return Number.isSafeInteger(valor) && valor >= 0; };
  if (!objeto(dados) || dados.schema !== 1 || typeof dados.generatedAt !== 'string'
      || !Number.isFinite(Date.parse(dados.generatedAt)) || !Array.isArray(dados.registros)
      || dados.total !== dados.registros.length || !objeto(dados.fontes)) invalido();
  if (new Date(dados.generatedAt).toISOString() !== dados.generatedAt) invalido();
  const f = dados.fontes;
  ['solicitacoesLidas', 'solicitacoesTotal', 'punicoesTotal', 'sumulasLidas', 'sumulasTotal',
    'elencoCampeonatos', 'elencoInscricoesAtuais', 'elencoInscricoesAnteriores'].forEach(function (campo) {
    if (!contagem(f[campo])) invalido();
  });
  ['solicitacoesPastaUrl', 'punicoesArquivoUrl', 'punicoesAtualizadoEm', 'sumulasPastaUrl'].forEach(function (campo) {
    if (typeof f[campo] !== 'string') invalido();
  });
  if (f.solicitacoesLidas > f.solicitacoesTotal || f.sumulasLidas > f.sumulasTotal) invalido();
  const chaves = new Set();
  dados.registros.forEach(function (registro) {
    if (!objeto(registro) || typeof registro.chave !== 'string' || !registro.chave
        || chaves.has(registro.chave) || typeof registro.nome !== 'string'
        || typeof registro.cpf !== 'string') invalido();
    chaves.add(registro.chave);
    ['nascimento', 'tipo', 'equipeAtual', 'competicaoAtual', 'situacaoAtual', 'situacaoCadastro',
      'situacaoDisciplina', 'situacaoElenco', 'ultimaMovimentacao', 'ultimaAcao', 'ultimaSolicitacaoSituacao',
      'ultimaSolicitacaoProtocolo', 'ultimaSumulaData'].forEach(function (campo) {
      if (typeof registro[campo] !== 'string') invalido();
    });
    ['totalMovimentacoes', 'pendenciasCadastro', 'aguardandoCadastro', 'falhasCadastro', 'totalPunicoes',
      'punicoesACumprir', 'punicoesPendentes', 'totalSumulas'].forEach(function (campo) {
      if (!contagem(registro[campo])) invalido();
    });
    ['vinculos', 'movimentacoes', 'punicoes', 'sumulas', 'equipesHistorico', 'competicoesHistorico',
      'equipesAtuais', 'competicoesAtuais'].forEach(function (campo) {
      if (!Array.isArray(registro[campo])) invalido();
    });
    ['vinculos', 'movimentacoes', 'punicoes', 'sumulas'].forEach(function (campo) {
      if (!registro[campo].every(objeto)) invalido();
    });
    const detalhes = {
      vinculos: ['id', 'registroId', 'situacao', 'campeonatoId', 'campeonatoNome', 'campeonatoNomeOriginal',
        'campeonatoNomeRegistrado', 'temporada', 'campeonatoStatus', 'equipeId', 'equipeNome',
        'equipeNomeOriginal', 'equipeNomeRegistrado', 'nome', 'apelido', 'posicao', 'cpf',
        'dataNascimento', 'registradoEm', 'atualizadoEm'],
      movimentacoes: ['protocolo', 'dataHora', 'situacaoSolicitacao', 'acao', 'tipo', 'equipe',
        'competicao', 'competicaoAnterior', 'arquivoUrl', 'resultadoPdfUrl', 'resultadoTxtUrl'],
      punicoes: ['nota', 'dataNota', 'competicao', 'dataJogo', 'partida', 'equipe', 'tipo',
        'artigo', 'tempo', 'decisao', 'status', 'situacao', 'sumula'],
      sumulas: ['situacao', 'protocolo', 'dataJogo', 'dataEnvio', 'confronto', 'equipe', 'tipo', 'pdfUrl', 'arquivoUrl']
    };
    Object.keys(detalhes).forEach(function (campo) {
      registro[campo].forEach(function (detalhe) {
        detalhes[campo].forEach(function (atributo) {
          if (typeof detalhe[atributo] !== 'string') invalido();
        });
      });
    });
    registro.vinculos.forEach(function (vinculo) {
      ['atual', 'ativo', 'noHistorico', 'campeonatoExcluido', 'equipeAssociada'].forEach(function (campo) {
        if (typeof vinculo[campo] !== 'boolean') invalido();
      });
    });
    ['equipesHistorico', 'competicoesHistorico', 'equipesAtuais', 'competicoesAtuais'].forEach(function (campo) {
      if (!registro[campo].every(function (valor) { return typeof valor === 'string'; })) invalido();
    });
    if (!contagem(registro.totalVinculos) || !contagem(registro.vinculosAtuais)
        || registro.totalVinculos !== registro.vinculos.length
        || registro.vinculosAtuais !== registro.vinculos.filter(function (v) { return v.atual; }).length
        || registro.totalMovimentacoes < registro.movimentacoes.length
        || registro.totalPunicoes < registro.punicoes.length || registro.totalSumulas < registro.sumulas.length) invalido();
  });
  return dados;
}

function listarAtletas() {
  exigirBancoAtletas_();
  const estado = lerEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO);
  if (!estado.currentId) {
    throw new Error('O Banco de Atletas ainda não possui snapshot. Use Recalcular agora para a primeira geração.');
  }
  return medirFaseAtletaBanco_('snapshot', function () {
    const arquivo = DriveApp.getFileById(estado.currentId);
    if (arquivo.isTrashed() || !arquivoNaPastaRaiz_(arquivo)) {
      throw new Error('Snapshot do Banco de Atletas indisponível. Use Recalcular agora.');
    }
    let dados;
    try { dados = JSON.parse(arquivo.getBlob().getDataAsString('UTF-8')); }
    catch (e) {
      throw new Error('Não foi possível ler o snapshot do Banco de Atletas. Use Recalcular agora. Detalhe: ' + e.message);
    }
    validarSnapshotBancoAtletas_(dados);
    if (dados.generatedAt !== estado.generatedAt) {
      throw new Error('Snapshot do Banco de Atletas inválido. Use Recalcular agora.');
    }
    dados.snapshotStatus = statusBancoAtletas_(estado, lerEstadoBancoAtletas_(BANCO_ATLETAS_AGENDA));
    return dados;
  });
}

function recalcularBancoAtletas() {
  exigirBancoAtletas_();
  return gerarSnapshotBancoAtletas_();
}

function gerarSnapshotBancoAtletas_() {
  const token = Utilities.getUuid();
  comLockBancoAtletas_(function () {
    const estado = lerEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO);
    const agora = Date.now();
    if (estado.lease && estado.lease.expiresAt > agora) {
      throw new Error('O Banco de Atletas já está sendo recalculado. Aguarde e use Atualizar para reler a cópia pronta.');
    }
    estado.lease = { token: token, expiresAt: agora + BANCO_ATLETAS_LEASE_MS };
    estado.lastAttemptAt = new Date(agora).toISOString();
    gravarEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO, estado);
  });
  let novoArquivo;
  try {
    // Não manter ScriptLock aqui: a reconciliação de histórico usa o mesmo lock.
    const dados = construirBancoAtletas_();
    dados.schema = 1;
    dados.generatedAt = new Date().toISOString();
    validarSnapshotBancoAtletas_(dados);
    novoArquivo = pastaRaizProjeto_().createFile(Utilities.newBlob(JSON.stringify(dados),
      'application/json', 'AEUV - Banco de Atletas - ' + token + '.json'));
    const id = novoArquivo.getId();
    // Confirma que o arquivo está completo antes de trocar o único ponteiro.
    const confirmado = validarSnapshotBancoAtletas_(JSON.parse(novoArquivo.getBlob().getDataAsString('UTF-8')));
    if (JSON.stringify(confirmado) !== JSON.stringify(dados)) throw new Error('A verificação do novo snapshot falhou.');
    const resultado = comLockBancoAtletas_(function () {
      const estado = lerEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO);
      if (!estado.lease || estado.lease.token !== token || estado.lease.expiresAt <= Date.now()) {
        throw new Error('O prazo do recálculo expirou ou outra execução assumiu a atualização. Tente novamente.');
      }
      // Publicação em uma única propriedade; jamais sobrescreve o arquivo anterior.
      const anteriorObsoleto = estado.previousId;
      estado.previousId = estado.currentId || '';
      estado.currentId = id;
      estado.generatedAt = dados.generatedAt;
      estado.lastError = '';
      delete estado.lease;
      gravarEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO, estado);
      return { generatedAt: dados.generatedAt, anteriorObsoleto: anteriorObsoleto || '' };
    });
    if (resultado.anteriorObsoleto) limparVersaoBancoAtletas_(resultado.anteriorObsoleto);
    return { generatedAt: resultado.generatedAt };
  } catch (erro) {
    // A limpeza de estado não substitui a exceção original nem apaga leases alheios.
    try {
      comLockBancoAtletas_(function () {
        const estado = lerEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO);
        if (estado.lease && estado.lease.token === token) {
          delete estado.lease;
          estado.lastError = 'O último recálculo falhou. A cópia anterior foi preservada; tente Recalcular agora.';
          gravarEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO, estado);
        }
      });
    } catch (falhaEstado) {
      console.log('Banco de Atletas: não foi possível registrar o estado da falha.');
    }
    if (novoArquivo) {
      try { limparVersaoBancoAtletas_(novoArquivo.getId()); }
      catch (falhaLimpeza) { console.log('Banco de Atletas: arquivo não publicado aguardando limpeza administrativa.'); }
    }
    throw erro;
  }
}

function limparVersaoBancoAtletas_(id) {
  // Apenas IDs desta rotina; nunca enumera ou remove outros arquivos da pasta.
  // A publicação já ocorreu: falha de limpeza não transforma sucesso em falha.
  try {
    comLockBancoAtletas_(function () {
      const estado = lerEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO);
      if (id === estado.currentId || id === estado.previousId) return;
      const arquivo = DriveApp.getFileById(id);
      if (arquivoNaPastaRaiz_(arquivo)) arquivo.setTrashed(true);
    });
  } catch (e) {
    console.log('Banco de Atletas: uma versão obsoleta não pôde ser removida; cópias publicadas preservadas.');
  }
}

function exigirDonoAgendaBancoAtletas_(sessao, agenda) {
  const efetivo = normalizarEmail_(Session.getEffectiveUser().getEmail());
  if (!efetivo || efetivo !== sessao.email || (agenda.owner && agenda.owner !== efetivo)) {
    throw new Error('O agendamento pertence a outra conta. Somente o administrador responsável pode configurar ou desativar seus próprios gatilhos.');
  }
  return efetivo;
}

function validarGatilhoAgendado_(sessao, agenda, handler, evento, mensagemErro) {
  exigirDonoAgendaBancoAtletas_(sessao, agenda);
  const uid = evento && evento.triggerUid != null ? String(evento.triggerUid) : '';
  const encontrado = !!agenda.triggerId && !!uid && ScriptApp.getProjectTriggers().some(function (trigger) {
    return String(trigger.getUniqueId()) === uid
      && trigger.getHandlerFunction() === handler
      && trigger.getEventType() === ScriptApp.EventType.CLOCK;
  });
  if (!encontrado) throw new Error(mensagemErro);
}

function configurarAgendamentoBancoAtletas() {
  const sessao = exigirAdministracao_();
  if (CONFIG.solicitacoes.snapshotPastaId || CONFIG.solicitacoes.snapshotOwnerEmail) {
    exigirDonoSnapshotSolicitacoes_(sessao);
  }
  if (CONFIG.sumulas && (CONFIG.sumulas.snapshotPastaId || CONFIG.sumulas.snapshotOwnerEmail)) {
    exigirDonoSnapshotSumulas_(sessao);
  }
  return comLockBancoAtletas_(function () {
    const agenda = lerEstadoBancoAtletas_(BANCO_ATLETAS_AGENDA);
    const owner = exigirDonoAgendaBancoAtletas_(sessao, agenda);
    // getProjectTriggers só mostra gatilhos do usuário atual, nunca de outros donos.
    const proprios = ScriptApp.getProjectTriggers().filter(function (trigger) {
      return trigger.getHandlerFunction() === BANCO_ATLETAS_HANDLER && trigger.getEventType() === ScriptApp.EventType.CLOCK;
    });
    const trigger = proprios.find(function (item) { return String(item.getUniqueId()) === agenda.triggerId; })
      || proprios[0]
      || ScriptApp.newTrigger(BANCO_ATLETAS_HANDLER).timeBased().everyMinutes(15).create();
    gravarEstadoBancoAtletas_(BANCO_ATLETAS_AGENDA, {
      owner: owner, triggerId: String(trigger.getUniqueId()), installedAt: new Date().toISOString()
    });
    proprios.forEach(function (item) {
      if (item.getUniqueId() !== trigger.getUniqueId()) ScriptApp.deleteTrigger(item);
    });
    return statusBancoAtletas_(lerEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO), lerEstadoBancoAtletas_(BANCO_ATLETAS_AGENDA));
  });
}

function desativarAgendamentoBancoAtletas() {
  const sessao = exigirAdministracao_();
  return comLockBancoAtletas_(function () {
    const agenda = lerEstadoBancoAtletas_(BANCO_ATLETAS_AGENDA);
    exigirDonoAgendaBancoAtletas_(sessao, agenda);
    ScriptApp.getProjectTriggers().filter(function (trigger) {
      return trigger.getHandlerFunction() === BANCO_ATLETAS_HANDLER && trigger.getEventType() === ScriptApp.EventType.CLOCK;
    }).forEach(function (trigger) { ScriptApp.deleteTrigger(trigger); });
    PropertiesService.getScriptProperties().deleteProperty(BANCO_ATLETAS_AGENDA);
    return statusBancoAtletas_(lerEstadoBancoAtletas_(BANCO_ATLETAS_ESTADO), {});
  });
}

function atualizarPreCargasCompartilhadas_() {
  const resultados = {};
  const falhas = [];
  try {
    resultados.bancoAtletas = gerarSnapshotBancoAtletas_();
  } catch (erroBanco) {
    falhas.push(erroBanco);
  }
  try {
    resultados.solicitacoes = gerarSnapshotSolicitacoesProcessadas_({ permitirNaoConfigurado: true });
  } catch (erroSolicitacoes) {
    falhas.push(erroSolicitacoes);
  }
  if (CONFIG.sumulas && CONFIG.sumulas.snapshotPastaId && CONFIG.sumulas.snapshotOwnerEmail) {
    try {
      resultados.sumulas = gerarSnapshotSumulasAnalisadas_();
    } catch (erroSumulas) {
      falhas.push(erroSumulas);
    }
  }
  if (falhas.length) {
    // Preserva o objeto da primeira falha para compatibilidade das Execucoes,
    // mas substitui qualquer mensagem externa por um resumo sem dados.
    const agregado = falhas[0] && typeof falhas[0] === 'object'
      ? falhas[0] : new Error('Falha nas pré-cargas compartilhadas.');
    agregado.message = 'Pré-cargas compartilhadas: ' + falhas.length
      + ' build(s) falharam; os demais foram tentados e as cópias anteriores foram preservadas.';
    throw agregado;
  }
  return resultados;
}

function atualizarBancoAtletasAgendado(evento) {
  const sessao = exigirAdministracao_();
  const agenda = lerEstadoBancoAtletas_(BANCO_ATLETAS_AGENDA);
  validarGatilhoAgendado_(sessao, agenda, BANCO_ATLETAS_HANDLER, evento,
    'Gatilho compartilhado do Banco de Atletas e Solicitações não configurado para esta conta.');
  return atualizarPreCargasCompartilhadas_();
}

function construirBancoAtletas_() {
  exigirBancoAtletas_();

  const elenco = medirFaseAtletaBanco_('elenco', vinculosAtletasElenco_);
  const dadosSolicitacoes = medirFaseAtletaBanco_('solicitacoes', function () {
    bancoAtletasLendoSolicitacoes_ = true;
    try {
      return lerSolicitacoes_(true);
    } finally {
      bancoAtletasLendoSolicitacoes_ = false;
    }
  });
  const dadosPunicoes = medirFaseAtletaBanco_('punicoes', listarPunicoes);
  const dadosSumulas = medirFaseAtletaBanco_('sumulas', function () { return lerSumulas_(true); });
  return medirFaseAtletaBanco_('consolidacao', function () {
    return consolidarAtletasBanco_(elenco, dadosSolicitacoes, dadosPunicoes, dadosSumulas);
  });
}

function consolidarAtletasBanco_(elenco, dadosSolicitacoes, dadosPunicoes, dadosSumulas) {
  const mapa = {};
  const lista = [];
  const indiceNome = {};

  // Resolve qual atleta usar para uma chave: se a chave for NOME: e já existir
  // um único candidato no indiceNome (ex: atleta com CPF de outra fonte),
  // retorna esse candidato e registra o alias no mapa para lookups futuros.
  function resolverOuCriarAtleta_(chave, dadosCriacao) {
    let atleta = mapa[chave];
    if (atleta) return atleta;

    // Para chaves NOME: (sem CPF), tenta encontrar no indiceNome antes de criar.
    if (chave.indexOf('NOME:') === 0) {
      // A chave pode ter nascimento: 'NOME:NOME|nascimento' — extrai só o nome.
      const nomeNorm = chave.slice(5).split('|')[0];
      const candidatos = indiceNome[nomeNorm] || [];
      if (candidatos.length === 1) {
        atleta = candidatos[0];
        mapa[chave] = atleta; // alias para lookups futuros
        return atleta;
      }
    }

    // Cria novo atleta.
    atleta = criarAtletaConsolidado_(chave, dadosCriacao);
    mapa[chave] = atleta;
    lista.push(atleta);
    registrarIndiceNomeAtleta_(indiceNome, atleta);
    return atleta;
  }

  (dadosSolicitacoes.registros || []).forEach(function (solicitacao) {
    (solicitacao.pessoas || []).forEach(function (pessoa) {
      const chave = chaveAtletaSolicitacao_(pessoa);

      if (!chave) {
        return;
      }

      const atleta = resolverOuCriarAtleta_(chave, {
        nome: pessoa.nome,
        cpf: pessoa.cpf,
        nascimento: pessoa.nascimento,
        tipo: pessoa.tipo,
        equipe: solicitacao.equipe,
        competicao: solicitacao.competicao
      });

      atualizarBaseAtleta_(atleta, {
        nome: pessoa.nome,
        cpf: pessoa.cpf,
        nascimento: pessoa.nascimento,
        tipo: pessoa.tipo,
        equipe: solicitacao.equipe,
        competicao: solicitacao.competicao
      }, {
        // 'ordem' é o carimbo epoch (ms) do envio do formulário: data real e
        // confiável. Fonte oficial (inscrição/portabilidade) desempata em cima.
        recencia: Number(solicitacao.ordem || 0),
        prioridadeFonte: PRIORIDADE_NOME_SOLICITACAO
      });

      adicionarEquipeAoAtleta_(atleta, solicitacao.equipe);
      adicionarCompeticaoAoAtleta_(atleta, solicitacao.competicao);
      atleta.movimentacoes.push({
        ordem: Number(solicitacao.ordem || 0),
        protocolo: solicitacao.protocolo || '',
        dataHora: solicitacao.dataHora || '',
        situacaoSolicitacao: solicitacao.situacao || '',
        acao: pessoa.acao || '',
        tipo: pessoa.tipo || '',
        equipe: solicitacao.equipe || '',
        competicao: solicitacao.competicao || '',
        competicaoAnterior: pessoa.competicaoAnterior || '',
        responsavel: solicitacao.responsavel || '',
        arquivoUrl: solicitacao.arquivoUrl || '',
        resultadoPdfUrl: solicitacao.resultadoPdfUrl || '',
        resultadoTxtUrl: solicitacao.resultadoTxtUrl || ''
      });
    });
  });

  // Roster links come before name-based sources so punishments/súmulas can attach to them.
  elenco.grupos.forEach(function (grupo) {
    const primeiroVinculo = grupo.vinculos[0];
    const existiaNoMapa = Boolean(mapa[grupo.chave]);

    const atleta = resolverOuCriarAtleta_(grupo.chave, {
      nome: primeiroVinculo.nome,
      cpf: primeiroVinculo.cpf,
      nascimento: dataIsoParaBrAtleta_(primeiroVinculo.dataNascimento),
      tipo: 'Atleta'
    });

    // criado=true somente quando o atleta foi criado agora (não existia por nenhuma chave).
    const criado = !existiaNoMapa && mapa[grupo.chave] === atleta && atleta.vinculos.length === 0;

    grupo.vinculos.forEach(function (vinculo) {
      atualizarBaseAtleta_(atleta, {
        nome: criado ? '' : vinculo.nome,
        cpf: vinculo.cpf,
        nascimento: dataIsoParaBrAtleta_(vinculo.dataNascimento),
        tipo: 'Atleta'
      }, {
        // Data de entrada no histórico (não necessariamente a inscrição real):
        // usa a mais recente entre atualizadoEm e registradoEm. Prioridade de
        // fonte menor que a solicitação, pois esta data é menos confiável.
        recencia: recenciaIso_(vinculo.atualizadoEm) || recenciaIso_(vinculo.registradoEm),
        prioridadeFonte: PRIORIDADE_NOME_ELENCO
      });
      adicionarEquipeAoAtleta_(atleta, vinculo.equipeNome);
      adicionarCompeticaoAoAtleta_(atleta, vinculo.campeonatoNome);
      atleta.vinculos.push(vinculo);
    });

    registrarIndiceNomeAtleta_(indiceNome, atleta);
  });

  (dadosPunicoes.registros || []).forEach(function (registro) {
    let atleta = localizarAtletaPorNomeEquipe_(indiceNome, registro.punido, registro.equipe);

    if (!atleta) {
      const chaveAvulsa = chaveAtletaAvulso_(registro.punido, registro.equipe);

      if (!chaveAvulsa) {
        return;
      }

      atleta = mapa[chaveAvulsa];

      if (!atleta) {
        atleta = criarAtletaConsolidado_(chaveAvulsa, {
          nome: registro.punido,
          tipo: registro.tipo,
          equipe: registro.equipe,
          competicao: registro.competicao
        });
        mapa[chaveAvulsa] = atleta;
        lista.push(atleta);
        registrarIndiceNomeAtleta_(indiceNome, atleta);
      }
    }

    atualizarBaseAtleta_(atleta, {
      nome: registro.punido,
      tipo: registro.tipo,
      equipe: registro.equipe,
      competicao: registro.competicao
    }, {
      // Punições não têm data de cadastro do atleta; só definem o nome quando
      // nenhuma fonte com data o definiu ainda (prioridade mínima).
      recencia: 0,
      prioridadeFonte: PRIORIDADE_NOME_PUNICAO
    });

    adicionarEquipeAoAtleta_(atleta, registro.equipe);
    adicionarCompeticaoAoAtleta_(atleta, registro.competicao);
    atleta.punicoes.push({
      nota: registro.nota || '',
      dataNota: registro.dataNota || '',
      competicao: registro.competicao || '',
      dataJogo: registro.dataJogo || '',
      partida: registro.partida || '',
      equipe: registro.equipe || '',
      tipo: registro.tipo || '',
      camisa: registro.camisa || '',
      artigo: registro.artigo || '',
      partidas: registro.partidas || '',
      tempo: registro.tempo || '',
      decisao: registro.decisao || '',
      status: registro.status || '',
      situacao: registro.situacao || '',
      sumula: registro.sumula || '',
      aprovada: Boolean(registro.aprovada)
    });
  });

  (dadosSumulas.registros || []).forEach(function (registro) {
    (registro.envolvidos || []).forEach(function (envolvido) {
      let atleta = localizarAtletaPorNomeEquipe_(indiceNome, envolvido.nome, envolvido.equipe);

      if (!atleta) {
        const chaveAvulsa = chaveAtletaAvulso_(envolvido.nome, envolvido.equipe);

        if (!chaveAvulsa) {
          return;
        }

        atleta = mapa[chaveAvulsa];

        if (!atleta) {
          atleta = criarAtletaConsolidado_(chaveAvulsa, {
            nome: envolvido.nome,
            tipo: envolvido.tipo,
            equipe: envolvido.equipe
          });
          mapa[chaveAvulsa] = atleta;
          lista.push(atleta);
          registrarIndiceNomeAtleta_(indiceNome, atleta);
        }
      }

      atualizarBaseAtleta_(atleta, {
        nome: envolvido.nome,
        tipo: envolvido.tipo,
        equipe: envolvido.equipe
      }, {
        // Súmulas também não têm data de cadastro; prioridade mínima.
        recencia: 0,
        prioridadeFonte: PRIORIDADE_NOME_SUMULA
      });

      adicionarEquipeAoAtleta_(atleta, envolvido.equipe);
      atleta.sumulas.push({
        ordem: Number(registro.ordem || 0),
        situacao: registro.situacao || '',
        protocolo: registro.protocolo || '',
        dataJogo: registro.dataJogo || '',
        dataEnvio: registro.dataEnvio || '',
        confronto: registro.confronto || '',
        equipe: envolvido.equipe || '',
        tipo: envolvido.tipo || '',
        camisa: envolvido.camisa || '',
        pdfUrl: registro.pdfUrl || '',
        arquivoUrl: registro.arquivoUrl || ''
      });
    });
  });

  const registros = lista.map(function (atleta) {
    atleta.movimentacoes.sort(function (a, b) {
      return Number(b.ordem || 0) - Number(a.ordem || 0);
    });

    atleta.punicoes.sort(function (a, b) {
      const ordemB = ordemDataBr_(b.dataNota) || ordemDataBr_(b.dataJogo);
      const ordemA = ordemDataBr_(a.dataNota) || ordemDataBr_(a.dataJogo);

      return ordemB - ordemA;
    });

    atleta.sumulas.sort(function (a, b) {
      return Number(b.ordem || 0) - Number(a.ordem || 0);
    });

    const ultimaMovimentacao = atleta.movimentacoes[0] || null;
    const ultimaProcessada = atleta.movimentacoes.filter(function (item) {
      return item.situacaoSolicitacao === 'Processada';
    })[0] || null;

    atleta.aguardandoCadastro = atleta.movimentacoes.filter(function (item) {
      return item.situacaoSolicitacao === 'Aguardando';
    }).length;
    atleta.falhasCadastro = atleta.movimentacoes.filter(function (item) {
      return item.situacaoSolicitacao === 'Falha';
    }).length;
    atleta.pendenciasCadastro = atleta.aguardandoCadastro + atleta.falhasCadastro;
    atleta.totalMovimentacoes = atleta.movimentacoes.length;
    atleta.totalPunicoes = atleta.punicoes.length;
    // Só punições APROVADAS pela diretoria contam no histórico disciplinar.
    // Punições não aprovadas aparecem na lista, mas não marcam o atleta como suspenso.
    atleta.punicoesACumprir = atleta.punicoes.filter(function (item) {
      return item.aprovada && String(item.situacao || '').indexOf('A CUMPRIR') === 0;
    }).length;
    atleta.punicoesPendentes = atleta.punicoes.filter(function (item) {
      return item.aprovada && item.status !== 'DEFINIDA';
    }).length;
    atleta.totalSumulas = atleta.sumulas.length;
    atleta.ultimaMovimentacao = ultimaMovimentacao ? ultimaMovimentacao.dataHora : '';
    atleta.ultimaAcao = ultimaMovimentacao ? ultimaMovimentacao.acao : '';
    atleta.ultimaSolicitacaoSituacao = ultimaMovimentacao ? ultimaMovimentacao.situacaoSolicitacao : '';
    atleta.ultimaSolicitacaoProtocolo = ultimaMovimentacao ? ultimaMovimentacao.protocolo : '';
    atleta.ultimaSumulaData = atleta.sumulas.length ? (atleta.sumulas[0].dataJogo || atleta.sumulas[0].dataEnvio) : '';
    atleta.situacaoCadastro = situacaoCadastroAtleta_(ultimaMovimentacao, ultimaProcessada);
    atleta.situacaoDisciplina = situacaoDisciplinaAtleta_(atleta);
    atleta.situacaoAtual = situacaoAtualAtleta_(atleta, ultimaMovimentacao, ultimaProcessada);

    const vinculosAtuais = atleta.vinculos.filter(function (vinculo) { return vinculo.atual; });
    const vinculosAtivos = vinculosAtuais.filter(function (vinculo) { return vinculo.ativo; });

    atleta.situacaoElenco = !atleta.vinculos.length ? 'Sem vínculo no elenco'
      : (vinculosAtivos.length ? 'Inscrito' : (vinculosAtuais.length ? 'Inscrito (inativo)' : 'Somente histórico'));

    // Legacy-only signals keep their meaning; roster data only replaces "no information".
    if (atleta.situacaoAtual === 'Sem inscrição processada' && atleta.vinculos.length) {
      atleta.situacaoAtual = vinculosAtuais.length ? 'Inscrito no elenco' : 'Fora dos elencos atuais';
    }

    if (ultimaProcessada) {
      atleta.equipeAtual = ultimaProcessada.equipe || atleta.equipeAtual;
      atleta.competicaoAtual = ultimaProcessada.competicao || atleta.competicaoAtual;
    } else if (vinculosAtuais.length) {
      const referencia = vinculosAtivos[0] || vinculosAtuais[0];
      atleta.equipeAtual = referencia.equipeNome || atleta.equipeAtual;
      atleta.competicaoAtual = referencia.campeonatoNome || atleta.competicaoAtual;
    }

    const equipesAtuais = [];
    const competicoesAtuais = [];

    vinculosAtuais.forEach(function (vinculo) {
      adicionarValorUnico_(equipesAtuais, vinculo.equipeNome);
      adicionarValorUnico_(competicoesAtuais, vinculo.campeonatoNome);
    });

    return {
      chave: atleta.chave,
      nome: atleta.nome,
      cpf: atleta.cpf,
      nascimento: atleta.nascimento,
      tipo: atleta.tipo,
      equipeAtual: atleta.equipeAtual,
      competicaoAtual: atleta.competicaoAtual,
      situacaoAtual: atleta.situacaoAtual,
      situacaoCadastro: atleta.situacaoCadastro,
      situacaoDisciplina: atleta.situacaoDisciplina,
      totalMovimentacoes: atleta.totalMovimentacoes,
      pendenciasCadastro: atleta.pendenciasCadastro,
      aguardandoCadastro: atleta.aguardandoCadastro,
      falhasCadastro: atleta.falhasCadastro,
      totalPunicoes: atleta.totalPunicoes,
      punicoesACumprir: atleta.punicoesACumprir,
      punicoesPendentes: atleta.punicoesPendentes,
      totalSumulas: atleta.totalSumulas,
      ultimaMovimentacao: atleta.ultimaMovimentacao,
      ultimaAcao: atleta.ultimaAcao,
      ultimaSolicitacaoSituacao: atleta.ultimaSolicitacaoSituacao,
      ultimaSolicitacaoProtocolo: atleta.ultimaSolicitacaoProtocolo,
      ultimaSumulaData: atleta.ultimaSumulaData,
      equipesHistorico: atleta.equipesHistorico.slice(),
      competicoesHistorico: atleta.competicoesHistorico.slice(),
      movimentacoes: atleta.movimentacoes.slice(0, 12),
      punicoes: atleta.punicoes.slice(0, 8),
      sumulas: atleta.sumulas.slice(0, 8),
      situacaoElenco: atleta.situacaoElenco,
      equipesAtuais: equipesAtuais,
      competicoesAtuais: competicoesAtuais,
      totalVinculos: atleta.vinculos.length,
      vinculosAtuais: vinculosAtuais.length,
      vinculos: atleta.vinculos.slice()
    };
  }).sort(function (a, b) {
    const ordem = prioridadeSituacaoAtleta_(a.situacaoAtual) - prioridadeSituacaoAtleta_(b.situacaoAtual);

    if (ordem !== 0) {
      return ordem;
    }

    return String(a.nome || '').localeCompare(String(b.nome || ''));
  });

  return {
    registros: registros,
    total: registros.length,
    fontes: {
      solicitacoesLidas: (dadosSolicitacoes.registros || []).length,
      solicitacoesTotal: Number(dadosSolicitacoes.total || 0),
      solicitacoesPastaUrl: dadosSolicitacoes.pastaUrl || '',
      punicoesTotal: (dadosPunicoes.registros || []).length,
      punicoesArquivoUrl: dadosPunicoes.arquivoUrl || '',
      punicoesAtualizadoEm: dadosPunicoes.atualizadoEm || '',
      sumulasLidas: (dadosSumulas.registros || []).length,
      sumulasTotal: Number(dadosSumulas.total || 0),
      sumulasPastaUrl: dadosSumulas.pastaUrl || '',
      elencoCampeonatos: elenco.campeonatos,
      elencoInscricoesAtuais: elenco.atuais,
      elencoInscricoesAnteriores: elenco.anteriores
    }
  };
}

/**
 * Athlete enrollments from every championship roster, current and historical.
 * Reconciles the permanent history under the script lock (same path as imports),
 * then releases it before the legacy Drive sources are read. Commission members
 * are not athletes and stay out. Photos/RG never leave the server.
 */
function vinculosAtletasElenco_() {
  const lock = LockService.getScriptLock();
  const cache = {};
  // Apenas listas desta reconciliação; não representa contexto autorizado nem reutiliza handles.
  const recursos = {};
  let historico;
  let campeonatos;
  let equipes;

  lock.waitLock(30000);

  try {
    historico = prepararHistoricoElenco_(cache, recursos);
    campeonatos = recursos.campeonatos;
    equipes = recursos.equipes;
  } finally {
    lock.releaseLock();
  }

  const associadas = obterEquipes_().map(chaveEquipe_);
  const campeonatoPorId = {};
  const equipePorId = {};
  const participacaoPorPar = {};
  const cobertos = {};
  const grupos = {};
  const ordem = [];
  // Índice secundário: nome normalizado → chave CPF: já existente no mapa.
  // Permite que vínculos sem CPF se juntem a um grupo CPF: quando o nome bate exatamente.
  const nomeParaCpfChave = {};
  let atuais = 0;
  let anteriores = 0;

  campeonatos.forEach(function (item) { campeonatoPorId[item.id] = item; });
  equipes.forEach(function (item) { equipePorId[item.id] = item; });
  historico.participacoes.forEach(function (item) {
    participacaoPorPar[item.equipeId + '|' + item.campeonatoId] = item;
  });

  function adicionar(vinculo) {
    // 1. CPF válido → chave primária CPF:xxx. Também registra o nome no índice secundário
    //    para que vínculos sem CPF (ex: portabilidade) se agreguem a este grupo.
    //    Se já existia um grupo NOME: com este nome, migra todos os seus vínculos para CPF:.
    // 2. Sem CPF mas com nome → verifica se o nome normalizado já existe num grupo CPF:;
    //    se sim, usa essa chave (mesma pessoa cadastrada com CPF em outro vínculo).
    //    Se não, cria/usa chave NOME: para agregar sem-CPF de mesmo nome entre si.
    // 3. Sem CPF e sem nome → chave REGISTRO: isolada (não há base para agrupar).
    let chave;
    const nomeNorm = chaveNomePessoa_(vinculo.nome);

    if (cpfValido_(vinculo.cpf)) {
      chave = 'CPF:' + vinculo.cpf;

      // Registra o nome no índice secundário.
      if (nomeNorm && !nomeParaCpfChave[nomeNorm]) {
        nomeParaCpfChave[nomeNorm] = chave;
      }

      // Se já existe um grupo NOME: para este nome (sem-CPF chegou primeiro),
      // migra todos os seus vínculos para o grupo CPF: e descarta o grupo NOME:.
      const chaveNome = nomeNorm ? 'NOME:' + nomeNorm : null;
      if (chaveNome && grupos[chaveNome]) {
        if (!grupos[chave]) {
          grupos[chave] = { chave: chave, vinculos: [] };
          ordem.push(chave);
        }
        grupos[chaveNome].vinculos.forEach(function (v) { grupos[chave].vinculos.push(v); });
        delete grupos[chaveNome];
        const idx = ordem.indexOf(chaveNome);
        if (idx !== -1) ordem.splice(idx, 1);
      }
    } else if (nomeNorm) {
      // Prefere o grupo CPF: existente (mesmo atleta que já foi cadastrado com CPF).
      chave = nomeParaCpfChave[nomeNorm] || 'NOME:' + nomeNorm;
    } else {
      chave = 'REGISTRO:' + vinculo.campeonatoId + ':' + (vinculo.registroId || vinculo.id);
    }

    if (!grupos[chave]) {
      grupos[chave] = { chave: chave, vinculos: [] };
      ordem.push(chave);
    }

    grupos[chave].vinculos.push(vinculo);

    if (vinculo.atual) atuais++;
    else anteriores++;
  }

  historico.inscricoes.forEach(function (item) {
    if (item.tipo !== 'atletas') return;

    const campeonato = campeonatoPorId[item.campeonatoId] || null;
    const atual = Boolean(item.presente && campeonato);

    if (atual) cobertos[item.campeonatoId + '|' + item.registroId] = true;

    adicionar(montarVinculoAtleta_({
      id: item.id,
      registroId: item.registroId,
      campeonatoId: item.campeonatoId,
      campeonato: campeonato,
      participacao: participacaoPorPar[item.equipeId + '|' + item.campeonatoId] || null,
      equipeId: item.equipeId,
      equipe: equipePorId[item.equipeId] || null,
      associadas: associadas,
      cpf: item.cpf,
      dados: item.dados || {},
      atual: atual,
      registradoEm: item.inscritoEm,
      atualizadoEm: item.atualizadoEm,
      sequencia: item.sequencia,
      noHistorico: true
    }));
  });

  // Rows the history cannot attach to a team (blank team) are still real roster rows.
  campeonatos.forEach(function (campeonato) {
    ((cache[campeonato.id] || {}).atletas || []).forEach(function (pessoa) {
      if (cobertos[campeonato.id + '|' + pessoa.id]) return;

      adicionar(montarVinculoAtleta_({
        id: 'elenco:' + campeonato.id + ':' + pessoa.id,
        registroId: pessoa.id,
        campeonatoId: campeonato.id,
        campeonato: campeonato,
        participacao: null,
        equipeId: '',
        equipe: null,
        associadas: associadas,
        cpf: pessoa.cpf,
        dados: pessoa,
        atual: true,
        registradoEm: '',
        atualizadoEm: '',
        sequencia: 0,
        noHistorico: false
      }));
    });
  });

  return {
    campeonatos: campeonatos.length,
    atuais: atuais,
    anteriores: anteriores,
    grupos: ordem.map(function (chave) {
      grupos[chave].vinculos.sort(compararVinculosAtleta_);
      return grupos[chave];
    })
  };
}

function montarVinculoAtleta_(origem) {
  const dados = origem.dados || {};
  const campeonato = origem.campeonato;
  const participacao = origem.participacao;
  const equipe = origem.equipe;
  const nomeRegistrado = participacao ? String(participacao.equipeNome || '') : String(dados.timeVinculado || '');
  const equipeNome = equipe ? String(equipe.nome || '') : nomeRegistrado;
  const equipeNomeOriginal = participacao ? String(participacao.equipeNomeOriginal || '') : '';
  const campeonatoNomeRegistrado = participacao ? String(participacao.campeonatoNome || '') : '';
  const campeonatoNomeOriginal = participacao ? String(participacao.campeonatoNomeOriginal || '') : '';
  const campeonatoNome = campeonato ? campeonato.nome : (campeonatoNomeRegistrado || campeonatoNomeOriginal);
  const ativo = dados.ativo !== false;
  const diferente = function (a, b) { return Boolean(a) && chaveEquipe_(a) !== chaveEquipe_(b); };
  let situacao = 'Vínculo anterior';

  if (origem.atual) situacao = ativo ? 'Inscrição atual' : 'Inscrição atual (inativo)';
  else if (!campeonato) situacao = 'Competição excluída';

  return {
    id: String(origem.id || ''),
    registroId: String(origem.registroId || ''),
    atual: Boolean(origem.atual),
    ativo: ativo,
    situacao: situacao,
    noHistorico: Boolean(origem.noHistorico),
    campeonatoId: String(origem.campeonatoId || ''),
    campeonatoNome: campeonatoNome,
    campeonatoNomeOriginal: diferente(campeonatoNomeOriginal, campeonatoNome) ? campeonatoNomeOriginal : '',
    campeonatoNomeRegistrado: diferente(campeonatoNomeRegistrado, campeonatoNome) ? campeonatoNomeRegistrado : '',
    temporada: campeonato ? String(campeonato.temporada || '') : '',
    campeonatoStatus: campeonato ? String(campeonato.status || '') : 'excluido',
    campeonatoExcluido: !campeonato,
    equipeId: String(origem.equipeId || ''),
    equipeNome: equipeNome,
    equipeNomeOriginal: diferente(equipeNomeOriginal, equipeNome) ? equipeNomeOriginal : '',
    equipeNomeRegistrado: diferente(nomeRegistrado, equipeNome) ? nomeRegistrado : '',
    equipeAssociada: Boolean(equipe && origem.associadas.indexOf(chaveEquipe_(equipe.nome)) !== -1),
    nome: limparCampo_(dados.nome || '', 150),
    apelido: limparCampo_(dados.apelido || '', 50),
    numero: dados.numero === undefined || dados.numero === null ? '' : dados.numero,
    posicao: limparCampo_(dados.posicao || '', 40),
    cpf: somenteDigitos_(origem.cpf || dados.cpf || ''),
    dataNascimento: limparCampo_(dados.dataNascimento || '', 20),
    registradoEm: String(origem.registradoEm || ''),
    atualizadoEm: String(origem.atualizadoEm || ''),
    sequencia: Number(origem.sequencia || 0)
  };
}

// Most recent first: rows outside the history are current, so they lead.
function compararVinculosAtleta_(a, b) {
  const dataA = a.noHistorico ? a.registradoEm : '\uffff';
  const dataB = b.noHistorico ? b.registradoEm : '\uffff';

  if (dataA !== dataB) return dataA < dataB ? 1 : -1;
  if (a.sequencia !== b.sequencia) return b.sequencia - a.sequencia;
  if (a.atual !== b.atual) return a.atual ? -1 : 1;

  return String(a.campeonatoNome).localeCompare(String(b.campeonatoNome));
}

function dataIsoParaBrAtleta_(valor) {
  const partes = String(valor || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);

  return partes ? partes[3] + '/' + partes[2] + '/' + partes[1] : limparCampo_(valor || '', 20);
}

function criarAtletaConsolidado_(chave, dados) {
  const atleta = {
    chave: chave,
    nome: limparCampo_(dados.nome || 'Atleta não identificado', 150) || 'Atleta não identificado',
    cpf: somenteDigitos_(dados.cpf),
    nascimento: limparCampo_(dados.nascimento || '', 20),
    tipo: limparCampo_(dados.tipo || '', 40),
    equipeAtual: limparCampo_(dados.equipe || '', 120),
    competicaoAtual: limparCampo_(dados.competicao || '', 120),
    situacaoAtual: '',
    situacaoCadastro: '',
    situacaoDisciplina: '',
    totalMovimentacoes: 0,
    pendenciasCadastro: 0,
    aguardandoCadastro: 0,
    falhasCadastro: 0,
    totalPunicoes: 0,
    punicoesACumprir: 0,
    punicoesPendentes: 0,
    totalSumulas: 0,
    ultimaMovimentacao: '',
    ultimaAcao: '',
    ultimaSolicitacaoSituacao: '',
    ultimaSolicitacaoProtocolo: '',
    ultimaSumulaData: '',
    equipesHistorico: [],
    competicoesHistorico: [],
    movimentacoes: [],
    punicoes: [],
    sumulas: [],
    vinculos: [],
    _equipes: {}
  };

  adicionarEquipeAoAtleta_(atleta, dados.equipe);
  adicionarCompeticaoAoAtleta_(atleta, dados.competicao);

  return atleta;
}

function atualizarBaseAtleta_(atleta, dados, procedencia) {
  const nome = limparCampo_(dados.nome || '', 150);
  const cpf = somenteDigitos_(dados.cpf);
  const nascimento = limparCampo_(dados.nascimento || '', 20);
  const tipo = limparCampo_(dados.tipo || '', 40);
  const equipe = limparCampo_(dados.equipe || '', 120);
  const competicao = limparCampo_(dados.competicao || '', 120);

  // O nome correto é o do registro MAIS RECENTE, de qualquer fonte (inscrição,
  // portabilidade ou cadastro via campeonato). Cada chamada informa uma recência
  // comparável (epoch em ms) e uma prioridade de fonte para desempate — assim um
  // rótulo/registro de teste no histórico de elenco não prevalece sobre o nome
  // oficial, e vice-versa, sempre ganhando o mais recente.
  // procedencia (opcional): { recencia: <ms>, prioridadeFonte: <n> }
  if (nome) {
    const atualRecencia = Number(atleta._nomeRecencia || 0);
    const atualPrioridade = Number(atleta._nomePrioridade || 0);
    const novaRecencia = Number(procedencia && procedencia.recencia || 0);
    const novaPrioridade = Number(procedencia && procedencia.prioridadeFonte || 0);

    let substituir;
    if (atleta.nome === 'Atleta não identificado' || !atleta._nomeDefinido) {
      substituir = true;
    } else if (novaRecencia > atualRecencia) {
      substituir = true;
    } else if (novaRecencia === atualRecencia) {
      // Mesma data (ou ambas sem data): decide pela fonte mais confiável; em
      // último caso, mantém o nome mais completo (mais longo).
      substituir = novaPrioridade > atualPrioridade
        || (novaPrioridade === atualPrioridade && atleta.nome.length < nome.length);
    } else {
      substituir = false;
    }

    if (substituir) {
      atleta.nome = nome;
      atleta._nomeDefinido = true;
      atleta._nomeRecencia = novaRecencia;
      atleta._nomePrioridade = novaPrioridade;
    }
  }

  if (!atleta.cpf && cpf.length === 11) {
    atleta.cpf = cpf;
  }

  if (!atleta.nascimento && nascimento) {
    atleta.nascimento = nascimento;
  }

  if (!atleta.tipo && tipo) {
    atleta.tipo = tipo;
  }

  if (!atleta.equipeAtual && equipe) {
    atleta.equipeAtual = equipe;
  }

  if (!atleta.competicaoAtual && competicao) {
    atleta.competicaoAtual = competicao;
  }
}

function registrarIndiceNomeAtleta_(indiceNome, atleta) {
  const chave = chaveNomePessoa_(atleta.nome);

  if (!chave) {
    return;
  }

  if (!indiceNome[chave]) {
    indiceNome[chave] = [];
  }

  if (indiceNome[chave].indexOf(atleta) === -1) {
    indiceNome[chave].push(atleta);
  }
}

function localizarAtletaPorNomeEquipe_(indiceNome, nome, equipe) {
  const candidatos = indiceNome[chaveNomePessoa_(nome)] || [];

  if (!candidatos.length) {
    return null;
  }

  const equipeChave = chaveEquipe_(equipe);

  if (!equipeChave) {
    return candidatos.length === 1 ? candidatos[0] : null;
  }

  const comEquipe = candidatos.filter(function (atleta) {
    return Boolean(atleta._equipes[equipeChave]);
  });

  if (comEquipe.length === 1) {
    return comEquipe[0];
  }

  return candidatos.length === 1 ? candidatos[0] : null;
}

function adicionarEquipeAoAtleta_(atleta, equipe) {
  const texto = limparCampo_(equipe || '', 120);

  if (!texto) {
    return;
  }

  atleta._equipes[chaveEquipe_(texto)] = true;
  adicionarValorUnico_(atleta.equipesHistorico, texto);
}

function adicionarCompeticaoAoAtleta_(atleta, competicao) {
  adicionarValorUnico_(atleta.competicoesHistorico, limparCampo_(competicao || '', 120));
}

function adicionarValorUnico_(lista, valor) {
  const texto = String(valor || '').trim();

  if (texto && lista.indexOf(texto) === -1) {
    lista.push(texto);
  }
}

function chaveAtletaSolicitacao_(pessoa) {
  const cpf = somenteDigitos_(pessoa && pessoa.cpf);

  if (cpf.length === 11) {
    return 'CPF:' + cpf;
  }

  const nome = chaveNomePessoa_(pessoa && pessoa.nome);
  const nascimento = limparCampo_(pessoa && pessoa.nascimento || '', 20);

  return nome ? 'NOME:' + nome + '|' + nascimento : '';
}

function chaveAtletaAvulso_(nome, equipe) {
  const chaveNome = chaveNomePessoa_(nome);

  if (!chaveNome) {
    return '';
  }

  return 'AVULSO:' + chaveNome + '|' + chaveEquipe_(equipe || '');
}

function chaveNomePessoa_(nome) {
  return String(nome || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();
}

function ordemDataBr_(valor) {
  const achado = String(valor || '').trim().match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?$/);

  if (!achado) {
    return 0;
  }

  return Number(achado[3] + achado[2] + achado[1] + (achado[4] || '00') + (achado[5] || '00'));
}

// Prioridade da fonte para decidir o NOME do atleta quando duas fontes têm a
// mesma recência (ou nenhuma data). Maior vence. A inscrição/portabilidade é a
// fonte oficial; o histórico de elenco pode conter rótulos/registros de teste;
// punição e súmula só preenchem o nome na falta das demais.
const PRIORIDADE_NOME_SOLICITACAO = 3;
const PRIORIDADE_NOME_ELENCO = 2;
const PRIORIDADE_NOME_SUMULA = 1;
const PRIORIDADE_NOME_PUNICAO = 1;

/**
 * Converte uma data ISO 8601 (ex.: "2026-10-14T18:03:00.000Z") em epoch (ms),
 * na mesma escala do carimbo 'ordem' das solicitações, para comparar recência
 * entre fontes. Retorna 0 quando a data é vazia/inválida.
 * @param {string} iso
 * @return {number}
 */
function recenciaIso_(iso) {
  const ms = Date.parse(String(iso || '').trim());

  return Number.isFinite(ms) ? ms : 0;
}

function situacaoCadastroAtleta_(ultimaMovimentacao, ultimaProcessada) {
  if (ultimaMovimentacao && ultimaMovimentacao.situacaoSolicitacao === 'Aguardando') {
    return 'Aguardando';
  }

  if (ultimaMovimentacao && ultimaMovimentacao.situacaoSolicitacao === 'Falha') {
    return 'Falha';
  }

  if (!ultimaProcessada) {
    return 'Sem cadastro';
  }

  if (ultimaProcessada.acao === 'Remocao') {
    return 'Fora da competição';
  }

  if (ultimaProcessada.acao === 'Portabilidade') {
    return 'Portado';
  }

  if (ultimaProcessada.acao === 'Inclusao') {
    return 'Inscrito';
  }

  return 'Processado';
}

function situacaoDisciplinaAtleta_(atleta) {
  if (atleta.punicoesACumprir > 0) {
    return 'Suspenso';
  }

  if (atleta.punicoesPendentes > 0) {
    return 'Pena a definir';
  }

  return 'Regular';
}

function situacaoAtualAtleta_(atleta, ultimaMovimentacao, ultimaProcessada) {
  if (atleta.punicoesACumprir > 0) {
    return 'Suspenso';
  }

  if (ultimaMovimentacao && ultimaMovimentacao.situacaoSolicitacao === 'Aguardando') {
    return ultimaProcessada ? 'Aguardando atualização' : 'Aguardando inscrição';
  }

  if (ultimaMovimentacao && ultimaMovimentacao.situacaoSolicitacao === 'Falha') {
    return ultimaProcessada ? 'Falha recente' : 'Cadastro com falha';
  }

  if (ultimaProcessada) {
    return ultimaProcessada.acao === 'Remocao' ? 'Fora da competição' : 'Regular';
  }

  if (atleta.totalSumulas > 0) {
    return 'Em súmula';
  }

  if (atleta.punicoesPendentes > 0) {
    return 'Pena a definir';
  }

  return 'Sem inscrição processada';
}

function prioridadeSituacaoAtleta_(situacao) {
  const ordem = {
    'Suspenso': 0,
    'Aguardando inscrição': 1,
    'Aguardando atualização': 2,
    'Cadastro com falha': 3,
    'Falha recente': 4,
    'Pena a definir': 5,
    'Regular': 6,
    'Inscrito no elenco': 6,
    'Em súmula': 7,
    'Fora da competição': 8,
    'Fora dos elencos atuais': 8,
    'Sem inscrição processada': 9
  };

  return ordem[situacao] !== undefined ? ordem[situacao] : 99;
}

/******************************************************
 * NOTAS OFICIAIS
 *
 * Consulta as notas oficiais disciplinares ja fechadas pela comissao.
 * O caminho e o mesmo das outras telas: a automacao em Python publica o
 * arquivo no Drive e esta tela apenas le.
 *
 * So chega aqui nota final. Enquanto a nota tem [A DEFINIR] ou
 * divergencias apontadas pela IA, ela fica so na maquina de quem gerou
 * (publicacao_drive.nota_e_final). Assim a diretoria nunca ve na tela um
 * texto que ainda pode mudar.
 *
 * Cada nota tem dois arquivos com o mesmo nome: o TXT, que esta tela le
 * para montar o resumo, e o PDF assinado, que e o documento oficial.
 ******************************************************/

/**
 * Devolve as notas oficiais publicadas para a tela de consulta.
 * Chamada pelo cliente; refaz a verificacao de permissao no servidor.
 * @return {{registros: Array<Object>, competicoes: Array<string>, equipes: Array<string>,
 *           total: number, limite: number, pastaUrl: string}}
 */
function listarNotas() {
  const sessao = identificarUsuario_();

  if (!sessao.autorizado || !moduloLiberado_('notas', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para consultar as notas oficiais.');
  }

  const pasta = pastaNotas_();
  const arquivos = [];
  const pdfs = {};
  const iterador = pasta.getFiles();

  while (iterador.hasNext()) {
    const arquivo = iterador.next();
    const nome = arquivo.getName();

    // O TXT e a fonte do resumo; o PDF entra so como link, casado pelo
    // nome sem extensao (a automacao grava os dois com o mesmo nome).
    if (/\.pdf$/i.test(nome)) {
      pdfs[nome.replace(/\.pdf$/i, '')] = arquivo.getUrl();
      continue;
    }

    if (/^NOTA OFICIAL.+\.txt$/i.test(nome)) {
      arquivos.push(arquivo);
    }
  }

  const limite = CONFIG.notas.maxLeitura;

  const registros = arquivos.map(function (arquivo) {
    return interpretarNota_(arquivo.getBlob().getDataAsString('UTF-8'), arquivo);
  });

  // A nota mais recente primeiro: o numero e sequencial e nunca se repete.
  registros.sort(function (a, b) {
    return b.ordem - a.ordem;
  });

  const punidos = indicePunidosPorNota_();

  const recortados = registros.slice(0, limite);

  recortados.forEach(function (registro) {
    registro.pdfUrl = pdfs[registro.arquivoNome.replace(/\.txt$/i, '')] || '';
    registro.punidos = punidos[chaveProtocolo_(registro.numero)] || [];
    registro.equipes = equipesDaNota_(registro);
  });

  return {
    registros: recortados,
    competicoes: valoresUnicos_(recortados, 'competicao'),
    equipes: equipesDasNotas_(recortados),
    total: registros.length,
    limite: limite,
    pastaUrl: pasta.getUrl(),
    podeExcluir: sessao.usuario.perfil === 'admin'
  };
}

/**
 * Subpasta do Drive com as notas oficiais publicadas.
 * @return {DriveApp.Folder}
 */
function pastaNotas_() {
  const raiz = pastaSumulas_();
  const pastas = raiz.getFoldersByName(CONFIG.notas.subpasta);

  if (!pastas.hasNext()) {
    throw new Error('A pasta "' + CONFIG.notas.subpasta + '" ainda não existe dentro de "'
      + raiz.getName() + '". Crie-a no Drive e publique as notas com '
      + 'main.py --publicar-drive.');
  }

  return pastas.next();
}

/**
 * Exclui uma nota oficial (TXT + PDF) da pasta "Notas Oficiais" no Drive.
 * Só admin. Move os arquivos para a lixeira (reversível pelo Drive).
 *
 * IMPORTANTE: o Controle de punições é um TXT mantido pela automação Python; o
 * sistema interno NÃO escreve nele. Portanto, punições já gravadas no controle
 * para esta nota continuam aparecendo até rodar "python main.py
 * --atualizar-controle-punicoes", que reconstrói o controle a partir das notas
 * existentes (sem a que foi excluída). Prévias "Em análise" não têm punição no
 * controle, então excluí-las não deixa resíduo.
 * @param {string} arquivoNome  Nome do arquivo TXT da nota.
 * @return {{sucesso: boolean, mensagem: string, removidos: number}}
 */
function excluirNota(arquivoNome) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !moduloLiberado_('notas', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para consultar as notas oficiais.');
  }
  if (sessao.usuario.perfil !== 'admin') {
    throw new Error('Somente o Administrador pode excluir notas oficiais.');
  }

  const alvo = String(arquivoNome || '').trim();
  if (!/^NOTA OFICIAL.+\.txt$/i.test(alvo)) {
    throw new Error('Nota inválida para exclusão.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const pasta = pastaNotas_();
    const nomePdf = alvo.replace(/\.txt$/i, '.pdf');
    let removidos = 0;

    [alvo, nomePdf].forEach(function (nome) {
      const arquivos = pasta.getFilesByName(nome);
      while (arquivos.hasNext()) {
        arquivos.next().setTrashed(true);
        removidos++;
      }
    });

    if (!removidos) {
      throw new Error('Nota não encontrada; talvez já tenha sido removida. Use Atualizar.');
    }

    return {
      sucesso: true,
      removidos: removidos,
      mensagem: 'Nota removida do Drive. Se houver punição vinculada no controle, rode '
        + '"python main.py --atualizar-controle-punicoes" para atualizar o Controle de punições.'
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Punidos agrupados pelo numero da nota que aplicou a punicao.
 *
 * Mesma ideia de indiceNotas_(), so que a chave aqui e a coluna NOTA em
 * vez da coluna SUMULA: evita abrir e reinterpretar o texto de cada nota
 * para saber quem foi punido e qual pena recebeu.
 * @return {Object<string, Array<Object>>}
 */
function indicePunidosPorNota_() {
  let conteudo;

  try {
    conteudo = arquivoPunicoes_().getBlob().getDataAsString('UTF-8');
  } catch (e) {
    // Controle ausente ou sem acesso: a tela continua, apenas sem os punidos.
    return {};
  }

  const indice = {};

  interpretarPunicoes_(conteudo).forEach(function (registro) {
    const chave = chaveProtocolo_(registro.nota);

    if (!chave) {
      return;
    }

    if (!indice[chave]) {
      indice[chave] = [];
    }

    indice[chave].push({
      nome: registro.punido,
      equipe: registro.equipe,
      tipo: registro.tipo,
      camisa: registro.camisa,
      artigo: registro.artigo,
      decisao: registro.decisao,
      status: registro.status,
      situacao: registro.situacao
    });
  });

  return indice;
}

/**
 * Le o TXT da nota oficial gerado por sumula_disciplinar.py.
 *
 * O texto e um documento corrido, nao uma lista de campos: a leitura
 * procura os poucos trechos com formato fixo e guarda o resto como corpo,
 * que a tela mostra na integra.
 *
 * Trechos com formato fixo:
 *   "NOTA OFICIAL Nº 008/2026"          numero e ano
 *   linha seguinte                      competicao
 *   "partida entre X x Y, realizada em" confronto e data do jogo
 *   "(súmula SUM-..., árbitro ...)"     protocolo que originou a nota
 *   "Uberlândia/MG, 26 de setembro..."  cidade e data da nota
 *
 * @param {string} conteudo
 * @param {DriveApp.File} arquivo
 * @return {Object}
 */
function interpretarNota_(conteudo, arquivo) {
  const texto = String(conteudo || '').replace(/\r/g, '');
  const linhas = texto.split('\n');

  // O aviso de rascunho, quando existe, vem antes do titulo.
  let inicio = 0;

  for (let i = 0; i < linhas.length; i++) {
    if (/^NOTA OFICIAL/i.test(linhas[i].trim())) {
      inicio = i;
      break;
    }
  }

  const corpo = linhas.slice(inicio);
  const numeroAchado = texto.match(/NOTA OFICIAL\s+N[ºo°]?\s*(\d+)\s*[\/-]\s*(\d{4})/i);
  const numero = numeroAchado ? (numeroAchado[1] + '/' + numeroAchado[2]) : '';

  // Competicao: primeira linha com conteudo depois do titulo.
  let competicao = '';

  for (let i = 1; i < corpo.length && !competicao; i++) {
    if (corpo[i].trim()) {
      competicao = corpo[i].trim();
    }
  }

  const partidaAchada = texto.match(/partida entre\s+(.+?),\s*realizada em\s+([^,.]+)/i);
  const protocoloAchado = texto.match(/\b(SUM-\d{6,}-[A-Z0-9]+)\b/i);
  const arbitroAchado = texto.match(/árbitro\s+([^)\n]+)\)/i);
  const dataNotaAchada = texto.match(/\n\s*([^,\n]+),\s*(\d{1,2}\s+de\s+[^\s]+\s+de\s+\d{4})\s*\.\s*\n/i);
  const confronto = partidaAchada ? partidaAchada[1].trim() : '';

  return {
    numero: numero,

    // Ordena pelo numero da nota, que e sequencial dentro do ano.
    ordem: numeroAchado ? (Number(numeroAchado[2]) * 1000 + Number(numeroAchado[1])) : 0,
    competicao: competicao,
    confronto: confronto,
    times: separarConfronto_(confronto),
    dataJogo: partidaAchada ? partidaAchada[2].trim() : '',
    protocolo: protocoloAchado ? protocoloAchado[1].toUpperCase() : '',
    arbitro: arbitroAchado ? arbitroAchado[1].trim() : '',
    cidade: dataNotaAchada ? dataNotaAchada[1].trim() : '',
    dataNota: dataNotaAchada ? dataNotaAchada[2].trim() : '',
    pendente: corpo.join('\n').indexOf('[A DEFINIR') !== -1,
    // Prévia (em análise): tem o selo "PRÉVIA EM ANÁLISE" no topo (antes do
    // título) ou ainda contém [A DEFINIR]/divergências. A definitiva (efetivada
    // com --gerar-pdf-nota) substitui o arquivo e perde esse selo.
    emAnalise: /PR[ÉE]VIA EM AN[ÁA]LISE|AGUARDANDO APROVA[ÇC][ÃA]O/i.test(texto)
      || texto.indexOf('[A DEFINIR') !== -1
      || /DIVERG[ÊE]NCIAS? COM O REGULAMENTO/i.test(texto),
    texto: aparar_(corpo).join('\n'),
    arquivoNome: arquivo.getName(),
    arquivoUrl: arquivo.getUrl(),
    pdfUrl: '',
    punidos: [],
    equipes: []
  };
}

/**
 * Equipes citadas na nota: os times da partida mais a equipe de cada punido.
 * @param {Object} registro
 * @return {Array<string>}
 */
function equipesDaNota_(registro) {
  const equipes = registro.times.slice();

  registro.punidos.forEach(function (punido) {
    if (punido.equipe && equipes.indexOf(punido.equipe) === -1) {
      equipes.push(punido.equipe);
    }
  });

  return equipes;
}

/**
 * Todas as equipes citadas nas notas, em ordem alfabetica; alimenta o filtro.
 * @param {Array<Object>} registros
 * @return {Array<string>}
 */
function equipesDasNotas_(registros) {
  const equipes = [];

  registros.forEach(function (registro) {
    registro.equipes.forEach(function (equipe) {
      if (equipe && equipes.indexOf(equipe) === -1) {
        equipes.push(equipe);
      }
    });
  });

  return equipes.sort();
}

/**
 * Valores distintos de um campo, em ordem alfabetica; alimenta filtros.
 * @param {Array<Object>} registros
 * @param {string} campo
 * @return {Array<string>}
 */
function valoresUnicos_(registros, campo) {
  const valores = [];

  registros.forEach(function (registro) {
    const valor = registro[campo];

    if (valor && valores.indexOf(valor) === -1) {
      valores.push(valor);
    }
  });

  return valores.sort();
}

/******************************************************
 * REGULAMENTOS
 *
 * Lista os regulamentos oficiais publicados. E a unica tela de consulta
 * aberta a todos os perfis: o regulamento e o documento que todas as
 * equipes e a arbitragem precisam ter a mao.
 *
 * A pasta fica na raiz do projeto no Drive e recebe o PDF final gerado
 * por main.py --gerar-pdf-regulamento. So o PDF e publicado: o texto de
 * trabalho continua no repositorio.
 ******************************************************/

/**
 * Devolve os regulamentos publicados para a tela de consulta.
 * Chamada pelo cliente; refaz a verificacao de permissao no servidor.
 * @return {{registros: Array<Object>, total: number, limite: number, pastaUrl: string}}
 */
function listarRegulamentos() {
  const sessao = identificarUsuario_();

  if (!sessao.autorizado || !moduloLiberado_('regulamentos', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para consultar a Central de Documentos.');
  }

  const pasta = pastaRegulamentos_();
  const registros = [];
  const iterador = pasta.getFiles();

  while (iterador.hasNext()) {
    const arquivo = iterador.next();
    const nome = arquivo.getName();

    if (!/\.pdf$/i.test(nome)) {
      continue;
    }

    const atualizado = arquivo.getLastUpdated();

    registros.push({
      nome: nome,
      titulo: tituloRegulamento_(nome),
      url: arquivo.getUrl(),

      // Link direto de download, util para quem quer guardar o arquivo.
      downloadUrl: 'https://drive.google.com/uc?export=download&id=' + arquivo.getId(),
      tamanho: tamanhoLegivel_(arquivo.getSize()),
      atualizadoEm: Utilities.formatDate(atualizado, Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm'),
      ordem: atualizado.getTime()
    });
  }

  // O regulamento revisado mais recentemente aparece primeiro.
  registros.sort(function (a, b) {
    return b.ordem - a.ordem;
  });

  return {
    registros: registros.slice(0, CONFIG.regulamentos.maxLeitura),
    total: registros.length,
    limite: CONFIG.regulamentos.maxLeitura,
    pastaUrl: pasta.getUrl()
  };
}

/**
 * Link da subpasta para que o associado solicite acesso pelo proprio Drive.
 * Nao compartilha a pasta nem expoe o id da pasta raiz.
 * @return {string}
 */
function urlPastaRegulamentos_() {
  const id = PropertiesService.getScriptProperties().getProperty(CONFIG.regulamentos.chavePasta);
  return id ? 'https://drive.google.com/drive/folders/' + encodeURIComponent(id) : '';
}

/**
 * Subpasta do Drive com os regulamentos publicados.
 * @return {DriveApp.Folder}
 */
function pastaRegulamentos_() {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty(CONFIG.regulamentos.chavePasta);

  // Abre a subpasta direto pelo id: quem so tem leitura em "Regulamentos"
  // (caso dos associados) nao precisa de acesso a pasta raiz do projeto.
  if (guardado) {
    try {
      const pasta = DriveApp.getFolderById(guardado);

      if (!pasta.isTrashed()) {
        return pasta;
      }
    } catch (e) {
      // Sem acesso ou pasta removida: tenta pela raiz.
    }
  }

  let raiz;

  try {
    raiz = DriveApp.getFolderById(CONFIG.pastaRaizId);
  } catch (e) {
    throw new Error(guardado
      ? 'Não foi possível abrir a pasta "' + CONFIG.regulamentos.subpasta + '" no Drive. '
        + 'Peça à administração para compartilhá-la com o seu e-mail (Leitor).'
      : 'A pasta da Central de Documentos ainda não foi registrada. Um administrador ou a '
        + 'diretoria precisa abrir a Central de Documentos uma vez.');
  }

  const pastas = raiz.getFoldersByName(CONFIG.regulamentos.subpasta);

  if (!pastas.hasNext()) {
    throw new Error('A pasta "' + CONFIG.regulamentos.subpasta + '" ainda não existe dentro de "'
      + raiz.getName() + '". Crie-a no Drive e adicione os documentos oficiais em PDF. '
      + 'Regulamentos e formas de disputa também podem ser publicados com main.py --publicar-drive.');
  }

  const pasta = pastas.next();
  propriedades.setProperty(CONFIG.regulamentos.chavePasta, pasta.getId());

  return pasta;
}

/**
 * Titulo legivel a partir do nome do arquivo.
 * "regulamento-7-super-liga-união-2026.pdf" -> "Regulamento 7 Super Liga União 2026".
 * @param {string} nome
 * @return {string}
 */
function tituloRegulamento_(nome) {
  const limpo = String(nome || '').replace(/\.pdf$/i, '').replace(/[-_]+/g, ' ').trim();

  return limpo.replace(/\S+/g, function (palavra) {
    // Numeros e siglas curtas ficam como estao; o resto vai para Capitalizado.
    if (/^\d/.test(palavra)) {
      return palavra;
    }

    return palavra.charAt(0).toUpperCase() + palavra.slice(1);
  });
}

/**
 * Tamanho do arquivo em texto curto, para a tela.
 * @param {number} bytes
 * @return {string}
 */
function tamanhoLegivel_(bytes) {
  const valor = Number(bytes) || 0;

  if (valor < 1024) {
    return valor + ' B';
  }

  if (valor < 1024 * 1024) {
    return Math.round(valor / 1024) + ' KB';
  }

  return (valor / (1024 * 1024)).toFixed(1).replace('.', ',') + ' MB';
}

/******************************************************
 * CADASTRO DE ASSOCIADOS
 *
 * O associado e a equipe: existe um registro por equipe, com os dados
 * do representante legal e a documentacao entregue. Os dados ficam numa
 * planilha propria e os arquivos numa pasta do Drive, ambas criadas por
 * prepararAssociados() dentro da pasta raiz do projeto.
 *
 * A planilha foi escolhida no lugar de um arquivo TXT porque aqui varias
 * pessoas gravam e editam pela tela. O TXT do controle de punicoes e so
 * leitura: quem escreve nele e a automacao em Python, sozinha.
 ******************************************************/

/** Perfis que podem cadastrar e editar. Os demais apenas consultam. */
const ASSOCIADOS_PERFIS_EDICAO = ['admin', 'diretoria'];

/** Situações possíveis de um associado. */
const ASSOCIADOS_STATUS = [
  { id: 'ativo', nome: 'Ativo', icone: '🟢' },
  { id: 'pendente', nome: 'Pendente', icone: '🟡' },
  { id: 'inativo', nome: 'Inativo', icone: '🔴' },
  { id: 'suspenso', nome: 'Suspenso', icone: '⚫' }
];

/**
 * Documentos aceitos no cadastro. O id vira a coluna da planilha e o
 * nome do arquivo no Drive.
 */
const ASSOCIADOS_DOCUMENTOS = [
  { id: 'estatuto', nome: 'Estatuto da equipe', categoria: 'complementar', apoio: 'Se a equipe tiver estatuto registrado.' },
  { id: 'ata', nome: 'Ata de fundação', categoria: 'complementar', apoio: 'Se a equipe possuir ata de fundação.' },
  { id: 'documentoResponsavel', nome: 'Documento do responsável', categoria: 'complementar', apoio: 'RG ou CNH do representante legal.' },
  { id: 'comprovanteEndereco', nome: 'Comprovante de endereço', categoria: 'complementar', apoio: 'Emitido nos últimos três meses.' },
  { id: 'termoAssociacao', nome: 'Certificado de associação AEUV', categoria: 'complementar', apoio: 'Certificado de associação emitido pela AEUV.' },
  { id: 'regulamento', nome: 'Recibo de filiação à AEUV', categoria: 'complementar', apoio: 'Recibo de filiação emitido pela AEUV.' },
  { id: 'fichaCadastro', nome: 'Ficha de filiação assinada', categoria: 'complementar', apoio: 'Ficha preenchida, com a relação da diretoria e comissão.' },
  { id: 'comprovanteDesligamento', nome: 'Comprovante de desligamento', categoria: 'complementar', apoio: 'Se houve vínculo com outra associação varzeana, pode anexar o desligamento.' },
  { id: 'comprovantePagamento', nome: 'Comprovante da taxa anual', categoria: 'aposAprovacao', apoio: 'Após aprovação e cobrança. O anexo não confirma pagamento automaticamente.' }
];

/** Tipos de arquivo aceitos nos anexos. */
const ASSOCIADOS_TIPOS_ARQUIVO = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];

/**
 * Colunas da planilha, na ordem em que aparecem. A ordem e o que liga
 * cada celula ao seu campo: nao reordene sem migrar a planilha.
 */
const ASSOCIADOS_COLUNAS = [
  { id: 'equipe', titulo: 'Equipe' },
  { id: 'status', titulo: 'Status' },
  { id: 'nome', titulo: 'Representante legal' },
  { id: 'nascimento', titulo: 'Data de nascimento' },
  { id: 'email', titulo: 'E-mail' },
  { id: 'telefone', titulo: 'Telefone' },
  { id: 'cep', titulo: 'CEP' },
  { id: 'logradouro', titulo: 'Logradouro' },
  { id: 'numero', titulo: 'Número' },
  { id: 'complemento', titulo: 'Complemento' },
  { id: 'bairro', titulo: 'Bairro' },
  { id: 'cidade', titulo: 'Cidade' },
  { id: 'uf', titulo: 'UF' },
  { id: 'rg', titulo: 'RG' },
  { id: 'cpf', titulo: 'CPF' },
  { id: 'estatuto', titulo: 'Estatuto da equipe' },
  { id: 'ata', titulo: 'Ata de fundação' },
  { id: 'documentoResponsavel', titulo: 'Documento do responsável' },
  { id: 'comprovanteEndereco', titulo: 'Comprovante de endereço' },
  { id: 'termoAssociacao', titulo: 'Certificado de associação AEUV' },
  { id: 'regulamento', titulo: 'Recibo de filiação à AEUV' },
  { id: 'criadoEm', titulo: 'Criado em' },
  { id: 'atualizadoEm', titulo: 'Atualizado em' },
  { id: 'atualizadoPor', titulo: 'Atualizado por' },
  // Novos campos sempre ao final: preserva a posição dos cadastros existentes.
  { id: 'razaoSocial', titulo: 'Razão social' },
  { id: 'cnpjEquipe', titulo: 'CNPJ da equipe' },
  { id: 'coresOficiais', titulo: 'Cores oficiais' },
  { id: 'sedeCampo', titulo: 'Campo / sede' },
  { id: 'enderecoEquipe', titulo: 'Endereço da equipe' },
  { id: 'tipoFiliacao', titulo: 'Tipo de filiação' },
  { id: 'exercicioFiliacao', titulo: 'Exercício da filiação' },
  { id: 'diretoriaComissao', titulo: 'Diretoria e comissão (JSON)' },
  { id: 'vinculoAnterior', titulo: 'Vínculo anterior' },
  { id: 'associacaoAnterior', titulo: 'Associação anterior' },
  { id: 'elegibilidadeConferida', titulo: 'Elegibilidade conferida' },
  { id: 'fichaCadastro', titulo: 'Ficha de filiação assinada' },
  { id: 'comprovanteDesligamento', titulo: 'Comprovante de desligamento' },
  { id: 'comprovantePagamento', titulo: 'Comprovante da taxa anual' },
  // Número do recibo de filiação já gerado para esta equipe (1-para-1 por
  // filiado). Em branco = ainda não gerou; ao regerar, reutiliza o mesmo número.
  { id: 'numeroRecibo', titulo: 'Número do recibo' },
  // Observações internas da diretoria. Nunca vão para a cópia de consulta da equipe.
  { id: 'observacoes', titulo: 'Observações' }
];

/* ============================================================
 * GERAÇÃO DE CERTIFICADO E RECIBO DE FILIAÇÃO (direto na tela)
 * Porta o fluxo Python (documento_pdf.py) para o Apps Script:
 * monta o HTML no padrão AEUV e converte em PDF (getAs).
 * ============================================================ */

const AEUV_CNPJ = '67.645.389/0001-01';
const PRESIDENTE_NOME = 'Iure Costtiti';

/** Localiza o registro de associado de uma equipe (ou null). */
function associadoPorEquipe_(equipe) {
  const aba = abaAssociados_();
  const valores = aba.getDataRange().getValues();
  const chave = chaveEquipe_(equipe);
  for (let i = 1; i < valores.length; i++) {
    if (chaveEquipe_(valores[i][0]) === chave) {
      return { linha: i + 1, registro: linhaParaAssociado_(valores[i]) };
    }
  }
  return null;
}

/** Grava o número do recibo na linha da equipe (coluna numeroRecibo). */
function salvarNumeroReciboAssociado_(linha, numero) {
  const col = ASSOCIADOS_COLUNAS.findIndex(function (c) { return c.id === 'numeroRecibo'; }) + 1;
  if (col <= 0) return;
  const aba = abaAssociados_();
  if (col > aba.getMaxColumns()) aba.insertColumnsAfter(aba.getMaxColumns(), col - aba.getMaxColumns());
  aba.getRange(linha, col).setNumberFormat('@').setValue(numero);
}

/** Maior sequência de recibo já usada entre todos os associados (para sugerir o próximo). */
function maiorSequenciaRecibo_() {
  const aba = abaAssociados_();
  const valores = aba.getDataRange().getValues();
  const col = ASSOCIADOS_COLUNAS.findIndex(function (c) { return c.id === 'numeroRecibo'; });
  let maior = 0;
  if (col < 0) return 0;
  for (let i = 1; i < valores.length; i++) {
    const seq = sequenciaDoNumeroRecibo_(valores[i][col]);
    if (seq > maior) maior = seq;
  }
  return maior;
}

/** Extrai a parte sequencial de um número de recibo como "0012/2027" -> 12. */
function sequenciaDoNumeroRecibo_(numero) {
  const texto = String(numero || '').trim();
  const match = /(\d+)/.exec(texto);
  return match ? parseInt(match[1], 10) : 0;
}

/** Monta um número de recibo no padrão "NNNN/AAAA". */
function formatarNumeroRecibo_(sequencia, exercicio) {
  const seq = String(sequencia).padStart(4, '0');
  const ano = String(exercicio || new Date().getFullYear()).trim() || new Date().getFullYear();
  return seq + '/' + ano;
}

/**
 * Sugere os dados para gerar o recibo de uma equipe. Se a equipe já tem número,
 * reutiliza (atualização 1-para-1); senão, sugere o próximo (maior + 1).
 */
function sugerirReciboAssociado(equipe) {
  const sessao = sessaoAssociados_();
  if (!podeEditarAssociados_(sessao.usuario.perfil)) {
    throw new Error('O seu perfil pode consultar, mas não gerar documentos.');
  }
  const achado = associadoPorEquipe_(equipe);
  if (!achado) throw new Error('Cadastro da equipe não encontrado. Salve o cadastro antes de gerar o recibo.');
  const reg = achado.registro;
  const exercicio = reg.exercicioFiliacao || String(new Date().getFullYear());
  let numero = String(reg.numeroRecibo || '').trim();
  let reutilizado = !!numero;
  if (!numero) {
    numero = formatarNumeroRecibo_(maiorSequenciaRecibo_() + 1, exercicio);
  }
  const valorPadrao = reg.tipoFiliacao === 'inicial' ? '150,00'
    : reg.tipoFiliacao === 'renovacao' ? '100,00' : '';
  return {
    numero: numero,
    reutilizado: reutilizado,
    equipe: reg.equipe,
    representante: reg.nome,
    exercicio: exercicio,
    tipoFiliacao: reg.tipoFiliacao,
    valorSugerido: valorPadrao,
    pagadorSugerido: reg.nome,
    cpfPagadorSugerido: formatarCpfExibicao_(reg.cpf),
    // Identificador do comprovante = URL do anexo "Comprovante da taxa anual".
    comprovanteUrl: reg.comprovantePagamento || ''
  };
}

function formatarCpfExibicao_(cpf) {
  const d = String(cpf || '').replace(/\D/g, '').padStart(11, '0').slice(0, 11);
  if (d.length !== 11) return String(cpf || '');
  return d.slice(0, 3) + '.' + d.slice(3, 6) + '.' + d.slice(6, 9) + '-' + d.slice(9);
}

/** Valor por extenso em reais (ex.: 150,00 -> "cento e cinquenta reais"). */
function valorPorExtenso_(valorTexto) {
  const limpo = String(valorTexto || '').replace(/\s/g, '').replace(/\./g, '').replace(',', '.');
  const n = Math.round(parseFloat(limpo) * 100);
  if (!isFinite(n) || n < 0) return '';
  const reais = Math.floor(n / 100);
  const centavos = n % 100;
  const extensoReais = inteiroPorExtenso_(reais);
  let texto = '';
  if (reais > 0) texto = extensoReais + (reais === 1 ? ' real' : ' reais');
  if (centavos > 0) {
    const extensoCent = inteiroPorExtenso_(centavos) + (centavos === 1 ? ' centavo' : ' centavos');
    texto = texto ? texto + ' e ' + extensoCent : extensoCent;
  }
  return texto || 'zero real';
}

function inteiroPorExtenso_(n) {
  if (n === 0) return 'zero';
  if (n === 100) return 'cem';
  const unidades = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove',
    'dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
  const dezenas = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
  const centenas = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos',
    'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];
  const partes = [];
  const milhares = Math.floor(n / 1000);
  const resto = n % 1000;
  if (milhares > 0) {
    partes.push(milhares === 1 ? 'mil' : inteiroPorExtenso_(milhares) + ' mil');
  }
  if (resto > 0) {
    const c = Math.floor(resto / 100);
    const d = Math.floor((resto % 100) / 10);
    const u = resto % 10;
    const trecho = [];
    if (c > 0) trecho.push(centenas[c]);
    if (d === 1) {
      trecho.push(unidades[10 + u]);
    } else {
      if (d > 1) trecho.push(dezenas[d]);
      if (u > 0) trecho.push(unidades[u]);
    }
    partes.push(trecho.join(' e '));
  }
  return partes.join(' e ');
}

/** Escapa texto para HTML. */
function escaparHtmlDoc_(texto) {
  return String(texto === null || texto === undefined ? '' : texto)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Renderiza um identificador como link clicável quando for URL; senão, texto. */
function identificadorComoLink_(valor) {
  const txt = String(valor || '').trim();
  if (!txt) return 'N/A';
  if (/^https?:\/\//i.test(txt)) {
    const href = txt.replace(/"/g, '&quot;');
    return '<a href="' + href + '" style="color:#0B3D91;word-break:break-all;">' + escaparHtmlDoc_(txt) + '</a>';
  }
  return escaparHtmlDoc_(txt);
}

/** Assinatura do presidente como Data URL (ou '' se indisponível). */
function assinaturaPresidenteDataUrl_() {
  try {
    const blob = assinaturaAtas_();
    return 'data:' + blob.getContentType() + ';base64,' + Utilities.base64Encode(blob.getBytes());
  } catch (e) {
    return '';
  }
}

/** CSS e cabeçalho/rodapé comuns dos documentos de filiação. */
function layoutDocumentoFiliacao_(opcoes) {
  const e = escaparHtmlDoc_;
  const logo = obterLogo_();
  const css = '<style>'
    + '@page { size: A4; margin: 28mm 18mm 24mm; }'
    + 'body { font-family: Arial, Helvetica, sans-serif; color: #1f2937; font-size: 11pt; line-height: 1.5; }'
    + '.topo { display: flex; align-items: center; gap: 14px; border-bottom: 2px solid #0B3D91; padding-bottom: 10px; margin-bottom: 16px; }'
    + '.topo img { height: 46px; width: auto; }'
    + '.topo .sub { color: #0B3D91; font-weight: bold; font-size: 10pt; }'
    + '.topo .cab { color: #6b7280; font-size: 9pt; }'
    + 'h1.doc { color: #0B3D91; font-size: 17pt; margin: 4px 0 2px; }'
    + '.subtitulo { color: #374151; font-size: 11pt; margin: 0 0 14px; }'
    + '.numero { color: #0B3D91; font-weight: bold; margin: 0 0 12px; }'
    + '.secao { background: #0B3D91; color: #fff; font-weight: bold; padding: 6px 10px; border-radius: 4px; margin: 14px 0 8px; font-size: 10.5pt; }'
    + '.linha { margin: 2px 0; }'
    + '.linha b { color: #0B3D91; }'
    + '.destaque { background: #eaf1fb; border: 1px solid #0B3D91; border-radius: 6px; padding: 10px 12px; margin: 10px 0; }'
    + '.destaque b { color: #0B3D91; }'
    + 'ul { margin: 4px 0 4px 18px; padding: 0; }'
    + 'li { margin: 3px 0; }'
    + '.assinatura { margin-top: 42px; text-align: center; }'
    + '.assinatura img { height: 70px; display: block; margin: 0 auto -6px; }'
    + '.assinatura .linha-ass { border-top: 1px solid #333; width: 260px; margin: 0 auto; padding-top: 4px; }'
    + '.assinatura .nome { font-weight: bold; color: #0B3D91; }'
    + '.data-local { margin-top: 24px; text-align: center; }'
    + '.rodape { margin-top: 26px; border-top: 1px solid #d1d5db; padding-top: 8px; color: #6b7280; font-size: 8.5pt; text-align: center; }'
    + '</style>';
  const topo = '<div class="topo">' + (logo ? '<img src="' + e(logo) + '" alt="">' : '')
    + '<div><div class="sub">' + e(ASSOCIACAO_NOME) + '</div>'
    + '<div class="cab">' + e(opcoes.cabecalho || 'Filiação de Equipes · AEUV') + '</div></div></div>';
  return { css: css, topo: topo };
}

/** Bloco de assinatura do presidente. */
function blocoAssinaturaFiliacao_(cidade, data) {
  const e = escaparHtmlDoc_;
  const assinatura = assinaturaPresidenteDataUrl_();
  return '<div class="data-local">' + e(cidade || 'Uberlândia/MG') + ', ' + e(data) + '.</div>'
    + '<div class="assinatura">'
    + (assinatura ? '<img src="' + e(assinatura) + '" alt="">' : '')
    + '<div class="linha-ass"><div class="nome">' + e(PRESIDENTE_NOME) + '</div>'
    + '<div>Presidente</div><div>' + e(ASSOCIACAO_NOME) + '</div></div></div>';
}

/** Data por extenso em pt-BR (ex.: 3 de novembro de 2026). */
function dataPorExtenso_(data) {
  const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho',
    'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const d = data || new Date();
  return d.getDate() + ' de ' + meses[d.getMonth()] + ' de ' + d.getFullYear();
}

/** Nome de arquivo seguro para o Drive/download. */
function nomeArquivoDocumento_(base) {
  return String(base).replace(/[\\/:*?"<>|]/g, '-').replace(/\s+/g, ' ').trim().slice(0, 150) + '.pdf';
}

/**
 * Salva o PDF gerado na pasta de documentos do associado e grava a URL na
 * coluna indicada (campo do cadastro), substituindo a geração anterior.
 * Mantém os documentos disponíveis ao reabrir o cadastro.
 * @return {string} URL do arquivo no Drive (ou '' em caso de falha).
 */
function anexarDocumentoGerado_(pdf, equipe, linha, campoId) {
  try {
    const pasta = pastaAssociados_();
    const file = pasta.createFile(pdf);
    file.setDescription('Documento gerado do associado: ' + equipe + ' - ' + campoId);
    const col = ASSOCIADOS_COLUNAS.findIndex(function (c) { return c.id === campoId; }) + 1;
    if (col > 0 && linha) {
      const aba = abaAssociados_();
      if (col > aba.getMaxColumns()) aba.insertColumnsAfter(aba.getMaxColumns(), col - aba.getMaxColumns());
      aba.getRange(linha, col).setValue(file.getUrl());
    }
    return file.getUrl();
  } catch (e) {
    return '';
  }
}

/**
 * Gera o Certificado de associação (PDF) a partir do cadastro da equipe.
 * @param {{equipe:string, numero:string, inicioValidade:string, fimValidade:string}} payload
 */
function gerarCertificadoAssociado(payload) {
  const sessao = sessaoAssociados_();
  if (!podeEditarAssociados_(sessao.usuario.perfil)) {
    throw new Error('O seu perfil pode consultar, mas não gerar documentos.');
  }
  const dados = payload || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  let reg, numero, exercicio, tipo, inicio, fim, linhaReg;
  try {
    const achado = associadoPorEquipe_(dados.equipe);
    if (!achado) throw new Error('Cadastro da equipe não encontrado. Salve o cadastro antes de gerar o certificado.');
    reg = achado.registro;
    linhaReg = achado.linha;
    exercicio = (dados.exercicio || reg.exercicioFiliacao || String(new Date().getFullYear())).toString().trim();
    // Numeração compartilhada com o recibo: 1-para-1 por equipe. Usa o número
    // já gravado; se não houver, cria o próximo e grava no cadastro.
    numero = String(reg.numeroRecibo || '').trim();
    if (!numero) {
      numero = formatarNumeroRecibo_(maiorSequenciaRecibo_() + 1, exercicio);
      salvarNumeroReciboAssociado_(achado.linha, numero);
    }
  } finally {
    lock.releaseLock();
  }
  const e = escaparHtmlDoc_;
  tipo = reg.tipoFiliacao === 'renovacao' ? 'Renovação anual'
    : reg.tipoFiliacao === 'inicial' ? 'Filiação inicial' : 'Filiação';
  inicio = dados.inicioValidade || Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy');
  fim = dados.fimValidade || ('31/12/' + exercicio);

  const layout = layoutDocumentoFiliacao_({ cabecalho: 'Filiação de Equipes · AEUV' });
  const html = '<!DOCTYPE html><html><head><meta charset="utf-8">' + layout.css + '</head><body>'
    + layout.topo
    + '<h1 class="doc">CERTIFICADO DE FILIAÇÃO</h1>'
    + '<p class="subtitulo">Equipe associada à AEUV — Exercício ' + e(exercicio) + '</p>'
    + (numero ? '<p class="numero">Certificado nº: ' + e(numero) + '</p>' : '')
    + '<div class="secao">EQUIPE FILIADA</div>'
    + '<div class="linha"><b>Nome fantasia:</b> ' + e(reg.equipe) + '</div>'
    + '<div class="linha"><b>Razão social, se houver:</b> ' + e(reg.razaoSocial || 'N/A') + '</div>'
    + '<div class="linha"><b>Presidente / representante legal da equipe:</b> ' + e(reg.nome) + '</div>'
    + '<p>A <b>' + e(ASSOCIACAO_NOME) + '</b> certifica que a equipe acima identificada encontra-se filiada à entidade '
    + 'no exercício <b>' + e(exercicio) + '</b>, após aprovação administrativa da documentação e confirmação do pagamento '
    + 'da taxa anual correspondente.</p>'
    + '<div class="destaque"><b>VIGÊNCIA DA FILIAÇÃO</b><br>'
    + '<b>Modalidade:</b> ' + e(tipo) + '<br>'
    + '<b>Período:</b> ' + e(inicio) + ' a ' + e(fim) + '</div>'
    + '<p>A filiação confere à equipe o direito de disputar os campeonatos oficiais da AEUV, observados os critérios de '
    + 'inscrição e os regulamentos de cada competição, além do Estatuto e do Regimento Interno da associação.</p>'
    + '<div class="secao">COMPROMISSOS DA EQUIPE ASSOCIADA</div>'
    + '<ul>'
    + '<li>Cumprir o Estatuto e o Regimento Interno da AEUV, bem como as normas e regulamentos de cada competição.</li>'
    + '<li>Manter a documentação da equipe, atletas e comissão técnica atualizada e em conformidade com as exigências da associação.</li>'
    + '<li>Manter vínculo exclusivo com a AEUV, sem filiação simultânea a outra associação varzeana.</li>'
    + '<li>Observar as regras de elegibilidade de dirigentes, representantes legais, atletas e comissão técnica aprovadas pela associação.</li>'
    + '<li>Manter conduta ética, respeitosa e colaborativa com a AEUV, demais equipes filiadas, árbitros, torcedores e participantes.</li>'
    + '<li>Manter a regularidade financeira com a associação, quitando as taxas e contribuições devidas dentro dos prazos.</li>'
    + '<li>Manter a equipe em atividade, participando das competições oficiais da AEUV.</li>'
    + '</ul>'
    + '<div class="secao">ATUAÇÃO E BENEFÍCIOS INSTITUCIONAIS</div>'
    + '<p>Visibilidade e valorização da equipe, organização e transparência. A AEUV buscará recursos e emendas futuras '
    + 'para apoiar campos, arbitragem, materiais e premiações, conforme projetos e recursos obtidos, sem garantia de repasse financeiro.</p>'
    + blocoAssinaturaFiliacao_(reg.cidade || 'Uberlândia/MG', dataPorExtenso_(new Date()))
    + '<div class="rodape">' + e(ASSOCIACAO_NOME) + ' · Certificado de filiação</div>'
    + '</body></html>';

  const nomeArquivo = nomeArquivoDocumento_('Certificado de associacao - ' + reg.equipe + ' - ' + numero.replace('/', '-'));
  const pdf = Utilities.newBlob(html, 'text/html', 'certificado.html').getAs('application/pdf').setName(nomeArquivo);
  // Salva no Drive e anexa ao cadastro (campo "Certificado de associação AEUV").
  const url = anexarDocumentoGerado_(pdf, reg.equipe, linhaReg, 'termoAssociacao');
  return { nome: nomeArquivo, mimeType: 'application/pdf', numero: numero, url: url, base64: Utilities.base64Encode(pdf.getBytes()) };
}

/**
 * Relatório (PDF) das equipes associadas e pendentes.
 * Associadas: situação Ativo. Pendentes: situação Pendente, mais as equipes
 * da lista oficial que ainda não têm cadastro. Suspensas e inativas aparecem
 * numa seção própria, para o total fechar com a lista de equipes.
 */
function gerarRelatorioAssociacao() {
  const sessao = sessaoAssociados_();
  if (perfilDaEquipe_(sessao.usuario.perfil)) {
    throw new Error('O seu perfil não pode gerar o relatório geral de associados.');
  }

  const registros = abaAssociados_().getDataRange().getValues().slice(1)
    .map(function (linha) { return linhaParaAssociado_(linha); })
    .filter(function (r) { return r && r.equipe; });

  const cadastradas = {};
  registros.forEach(function (r) { cadastradas[chaveEquipe_(r.equipe)] = true; });

  const semCadastro = obterEquipes_().filter(function (nome) {
    return !cadastradas[chaveEquipe_(nome)];
  });

  const porNome = function (a, b) { return String(a.equipe).localeCompare(String(b.equipe), 'pt-BR'); };
  const ativas = registros.filter(function (r) { return r.status === 'ativo'; }).sort(porNome);
  const pendentes = registros.filter(function (r) { return r.status === 'pendente'; }).sort(porNome);
  const outras = registros.filter(function (r) { return r.status !== 'ativo' && r.status !== 'pendente'; }).sort(porNome);
  const totalPendentes = pendentes.length + semCadastro.length;

  const e = escaparHtmlDoc_;
  const nomeStatus = function (id) {
    const s = ASSOCIADOS_STATUS.filter(function (x) { return x.id === id; })[0];
    return s ? s.nome : id;
  };
  const tabela = function (lista, comStatus) {
    if (!lista.length) return '<p class="linha">Nenhuma equipe.</p>';
    return '<table class="tab"><thead><tr><th>Equipe</th>' + (comStatus ? '<th>Situação</th>' : '')
      + '<th>Representante</th><th>Exercício</th><th>Docs. pendentes</th></tr></thead><tbody>'
      + lista.map(function (r) {
        return '<tr><td>' + e(r.equipe) + '</td>' + (comStatus ? '<td>' + e(nomeStatus(r.status)) + '</td>' : '')
          + '<td>' + e(r.nome || '—') + '</td><td>' + e(r.exercicioFiliacao || '—') + '</td>'
          + '<td>' + (r.pendencias ? e(r.pendencias) : '—') + '</td></tr>';
      }).join('') + '</tbody></table>';
  };

  const layout = layoutDocumentoFiliacao_({ cabecalho: 'Filiação de Equipes · AEUV' });
  const css = layout.css.replace('</style>',
    '.tab { width: 100%; border-collapse: collapse; font-size: 10pt; }'
    + '.tab th { background: #eaf1fb; color: #0B3D91; text-align: left; }'
    + '.tab th, .tab td { border: 1px solid #d1d5db; padding: 4px 6px; }</style>');
  const html = '<!DOCTYPE html><html><head><meta charset="utf-8">' + css + '</head><body>'
    + layout.topo
    + '<h1 class="doc">RELATÓRIO DE ASSOCIAÇÃO DE EQUIPES</h1>'
    + '<p class="subtitulo">Emitido em ' + e(Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm')) + '</p>'
    + '<div class="destaque"><b>Associadas (ativas):</b> ' + ativas.length
    + ' &nbsp;|&nbsp; <b>Pendentes:</b> ' + totalPendentes
    + ' (' + pendentes.length + ' com cadastro pendente, ' + semCadastro.length + ' sem cadastro)'
    + (outras.length ? ' &nbsp;|&nbsp; <b>Suspensas/inativas:</b> ' + outras.length : '') + '</div>'
    + '<div class="secao">EQUIPES ASSOCIADAS (' + ativas.length + ')</div>' + tabela(ativas, false)
    + '<div class="secao">EQUIPES PENDENTES (' + totalPendentes + ')</div>'
    + (pendentes.length ? '<p class="linha"><b>Cadastro com situação Pendente</b></p>' + tabela(pendentes, false) : '')
    + '<p class="linha"><b>Sem cadastro de associado</b></p>'
    + (semCadastro.length
      ? '<ul>' + semCadastro.map(function (n) { return '<li>' + e(n) + '</li>'; }).join('') + '</ul>'
      : '<p class="linha">Nenhuma equipe.</p>')
    + (outras.length ? '<div class="secao">SUSPENSAS / INATIVAS (' + outras.length + ')</div>' + tabela(outras, true) : '')
    + '<div class="rodape">' + e(ASSOCIACAO_NOME) + ' · Relatório de associação</div>'
    + '</body></html>';

  const nomeArquivo = nomeArquivoDocumento_('Relatorio de associacao - '
    + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd'));
  const pdf = Utilities.newBlob(html, 'text/html', 'relatorio.html').getAs('application/pdf').setName(nomeArquivo);
  return { nome: nomeArquivo, mimeType: 'application/pdf', base64: Utilities.base64Encode(pdf.getBytes()) };
}

/**
 * Gera o Recibo de filiação (PDF). Numeração 1-para-1 por equipe: grava o número
 * no cadastro na primeira geração e o reutiliza nas próximas (atualização).
 * @param {Object} payload
 */
function gerarReciboAssociado(payload) {
  const sessao = sessaoAssociados_();
  if (!podeEditarAssociados_(sessao.usuario.perfil)) {
    throw new Error('O seu perfil pode consultar, mas não gerar documentos.');
  }
  const dados = payload || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const achado = associadoPorEquipe_(dados.equipe);
    if (!achado) throw new Error('Cadastro da equipe não encontrado. Salve o cadastro antes de gerar o recibo.');
    const reg = achado.registro;
    const e = escaparHtmlDoc_;
    const exercicio = (reg.exercicioFiliacao || String(new Date().getFullYear())).toString().trim();

    // Numeração 1-para-1: usa o número já gravado da equipe; se não houver, cria o próximo.
    let numero = String(reg.numeroRecibo || '').trim();
    if (!numero) {
      numero = formatarNumeroRecibo_(maiorSequenciaRecibo_() + 1, exercicio);
      salvarNumeroReciboAssociado_(achado.linha, numero);
    }

    const tipo = reg.tipoFiliacao === 'renovacao' ? 'Renovação anual'
      : reg.tipoFiliacao === 'inicial' ? 'Filiação inicial' : 'Filiação';
    const valor = String(dados.valor || '').trim();
    if (!valor) throw new Error('Informe o valor recebido.');
    const extenso = (dados.valorExtenso || valorPorExtenso_(valor)).trim();
    const pagador = String(dados.pagador || reg.nome || '').trim();
    const cpfPagador = String(dados.cpfPagador || '').trim();
    const dataPagamento = String(dados.dataPagamento || '').trim();
    const forma = String(dados.formaPagamento || '').trim();
    const identificador = String(dados.identificador || '').trim();

    const layout = layoutDocumentoFiliacao_({ cabecalho: 'Filiação de Equipes · AEUV' });
    const html = '<!DOCTYPE html><html><head><meta charset="utf-8">' + layout.css + '</head><body>'
      + layout.topo
      + '<h1 class="doc">RECIBO DE PAGAMENTO</h1>'
      + '<p class="subtitulo">Taxa anual de filiação de equipe à AEUV</p>'
      + '<p class="numero">Recibo nº: ' + e(numero) + '</p>'
      + '<div class="secao">IDENTIFICAÇÃO DO RECEBIMENTO</div>'
      + '<div class="linha"><b>Recebedora:</b> ' + e(ASSOCIACAO_NOME) + '</div>'
      + '<div class="linha"><b>CNPJ da AEUV:</b> ' + e(AEUV_CNPJ) + '</div>'
      + '<div class="linha"><b>Equipe:</b> ' + e(reg.equipe) + '</div>'
      + '<div class="linha"><b>Pagador:</b> ' + e(pagador) + '</div>'
      + '<div class="linha"><b>CPF / CNPJ do pagador:</b> ' + e(cpfPagador || 'N/A') + '</div>'
      + '<div class="linha"><b>Presidente / representante legal da equipe:</b> ' + e(reg.nome) + '</div>'
      + '<div class="destaque"><b>VALOR RECEBIDO: R$ ' + e(valor) + '</b><br>'
      + 'Recebemos do pagador acima identificado a importância de <b>R$ ' + e(valor) + ' (' + e(extenso) + ')</b>, '
      + 'referente à taxa anual de <b>' + e(tipo) + '</b> da equipe <b>' + e(reg.equipe) + '</b> à AEUV, '
      + 'correspondente ao exercício <b>' + e(exercicio) + '</b>.</div>'
      + '<div class="secao">DADOS DO PAGAMENTO</div>'
      + '<div class="linha"><b>Data do pagamento:</b> ' + e(dataPagamento || 'N/A') + '</div>'
      + '<div class="linha"><b>Forma de pagamento:</b> ' + e(forma || 'N/A') + '</div>'
      + '<div class="linha"><b>Identificador / referência do comprovante:</b> ' + identificadorComoLink_(identificador) + '</div>'
      + '<p>Damos quitação exclusivamente ao valor e à obrigação descritos neste recibo.</p>'
      + blocoAssinaturaFiliacao_(reg.cidade || 'Uberlândia/MG', dataPorExtenso_(new Date()))
      + '<div class="rodape">' + e(ASSOCIACAO_NOME) + ' · Recibo de filiação</div>'
      + '</body></html>';

    const nomeArquivo = nomeArquivoDocumento_('Recibo de filiacao - ' + reg.equipe + ' - ' + numero.replace('/', '-'));
    const pdf = Utilities.newBlob(html, 'text/html', 'recibo.html').getAs('application/pdf').setName(nomeArquivo);
    // Salva no Drive e anexa ao cadastro (campo "Recibo de filiação à AEUV").
    const url = anexarDocumentoGerado_(pdf, reg.equipe, achado.linha, 'regulamento');
    return { nome: nomeArquivo, mimeType: 'application/pdf', numero: numero, url: url, base64: Utilities.base64Encode(pdf.getBytes()) };
  } finally {
    lock.releaseLock();
  }
}

/******************************************************
 * ATAS E COMUNICADOS (atas de reuniao, comunicados e texto livre)
 ******************************************************/

const ATAS_COLUNAS = [
  'ID', 'Tipo', 'Título', 'Data', 'Local', 'Participantes', 'Texto',
  'Criado em', 'Criado por', 'Atualizado em', 'Atualizado por', 'Revisão', 'PDF', 'Competição'
];

function exigirAcessoAtas_() {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !moduloLiberado_('atas', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para acessar as atas.');
  }
  return sessao;
}

function planilhaAtas_() {
  const propriedades = PropertiesService.getScriptProperties();
  const id = propriedades.getProperty(CONFIG.atas.chavePlanilha);
  if (id) {
    return SpreadsheetApp.openById(id);
  }

  const raiz = pastaRaizProjeto_();
  const arquivos = raiz.getFilesByName(CONFIG.atas.planilha);
  let planilha;
  if (arquivos.hasNext()) {
    planilha = SpreadsheetApp.openById(arquivos.next().getId());
  } else {
    planilha = SpreadsheetApp.create(CONFIG.atas.planilha);
    DriveApp.getFileById(planilha.getId()).moveTo(raiz);
  }
  propriedades.setProperty(CONFIG.atas.chavePlanilha, planilha.getId());
  return planilha;
}

function abaAtas_() {
  const planilha = planilhaAtas_();
  let aba = planilha.getSheetByName(CONFIG.atas.aba);
  if (!aba) {
    aba = planilha.insertSheet(CONFIG.atas.aba);
    aba.getRange(1, 1, 1, ATAS_COLUNAS.length).setValues([ATAS_COLUNAS]).setFontWeight('bold');
    aba.setFrozenRows(1);
    aba.getRange('D:D').setNumberFormat('@');
  } else if (aba.getRange(1, 14).getValue() !== ATAS_COLUNAS[13]) {
    aba.getRange(1, 14).setValue(ATAS_COLUNAS[13]).setFontWeight('bold');
  }
  return aba;
}

/* Lembretes internos compartilhados (não envia e-mail nem notificações push). */
function exigirLembretes_() {
  const s = identificarUsuario_();
  if (!s.autorizado || !s.usuario || ['admin', 'diretoria'].indexOf(s.usuario.perfil) < 0) {
    throw new Error('Somente administração e diretoria podem acessar os lembretes.');
  }
  return s;
}

function dataLembrete_(texto) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(texto))) throw new Error('Informe uma data válida.');
  const d = new Date(texto + 'T00:00:00Z');
  if (!isFinite(d.getTime()) || d.toISOString().slice(0, 10) !== texto) throw new Error('Informe uma data válida.');
  return d;
}

function hojeLembretes_() {
  return Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'yyyy-MM-dd');
}

function modeloLembretes_() {
  return { versao: 0, itens: [
    { id: 'dominio-aeuv', titulo: 'Renovação do domínio aeuv.org', data: '2027-08-06', ancora: '2027-08-06', recorrencia: 'anual', antecedencia: 30,
      link: 'https://manage.wix.com/dashboard/674f5ab4-5304-4677-8de2-217c92b3f48d/domain-settings?referralInfo=site-details-subscriptions-widget',
      linkExtra: 'https://manage.wix.com/wix/api/domainStartRenew?metaSiteId=674f5ab4-5304-4677-8de2-217c92b3f48d&domainName=aeuv.org&referralAdditionalInfo=mydomains__domaininfotab', concluidoEm: '' },
    { id: 'contador-mensal', titulo: 'Contador — pagamento mensal', data: '', ancora: '', recorrencia: 'mensal', antecedencia: 7, link: '', linkExtra: '', concluidoEm: '' }
  ] };
}

function arquivoLembretes_() {
  const arquivos = pastaRaizProjeto_().getFilesByName('AEUV - Lembretes.json');
  if (!arquivos.hasNext()) return null;
  const arquivo = arquivos.next();
  if (arquivos.hasNext()) throw new Error('Existem arquivos de lembretes duplicados. Contate a administração.');
  return arquivo;
}

function lerLembretesDoc_() {
  const arquivo = arquivoLembretes_();
  if (!arquivo) return modeloLembretes_();
  const doc = JSON.parse(arquivo.getBlob().getDataAsString('UTF-8'));
  if (!doc || !Array.isArray(doc.itens) || !Number.isSafeInteger(doc.versao)) throw new Error('Cadastro de lembretes inválido; arquivo preservado.');
  return doc;
}

function validarLembrete_(item) {
  const titulo = String(item.titulo || '').trim();
  if (!titulo || titulo.length > 120) throw new Error('Informe um título de até 120 caracteres.');
  if (['unica', 'mensal', 'anual'].indexOf(item.recorrencia) < 0) throw new Error('Recorrência inválida.');
  const data = String(item.data || '');
  if (data) dataLembrete_(data);
  const antecedencia = Number(item.antecedencia);
  if (!Number.isInteger(antecedencia) || antecedencia < 0 || antecedencia > 365) throw new Error('Antecedência deve ser entre 0 e 365 dias.');
  function linkSeguro(valor) {
    const link = String(valor || '').trim();
    if (link && (link.length > 2048 || !/^https:\/\/[^\s<>"']+$/i.test(link))) throw new Error('Use um link HTTPS válido.');
    return link;
  }
  return { titulo: titulo, data: data, recorrencia: item.recorrencia, antecedencia: antecedencia,
    link: linkSeguro(item.link), linkExtra: linkSeguro(item.linkExtra) };
}

function respostaLembretes_(doc) {
  const hoje = hojeLembretes_();
  const itens = doc.itens.map(function (item) {
    const r = Object.assign({}, item);
    r.dias = item.data ? Math.round((dataLembrete_(item.data) - dataLembrete_(hoje)) / 86400000) : null;
    r.status = item.recorrencia === 'unica' && item.concluidoEm ? 'concluido'
      : !item.data ? 'sem-data' : r.dias < 0 ? 'atrasado' : r.dias <= item.antecedencia ? 'proximo' : 'programado';
    return r;
  });
  itens.sort(function (a, b) { return (a.data || '9999').localeCompare(b.data || '9999'); });
  return { versao: doc.versao, itens: itens, totalAvisos: itens.filter(function (r) { return ['atrasado', 'proximo'].indexOf(r.status) >= 0; }).length };
}

function listarLembretes() {
  exigirLembretes_();
  return respostaLembretes_(lerLembretesDoc_());
}

function proximaDataLembrete_(item, hoje) {
  const base = dataLembrete_(item.ancora || item.data);
  const limite = item.data > hoje ? item.data : hoje;
  const atual = dataLembrete_(limite);
  let ano = atual.getUTCFullYear(), mes = item.recorrencia === 'mensal' ? atual.getUTCMonth() : base.getUTCMonth();
  for (let i = 0; i < 14; i++) {
    const dia = Math.min(base.getUTCDate(), new Date(Date.UTC(ano, mes + 1, 0)).getUTCDate());
    const candidato = new Date(Date.UTC(ano, mes, dia)).toISOString().slice(0, 10);
    if (candidato > limite) return candidato;
    if (item.recorrencia === 'mensal') { mes++; if (mes > 11) { mes = 0; ano++; } }
    else ano++;
  }
  throw new Error('Não foi possível calcular a próxima ocorrência.');
}

function alterarLembretes(payload) {
  const sessao = exigirLembretes_();
  const p = payload || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    exigirLembretes_();
    const doc = lerLembretesDoc_();
    if (p.versao !== doc.versao) throw new Error('Os lembretes foram alterados por outra pessoa. Atualize antes de salvar.');
    const indice = doc.itens.findIndex(function (r) { return r.id === p.id; });
    if (p.acao === 'salvar') {
      if (p.id && indice < 0) throw new Error('Lembrete não encontrado. Atualize.');
      if (indice < 0 && doc.itens.length >= 100) throw new Error('Limite de 100 lembretes atingido.');
      const anterior = indice >= 0 ? doc.itens[indice] : null;
      const r = validarLembrete_(p.item || {});
      r.id = anterior ? anterior.id : Utilities.getUuid();
      r.ancora = anterior && anterior.data === r.data && anterior.recorrencia === r.recorrencia ? anterior.ancora : r.data;
      r.concluidoEm = anterior && anterior.data === r.data && anterior.recorrencia === r.recorrencia ? anterior.concluidoEm : '';
      if (indice >= 0) doc.itens[indice] = r; else doc.itens.push(r);
    } else if (p.acao === 'concluir') {
      if (indice < 0) throw new Error('Lembrete não encontrado.');
      const r = doc.itens[indice];
      if (!r.data) throw new Error('Defina a data antes de concluir.');
      r.concluidoEm = hojeLembretes_();
      if (r.recorrencia !== 'unica') r.data = proximaDataLembrete_(r, r.concluidoEm);
    } else if (p.acao === 'excluir') {
      if (indice < 0) throw new Error('Lembrete não encontrado.');
      doc.itens.splice(indice, 1);
    } else throw new Error('Ação inválida.');
    doc.versao++;
    doc.atualizadoPor = sessao.email;
    const texto = JSON.stringify(doc);
    const arquivo = arquivoLembretes_();
    if (arquivo) arquivo.setContent(texto);
    else pastaRaizProjeto_().createFile(Utilities.newBlob(texto, 'application/json', 'AEUV - Lembretes.json'));
    return respostaLembretes_(doc);
  } finally { lock.releaseLock(); }
}

function pastaAtas_() {
  const propriedades = PropertiesService.getScriptProperties();
  const id = propriedades.getProperty(CONFIG.atas.chavePasta);
  if (id) {
    return DriveApp.getFolderById(id);
  }

  const raiz = pastaRaizProjeto_();
  const pastas = raiz.getFoldersByName(CONFIG.atas.pasta);
  const pasta = pastas.hasNext() ? pastas.next() : raiz.createFolder(CONFIG.atas.pasta);
  propriedades.setProperty(CONFIG.atas.chavePasta, pasta.getId());
  return pasta;
}

function ataDaLinha_(linha) {
  const data = Object.prototype.toString.call(linha[3]) === '[object Date]'
    ? Utilities.formatDate(linha[3], Session.getScriptTimeZone(), 'yyyy-MM-dd')
    : String(linha[3] || '');
  return {
    id: String(linha[0] || ''),
    tipo: linha[1] === 'livre' ? 'comunicado' : String(linha[1] || ''),
    titulo: String(linha[2] || ''),
    data: data,
    local: String(linha[4] || ''),
    participantes: String(linha[5] || ''),
    texto: String(linha[6] || ''),
    criadoEm: String(linha[7] || ''),
    criadoPor: String(linha[8] || ''),
    atualizadoEm: String(linha[9] || ''),
    atualizadoPor: String(linha[10] || ''),
    revisao: String(linha[11] || ''),
    pdfUrl: String(linha[12] || ''),
    competicao: String(linha[13] || '')
  };
}

function linhaAta_(ata) {
  return [
    ata.id, ata.tipo, ata.titulo, ata.data, ata.local, ata.participantes, ata.texto,
    ata.criadoEm, ata.criadoPor, ata.atualizadoEm, ata.atualizadoPor, ata.revisao, ata.pdfUrl,
    ata.competicao
  ];
}

function localizarAta_(aba, id) {
  const valores = aba.getDataRange().getValues();
  for (let i = 1; i < valores.length; i++) {
    if (String(valores[i][0]) === id) {
      return { numero: i + 1, ata: ataDaLinha_(valores[i]) };
    }
  }
  throw new Error('Ata não encontrada. Atualize a lista e tente novamente.');
}

function listarAtas() {
  const sessao = exigirAcessoAtas_();
  const registros = abaAtas_().getDataRange().getValues().slice(1)
    .filter(function (linha) { return Boolean(linha[0]); })
    .map(function (linha) {
      const ata = ataDaLinha_(linha);
      return {
        id: ata.id, tipo: ata.tipo, titulo: ata.titulo, data: ata.data, competicao: ata.competicao,
        criadoEm: ata.criadoEm, atualizadoEm: ata.atualizadoEm, pdfUrl: ata.pdfUrl
      };
    })
    .sort(function (a, b) { return b.data.localeCompare(a.data) || b.criadoEm.localeCompare(a.criadoEm); });
  return {
    registros: registros,
    competicoes: FINANCEIRO_COMPETICOES_ORIGEM.slice(1),
    podeEditar: sessao.usuario.perfil === 'admin' || sessao.usuario.perfil === 'diretoria',
    podeExcluir: sessao.usuario.perfil === 'admin'
  };
}

function obterAta(id) {
  exigirAcessoAtas_();
  return localizarAta_(abaAtas_(), String(id || '')).ata;
}

function salvarAta(payload) {
  const sessao = exigirAcessoAtas_();
  const dados = payload || {};
  const id = String(dados.id || '').trim();
  if (id && sessao.usuario.perfil !== 'admin' && sessao.usuario.perfil !== 'diretoria') {
    throw new Error('Somente Administrador e Diretoria podem editar documentos existentes.');
  }
  const tipoRecebido = String(dados.tipo || '').trim();
  const tipo = tipoRecebido === 'livre' ? 'comunicado' : tipoRecebido;
  const regraCompeticao = ATAS_TIPOS[tipo] ? ATAS_TIPOS[tipo].competicao : '';
  const competicao = regraCompeticao ? String(dados.competicao || '').trim() : '';
  if (regraCompeticao === 'obrigatoria' && FINANCEIRO_COMPETICOES_ORIGEM.slice(1).indexOf(competicao) === -1) {
    throw new Error('Selecione uma competição da lista para a ata do campeonato.');
  }
  if (regraCompeticao === 'opcional' && competicao
      && FINANCEIRO_COMPETICOES_ORIGEM.slice(1).indexOf(competicao) === -1) {
    throw new Error('Selecione uma competição da lista ou deixe o campo em branco.');
  }
  const titulo = String(dados.titulo || '').trim();
  const data = String(dados.data || '').trim();
  const local = String(dados.local || '').trim();
  const participantes = String(dados.participantes || '').trim();
  const texto = String(dados.texto || '').trim();
  const partes = data.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const dia = partes && new Date(Number(partes[1]), Number(partes[2]) - 1, Number(partes[3]));
  if (!Object.prototype.hasOwnProperty.call(ATAS_TIPOS, tipo) || !titulo || !partes || !dia
      || dia.getFullYear() !== Number(partes[1]) || dia.getMonth() !== Number(partes[2]) - 1
      || dia.getDate() !== Number(partes[3]) || !texto) {
    throw new Error('Preencha tipo, título, data válida e texto do documento.');
  }
  if (titulo.length > 160 || local.length > 200 || participantes.length > 5000 || texto.length > 40000) {
    throw new Error('Texto muito longo: título até 160, local até 200, participantes até 5.000 e ata até 40.000 caracteres.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const aba = abaAtas_();
    const anterior = id ? localizarAta_(aba, id) : null;
    if (anterior && anterior.ata.revisao !== String(dados.revisao || '')) {
      throw new Error('Este documento foi alterado por outra pessoa. Recarregue antes de salvar.');
    }
    const agora = formatarDataHora_(new Date());
    const ata = {
      id: id || Utilities.getUuid(),
      tipo: tipo, titulo: titulo, data: data, local: local, competicao: competicao,
      participantes: participantes, texto: texto,
      criadoEm: anterior ? anterior.ata.criadoEm : agora,
      criadoPor: anterior ? anterior.ata.criadoPor : sessao.email,
      atualizadoEm: agora, atualizadoPor: sessao.email,
      revisao: Utilities.getUuid(), pdfUrl: ''
    };
    if (anterior) {
      aba.getRange(anterior.numero, 1, 1, ATAS_COLUNAS.length).setValues([linhaAta_(ata)]);
    } else {
      aba.appendRow(linhaAta_(ata));
    }
    return ata;
  } finally {
    lock.releaseLock();
  }
}

function excluirAta(id) {
  const sessao = exigirAcessoAtas_();
  if (sessao.usuario.perfil !== 'admin') {
    throw new Error('Somente o Administrador pode excluir documentos.');
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const aba = abaAtas_();
    const encontrada = localizarAta_(aba, String(id || ''));
    const pastaId = PropertiesService.getScriptProperties().getProperty(CONFIG.atas.chavePasta);
    if (pastaId) {
      const arquivos = DriveApp.getFolderById(pastaId).getFiles();
      while (arquivos.hasNext()) {
        const arquivo = arquivos.next();
        if (arquivo.getName().indexOf(' ' + encontrada.ata.id + ' - ') > 0) {
          arquivo.setTrashed(true);
        }
      }
    }
    aba.deleteRow(encontrada.numero);
    return true;
  } finally {
    lock.releaseLock();
  }
}

function assinaturaAtas_() {
  const propriedades = PropertiesService.getScriptProperties();
  const id = propriedades.getProperty(CONFIG.atas.chaveAssinatura);
  if (id) {
    return DriveApp.getFileById(id).getBlob();
  }

  const arquivos = pastaRaizProjeto_().getFilesByName(CONFIG.atas.assinatura);
  if (!arquivos.hasNext()) {
    throw new Error('Assinatura do Presidente não encontrada. Envie assets/assinatura-presidente.png '
      + 'para a pasta AEUV - Automação no Drive antes de exportar a ata.');
  }
  const arquivo = arquivos.next();
  propriedades.setProperty(CONFIG.atas.chaveAssinatura, arquivo.getId());
  return arquivo.getBlob();
}

function formatarNegritoAta_(paragrafo, conteudo, corBase, negritoBase) {
  const intervalos = [];
  let removidos = 0;
  const texto = conteudo.replace(/\*\*(.+?)\*\*/g, function (_, trecho, indice) {
    const inicio = indice - removidos;
    intervalos.push({ inicio: inicio, fim: inicio + trecho.length - 1 });
    removidos += 4;
    return trecho;
  });
  const elemento = paragrafo.editAsText();
  elemento.setText(texto);
  if (!texto) return;
  elemento.setFontFamily('Arial').setFontSize(11)
    .setForegroundColor(corBase).setBold(negritoBase);
  intervalos.forEach(function (intervalo) {
    elemento.setBold(intervalo.inicio, intervalo.fim, true);
    // Nas faixas escuras, mantenha o contraste branco do título.
    elemento.setForegroundColor(intervalo.inicio, intervalo.fim,
      corBase === '#FFFFFF' ? corBase : '#1F3A68');
  });
}

function adicionarFaixaAta_(corpo, conteudo, clara) {
  const tabela = corpo.appendTable([['']]);
  tabela.setBorderWidth(0);
  const celula = tabela.getCell(0, 0);
  celula.setBackgroundColor(clara ? '#E9EEF8' : '#1F3A68')
    .setPaddingTop(5).setPaddingBottom(5)
    .setPaddingLeft(8).setPaddingRight(8);
  const paragrafo = celula.getChild(0).asParagraph();
  paragrafo.setSpacingBefore(0).setSpacingAfter(0).setLineSpacing(1);
  formatarNegritoAta_(paragrafo, conteudo, clara ? '#1F3A68' : '#FFFFFF', true);
}

function adicionarTextoAta_(corpo, texto) {
  let ultimoTopico = null;
  String(texto || '').split(/\r\n|\r|\n/).forEach(function (linha) {
    const limpa = linha.trim();
    if (!limpa) {
      corpo.appendParagraph('').setSpacingAfter(2);
      ultimoTopico = null;
      return;
    }
    // Não confunda **negrito** no início da linha com o marcador de faixa.
    const marcador = limpa.match(/^(\*(?!\*)|>|-)\s*(.+)$/);
    if (marcador && marcador[1] !== '-') {
      adicionarFaixaAta_(corpo, marcador[2], marcador[1] === '>');
      ultimoTopico = null;
      return;
    }
    let paragrafo;
    let conteudo = limpa;
    if (marcador && marcador[1] === '-') {
      conteudo = marcador[2];
      paragrafo = corpo.appendListItem('');
      if (ultimoTopico) paragrafo.setListId(ultimoTopico);
      paragrafo.setGlyphType(DocumentApp.GlyphType.BULLET).setNestingLevel(0)
        .setIndentStart(14).setIndentFirstLine(0).setIndentEnd(0);
      ultimoTopico = paragrafo;
    } else {
      paragrafo = corpo.appendParagraph('');
      paragrafo.setAlignment(DocumentApp.HorizontalAlignment.JUSTIFY);
      ultimoTopico = null;
    }
    paragrafo.setLineSpacing(1.2).setSpacingAfter(6);
    formatarNegritoAta_(paragrafo, conteudo, '#000000', false);
  });
}

/**
 * Tipos de documento do modulo "Atas e comunicados". 'associacao' e 'campeonato' sao atas de
 * reuniao (valores antigos preservados); 'comunicado' representa Comunicado geral.
 * competicao: 'obrigatoria' | 'opcional' | '' (nao se aplica).
 */
const ATAS_TIPOS = {
  associacao: { rotulo: 'Associação', documento: 'Ata de reunião', subtitulo: 'ASSOCIAÇÃO',
    participantes: 'Participantes', competicao: '' },
  campeonato: { rotulo: 'Campeonato', documento: 'Ata de reunião', subtitulo: 'CAMPEONATO',
    participantes: 'Participantes', competicao: 'obrigatoria' },
  comunicado: { rotulo: 'Comunicado geral', documento: 'Comunicado geral', subtitulo: 'COMUNICADO GERAL',
    participantes: 'Destinatários', competicao: 'opcional' }
};

function tipoDocumentoAta_(tipo) {
  if (tipo === 'livre') tipo = 'comunicado'; // Compatibilidade com documentos antigos.
  return ATAS_TIPOS[tipo] || ATAS_TIPOS.associacao;
}

/** Prefixo do arquivo exportado: "Ata" ou "Comunicado geral". */
function prefixoArquivoAta_(tipo) {
  const documento = tipoDocumentoAta_(tipo).documento;
  return documento === 'Ata de reunião' ? 'Ata' : documento;
}

function formatarDocumentoAta_(documento, ata) {
  const azul = '#1F3A68';
  const cinza = '#5A6270';
  const tipoDoc = tipoDocumentoAta_(ata.tipo);
  const reuniao = tipoDoc.rotulo;
  const corpo = documento.getBody();
  corpo.setPageWidth(595.28).setPageHeight(841.89);
  corpo.setMarginTop(95).setMarginBottom(68).setMarginLeft(57).setMarginRight(57);
  const estiloBase = {};
  estiloBase[DocumentApp.Attribute.FONT_FAMILY] = 'Arial';
  estiloBase[DocumentApp.Attribute.FONT_SIZE] = 11;
  estiloBase[DocumentApp.Attribute.FOREGROUND_COLOR] = '#000000';
  corpo.setAttributes(estiloBase);

  const cabecalho = documento.addHeader();
  const marca = cabecalho.appendParagraph('');
  const logo = marca.appendInlineImage(DriveApp.getFileById(CONFIG.logoFileId).getBlob());
  const escala = Math.min(48 / logo.getWidth(), 48 / logo.getHeight());
  logo.setWidth(Math.round(logo.getWidth() * escala));
  logo.setHeight(Math.round(logo.getHeight() * escala));
  marca.appendText('   ' + ASSOCIACAO_NOME)
    .setFontFamily('Arial').setBold(true).setFontSize(12).setForegroundColor(azul);
  marca.setSpacingAfter(0);
  const subtitulo = cabecalho.appendParagraph('Comissão Organizadora · ' + reuniao);
  subtitulo.editAsText().setFontFamily('Arial').setFontSize(9).setForegroundColor(cinza);
  subtitulo.setSpacingAfter(4);
  cabecalho.appendHorizontalRule();

  const rodape = documento.addFooter();
  const linhaRodape = rodape.appendParagraph(ASSOCIACAO_NOME);
  linhaRodape.editAsText().setFontSize(8).setForegroundColor(cinza);

  const titulo = corpo.appendParagraph(ata.titulo)
    .setAlignment(DocumentApp.HorizontalAlignment.CENTER)
    .setSpacingBefore(12).setSpacingAfter(4);
  titulo.editAsText().setFontFamily('Arial').setBold(true)
    .setForegroundColor(azul).setFontSize(18);
  if (tipoDoc.subtitulo) {
    const subtituloAta = corpo.appendParagraph(tipoDoc.subtitulo)
      .setAlignment(DocumentApp.HorizontalAlignment.CENTER).setSpacingAfter(14);
    subtituloAta.editAsText().setFontFamily('Arial').setBold(true)
      .setForegroundColor(cinza).setFontSize(11);
  } else {
    titulo.setSpacingAfter(14);
  }

  const data = ata.data.slice(8, 10) + '/' + ata.data.slice(5, 7) + '/' + ata.data.slice(0, 4);
  const metadados = ['Data: ' + data];
  if (tipoDoc.competicao && ata.competicao) metadados.push('Competição: ' + ata.competicao);
  if (ata.local) metadados.push('Local: ' + ata.local);
  if (ata.participantes) metadados.push(tipoDoc.participantes + ': ' + ata.participantes);
  metadados.forEach(function (linha) {
    const paragrafo = corpo.appendParagraph(linha).setSpacingAfter(5);
    paragrafo.editAsText().setFontSize(10).setForegroundColor(cinza);
  });

  corpo.appendHorizontalRule();
  adicionarTextoAta_(corpo, ata.texto);

  const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const dataExtenso = Number(ata.data.slice(8, 10)) + ' de '
    + meses[Number(ata.data.slice(5, 7)) - 1] + ' de ' + ata.data.slice(0, 4);
  corpo.appendParagraph('Uberlândia/MG, ' + dataExtenso + '.')
    .setAlignment(DocumentApp.HorizontalAlignment.CENTER).setSpacingBefore(26).setSpacingAfter(18);
  const assinatura = corpo.appendParagraph('').setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  const imagem = assinatura.appendInlineImage(assinaturaAtas_());
  const escalaAssinatura = Math.min(128 / imagem.getWidth(), 54 / imagem.getHeight());
  imagem.setWidth(Math.round(imagem.getWidth() * escalaAssinatura));
  imagem.setHeight(Math.round(imagem.getHeight() * escalaAssinatura));
  const linhaAssinatura = corpo.appendParagraph('________________________________');
  linhaAssinatura.setAlignment(DocumentApp.HorizontalAlignment.CENTER).setSpacingAfter(2);
  const nomePresidente = corpo.appendParagraph('Iure Costtiti');
  nomePresidente.setAlignment(DocumentApp.HorizontalAlignment.CENTER).setSpacingAfter(0);
  nomePresidente.editAsText().setBold(true).setFontSize(10).setForegroundColor(azul);
  corpo.appendParagraph('Presidente')
    .setAlignment(DocumentApp.HorizontalAlignment.CENTER).setSpacingAfter(0);
  corpo.appendParagraph(ASSOCIACAO_NOME)
    .setAlignment(DocumentApp.HorizontalAlignment.CENTER);
}

function exportarAtaPdf(id) {
  exigirAcessoAtas_();
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const aba = abaAtas_();
    const encontrada = localizarAta_(aba, String(id || ''));
    const ata = encontrada.ata;
    const pasta = pastaAtas_();
    const prefixo = prefixoArquivoAta_(ata.tipo);
    const documento = DocumentApp.create(prefixo + ' - ' + ata.titulo);
    const arquivoDocumento = DriveApp.getFileById(documento.getId());
    try {
      formatarDocumentoAta_(documento, ata);
      documento.saveAndClose();
      const nome = (prefixo + ' ' + ata.id + ' - ' + ata.data + ' - ' + ata.titulo)
        .replace(/[\\/:*?"<>|]/g, '-').slice(0, 160) + '.pdf';
      const pdf = pasta.createFile(arquivoDocumento.getAs(MimeType.PDF).setName(nome));
      try {
        aba.getRange(encontrada.numero, 13).setValue(pdf.getUrl());
      } catch (e) {
        pdf.setTrashed(true);
        throw e;
      }
      if (ata.pdfUrl) {
        const antigoId = String(ata.pdfUrl).match(/\/file\/d\/([^/]+)/);
        if (antigoId) {
          try {
            DriveApp.getFileById(antigoId[1]).setTrashed(true);
          } catch (e) {
            Logger.log('[ATAS] PDF anterior não removido (%s): %s', antigoId[1], e);
          }
        }
      }
      return pdf.getUrl();
    } finally {
      arquivoDocumento.setTrashed(true);
    }
  } finally {
    lock.releaseLock();
  }
}

/******************************************************
 * MODULO FINANCEIRO E PRESTACAO DE CONTAS
 ******************************************************/

const FINANCEIRO_COMPETICOES_ORIGEM = [
  'Geral / Administrativo',
  'COPA AMERICA',
  'SUPER LIGA UNIÃO',
  'COPA METROPOLITANA',
  'COPA PREMIER',
  'Outras Competições / Eventos'
];

const FINANCEIRO_CATEGORIAS_ENTRADA = [
  'Repasse Público / Emenda Impositiva',
  'Taxa de Inscrição / Participação',
  'Taxas de Portabilidade / Transferência',
  'Mensalidades / Contribuição de Associados',
  'Patrocínios e Apoios Comerciais',
  'Multas Disciplinares / Recursos',
  'Doações / Eventos Beneficentes',
  'Outras Entradas'
];

const FINANCEIRO_CATEGORIAS_SAIDA = [
  'Arbitragem e Mesários',
  'Premiação e Troféus',
  'Material Esportivo e Bolas',
  'Locação e Manutenção de Campos / Sedes',
  'Atendimento Médico e Primeiros Socorros',
  'Segurança e Apoio Operacional',
  'Marketing, Comunicação e Mídia',
  'Despesas Administrativas, Jurídicas e Cartorárias',
  'Outras Saídas'
];

const FINANCEIRO_COLUNAS = [
  { id: 'idLancamento', titulo: 'ID / Protocolo' },
  { id: 'dataMovimentacao', titulo: 'Data da Movimentação' },
  { id: 'tipo', titulo: 'Tipo (Entrada/Saída)' },
  { id: 'origem', titulo: 'Origem / Competição' },
  { id: 'categoria', titulo: 'Categoria' },
  { id: 'descricao', titulo: 'Descrição detalhada' },
  { id: 'valor', titulo: 'Valor (R$)' },
  { id: 'favorecidoPagador', titulo: 'Favorecido / Pagador' },
  { id: 'documento', titulo: 'Documento Fiscal / Recibo' },
  { id: 'idTransacaoBancaria', titulo: 'ID Transação / Extrato Bancário' },
  { id: 'emenda', titulo: 'Emenda Impositiva / Fomento' },
  { id: 'comprovanteUrl', titulo: 'Comprovante (Drive)' },
  { id: 'criadoEm', titulo: 'Criado em' },
  { id: 'criadoPor', titulo: 'Criado por' }
];

function normalizarDataFinanceiro_(valor) {
  if (!valor) return '';
  if (Object.prototype.toString.call(valor) === '[object Date]' && !isNaN(valor.getTime())) {
    return Utilities.formatDate(valor, 'America/Sao_Paulo', 'dd/MM/yyyy');
  }
  const str = String(valor).trim();
  // Se for ISO yyyy-mm-dd
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
    const partes = str.substring(0, 10).split('-');
    return partes[2] + '/' + partes[1] + '/' + partes[0];
  }
  // Se for string de data do Sheets (ex: Thu Oct 01 2026 ...)
  const timestamp = Date.parse(str);
  if (!isNaN(timestamp) && (str.indexOf('GMT') !== -1 || str.indexOf('T') !== -1)) {
    try {
      return Utilities.formatDate(new Date(timestamp), 'America/Sao_Paulo', 'dd/MM/yyyy');
    } catch (e) {}
  }
  return str;
}

function chaveDataOrdenacaoFinanceiro_(valor) {
  const texto = normalizarDataFinanceiro_(valor);
  const br = texto.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})(?:$|[ T])/);
  const iso = texto.match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})(?:$|[ T])/);
  if (!br && !iso) return 0;
  const ano = Number(br ? br[3] : iso[1]);
  const mes = Number(br ? br[2] : iso[2]);
  const dia = Number(br ? br[1] : iso[3]);
  const data = new Date(0);
  data.setUTCFullYear(ano, mes - 1, dia);
  if (ano < 1 || data.getUTCFullYear() !== ano || data.getUTCMonth() !== mes - 1
      || data.getUTCDate() !== dia) return 0;
  return ano * 10000 + mes * 100 + dia;
}

function compararLancamentosFinanceiro_(a, b) {
  const diferenca = chaveDataOrdenacaoFinanceiro_(b.dataMovimentacao)
    - chaveDataOrdenacaoFinanceiro_(a.dataMovimentacao);
  if (diferenca) return diferenca;
  // Mesmo dia: protocolo mais recente primeiro, independentemente da linha da planilha.
  const idA = String(a.idLancamento || '');
  const idB = String(b.idLancamento || '');
  return idA < idB ? 1 : idA > idB ? -1 : 0;
}

function pastaRelatoriosFinanceiros_() {
  const id = PropertiesService.getScriptProperties()
    .getProperty(CONFIG.financeiro.chavePastaRelatorios);
  if (!id) {
    throw new Error('A pasta de relatórios financeiros ainda não foi configurada. Peça à administração para definir '
      + CONFIG.financeiro.chavePastaRelatorios + ' com o ID da subpasta "'
      + CONFIG.financeiro.pastaRelatorios + '".');
  }
  try {
    const pasta = DriveApp.getFolderById(id);
    if (pasta.isTrashed() || pasta.getName() !== CONFIG.financeiro.pastaRelatorios) {
      throw new Error('pasta inválida');
    }
    return pasta;
  } catch (e) {
    throw new Error('Não foi possível abrir a pasta "' + CONFIG.financeiro.pastaRelatorios
      + '". Peça à administração para conferir o ID, o nome da pasta e o acesso de Leitor.');
  }
}

/** Retorna somente metadados dos 20 relatórios financeiros mais recentes. */
function listarRelatoriosFinanceiros() {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !moduloLiberado_('financeiro', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para consultar os relatórios financeiros.');
  }

  const pasta = pastaRelatoriosFinanceiros_();
  const pastaId = pasta.getId();
  const limite = CONFIG.financeiro.maxRelatorios;
  const padrao = /^relatorio-financeiro-(geral|emenda|competicao)-\d{8}-\d{6}(?:-\d{6}(?:-[0-9a-f]{32})?)?\.pdf$/;
  const relatorios = [];
  const ids = {};
  const tokens = {};
  let token;

  try {
    do {
      const opcoes = {
        q: "'" + String(pastaId).replace(/'/g, "\\'") + "' in parents and trashed = false "
          + "and mimeType = 'application/pdf' and name contains 'relatorio-financeiro-'",
        orderBy: 'modifiedTime desc,name',
        pageSize: 100,
        fields: 'nextPageToken,incompleteSearch,files(id,name,mimeType,modifiedTime)',
        supportsAllDrives: true,
        includeItemsFromAllDrives: true
      };
      if (token) opcoes.pageToken = token;
      const resposta = Drive.Files.list(opcoes);
      if (!resposta || resposta.incompleteSearch === true) {
        throw new Error('A busca no Drive ficou incompleta. Tente novamente.');
      }
      const arquivos = resposta.files === undefined ? [] : resposta.files;
      if (!Array.isArray(arquivos)) throw new Error('Resposta inválida do Drive. Tente novamente.');

      for (let i = 0; i < arquivos.length && relatorios.length <= limite; i++) {
        const arquivo = arquivos[i] || {};
        const nome = String(arquivo.name || '');
        const achado = padrao.exec(nome);
        const data = new Date(arquivo.modifiedTime);
        const idArquivo = String(arquivo.id || '');
        if (arquivo.mimeType !== 'application/pdf' || !achado || !idArquivo || isNaN(data.getTime())) continue;
        if (ids[idArquivo]) throw new Error('Foram encontrados relatórios duplicados. Peça uma revisão da pasta.');
        ids[idArquivo] = true;
        relatorios.push({
          nome: nome,
          tipo: achado[1],
          publicadoEm: Utilities.formatDate(data, Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm'),
          url: 'https://drive.google.com/file/d/' + encodeURIComponent(idArquivo) + '/view',
          ordem: data.getTime()
        });
      }

      const temProximo = Object.prototype.hasOwnProperty.call(resposta, 'nextPageToken');
      const proximo = resposta.nextPageToken;
      if (temProximo) {
        if (typeof proximo !== 'string' || !proximo.trim() || tokens[proximo]) {
          throw new Error('A paginação do Drive ficou inválida. Tente novamente.');
        }
        tokens[proximo] = true;
        token = proximo;
      } else {
        token = '';
      }
    } while (token && relatorios.length <= limite);
  } catch (e) {
    console.error('[FINANCEIRO][RELATORIOS] Falha ao listar metadados.');
    if (/configurada|Não foi possível|incompleta|inválida|duplicados/.test(String(e && e.message))) throw e;
    throw new Error('Não foi possível consultar os relatórios financeiros. Tente novamente.');
  }

  relatorios.sort(function (a, b) {
    return b.ordem - a.ordem || a.nome.localeCompare(b.nome);
  });
  const temMais = relatorios.length > limite;
  return {
    relatorios: relatorios.slice(0, limite).map(function (item) {
      return { nome: item.nome, tipo: item.tipo, publicadoEm: item.publicadoEm, url: item.url };
    }),
    limite: limite,
    temMais: temMais
  };
}

/**
 * Retorna dados para abrir o modulo financeiro:
 * lista de lancamentos, totais calculados, categorias e lista de competicoes.
 */
/**
 * Calcula o saldo em caixa (entradas - saídas) direto da planilha, ignorando
 * lançamentos "Pendente". Não checa permissão de módulo — é um helper interno
 * reaproveitado pelo Financeiro e pela Projeção de Gastos.
 * @return {{totalEntradas: number, totalSaidas: number, saldoAtual: number}}
 */
function calcularSaldoFinanceiro_() {
  const aba = abaFinanceiro_();
  const valores = aba.getDataRange().getValues();
  let totalEntradas = 0;
  let totalSaidas = 0;
  let totalPendente = 0;
  valores.slice(1).forEach(function (linha) {
    const valNum = parseFloat(String(linha[6] || 0).replace(',', '.')) || 0;
    const tipoLinha = String(linha[2] || '').trim().toLowerCase();
    // "Pendente" é controle interno: não entra no saldo, mas é somado à parte
    // (valores a receber/regularizar), usado no card e na projeção.
    if (tipoLinha === 'pendente') { totalPendente += valNum; return; }
    if (tipoLinha === 'entrada') totalEntradas += valNum;
    else totalSaidas += valNum;
  });
  return {
    totalEntradas: totalEntradas,
    totalSaidas: totalSaidas,
    totalPendente: totalPendente,
    saldoAtual: totalEntradas - totalSaidas
  };
}

function listarFinanceiro() {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !moduloLiberado_('financeiro', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para acessar o módulo financeiro.');
  }

  const aba = abaFinanceiro_();
  const valores = aba.getDataRange().getValues();

  let totalEntradas = 0;
  let totalSaidas = 0;
  let totalPendente = 0;

  const lancamentos = valores.slice(1).map(function (linha) {
    const valNum = parseFloat(String(linha[6] || 0).replace(',', '.')) || 0;
    const tipoLinha = String(linha[2] || '').trim().toLowerCase();
    const ehEntrada = tipoLinha === 'entrada';
    const ehPendente = tipoLinha === 'pendente';

    // Lançamentos "Pendente" não entram nos totais nem nos relatórios;
    // servem apenas como controle interno de pagamentos a regularizar.
    if (ehPendente) {
      totalPendente += valNum;
    } else if (ehEntrada) {
      totalEntradas += valNum;
    } else {
      totalSaidas += valNum;
    }

    return {
      idLancamento: String(linha[0] || ''),
      dataMovimentacao: normalizarDataFinanceiro_(linha[1]),
      tipo: String(linha[2] || ''),
      origem: String(linha[3] || ''),
      categoria: String(linha[4] || ''),
      descricao: String(linha[5] || ''),
      valor: valNum,
      favorecidoPagador: String(linha[7] || ''),
      documento: String(linha[8] || ''),
      idTransacaoBancaria: String(linha[9] || ''),
      emenda: String(linha[10] || ''),
      comprovanteUrl: String(linha[11] || ''),
      criadoEm: String(linha[12] || ''),
      criadoPor: String(linha[13] || '')
    };
  }).sort(compararLancamentosFinanceiro_); // Data da movimentação mais recente primeiro.

  return {
    lancamentos: lancamentos,
    totalEntradas: totalEntradas,
    totalSaidas: totalSaidas,
    totalPendente: totalPendente,
    saldoAtual: totalEntradas - totalSaidas,
    categoriasEntrada: FINANCEIRO_CATEGORIAS_ENTRADA,
    categoriasSaida: FINANCEIRO_CATEGORIAS_SAIDA,
    competicoes: FINANCEIRO_COMPETICOES_ORIGEM,
    podeEditar: sessao.usuario.perfil === 'admin' || sessao.usuario.perfil === 'diretoria',
    planilhaUrl: planilhaFinanceiro_().getUrl()
  };
}

/**
 * Salva um novo lancamento financeiro na planilha e anexa o comprovante no Drive.
 */
function salvarLancamentoFinanceiro(payload) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !moduloLiberado_('financeiro', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para gravar lançamentos financeiros.');
  }

  if (!payload.dataMovimentacao || !payload.tipo || !payload.categoria || !payload.valor || !payload.descricao) {
    throw new Error('Preencha os campos obrigatórios (Data, Tipo, Categoria, Descrição e Valor).');
  }

  const valorFloat = Math.abs(parseFloat(String(payload.valor).replace(',', '.')));
  if (isNaN(valorFloat) || valorFloat <= 0) {
    throw new Error('Informe um valor numérico válido maior que zero.');
  }

  const idEdicao = String(payload.idLancamento || '').trim();
  if (idEdicao && sessao.usuario.perfil !== 'admin' && sessao.usuario.perfil !== 'diretoria') {
    throw new Error('Você não tem permissão para editar lançamentos financeiros.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    let comprovanteUrl = '';
    if (payload.comprovante && payload.comprovante.base64) {
      comprovanteUrl = salvarComprovanteFinanceiro_(payload.comprovante, payload.dataMovimentacao, payload.descricao);
    }

    if (idEdicao) {
      return atualizarLancamentoFinanceiro_(idEdicao, payload, valorFloat, comprovanteUrl, sessao);
    }

    const agora = new Date();
    const idLancamento = 'FIN-' + Utilities.formatDate(agora, 'America/Sao_Paulo', 'yyyyMMdd-HHmmss');

    const dataFormatada = normalizarDataFinanceiro_(payload.dataMovimentacao) || payload.dataMovimentacao;

    const linha = [
      idLancamento,
      dataFormatada,
      payload.tipo,
      payload.origem || 'Geral / Administrativo',
      payload.categoria,
      payload.descricao,
      valorFloat,
      payload.favorecidoPagador || '',
      payload.documento || '',
      payload.idTransacaoBancaria || '',
      payload.emenda || '',
      comprovanteUrl,
      formatarDataHora_(agora),
      sessao.email
    ];

    // Grava a data como Date real: texto "01/10/2026" pode ser lido pelo
    // Sheets no locale americano (10 de janeiro) e sumir dos filtros.
    const mData = String(dataFormatada).match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (mData) {
      linha[1] = new Date(Number(mData[3]), Number(mData[2]) - 1, Number(mData[1]), 12, 0, 0);
    }

    const aba = abaFinanceiro_();
    aba.appendRow(linha);
    aba.getRange(aba.getLastRow(), 2).setNumberFormat('dd/MM/yyyy');

    return {
      sucesso: true,
      idLancamento: idLancamento,
      mensagem: 'Lançamento financeiro registrado com sucesso!'
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Converte "dd/MM/yyyy" em Date (meio-dia, evita deslocamento de fuso).
 * Retorna o valor original quando nao reconhece o formato.
 */
function dataFinanceiroParaCelula_(valor) {
  const texto = normalizarDataFinanceiro_(valor) || String(valor || '');
  const m = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  return m ? new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), 12, 0, 0) : texto;
}

/**
 * Atualiza um lancamento existente mantendo ID, criadoEm e criadoPor.
 * O comprovante so e trocado quando um novo arquivo e enviado, ou
 * removido quando payload.removerComprovante for verdadeiro.
 */
function atualizarLancamentoFinanceiro_(idLancamento, payload, valorFloat, novoComprovanteUrl, sessao) {
  const aba = abaFinanceiro_();
  const dados = aba.getDataRange().getValues();
  let linhaPlanilha = -1;

  for (let i = 1; i < dados.length; i++) {
    if (String(dados[i][0] || '').trim() === idLancamento) {
      linhaPlanilha = i + 1;
      break;
    }
  }

  if (linhaPlanilha === -1) {
    throw new Error('Lançamento não encontrado na planilha: ' + idLancamento);
  }

  const atual = dados[linhaPlanilha - 1];
  let comprovanteUrl = String(atual[11] || '');
  if (novoComprovanteUrl) {
    comprovanteUrl = novoComprovanteUrl;
  } else if (payload.removerComprovante) {
    comprovanteUrl = '';
  }

  const valores = [
    dataFinanceiroParaCelula_(payload.dataMovimentacao),
    payload.tipo,
    payload.origem || 'Geral / Administrativo',
    payload.categoria,
    payload.descricao,
    valorFloat,
    payload.favorecidoPagador || '',
    payload.documento || '',
    payload.idTransacaoBancaria || '',
    payload.emenda || '',
    comprovanteUrl
  ];

  aba.getRange(linhaPlanilha, 2, 1, valores.length).setValues([valores]);
  aba.getRange(linhaPlanilha, 2).setNumberFormat('dd/MM/yyyy');

  return {
    sucesso: true,
    idLancamento: idLancamento,
    mensagem: 'Lançamento atualizado com sucesso por ' + sessao.email + '.'
  };
}

/**
 * Remove um lancamento financeiro da planilha pelo seu ID de protocolo.
 * Disponivel apenas para usuarios com perfil admin ou diretoria.
 */
function removerLancamentoFinanceiro(idLancamento) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || (sessao.usuario.perfil !== 'admin' && sessao.usuario.perfil !== 'diretoria')) {
    throw new Error('Você não tem permissão para excluir lançamentos financeiros.');
  }

  const idAlvo = String(idLancamento || '').trim();
  if (!idAlvo) {
    throw new Error('ID do lançamento não informado.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    const aba = abaFinanceiro_();
    const dados = aba.getDataRange().getValues();
    let linhaParaExcluir = -1;

    for (let i = 1; i < dados.length; i++) {
      if (String(dados[i][0] || '').trim() === idAlvo) {
        linhaParaExcluir = i + 1; // 1-based index na planilha
        break;
      }
    }

    if (linhaParaExcluir === -1) {
      throw new Error('Lançamento não encontrado na planilha: ' + idAlvo);
    }

    aba.deleteRow(linhaParaExcluir);

    return {
      sucesso: true,
      idLancamento: idAlvo,
      mensagem: 'Lançamento ' + idAlvo + ' excluído com sucesso!'
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Grava o arquivo de comprovante (PDF ou imagem) na pasta Comprovantes - Financeiro do Drive.
 */
function salvarComprovanteFinanceiro_(arquivo, dataMov, descricao) {
  const pasta = pastaComprovantesFinanceiro_();
  const bytes = Utilities.base64Decode(arquivo.base64);

  if (bytes.length > CONFIG.financeiro.maxArquivoBytes) {
    throw new Error('O comprovante excede o tamanho máximo permitido de 8 MB.');
  }

  const dataLimpa = String(dataMov || '').replace(/[^\d]/g, '');
  const descLimpa = String(descricao || 'comprovante').replace(/[\\/:*?"<>|]+/g, '-').substring(0, 30);
  const ext = arquivo.nome && arquivo.nome.indexOf('.') !== -1 ? arquivo.nome.split('.').pop() : 'pdf';
  const nomeArquivo = 'COMP-' + dataLimpa + '-' + descLimpa + '.' + ext;

  const blob = Utilities.newBlob(bytes, arquivo.tipo || 'application/pdf', nomeArquivo);
  const file = pasta.createFile(blob);
  file.setDescription('Comprovante financeiro da movimentação de ' + dataMov + ' - ' + descricao);

  return file.getUrl();
}

/**
 * Prepara o cadastro: cria (ou reaproveita) a planilha e a pasta de
 * documentos dentro da pasta raiz do projeto e guarda os ids.
 *
 * Execute UMA VEZ pelo editor, com a conta dona da pasta raiz.
 */
function prepararAssociados() {
  const planilha = planilhaAssociados_();
  const pasta = pastaAssociados_();

  Logger.log('PLANILHA ..........: %s', planilha.getUrl());
  Logger.log('PASTA DE DOCUMENTOS: %s', pasta.getUrl());
  Logger.log('Cadastro de associados pronto.');
}

/**
 * Publica as consultas individuais existentes sem compartilhar a planilha
 * geral. Execute como administrador apos prepararAssociados() ou apos editar
 * a planilha manualmente; novos cadastros pela tela sao publicados ao salvar.
 */
function publicarCadastrosAssociados() {
  const sessao = identificarUsuario_();

  if (!sessao.autorizado || sessao.usuario.perfil !== 'admin') {
    throw new Error('Apenas administradores podem publicar os cadastros de associados.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    const propriedades = PropertiesService.getScriptProperties();
    const prefixo = CONFIG.associados.prefixoConsulta;
    const antigos = Object.keys(propriedades.getProperties()).filter(function (chave) {
      return chave.indexOf(prefixo) === 0;
    });
    const linhas = abaAssociados_().getDataRange().getValues().slice(1);
    const atuais = {};

    linhas.forEach(function (linha) {
      const registro = linhaParaAssociado_(linha);

      if (registro.equipe) {
        publicarConsultaAssociado_(registro).forEach(function (chave) { atuais[chave] = true; });
      }
    });

    antigos.forEach(function (chave) {
      if (!atuais[chave]) {
        propriedades.deleteProperty(chave);
      }
    });

    Logger.log('Cadastros individuais publicados: %s', Object.keys(atuais).length);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Chave deterministica para o cadastro de uma equipe nas propriedades.
 * @param {string} equipe
 * @return {string}
 */
function chaveConsultaAssociado_(equipe) {
  return CONFIG.associados.prefixoConsulta + chaveEquipe_(equipe);
}

// Publica em partes menores que 9 KB e troca o manifesto por último.
function publicarConsultaAssociado_(registro) {
  const propriedades = PropertiesService.getScriptProperties();
  const chave = chaveConsultaAssociado_(registro.equipe);
  const anterior = propriedades.getProperty(chave);
  // Observações são internas: a equipe consulta só a cópia publicada, sem elas.
  const publico = Object.assign({}, registro);
  delete publico.observacoes;
  const texto = JSON.stringify(publico);
  const chaves = [chave];
  if (texto.length <= 2000) {
    propriedades.setProperty(chave, texto);
  } else {
    const versao = Utilities.getUuid();
    const caracteres = Array.from(texto);
    const partes = Math.ceil(caracteres.length / 2000);
    const valores = {};
    for (let i = 0; i < partes; i++) {
      const chaveParte = chave + '::parte::' + versao + '::' + i;
      valores[chaveParte] = caracteres.slice(i * 2000, (i + 1) * 2000).join('');
      chaves.push(chaveParte);
    }
    propriedades.setProperties(valores);
    propriedades.setProperty(chave, JSON.stringify({
      consultaPartes: partes, consultaVersao: versao,
      equipe: registro.equipe, nome: registro.nome, telefone: registro.telefone
    }));
  }
  removerPartesConsultaAssociado_(chave, anterior);
  return chaves;
}

function removerPartesConsultaAssociado_(chave, bruto) {
  if (!bruto) return;
  const meta = JSON.parse(bruto);
  if (!meta.consultaPartes) return;
  const propriedades = PropertiesService.getScriptProperties();
  for (let i = 0; i < meta.consultaPartes; i++) {
    propriedades.deleteProperty(chave + '::parte::' + meta.consultaVersao + '::' + i);
  }
}

function lerConsultaAssociado_(equipe) {
  const propriedades = PropertiesService.getScriptProperties();
  const chave = chaveConsultaAssociado_(equipe);
  const bruto = propriedades.getProperty(chave);
  if (!bruto) return null;
  const meta = JSON.parse(bruto);
  if (!meta.consultaPartes) return completarAssociado_(meta);
  let texto = '';
  for (let i = 0; i < meta.consultaPartes; i++) {
    const parte = propriedades.getProperty(chave + '::parte::' + meta.consultaVersao + '::' + i);
    if (parte === null) throw new Error('Cadastro publicado incompleto. Solicite a republicação à administração.');
    texto += parte;
  }
  return completarAssociado_(JSON.parse(texto));
}

/**
 * Devolve os dados necessarios para montar a tela de associados.
 * Chamada pelo cliente; refaz a verificacao de permissao no servidor.
 * @return {{registros: Array<Object>, equipes: Array<string>, status: Array<Object>,
 *           documentos: Array<Object>, podeEditar: boolean, podeExcluir: boolean, planilhaUrl: string}}
 */
function listarAssociados() {
  const sessao = sessaoAssociados_();
  const daEquipe = perfilDaEquipe_(sessao.usuario.perfil);
  let registros;

  if (daEquipe) {
    if (!sessao.usuario.equipe) {
      throw new Error('Sua conta não tem equipe vinculada. Solicite a correção ao administrador.');
    }

    // O associado nao le a planilha geral nem recebe dados de outras
    // equipes: so consulta a copia publicada para a propria equipe.
    const registro = lerConsultaAssociado_(sessao.usuario.equipe);

    if (!registro) {
      throw new Error('O cadastro da sua equipe ainda não foi publicado. '
        + 'Peça à administração para cadastrar a equipe ou executar publicarCadastrosAssociados().');
    }

    registros = [registro];
  } else {
    registros = abaAssociados_().getDataRange().getValues().slice(1).map(function (linha) {
      return linhaParaAssociado_(linha);
    }).filter(function (registro) {
      return Boolean(registro.equipe);
    }).sort(function (a, b) {
      return a.equipe.localeCompare(b.equipe, 'pt-BR');
    });
  }

  return {
    registros: registros,
    equipes: daEquipe ? [sessao.usuario.equipe].filter(String) : obterEquipes_(),
    status: ASSOCIADOS_STATUS,
    documentos: ASSOCIADOS_DOCUMENTOS,
    podeEditar: podeEditarAssociados_(sessao.usuario.perfil),
    podeExcluir: sessao.usuario.perfil === 'admin',
    somenteMinhaEquipe: daEquipe,
    minhaEquipe: daEquipe ? sessao.usuario.equipe : '',
    planilhaUrl: !daEquipe && podeEditarAssociados_(sessao.usuario.perfil)
      ? planilhaAssociados_().getUrl() : ''
  };
}

/**
 * Grava um associado, identificado na edicao pela equipe original.
 * Equipe e CPF do representante devem ser exclusivos entre cadastros.
 *
 * @param {Object} payload Campos da tela, com os anexos em base64.
 * @return {{sucesso: boolean, equipe: string, novo: boolean}}
 */
function salvarAssociado(payload) {
  const sessao = sessaoAssociados_();

  if (!podeEditarAssociados_(sessao.usuario.perfil)) {
    throw new Error('O seu perfil pode consultar os associados, mas não alterar o cadastro.');
  }

  const dados = validarAssociado_(payload);
  const lock = LockService.getScriptLock();

  // Sem a trava, dois cadastros simultaneos da mesma equipe criariam
  // duas linhas em vez de uma.
  lock.waitLock(30000);

  try {
    const aba = abaAssociados_();
    const valores = aba.getDataRange().getValues();
    const chave = chaveEquipe_(dados.equipe);
    const equipeOriginal = limparCampo_(payload.equipeOriginal || '', 120);
    const chaveOriginal = chaveEquipe_(equipeOriginal);

    let linhaExistente = 0;
    let anterior = null;

    for (let i = 1; i < valores.length; i++) {
      if (chaveOriginal && chaveEquipe_(valores[i][0]) === chaveOriginal) {
        linhaExistente = i + 1;
        anterior = linhaParaAssociado_(valores[i]);
        break;
      }
    }

    if (chaveOriginal && !anterior) {
      throw new Error('O cadastro original não foi encontrado. Atualize a lista antes de salvar.');
    }
    for (let i = 1; i < valores.length; i++) {
      if (i + 1 === linhaExistente) continue;
      const outro = linhaParaAssociado_(valores[i]);
      if (!outro.equipe) continue;
      if (chaveEquipe_(outro.equipe) === chave) {
        throw new Error('Esta equipe já possui um associado cadastrado. Escolha outra equipe.');
      }
      if (somenteDigitos_(outro.cpf) === dados.cpf) {
        throw new Error('Este representante legal já está cadastrado para a equipe ' + outro.equipe + '.');
      }
    }

    const agora = new Date();
    const registro = Object.assign({}, anterior || {}, dados);
    validarVinculoAssociado_(registro);

    ASSOCIADOS_DOCUMENTOS.forEach(function (documento) {
      const enviado = payload.arquivos && payload.arquivos[documento.id];

      if (enviado && enviado.base64) {
        registro[documento.id] = salvarDocumento_(enviado, dados.equipe, documento);
      } else if (!anterior) {
        registro[documento.id] = '';
      }
    });

    registro.criadoEm = (anterior && anterior.criadoEm) || formatarDataHora_(agora);
    registro.atualizadoEm = formatarDataHora_(agora);
    registro.atualizadoPor = sessao.email;

    const linha = ASSOCIADOS_COLUNAS.map(function (coluna) {
      return registro[coluna.id] || '';
    });

    const linhaDestino = linhaExistente || valores.length + 1;
    if (linhaDestino > aba.getMaxRows()) {
      aba.insertRowsAfter(aba.getMaxRows(), linhaDestino - aba.getMaxRows());
    }
    // Não formata a coluna inteira: datas antigas virariam números seriais.
    ['nascimento', 'cpf'].forEach(function (id) {
      const coluna = ASSOCIADOS_COLUNAS.findIndex(function (item) { return item.id === id; }) + 1;
      aba.getRange(linhaDestino, coluna).setNumberFormat('@');
    });
    aba.getRange(linhaDestino, 1, 1, linha.length).setValues([linha]);

    publicarConsultaAssociado_(linhaParaAssociado_(linha));
    if (anterior && chaveOriginal !== chave) {
      const propriedades = PropertiesService.getScriptProperties();
      const chaveAntiga = chaveConsultaAssociado_(anterior.equipe);
      removerPartesConsultaAssociado_(chaveAntiga, propriedades.getProperty(chaveAntiga));
      propriedades.deleteProperty(chaveAntiga);
    }

    return { sucesso: true, equipe: dados.equipe, novo: !linhaExistente };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Exclui apenas o cadastro do associado. Equipe e arquivos do Drive são mantidos.
 * A permissão é conferida no servidor, inclusive para chamadas diretas.
 */
function excluirAssociado(equipe) {
  const sessao = sessaoAssociados_();
  if (sessao.usuario.perfil !== 'admin') {
    throw new Error('Somente administradores podem excluir associados.');
  }
  const nome = limparCampo_(equipe, 120);
  if (!nome) throw new Error('Informe a equipe do associado que deseja excluir.');

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const aba = abaAssociados_();
    const valores = aba.getDataRange().getValues();
    const chaveEquipe = chaveEquipe_(nome);
    const linhas = [];
    for (let i = 1; i < valores.length; i++) {
      if (chaveEquipe_(valores[i][0]) === chaveEquipe) linhas.push(i + 1);
    }
    if (!linhas.length) throw new Error('Associado não encontrado. Atualize a lista antes de excluir.');
    if (linhas.length > 1) throw new Error('Há cadastros duplicados desta equipe. Corrija a planilha antes de excluir.');

    const equipeExcluida = String(valores[linhas[0] - 1][0]).trim();
    const propriedades = PropertiesService.getScriptProperties();
    const chave = chaveConsultaAssociado_(equipeExcluida);
    const anterior = propriedades.getProperty(chave);
    const partes = Object.keys(propriedades.getProperties()).filter(function (item) {
      return item.indexOf(chave + '::parte::') === 0;
    });
    // Revoga primeiro a consulta. Se a planilha falhar, restaura o manifesto;
    // as partes ainda não foram removidas e o cadastro continua íntegro.
    propriedades.deleteProperty(chave);
    try {
      aba.deleteRow(linhas[0]);
    } catch (erro) {
      if (anterior !== null) propriedades.setProperty(chave, anterior);
      throw erro;
    }
    partes.forEach(function (item) { propriedades.deleteProperty(item); });
    return { sucesso: true, equipe: equipeExcluida };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Confere a sessao e o acesso ao modulo de associados.
 * @return {Object} Sessao do usuario.
 */
function sessaoAssociados_() {
  const sessao = identificarUsuario_();

  if (!sessao.autorizado || !moduloLiberado_('associados', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para acessar o cadastro de associados.');
  }

  return sessao;
}

/**
 * Diz se o perfil pode cadastrar e editar.
 * @param {string} perfil
 * @return {boolean}
 */
function podeEditarAssociados_(perfil) {
  return ASSOCIADOS_PERFIS_EDICAO.indexOf(perfil) !== -1;
}

/**
 * Transforma uma linha da planilha em objeto.
 * @param {Array} linha
 * @return {Object}
 */
function linhaParaAssociado_(linha) {
  const registro = {};

  ASSOCIADOS_COLUNAS.forEach(function (coluna, i) {
    const valor = linha[i];
    if (coluna.id === 'nascimento' && Object.prototype.toString.call(valor) === '[object Date]') {
      registro[coluna.id] = Utilities.formatDate(valor, Session.getScriptTimeZone(), 'dd/MM/yyyy');
    } else if (coluna.id === 'cpf' && typeof valor === 'number' && /^\d{1,11}$/.test(String(valor))) {
      // Recupera os zeros iniciais removidos em cadastros antigos.
      registro[coluna.id] = String(valor).padStart(11, '0');
    } else {
      registro[coluna.id] = valor === null || valor === undefined ? '' : String(valor).trim();
    }
  });

  return completarAssociado_(registro);
}

function documentoObrigatorioAssociado_(documento, registro) {
  // Todos os anexos são opcionais, inclusive após aprovação ou vínculo anterior.
  return false;
}

function completarAssociado_(registro) {
  registro.pendencias = ASSOCIADOS_DOCUMENTOS.filter(function (documento) {
    return documentoObrigatorioAssociado_(documento, registro) && !registro[documento.id];
  }).length;
  // Valor de referência apenas: não gera cobrança, aprovação ou baixa financeira.
  registro.taxaAnual = registro.tipoFiliacao === 'inicial' ? 150
    : registro.tipoFiliacao === 'renovacao' ? 100 : '';
  return registro;
}

function validarVinculoAssociado_(registro) {
  if (registro.vinculoAnterior === 'sim' && !registro.associacaoAnterior) {
    throw new Error('Informe o nome da associação anterior.');
  }
}

/**
 * Normaliza o nome da equipe para comparacao, ignorando acentos,
 * espacos repetidos e maiusculas.
 * @param {string} equipe
 * @return {string}
 */
function chaveEquipe_(equipe) {
  return String(equipe || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(new RegExp('\\s+', 'g'), ' ')
    .trim()
    .toUpperCase();
}

/**
 * Valida e limpa os campos do formulario.
 * @param {Object} payload
 * @return {Object} Campos prontos para gravar.
 */
function validarAssociado_(payload) {
  const dados = payload || {};
  const equipe = limparCampo_(dados.equipe, 120);

  if (!equipe) {
    throw new Error('Escolha a equipe associada.');
  }

  const status = ASSOCIADOS_STATUS.filter(function (item) {
    return item.id === dados.status;
  })[0];

  if (!status) {
    throw new Error('Escolha a situação do associado.');
  }

  const nome = limparCampo_(dados.nome, 150);

  if (nome.split(' ').filter(Boolean).length < 2) {
    throw new Error('Informe o nome completo do representante legal.');
  }

  const email = limparCampo_(dados.email, 150).toLowerCase();

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    throw new Error('Informe um e-mail válido para o representante legal.');
  }

  const telefone = somenteDigitos_(dados.telefone);

  if (telefone.length < 10 || telefone.length > 11) {
    throw new Error('Informe o telefone com DDD, com 10 ou 11 dígitos.');
  }

  const cpf = somenteDigitos_(dados.cpf);

  if (!cpfValido_(cpf)) {
    throw new Error('O CPF informado não é válido. Confira os números digitados.');
  }

  const rg = limparCampo_(dados.rg, 30);

  if (!rg) {
    throw new Error('Informe o RG do representante legal.');
  }

  // Confere antes de cortar: "MGX" cortado viraria "MG" e gravaria uma UF
  // que a pessoa nao escolheu.
  const uf = limparCampo_(dados.uf, 10).toUpperCase();

  if (!/^[A-Z]{2}$/.test(uf)) {
    throw new Error('Informe a UF com duas letras (ex.: MG).');
  }

  return {
    equipe: equipe,
    status: status.id,
    nome: nome,
    nascimento: validarNascimento_(dados.nascimento),
    email: email,
    telefone: telefone,
    // CEP foi removido do cadastro; a coluna continua na planilha (para não
    // desalinhar os registros antigos), porém gravamos sempre vazio.
    cep: '',
    logradouro: exigirCampo_(dados.logradouro, 150, 'Informe o logradouro (rua, avenida).'),
    numero: exigirCampo_(dados.numero, 20, 'Informe o número do endereço.'),
    complemento: limparCampo_(dados.complemento, 60),
    bairro: exigirCampo_(dados.bairro, 80, 'Informe o bairro.'),
    cidade: exigirCampo_(dados.cidade, 80, 'Informe a cidade.'),
    uf: uf,
    rg: rg,
    cpf: cpf,
    ...validarCamposFiliacao_(dados)
  };
}

function validarCamposFiliacao_(dados) {
  const campos = {};
  // Clientes antigos podem omitir estes campos sem apagar valores já cadastrados.
  ['razaoSocial', 'coresOficiais', 'sedeCampo', 'enderecoEquipe', 'associacaoAnterior'].forEach(function (id) {
    if (Object.prototype.hasOwnProperty.call(dados, id)) {
      campos[id] = limparCampo_(dados[id], id === 'enderecoEquipe' ? 300 : 150);
    }
  });
  if (Object.prototype.hasOwnProperty.call(dados, 'observacoes')) {
    // Texto livre: mantém as quebras de linha, remove controles e limita o tamanho.
    campos.observacoes = String(dados.observacoes === null || dados.observacoes === undefined ? '' : dados.observacoes)
      .replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
    if (campos.observacoes.length > 1000) throw new Error('As observações devem ter no máximo 1.000 caracteres.');
  }
  if (Object.prototype.hasOwnProperty.call(dados, 'cnpjEquipe')) {
    campos.cnpjEquipe = somenteDigitos_(dados.cnpjEquipe);
    if (campos.cnpjEquipe && !cnpjAssociadoValido_(campos.cnpjEquipe)) {
      throw new Error('O CNPJ da equipe não é válido.');
    }
  }
  const opcoes = {
    tipoFiliacao: ['', 'inicial', 'renovacao'],
    vinculoAnterior: ['', 'sim', 'nao'],
    elegibilidadeConferida: ['', 'pendente', 'conferida']
  };
  Object.keys(opcoes).forEach(function (id) {
    if (!Object.prototype.hasOwnProperty.call(dados, id)) return;
    if (opcoes[id].indexOf(dados[id]) === -1) throw new Error('Opção inválida para ' + id + '.');
    campos[id] = dados[id];
  });
  if (Object.prototype.hasOwnProperty.call(dados, 'exercicioFiliacao')) {
    campos.exercicioFiliacao = limparCampo_(dados.exercicioFiliacao, 10);
    if (campos.exercicioFiliacao && !/^[1-9]\d{3}$/.test(campos.exercicioFiliacao)) {
      throw new Error('Informe o exercício da filiação com quatro dígitos.');
    }
  }
  if (Object.prototype.hasOwnProperty.call(dados, 'diretoriaComissao')) {
    const pessoas = dados.diretoriaComissao;
    if (!Array.isArray(pessoas) || pessoas.length > 100) {
      throw new Error('Informe uma relação de diretoria e comissão com até 100 pessoas.');
    }
    campos.diretoriaComissao = JSON.stringify(pessoas.map(function (pessoa) {
      if (!pessoa || typeof pessoa !== 'object') throw new Error('Pessoa inválida na diretoria/comissão.');
      const nome = exigirCampo_(pessoa.nome, 150, 'Informe o nome de cada pessoa da diretoria/comissão.');
      if (nome.split(' ').filter(Boolean).length < 2) throw new Error('Informe o nome completo na diretoria/comissão.');
      const cpf = somenteDigitos_(pessoa.cpf);
      if (!cpfValido_(cpf)) throw new Error('CPF inválido na diretoria/comissão: ' + nome + '.');
      return {
        nome: nome,
        cargo: exigirCampo_(pessoa.cargo, 100, 'Informe o cargo de ' + nome + '.'),
        cpf: cpf,
        rg: exigirCampo_(pessoa.rg, 30, 'Informe o RG de ' + nome + '.')
      };
    }));
  }
  return campos;
}

function cnpjAssociadoValido_(cnpj) {
  if (!/^\d{14}$/.test(cnpj) || /^(\d)\1{13}$/.test(cnpj)) return false;
  for (let tamanho = 12; tamanho <= 13; tamanho++) {
    let soma = 0;
    let peso = tamanho - 7;
    for (let i = 0; i < tamanho; i++) {
      soma += Number(cnpj.charAt(i)) * peso;
      peso = peso === 2 ? 9 : peso - 1;
    }
    const resto = soma % 11;
    if (Number(cnpj.charAt(tamanho)) !== (resto < 2 ? 0 : 11 - resto)) return false;
  }
  return true;
}

/**
 * Confere a data de nascimento e devolve no formato dd/mm/aaaa.
 * @param {string} valor Data no formato aaaa-mm-dd vinda do formulario.
 * @return {string}
 */
function validarNascimento_(valor) {
  const texto = limparCampo_(valor, 10);
  if (!texto) throw new Error('Informe a data de nascimento do representante legal.');
  const partes = texto.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (!partes) {
    throw new Error('Informe a data de nascimento do representante legal.');
  }

  const ano = Number(partes[1]);
  const mes = Number(partes[2]);
  const dia = Number(partes[3]);
  const data = new Date(ano, mes - 1, dia);

  if (data.getFullYear() !== ano || data.getMonth() !== mes - 1 || data.getDate() !== dia) {
    throw new Error('A data de nascimento informada não existe no calendário.');
  }

  const hoje = new Date();
  let idade = hoje.getFullYear() - ano;
  if (hoje.getMonth() < mes - 1 || (hoje.getMonth() === mes - 1 && hoje.getDate() < dia)) idade--;

  if (idade < 18) {
    throw new Error('O representante legal precisa ser maior de 18 anos.');
  }

  if (idade > 110) {
    throw new Error('Confira a data de nascimento: o ano informado está muito distante.');
  }

  return partes[3] + '/' + partes[2] + '/' + partes[1];
}

/**
 * Confere os digitos verificadores do CPF.
 * @param {string} cpf Somente digitos.
 * @return {boolean}
 */
function cpfValido_(cpf) {
  if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  for (let posicao = 9; posicao <= 10; posicao++) {
    let soma = 0;

    for (let i = 0; i < posicao; i++) {
      soma += Number(cpf.charAt(i)) * (posicao + 1 - i);
    }

    const resto = (soma * 10) % 11;
    const digito = resto === 10 ? 0 : resto;

    if (digito !== Number(cpf.charAt(posicao))) {
      return false;
    }
  }

  return true;
}

/**
 * Guarda um anexo na pasta da equipe e devolve a URL.
 * @param {Object} arquivo Objeto com nome, tipo, tamanho e base64.
 * @param {string} equipe
 * @param {Object} documento Item de ASSOCIADOS_DOCUMENTOS.
 * @return {string} URL do arquivo no Drive.
 */
function salvarDocumento_(arquivo, equipe, documento) {
  const tipo = String(arquivo.tipo || '').toLowerCase();

  if (ASSOCIADOS_TIPOS_ARQUIVO.indexOf(tipo) === -1) {
    throw new Error('O arquivo "' + documento.nome + '" deve ser PDF, JPG, PNG ou WEBP.');
  }

  const bytes = Utilities.base64Decode(arquivo.base64);

  if (bytes.length > CONFIG.associados.maxArquivoBytes) {
    throw new Error('O arquivo "' + documento.nome + '" passa de 5 MB. Reduza o tamanho e tente de novo.');
  }

  const dataLimpa = String(arquivo.data || '').replace(/[^\d]/g, '');
  const descLimpa = String(documento.nome || 'comprovante').replace(/[\\/:*?"<>|]+/g, '-').substring(0, 30);
  const ext = arquivo.nome && arquivo.nome.indexOf('.') !== -1 ? arquivo.nome.split('.').pop() : 'pdf';
  const nomeArquivo = 'DOC-' + dataLimpa + '-' + descLimpa + '.' + ext;

  const blob = Utilities.newBlob(bytes, arquivo.tipo || 'application/pdf', nomeArquivo);
  const pasta = pastaAssociados_();
  const file = pasta.createFile(blob);
  file.setDescription('Documento do associado: ' + equipe + ' - ' + documento.nome);

  return file.getUrl();
}

/**
 * Localiza ou cria a pasta Comprovantes - Financeiro no Drive.
 */
function pastaComprovantesFinanceiro_() {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty(CONFIG.financeiro.chavePasta);

  if (guardado) {
    try {
      const pasta = DriveApp.getFolderById(guardado);
      if (!pasta.isTrashed()) {
        return pasta;
      }
    } catch (e) {}
  }

  const raiz = pastaRaizProjeto_();
  const existentes = raiz.getFoldersByName(CONFIG.financeiro.pastaComprovantes);
  const pasta = existentes.hasNext()
    ? existentes.next()
    : raiz.createFolder(CONFIG.financeiro.pastaComprovantes);

  propriedades.setProperty(CONFIG.financeiro.chavePasta, pasta.getId());
  return pasta;
}

/**
 * Localiza ou cria a planilha AEUV - Financeiro na pasta raiz do projeto.
 */
function planilhaFinanceiro_() {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty(CONFIG.financeiro.chavePlanilha);

  if (guardado) {
    try {
      return SpreadsheetApp.openById(guardado);
    } catch (e) {}
  }

  const raiz = pastaRaizProjeto_();
  const existentes = raiz.getFilesByName(CONFIG.financeiro.planilha);
  let planilha;

  if (existentes.hasNext()) {
    planilha = SpreadsheetApp.openById(existentes.next().getId());
  } else {
    planilha = SpreadsheetApp.create(CONFIG.financeiro.planilha);
    DriveApp.getFileById(planilha.getId()).moveTo(raiz);
  }

  propriedades.setProperty(CONFIG.financeiro.chavePlanilha, planilha.getId());
  return planilha;
}

/**
 * Retorna a aba Movimentacoes com cabecalho garantido.
 */
function abaFinanceiro_() {
  const planilha = planilhaFinanceiro_();
  const aba = planilha.getSheetByName(CONFIG.financeiro.aba) || planilha.insertSheet(CONFIG.financeiro.aba);

  const titulos = FINANCEIRO_COLUNAS.map(function (c) { return c.titulo; });
  const primeira = aba.getRange(1, 1, 1, titulos.length).getValues()[0];
  const precisaCabecalho = titulos.some(function (titulo, i) {
    return String(primeira[i] || '') !== titulo;
  });

  if (precisaCabecalho) {
    aba.getRange(1, 1, 1, titulos.length).setValues([titulos]).setFontWeight('bold');
    aba.setFrozenRows(1);
  }

  return aba;
}

/******************************************************
 * GESTÃO DA COMISSÃO TÉCNICA DO CAMPEONATO
 ******************************************************/

  function chaveComissaoTecnicaCampeonato_(campeonatoId) {
    return 'aeuv.comissaoTecnica.campeonato.' + String(campeonatoId || '').trim();
  }

  function comissaoTecnicaCampeonato_(campeonatoId, persistirIds, recursos) {
    const lista = lerElencoBrutoOperacao_(campeonatoId, 'comissao', recursos);
    garantirIdsHistoricoElenco_(campeonatoId, 'comissao', lista, persistirIds, recursos);

      return lista.filter(function (item) {
        return item && typeof item === 'object' && String(item.nome || '').trim();
      }).map(function (item) {
        return Object.assign({
          id: String(item.id || '').trim() || gerarIdUnico_(),
          nome: limparCampo_(item.nome || '', 100),
          cargo: String(item.cargo || '').trim() || 'Comissão Técnica',
          telefone: String(item.telefone || '').trim(),
          email: String(item.email || '').trim(),
          cpf: somenteDigitos_(item.cpf || ''),
          rg: limparCampo_(item.rg || '', 30),
          foto: String(item.foto || '').trim(),
          dataNascimento: String(item.dataNascimento || '').trim(),
          timeVinculado: String(item.timeVinculado || '').trim()
        }, elencosParticionadosCutoverAtivo_() ? { ativo: item.ativo !== false } : {});
      });
  }

  function gravarComissaoTecnicaCampeonato_(campeonatoId, lista, recursos, historicoPreparado, listasPreparadas) {
    const validos = (lista || []).filter(function (item) {
      return item && typeof item === 'object' && String(item.nome || '').trim();
    }).map(function (item) {
      return Object.assign({
        id: String(item.id || '').trim() || gerarIdUnico_(),
        nome: limparCampo_(item.nome || '', 100),
        cargo: String(item.cargo || '').trim() || 'Comissão Técnica',
        telefone: String(item.telefone || '').trim(),
        email: String(item.email || '').trim(),
        cpf: somenteDigitos_(item.cpf || ''),
        rg: limparCampo_(item.rg || '', 30),
        foto: String(item.foto || '').trim(),
        dataNascimento: String(item.dataNascimento || '').trim(),
        timeVinculado: String(item.timeVinculado || '').trim()
      }, elencosParticionadosCutoverAtivo_() ? { ativo: item.ativo !== false } : {});
    });

    gravarElencoComHistorico_(campeonatoId, 'comissao', validos, historicoPreparado, listasPreparadas, recursos);
  }

  function listarComissaoTecnica() {
    sessaoCampeonato_();

    const campeonatos = campeonatosResumo_();

    return {
      campeonatos: campeonatos,
      cargos: COMISSAO_CARGOS.slice(),
      times: (function () {
        const times = {};

        campeonatos.forEach(function (campeonato) {
          times[campeonato.id] = timesCampeonato_(campeonato.id) || [];
        });

        return times;
      })(),
      registros: campeonatos.map(function (campeonato) {
        const comissao = comissaoTecnicaCampeonato_(campeonato.id);
        const times = timesCampeonato_(campeonato.id) || [];

        return {
          campeonatoId: campeonato.id,
          campeonatoNome: campeonato.nome,
          temporada: campeonato.temporada,
          status: campeonato.status,
          total: comissao.length,
          membros: comissao,
          times: times
        };
      })
    };
  }

  function salvarMembroComissao(payload) {
    sessaoCampeonato_();
    return salvarMembroComissaoInterno_(payload);
  }

  function salvarMembroComissaoInterno_(payload, contexto, solicitacaoElenco) {
    let inicioValidacao = Date.now();
    const dados = payload || {};
    const campeonatoId = String(dados.campeonatoId || '').trim();

    if (!campeonatoId) {
      throw new Error('Informe o campeonato válido.');
    }

    const nome = limparCampo_(dados.nome || '', 100);
    const cargo = validarCargoComissao_(dados.cargo);
    const rg = limparCampo_(dados.rg || '', 30);
    const telefone = String(dados.telefone || '').trim();
    const email = String(dados.email || '').trim();
    const cpf = validarCpfCadastroCampeonato_(dados.cpf, 'da comissão técnica');
    const foto = String(dados.foto || '').trim();
    const dataNascimento = validarDataNascimentoCampeonato_(dados.dataNascimento, 'da comissão técnica');
    let timeVinculado = solicitacaoElenco ? '' : validarTimeVinculadoCampeonato_(campeonatoId, dados.timeVinculado, 'da comissão técnica');

    if (!nome) {
      throw new Error('Informe o nome do membro.');
    }
    if (!foto) {
      throw new Error('Envie a foto do membro da comissão técnica.');
    }

    const lock = LockService.getScriptLock();
    registrarTempoCadastro_('validacao_leitura', inicioValidacao);
    medirFaseCadastro_('espera_lock', function () { lock.waitLock(30000); });
    let tela;
    const recursos = {};

    try {
      inicioValidacao = Date.now();
      const contextoAtual = validarAlvoElenco_(contexto, 'comissao', '', recursos, solicitacaoElenco);
      if (solicitacaoElenco) timeVinculado = validarTimeVinculadoCampeonato_(
        campeonatoId, contextoAtual.equipe.nome, 'da comissão técnica', recursos);
      const lista = medirRecursoCadastro_(recursos, 'lock_elenco_leitura', function () {
        return comissaoTecnicaCampeonato_(campeonatoId, false, recursos);
      });
      const validacaoDuplicata = validarDuplicataCadastroOperacao_(
        campeonatoId, 'comissao', nome, cpf, lista, '', recursos);

      if (!validacaoDuplicata.ok) {
        throw new Error(validacaoDuplicata.motivo);
      }

      validarCpfUnicoEntreCadastros_(campeonatoId, cpf, 'comissao', '', recursos);

      lista.push({
        id: gerarIdUnico_(),
        nome: nome,
        cargo: cargo,
        rg: rg,
        telefone: telefone,
        email: email,
        cpf: cpf,
        foto: foto,
        dataNascimento: dataNascimento,
        timeVinculado: timeVinculado
      });

      registrarTempoCadastro_('validacao_leitura', inicioValidacao);
      gravarComissaoTecnicaCampeonato_(campeonatoId, lista, recursos);
      if (contextoAtual) tela = medirFaseCadastro_('resposta', function () {
        return montarRespostaElenco_(contextoAtual, recursos.listas[campeonatoId], recursos);
      });
    } finally {
      delete recursos.arquivosDrive;
      lock.releaseLock();
    }

    if (!tela) tela = medirFaseCadastro_('resposta', function () { return respostaCadastro_(contexto); });
    tela.recado = 'Membro ' + nome + ' adicionado à comissão técnica. O histórico será consolidado em segundo plano.';
    return tela;
  }

  function atualizarMembroComissao(payload) {
    sessaoCampeonato_();
    return atualizarMembroComissaoInterno_(payload);
  }

  function atualizarMembroComissaoInterno_(payload, contexto, solicitacaoElenco) {
    let inicioValidacao = Date.now();
    const dados = payload || {};
    const campeonatoId = String(dados.campeonatoId || '').trim();
    const membroId = String(dados.membroId || '').trim();

    if (!campeonatoId || !membroId) {
      throw new Error('Informe campeonato e membro válidos.');
    }

    const nome = limparCampo_(dados.nome || '', 100);
    const cpf = validarCpfCadastroCampeonato_(dados.cpf, 'da comissão técnica');
    const foto = String(dados.foto || '').trim();
    const dataNascimento = validarDataNascimentoCampeonato_(dados.dataNascimento, 'da comissão técnica');
    let timeVinculado = solicitacaoElenco ? '' : validarTimeVinculadoCampeonato_(campeonatoId, dados.timeVinculado, 'da comissão técnica');

    if (!nome) {
      throw new Error('Informe o nome do membro.');
    }

    const lock = LockService.getScriptLock();
    registrarTempoCadastro_('validacao_leitura', inicioValidacao);
    medirFaseCadastro_('espera_lock', function () { lock.waitLock(30000); });
    let tela;
    const recursos = {};

    try {
      inicioValidacao = Date.now();
      const contextoAtual = validarAlvoElenco_(contexto, 'comissao', membroId, recursos, solicitacaoElenco);
      if (solicitacaoElenco) timeVinculado = validarTimeVinculadoCampeonato_(
        campeonatoId, contextoAtual.equipe.nome, 'da comissão técnica', recursos);
      const existentes = recursos.listaValidacao || medirRecursoCadastro_(recursos, 'lock_elenco_leitura', function () {
        return comissaoTecnicaCampeonato_(campeonatoId, false, recursos);
      });
      const membroExistente = existentes.find(function (item) { return item.id === membroId; });

      if (!membroExistente) {
        throw new Error('Membro não encontrado neste campeonato.');
      }
      const cargo = validarCargoComissao_(dados.cargo, membroExistente);
      const rg = Object.prototype.hasOwnProperty.call(dados, 'rg')
        ? limparCampo_(dados.rg || '', 30) : membroExistente.rg;
      const telefone = Object.prototype.hasOwnProperty.call(dados, 'telefone')
        ? String(dados.telefone || '').trim() : membroExistente.telefone;
      const email = Object.prototype.hasOwnProperty.call(dados, 'email')
        ? String(dados.email || '').trim() : membroExistente.email;
      if (!foto && !membroExistente.foto) {
        throw new Error('Envie a foto do membro da comissão técnica.');
      }
      const duplicata = validarDuplicataCadastroOperacao_(
        campeonatoId, 'comissao', nome, cpf, existentes, membroId, recursos);
      if (!duplicata.ok) throw new Error(duplicata.motivo);
      validarCpfUnicoEntreCadastros_(campeonatoId, cpf, 'comissao', '', recursos);

      const lista = existentes.map(function (item) {
        if (item.id === membroId) {
          return Object.assign({
            id: membroId,
            nome: nome,
            cargo: cargo,
            rg: rg,
            telefone: telefone,
            email: email,
            cpf: cpf,
            foto: foto || item.foto,
            dataNascimento: dataNascimento,
            timeVinculado: timeVinculado
          }, elencosParticionadosCutoverAtivo_() ? { ativo: item.ativo !== false } : {});
        }

        return item;
      });

      registrarTempoCadastro_('validacao_leitura', inicioValidacao);
      gravarComissaoTecnicaCampeonato_(campeonatoId, lista, recursos);
      if (contextoAtual) tela = medirFaseCadastro_('resposta', function () {
        return montarRespostaElenco_(contextoAtual, recursos.listas[campeonatoId], recursos);
      });
    } finally {
      delete recursos.arquivosDrive;
      lock.releaseLock();
    }

    if (!tela) tela = medirFaseCadastro_('resposta', function () { return respostaCadastro_(contexto); });
    tela.recado = 'Membro ' + nome + ' atualizado com sucesso. O histórico será consolidado em segundo plano.';
    return tela;
  }

  function removerMembroComissao(campeonatoId, membroId) {
    sessaoCampeonato_();
    return removerMembroComissaoInterno_(campeonatoId, membroId);
  }

  function removerMembroComissaoInterno_(campeonatoId, membroId, contexto, solicitacaoElenco) {
    return removerPessoaCampeonatoInterno_(campeonatoId, membroId, 'comissao', contexto, solicitacaoElenco);
  }

  /**
   * Detecta se um nome é similar a outro usando verificação simplificada.
   * Retorna true se os nomes são muito parecidos (possível duplicata).
   * @param {string} nome1
   * @param {string} nome2
   * @return {boolean}
   */
  function nomeSimilar_(nome1, nome2) {
    const n1 = String(nome1 || '').toLowerCase().trim();
    const n2 = String(nome2 || '').toLowerCase().trim();

    if (!n1 || !n2) return false;

    // Se um é substring do outro
    if (n1.indexOf(n2) !== -1 || n2.indexOf(n1) !== -1) return true;

    // Remover acentos, caracteres especiais e espaços extras
    const limpar = function (s) {
      return s.replace(/[àáäâãèéëêìíïîòóöôõùúüûç\s]/g, '').toLowerCase();
    };

    const l1 = limpar(n1);
    const l2 = limpar(n2);

    // Se forem iguais sem acentos
    if (l1 === l2) return true;

    // Se um é substring do outro (mesmo sem acentos)
    if (l1.indexOf(l2) !== -1 || l2.indexOf(l1) !== -1) return true;

    return false;
  }

  /**
   * Valida duplicatas de atleta verificando CPF e nome similar.
   * @param {string} nome
   * @param {string} cpf
   * @param {Array} lista
   * @param {string} atletaIdExcluir (opcional, para edição)
   * @return {Object} {ok: boolean, motivo: string}
   */
  function validarDuplicataAtleta_(nome, cpf, lista, atletaIdExcluir) {
    const cpfLimpo = somenteDigitos_(cpf || '');

    // Verificar CPF duplicado
    const cpfDuplicado = lista.some(function (a) {
      if (atletaIdExcluir && a.id === atletaIdExcluir) return false;
      return somenteDigitos_(a.cpf || '') === cpfLimpo;
    });

    if (cpfDuplicado) {
      return {
        ok: false,
        motivo: 'CPF já cadastrado: este CPF já pertence a outro atleta neste campeonato.'
      };
    }

    // Verificar nome similar
    const nomeSimilarEncontrado = lista.some(function (a) {
      if (atletaIdExcluir && a.id === atletaIdExcluir) return false;
      return nomeSimilar_(nome, a.nome);
    });

    if (nomeSimilarEncontrado) {
      return {
        ok: false,
        motivo: 'Nome similar já cadastrado: existe um atleta com nome muito parecido. Verifique se não é duplicata.'
      };
    }

    return { ok: true, motivo: '' };
  }

  /**
   * Valida duplicatas de comissionado verificando CPF e nome similar.
   * @param {string} nome
   * @param {string} cpf
   * @param {Array} lista
   * @param {string} comissionadoIdExcluir (opcional, para edição)
   * @return {Object} {ok: boolean, motivo: string}
   */
  function validarDuplicataComissao_(nome, cpf, lista, comissionadoIdExcluir) {
    // Verificar CPF duplicado (se fornecido)
    if (cpf) {
      const cpfLimpo = somenteDigitos_(cpf);
      const cpfDuplicado = lista.some(function (c) {
        if (comissionadoIdExcluir && c.id === comissionadoIdExcluir) return false;
        return somenteDigitos_(c.cpf || '') === cpfLimpo;
      });

      if (cpfDuplicado) {
        return {
          ok: false,
          motivo: 'CPF já cadastrado: este CPF já pertence a outro comissionado neste campeonato.'
        };
      }
    }

    // Verificar nome similar
    const nomeSimilarEncontrado = lista.some(function (c) {
      if (comissionadoIdExcluir && c.id === comissionadoIdExcluir) return false;
      return nomeSimilar_(nome, c.nome);
    });

    if (nomeSimilarEncontrado) {
      return {
        ok: false,
        motivo: 'Nome similar já cadastrado: existe um comissionado com nome muito parecido. Verifique se não é duplicata.'
      };
    }

    return { ok: true, motivo: '' };
  }

/******************************************************
 * FUNÇÕES AUXILIARES
 ******************************************************/

/**
 * Pasta raiz do projeto no Drive.
 * @return {DriveApp.Folder}
 */
function pastaRaizProjeto_() {
  try {
    return DriveApp.getFolderById(CONFIG.pastaRaizId);
  } catch (e) {
    throw new Error('Não foi possível abrir a pasta raiz do projeto no Drive (id '
      + CONFIG.pastaRaizId + '). Verifique se o seu e-mail tem acesso a ela.');
  }
}

/**
 * Gera um ID único baseado em UUID.
 * @return {string}
 */
function gerarIdUnico_() {
  return Utilities.getUuid();
}

/**
 * Limpa um campo: remove espaços, limita tamanho.
 * @param {string} valor
 * @param {number} tamanhoMax
 * @return {string}
 */
function limparCampo_(valor, tamanhoMax) {
  const texto = String(valor === null || valor === undefined ? '' : valor)
    .replace(/\s+/g, ' ')
    .trim();

  return tamanhoMax ? texto.substring(0, tamanhoMax) : texto;
}

/**
 * Extrai somente dígitos de uma string.
 * @param {string} valor
 * @return {string}
 */
function somenteDigitos_(valor) {
  return String(valor || '').replace(/\D/g, '');
}

/**
 * Exige e valida um campo de formulário.
 * @param {string} valor
 * @param {number} tamanhoMax
 * @param {string} mensagem Mensagem de erro.
 * @return {string}
 */
function exigirCampo_(valor, tamanhoMax, mensagem) {
  const texto = limparCampo_(valor, tamanhoMax);

  if (!texto) {
    throw new Error(mensagem || 'Este campo é obrigatório.');
  }

  return texto;
}

/**
 * Formata a data e hora atual para string "AAAA-MM-DD HH:mm:ss".
 * @param {Date} data
 * @return {string}
 */
function formatarDataHora_(data) {
  const d = data || new Date();

  const ano = d.getFullYear();
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  const hora = String(d.getHours()).padStart(2, '0');
  const minuto = String(d.getMinutes()).padStart(2, '0');
  const segundo = String(d.getSeconds()).padStart(2, '0');

  return ano + '-' + mes + '-' + dia + ' ' + hora + ':' + minuto + ':' + segundo;
}

/**
 * Localiza ou cria a planilha AEUV - Associados na pasta raiz do projeto.
 * @return {SpreadsheetApp.Spreadsheet}
 */
function planilhaAssociados_() {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty(CONFIG.associados.chavePlanilha);

  if (guardado) {
    try {
      return SpreadsheetApp.openById(guardado);
    } catch (e) {}
  }

  const raiz = pastaRaizProjeto_();
  const existentes = raiz.getFilesByName(CONFIG.associados.planilha);
  let planilha;

  if (existentes.hasNext()) {
    planilha = SpreadsheetApp.openById(existentes.next().getId());
  } else {
    planilha = SpreadsheetApp.create(CONFIG.associados.planilha);
    DriveApp.getFileById(planilha.getId()).moveTo(raiz);
  }

  propriedades.setProperty(CONFIG.associados.chavePlanilha, planilha.getId());
  return planilha;
}

/**
 * Localiza ou cria a pasta de documentos dos associados.
 * @return {DriveApp.Folder}
 */
function pastaAssociados_() {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty(CONFIG.associados.chavePasta);

  if (guardado) {
    try {
      const pasta = DriveApp.getFolderById(guardado);
      if (!pasta.isTrashed()) {
        return pasta;
      }
    } catch (e) {}
  }

  const raiz = pastaRaizProjeto_();
  const existentes = raiz.getFoldersByName(CONFIG.associados.pastaDocumentos);
  const pasta = existentes.hasNext()
    ? existentes.next()
    : raiz.createFolder(CONFIG.associados.pastaDocumentos);

  propriedades.setProperty(CONFIG.associados.chavePasta, pasta.getId());
  return pasta;
}

/**
 * Retorna a aba de associados com cabeçalho garantido.
 * @return {SpreadsheetApp.Sheet}
 */
function abaAssociados_() {
  const planilha = planilhaAssociados_();
  const aba = planilha.getSheetByName(CONFIG.associados.aba) || planilha.insertSheet(CONFIG.associados.aba);

  const titulos = ASSOCIADOS_COLUNAS.map(function (c) { return c.titulo; });
  if (aba.getMaxColumns() < titulos.length) {
    aba.insertColumnsAfter(aba.getMaxColumns(), titulos.length - aba.getMaxColumns());
  }
  const primeira = aba.getRange(1, 1, 1, titulos.length).getValues()[0];
  const precisaCabecalho = titulos.some(function (titulo, i) {
    return String(primeira[i] || '') !== titulo;
  });

  if (precisaCabecalho) {
    aba.getRange(1, 1, 1, titulos.length).setValues([titulos]).setFontWeight('bold');
    aba.setFrozenRows(1);
  }

  return aba;
}

/**
 * Edita uma punição, seja ela do controle do Python (TXT) ou retroativa (JSON).
 * Só admin e diretoria. Serve para corrigir dados que vieram errados, por exemplo
 * uma punição lançada com o nome da equipe no lugar do nome do atleta.
 *
 * No TXT, só a linha da punição é reescrita (preservando o alinhamento das
 * colunas) e a aprovação antiga é descartada se a identidade (nota + punido +
 * artigo) mudar. Se a nota for regerada pela automação Python, a linha volta ao
 * que está no texto da nota; por isso, corrija também o TXT da nota quando for o caso.
 * @param {Object} payload  { original: {nota,punido,artigo,retroativa}, dados: {campos novos} }
 * @return {{sucesso: boolean, mensagem: string}}
 */
function editarPunicao(payload) {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || (sessao.usuario.perfil !== 'admin' && sessao.usuario.perfil !== 'diretoria')) {
    throw new Error('Você não tem permissão para editar punições.');
  }

  const original = (payload && payload.original) || {};
  if (original.retroativa) {
    return editarPunicaoRetroativa(payload);
  }

  const novos = (payload && payload.dados) || {};
  const limpar = function (valor) {
    return String(valor === null || valor === undefined ? '' : valor).replace(/[|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  };
  const punido = limpar(novos.atleta || novos.punido);
  const equipe = limpar(novos.equipe);
  const artigo = limpar(novos.artigo);
  const nota = limpar(novos.nota);
  if (!punido || !equipe || !artigo || !nota) {
    throw new Error('Preencha Nota, Punido, Equipe e Artigo.');
  }

  const partidasTxt = limpar(novos.partidas);
  if (partidasTxt !== '' && partidasTxt !== '-' && !/^\d+$/.test(partidasTxt)) {
    throw new Error('Suspensão (partidas) deve ser um número inteiro maior ou igual a zero, ou vazio.');
  }

  const chaveOriginal = chavePunicao_(original);
  const chaveNova = chavePunicao_({ nota: nota, punido: punido, artigo: artigo });

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const arquivo = arquivoPunicoes_();
    const conteudo = arquivo.getBlob().getDataAsString('UTF-8');
    const linhas = conteudo.split(/\r?\n/);

    const lerLinha = function (linha) {
      const brutos = linha.split('|');
      const celulas = brutos.map(function (c) { return c.trim(); });
      const ehDado = celulas.length === PUNICOES_COLUNAS.length && celulas[0] && celulas[0].indexOf('NOTA') !== 0;
      if (!ehDado) return null;
      const reg = {};
      PUNICOES_COLUNAS.forEach(function (campo, i) { reg[campo] = celulas[i]; });
      return { brutos: brutos, reg: reg };
    };

    let indice = -1;
    linhas.forEach(function (linha, i) {
      const lida = lerLinha(linha);
      if (!lida) return;
      const chave = chavePunicao_(lida.reg);
      if (indice === -1 && chave === chaveOriginal) {
        indice = i;
      } else if (chaveNova !== chaveOriginal && chave === chaveNova) {
        throw new Error('Já existe outra punição com a mesma nota, punido e artigo. Revise os dados.');
      }
    });
    if (indice === -1) {
      throw new Error('Punição não encontrada no arquivo de controle. Recarregue a página.');
    }

    const lida = lerLinha(linhas[indice]);
    const atual = lida.reg;
    const campoOuAtual = function (chave, padrao) {
      return novos[chave] === undefined || novos[chave] === null ? padrao : limpar(novos[chave]);
    };
    const valores = Object.assign({}, atual, {
      nota: nota,
      dataNota: campoOuAtual('data_nota', atual.dataNota) || atual.dataNota,
      competicao: campoOuAtual('competicao', atual.competicao) || atual.competicao,
      dataJogo: campoOuAtual('data_jogo', atual.dataJogo) || atual.dataJogo,
      partida: campoOuAtual('partida', atual.partida) || atual.partida,
      equipe: equipe,
      punido: punido,
      tipo: campoOuAtual('tipo', atual.tipo) || atual.tipo,
      camisa: campoOuAtual('camisa', atual.camisa) || '-',
      artigo: artigo,
      partidas: partidasTxt === '' ? '-' : partidasTxt,
      decisao: campoOuAtual('decisao', atual.decisao) || atual.decisao
    });

    // Reescreve a linha mantendo a largura de cada coluna quando o valor cabe.
    const novosBrutos = lida.brutos.map(function (bruto, i) {
      const valor = String(valores[PUNICOES_COLUNAS[i]] === undefined ? '' : valores[PUNICOES_COLUNAS[i]]);
      const abre = /^ /.test(bruto) ? ' ' : '';
      const fecha = / $/.test(bruto) ? ' ' : '';
      const largura = bruto.length - abre.length - fecha.length;
      let celula = valor;
      while (celula.length < largura) celula += ' ';
      return abre + celula + fecha;
    });
    linhas[indice] = novosBrutos.join('|').replace(/\s+$/, '');

    arquivo.setContent(linhas.join('\n'));

    // Se a identidade mudou, a aprovação antiga se refere a outra punição.
    if (chaveNova !== chaveOriginal) {
      const aprovacoes = lerAprovacoesPunicoes_();
      if (aprovacoes[chaveOriginal]) {
        delete aprovacoes[chaveOriginal];
        gravarAprovacoesPunicoes_(aprovacoes);
      }
    }

    return {
      sucesso: true,
      mensagem: 'Punição atualizada. Se a nota for regerada pela automação, corrija também o texto da nota.'
    };
  } finally {
    lock.releaseLock();
  }
}

/******************************************************
 * RECIBOS (emissão avulsa de recibo em PDF, só admin/diretoria)
 *
 * Serve para qualquer necessidade: equipe ou pessoa que pagou algo e pede um
 * recibo. O usuário informa os dados, discrimina os itens e pode anexar o
 * comprovante. O PDF segue o padrão visual da associação. O histórico fica num
 * JSON na pasta raiz do projeto e os PDFs/comprovantes na subpasta "Recibos".
 ******************************************************/

const RECIBOS_CONFIG = {
  arquivo: 'AEUV - Recibos.json',
  chaveArquivo: 'RECIBOS_ARQUIVO_ID',
  pasta: 'Recibos',
  chavePasta: 'RECIBOS_PASTA_ID',
  maxArquivoBytes: 8 * 1024 * 1024,
  maxItens: 30,
  tiposComprovante: ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'],
  tiposComprovanteImagemPdf: ['image/jpeg', 'image/png'],
  exibirHistorico: 200
};

function exigirRecibos_() {
  const sessao = identificarUsuario_();
  if (!sessao.autorizado || !moduloLiberado_('recibos', sessao.usuario.perfil)) {
    throw new Error('Você não tem permissão para acessar os recibos.');
  }
  return sessao;
}

function arquivoRecibos_() {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty(RECIBOS_CONFIG.chaveArquivo);
  if (guardado) {
    try {
      const arquivo = DriveApp.getFileById(guardado);
      if (!arquivo.isTrashed()) return arquivo;
    } catch (e) {
      // Arquivo removido ou sem acesso: procura de novo.
    }
  }
  const raiz = pastaRaizProjeto_();
  const existentes = raiz.getFilesByName(RECIBOS_CONFIG.arquivo);
  const arquivo = existentes.hasNext()
    ? existentes.next()
    : raiz.createFile(Utilities.newBlob('{}', 'application/json', RECIBOS_CONFIG.arquivo));
  propriedades.setProperty(RECIBOS_CONFIG.chaveArquivo, arquivo.getId());
  return arquivo;
}

function pastaRecibos_() {
  const propriedades = PropertiesService.getScriptProperties();
  const guardado = propriedades.getProperty(RECIBOS_CONFIG.chavePasta);
  if (guardado) {
    try {
      const pasta = DriveApp.getFolderById(guardado);
      if (!pasta.isTrashed()) return pasta;
    } catch (e) {
      // Pasta removida ou sem acesso: recria.
    }
  }
  const raiz = pastaRaizProjeto_();
  const existentes = raiz.getFoldersByName(RECIBOS_CONFIG.pasta);
  const pasta = existentes.hasNext() ? existentes.next() : raiz.createFolder(RECIBOS_CONFIG.pasta);
  propriedades.setProperty(RECIBOS_CONFIG.chavePasta, pasta.getId());
  return pasta;
}

/**
 * Lê o histórico: { sequencias: { '2026': 3 }, recibos: [ ... mais antigo primeiro ] }.
 * Arquivo ausente ou inválido vale como histórico vazio.
 */
function lerRecibosDoc_() {
  let doc = {};
  try {
    doc = JSON.parse(arquivoRecibos_().getBlob().getDataAsString('UTF-8') || '{}');
  } catch (e) {
    doc = {};
  }
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) doc = {};
  if (!doc.sequencias || typeof doc.sequencias !== 'object') doc.sequencias = {};
  if (!Array.isArray(doc.recibos)) doc.recibos = [];
  return doc;
}

/** Monta o número do recibo, ex.: REC-2026-0007. */
function numeroReciboAvulso_(ano, sequencia) {
  return 'REC-' + ano + '-' + String(sequencia).padStart(4, '0');
}

/**
 * Converte valor digitado ("1.234,56", "1234.56" ou número) em número com 2 casas.
 * Devolve NaN quando não for um valor válido.
 */
function valorReciboParaNumero_(valor) {
  if (typeof valor === 'number') return Math.round(valor * 100) / 100;
  let texto = String(valor === null || valor === undefined ? '' : valor).replace(/[R$\s]/g, '');
  if (!texto) return NaN;
  if (texto.indexOf(',') !== -1) {
    texto = texto.replace(/\./g, '').replace(',', '.');
  }
  const n = Number(texto);
  return isFinite(n) ? Math.round(n * 100) / 100 : NaN;
}

/** Formata número como "1.234,56" (sem símbolo), sem depender do locale do Apps Script. */
function numeroReciboParaTexto_(numero) {
  const partes = (Math.round(Number(numero) * 100) / 100).toFixed(2).split('.');
  return partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + partes[1];
}

/** Data "yyyy-MM-dd" ou "dd/MM/yyyy" para "dd/MM/yyyy"; '' se inválida. */
function dataReciboParaBr_(valor) {
  const texto = String(valor || '').trim();
  let dia, mes, ano;
  let m = texto.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) { ano = m[1]; mes = m[2]; dia = m[3]; }
  else {
    m = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!m) return '';
    dia = m[1]; mes = m[2]; ano = m[3];
  }
  const data = new Date(Number(ano), Number(mes) - 1, Number(dia));
  if (data.getFullYear() !== Number(ano) || data.getMonth() !== Number(mes) - 1 || data.getDate() !== Number(dia)) return '';
  return dia + '/' + mes + '/' + ano;
}

/** CPF/CNPJ formatado; lança erro se tiver dígitos mas não for válido. */
function documentoReciboFormatado_(valor) {
  const d = somenteDigitos_(valor);
  if (!d) return '';
  if (d.length === 11 && cpfValido_(d)) {
    return d.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
  }
  if (d.length === 14 && cnpjAssociadoValido_(d)) {
    return d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
  }
  throw new Error('O CPF/CNPJ informado não é válido. Corrija ou deixe em branco.');
}

/**
 * Devolve o histórico de recibos e o próximo número previsto.
 * @return {{recibos: Array<Object>, total: number, proximoNumero: string, limite: number}}
 */
function listarRecibos() {
  exigirRecibos_();
  const doc = lerRecibosDoc_();
  const ano = Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'yyyy');
  const proxima = (Number(doc.sequencias[ano]) || 0) + 1;
  return {
    total: doc.recibos.length,
    limite: RECIBOS_CONFIG.exibirHistorico,
    proximoNumero: numeroReciboAvulso_(ano, proxima),
    recibos: doc.recibos.slice().reverse().slice(0, RECIBOS_CONFIG.exibirHistorico)
  };
}

/**
 * Valida e normaliza os dados enviados pela tela. Lança erro com mensagem clara.
 */
function normalizarDadosRecibo_(payload) {
  const dados = payload || {};
  const limpar = function (valor, max) {
    return String(valor === null || valor === undefined ? '' : valor).replace(/\s+/g, ' ').trim().slice(0, max);
  };

  const pagador = limpar(dados.pagador, 150);
  if (!pagador) throw new Error('Informe quem pagou (pessoa ou equipe).');

  const dataPagamento = dataReciboParaBr_(dados.dataPagamento);
  if (!dataPagamento) throw new Error('Informe a data do pagamento.');

  const bruto = Array.isArray(dados.itens) ? dados.itens : [];
  if (bruto.length > RECIBOS_CONFIG.maxItens) {
    throw new Error('O recibo aceita até ' + RECIBOS_CONFIG.maxItens + ' itens.');
  }
  const itens = [];
  bruto.forEach(function (item, i) {
    const descricao = limpar(item && item.descricao, 160);
    const vazio = item === null || item === undefined || (!descricao && String(item.valor === undefined || item.valor === null ? '' : item.valor).trim() === '');
    if (vazio) return;
    if (!descricao) throw new Error('Informe a descrição do item ' + (i + 1) + '.');
    const valor = valorReciboParaNumero_(item.valor);
    if (!isFinite(valor) || valor <= 0) throw new Error('O valor do item "' + descricao + '" deve ser maior que zero.');
    itens.push({ descricao: descricao, valor: valor });
  });
  if (!itens.length) throw new Error('Informe ao menos um item com descrição e valor.');

  const total = Math.round(itens.reduce(function (s, it) { return s + it.valor; }, 0) * 100) / 100;

  return {
    pagador: pagador,
    documento: documentoReciboFormatado_(dados.documento),
    equipe: limpar(dados.equipe, 100),
    referente: limpar(dados.referente, 200),
    dataPagamento: dataPagamento,
    formaPagamento: limpar(dados.formaPagamento, 60),
    identificador: limpar(dados.identificador, 200),
    observacoes: limpar(dados.observacoes, 500),
    itens: itens,
    total: total
  };
}

/**
 * Gera o recibo em PDF, guarda no Drive e registra no histórico.
 * @param {Object} payload  Dados do recibo + comprovante opcional { nome, tipo, base64 }.
 * @return {{nome: string, mimeType: string, base64: string, numero: string, url: string, comprovanteUrl: string, aviso: string}}
 */
function gerarRecibo(payload) {
  const sessao = exigirRecibos_();
  const dados = normalizarDadosRecibo_(payload);

  // Valida o comprovante antes de consumir um número de recibo.
  const comp = payload && payload.comprovante && payload.comprovante.base64 ? payload.comprovante : null;
  let compBytes = null;
  let compTipo = '';
  if (comp) {
    compTipo = String(comp.tipo || '').toLowerCase();
    if (RECIBOS_CONFIG.tiposComprovante.indexOf(compTipo) === -1) {
      throw new Error('O comprovante deve ser PDF, JPG, PNG ou WEBP.');
    }
    compBytes = Utilities.base64Decode(comp.base64);
    if (compBytes.length > RECIBOS_CONFIG.maxArquivoBytes) {
      throw new Error('O comprovante excede o tamanho máximo permitido de 8 MB.');
    }
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const arquivoDoc = arquivoRecibos_();
    const doc = lerRecibosDoc_();
    const agora = new Date();
    const ano = Utilities.formatDate(agora, 'America/Sao_Paulo', 'yyyy');
    const sequencia = (Number(doc.sequencias[ano]) || 0) + 1;
    const numero = numeroReciboAvulso_(ano, sequencia);
    const e = escaparHtmlDoc_;
    const pasta = pastaRecibos_();

    // Guarda o comprovante no Drive (PDF ou imagem).
    let comprovanteUrl = '';
    let comprovanteNome = '';
    let comprovanteImagem = '';
    let comprovantePdf = false;
    let aviso = '';
    if (compBytes) {
      const ext = compTipo === 'application/pdf' ? 'pdf' : compTipo.split('/')[1].replace('jpeg', 'jpg');
      comprovanteNome = 'COMP ' + numero + ' - ' + dados.pagador.replace(/[\\/:*?"<>|]+/g, '-').slice(0, 40) + '.' + ext;
      const arquivoComp = pasta.createFile(Utilities.newBlob(compBytes, compTipo, comprovanteNome));
      arquivoComp.setDescription('Comprovante do recibo ' + numero);
      comprovanteUrl = arquivoComp.getUrl();
      if (RECIBOS_CONFIG.tiposComprovanteImagemPdf.indexOf(compTipo) !== -1) {
        comprovanteImagem = 'data:' + compTipo + ';base64,' + Utilities.base64Encode(compBytes);
      } else if (compTipo === 'application/pdf') {
        // PDF não pode ser unido aqui (Apps Script não manipula PDFs): a tela junta o
        // comprovante ao final do recibo e devolve o PDF final por atualizarPdfRecibo.
        comprovantePdf = true;
      } else {
        aviso = 'O comprovante em WEBP foi arquivado no Drive, mas não pôde ser incorporado ao recibo. Envie-o junto, se necessário.';
      }
    }

    const extenso = valorPorExtenso_(numeroReciboParaTexto_(dados.total));
    const linhasItens = dados.itens.map(function (it, i) {
      return '<tr><td class="n">' + (i + 1) + '</td><td>' + e(it.descricao) + '</td>'
        + '<td class="v">R$ ' + e(numeroReciboParaTexto_(it.valor)) + '</td></tr>';
    }).join('');

    const layout = layoutDocumentoFiliacao_({ cabecalho: 'Recibo · AEUV' });
    const cssExtra = '<style>'
      + 'table.itens { width: 100%; border-collapse: collapse; margin: 6px 0 10px; }'
      + 'table.itens th, table.itens td { border: 1px solid #d1d5db; padding: 6px 8px; font-size: 10.5pt; text-align: left; }'
      + 'table.itens th { background: #0B3D91; color: #fff; }'
      + 'table.itens td.n { width: 28px; text-align: center; }'
      + 'table.itens td.v, table.itens th.v { text-align: right; white-space: nowrap; }'
      + 'table.itens tfoot td { font-weight: bold; background: #eaf1fb; }'
      + '.anexo-pagina { page-break-before: always; text-align: center; }'
      + '.anexo-pagina img { max-width: 100%; max-height: 215mm; margin-top: 8px; }'
      + '</style>';

    const html = '<!DOCTYPE html><html><head><meta charset="utf-8">' + layout.css + cssExtra + '</head><body>'
      + layout.topo
      + '<h1 class="doc">RECIBO</h1>'
      + (dados.referente ? '<p class="subtitulo">' + e(dados.referente) + '</p>' : '')
      + '<p class="numero">Recibo nº: ' + e(numero) + '</p>'
      + '<div class="secao">IDENTIFICAÇÃO</div>'
      + '<div class="linha"><b>Recebedora:</b> ' + e(ASSOCIACAO_NOME) + '</div>'
      + '<div class="linha"><b>CNPJ da AEUV:</b> ' + e(AEUV_CNPJ) + '</div>'
      + '<div class="linha"><b>Pagador:</b> ' + e(dados.pagador) + '</div>'
      + (dados.documento ? '<div class="linha"><b>CPF / CNPJ do pagador:</b> ' + e(dados.documento) + '</div>' : '')
      + (dados.equipe ? '<div class="linha"><b>Equipe:</b> ' + e(dados.equipe) + '</div>' : '')
      + '<div class="destaque"><b>VALOR RECEBIDO: R$ ' + e(numeroReciboParaTexto_(dados.total)) + '</b><br>'
      + 'Recebemos de <b>' + e(dados.pagador) + '</b> a importância de <b>R$ ' + e(numeroReciboParaTexto_(dados.total))
      + (extenso ? ' (' + e(extenso) + ')' : '') + '</b>'
      + (dados.referente ? ', referente a <b>' + e(dados.referente) + '</b>' : '')
      + ', conforme discriminado abaixo.</div>'
      + '<div class="secao">DISCRIMINAÇÃO</div>'
      + '<table class="itens"><thead><tr><th class="n">#</th><th>Descrição</th><th class="v">Valor</th></tr></thead>'
      + '<tbody>' + linhasItens + '</tbody>'
      + '<tfoot><tr><td></td><td>Total</td><td class="v">R$ ' + e(numeroReciboParaTexto_(dados.total)) + '</td></tr></tfoot></table>'
      + '<div class="secao">DADOS DO PAGAMENTO</div>'
      + '<div class="linha"><b>Data do pagamento:</b> ' + e(dados.dataPagamento) + '</div>'
      + '<div class="linha"><b>Forma de pagamento:</b> ' + e(dados.formaPagamento || 'N/A') + '</div>'
      + '<div class="linha"><b>Identificador / referência do comprovante:</b> ' + identificadorComoLink_(dados.identificador) + '</div>'
      + (comprovanteNome ? '<div class="linha"><b>Comprovante:</b> '
        + (comprovanteImagem || comprovantePdf ? 'anexado ao final deste recibo.' : 'arquivado pela associação (' + e(comprovanteNome) + ').') + '</div>' : '')
      + (dados.observacoes ? '<div class="linha"><b>Observações:</b> ' + e(dados.observacoes) + '</div>' : '')
      + '<p>Damos quitação exclusivamente ao valor e à obrigação descritos neste recibo.</p>'
      + blocoAssinaturaFiliacao_('Uberlândia/MG', dataPorExtenso_(agora))
      + '<div class="rodape">' + e(ASSOCIACAO_NOME) + ' · Recibo ' + e(numero) + '</div>'
      + (comprovanteImagem
        ? '<div class="anexo-pagina"><div class="secao">COMPROVANTE ANEXO</div><img src="' + e(comprovanteImagem) + '" alt="Comprovante"></div>'
        : '')
      + '</body></html>';

    const nomeArquivo = nomeArquivoDocumento_('Recibo ' + numero + ' - ' + dados.pagador);
    const pdf = Utilities.newBlob(html, 'text/html', 'recibo.html').getAs('application/pdf').setName(nomeArquivo);
    const arquivoPdf = pasta.createFile(pdf);
    arquivoPdf.setDescription('Recibo ' + numero + ' emitido por ' + sessao.email);

    doc.sequencias[ano] = sequencia;
    doc.recibos.push({
      numero: numero,
      emitidoEm: formatarDataHora_(agora),
      emitidoPor: sessao.email,
      pagador: dados.pagador,
      documento: dados.documento,
      equipe: dados.equipe,
      referente: dados.referente,
      dataPagamento: dados.dataPagamento,
      formaPagamento: dados.formaPagamento,
      identificador: dados.identificador,
      observacoes: dados.observacoes,
      itens: dados.itens,
      total: dados.total,
      pdfUrl: arquivoPdf.getUrl(),
      pdfId: arquivoPdf.getId(),
      comprovanteUrl: comprovanteUrl,
      comprovanteNome: comprovanteNome
    });
    arquivoDoc.setContent(JSON.stringify(doc));

    return {
      nome: nomeArquivo,
      mimeType: 'application/pdf',
      base64: Utilities.base64Encode(pdf.getBytes()),
      numero: numero,
      url: arquivoPdf.getUrl(),
      comprovanteUrl: comprovanteUrl,
      comprovantePdf: comprovantePdf,
      aviso: aviso
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Substitui o PDF arquivado de um recibo pela versão final (recibo + comprovante em
 * PDF unidos pela tela). O arquivo antigo vai para a lixeira do Drive.
 * @param {string} numero  Número do recibo (ex.: REC-2026-0002).
 * @param {string} base64  PDF final em base64.
 * @return {{url: string}}
 */
function atualizarPdfRecibo(numero, base64) {
  const sessao = exigirRecibos_();
  const alvo = String(numero || '').trim();
  if (!/^REC-\d{4}-\d{4}$/.test(alvo)) throw new Error('Número de recibo inválido.');
  const bytes = Utilities.base64Decode(String(base64 || ''));
  if (!bytes.length) throw new Error('PDF vazio.');
  if (bytes.length > RECIBOS_CONFIG.maxArquivoBytes * 2) throw new Error('O PDF final excede o tamanho permitido.');
  // Confere a assinatura de PDF para não gravar outro tipo de arquivo no lugar do recibo.
  const cabecalho = String.fromCharCode(bytes[0] & 255, bytes[1] & 255, bytes[2] & 255, bytes[3] & 255);
  if (cabecalho !== '%PDF') throw new Error('O arquivo enviado não é um PDF.');

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const arquivoDoc = arquivoRecibos_();
    const doc = lerRecibosDoc_();
    const registro = doc.recibos.filter(function (r) { return r.numero === alvo; })[0];
    if (!registro) throw new Error('Recibo não encontrado: ' + alvo);

    const achado = String(registro.pdfId || '') || ((String(registro.pdfUrl || '').match(/\/d\/([^/]+)/) || [])[1] || '');
    let nome = 'Recibo ' + alvo + '.pdf';
    let antigo = null;
    if (achado) {
      try {
        antigo = DriveApp.getFileById(achado);
        nome = antigo.getName();
      } catch (e) {
        antigo = null;
      }
    }
    const novo = pastaRecibos_().createFile(Utilities.newBlob(bytes, 'application/pdf', nome));
    novo.setDescription('Recibo ' + alvo + ' com comprovante anexado, emitido por ' + sessao.email);
    if (antigo) antigo.setTrashed(true);

    registro.pdfUrl = novo.getUrl();
    registro.pdfId = novo.getId();
    arquivoDoc.setContent(JSON.stringify(doc));
    return { url: registro.pdfUrl };
  } finally {
    lock.releaseLock();
  }
}
