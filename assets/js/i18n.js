'use strict';

/*
 * i18n
 * English lives in index.html, so the page reads fine without JavaScript.
 * Portuguese lives here, keyed by each element's data-i18n attribute.
 * Values may contain simple inline markup (<em>).
 */

const PT = {
  'meta.title': 'Mateus Rakoski · Engenheiro de Software Full-stack',
  'a11y.skip': 'Pular para o conteúdo',
  'a11y.boot': 'Sequência de inicialização: iniciar sistema? sim. Iniciando portfólio.',
  'a11y.top': 'Voltar ao topo',
  'a11y.nav': 'Principal',

  'nav.home': 'início',
  'nav.about': 'sobre',
  'nav.experience': 'experiência',
  'nav.projects': 'projetos',
  'nav.education': 'formação',
  'nav.contact': 'contato',
  'nav.cv': 'currículo',

  'side.time': 'hora local',
  'side.best': 'melhor visualizado em 1024×768<br>em qualquer navegador',


  'hero.welcome': 'Bem-vindo ao meu portfolio!',
  'hero.role': 'engenheiro de software full-stack',
  'hero.desc': 'Trabalho no problema inteiro: Java, Spring Boot e Node.js no servidor, React, Next.js e Angular na tela, SQL por baixo. Ultimamente uso IA para substituir código legado mais rápido, sem pular code review, observabilidade nem o cuidado com os dados do cliente.',
  'hero.ctaWork': './ver-projetos',
  'hero.ctaTalk': './fale-comigo',
  'hero.ctaCv': 'curriculo.pdf',

  'nf.os': 'Engenheiro de Software Full-stack',
  'nf.status': 'entregando em produção',

  'stats.years': 'anos entregando código em produção, desde jun 2023',
  'stats.yearsLink': 'Ápice → Nextage',
  'stats.growth': 'de crescimento de usuários depois que liderei a refatoração da autenticação',
  'stats.growthLink': 'Unifatecie · auth',
  'stats.projects': 'projetos no ar, feitos fora do expediente',
  'stats.projectsLink': 'projetos',
  'stats.degree': 'Bacharelado em Engenharia de Software no IFPR, previsto para dezembro',
  'stats.degreeLink': 'formação',

  'about.title': 'Engenharia de software, <em>do front ao back.</em>',
  'about.p1': 'Sou engenheiro full-stack brasileiro e estudante de Engenharia de Software no Instituto Federal do Paraná. Escrevo código em produção desde 2023, de sistemas ERP até a tela de login de uma startup universitária.',
  'about.p2': 'Gosto de cuidar do fluxo inteiro: modelar os dados, desenhar a API, construir a interface e colocar tudo na nuvem. Ultimamente uso IA para modernizar sistemas legados mais rápido, mantendo o que não dá para pular: code review, observabilidade e cuidado com os dados do cliente.',
  'about.win': 'sobre.txt - Bloco de Notas',
  'about.winMenu': 'Arquivo  Editar  Formatar  Exibir  Ajuda',
  'about.k1': 'local',
  'about.k2': 'curso',
  'about.k3': 'idiomas',
  'about.f1': 'Paraná · Brasil · UTC−3',
  'about.f2': 'Bacharelado em Engenharia de Software · IFPR, dez 2026',
  'about.f3': 'Português e inglês',
  'about.c1': 'APIs e serviços em Java com Spring Boot e em Node.js, sobre bancos relacionais que precisam continuar consistentes.',
  'about.c2': 'Interfaces em React, Next.js e Angular, responsivas e pensadas para quem está do outro lado da tela.',
  'about.c3': 'AWS e Azure: EC2, S3, Blob Storage e Docker, para o produto continuar no ar enquanto a base de usuários cresce.',
  'about.c4t': 'ia-no-processo',
  'about.c4': 'Claude Code para acelerar entregas e a modernização de legado, com review e testes ainda decidindo o que vai para produção.',

  'exp.title': 'Entregue em <em>produção.</em>',
  'exp.sub': 'Os sistemas em que trabalhei, a stack em que rodavam e o que mudou por causa disso.',
  'exp.role': 'Engenheiro de Software Full-stack',
  'exp.current': 'atual',
  'exp.brazil': 'Brasil',

  'exp.nextage.date': 'jun 2025 — atual',
  'exp.nextage.summary': 'Sistemas ERP B2B, do PHP legado ao Java e React modernos, com IA no processo e as salvaguardas ligadas.',
  'exp.nextage.b1': 'Participei da implementação de sistemas ERP B2B com PHP, Laravel e jQuery.',
  'exp.nextage.b2': 'Construí sistemas escaláveis com arquiteturas distribuídas e microsserviços, usando MySQL e PostgreSQL para manter a integridade dos dados em múltiplos nós de banco de dados.',
  'exp.nextage.b3': 'Liderei a implementação de sistemas B2B com Java, Spring Boot e React.js.',
  'exp.nextage.b4': 'Desenvolvi sistemas novos com Claude Code e IA para aumentar a produtividade e substituir partes de sistemas legados por soluções modernas, sem abrir mão dos processos necessários, de code review, de observabilidade e do cuidado com a proteção dos dados dos clientes.',

  'exp.unifatecie.date': 'mar 2024 — jun 2025',
  'exp.unifatecie.kpi': 'usuários',
  'exp.unifatecie.summary': 'Engenharia de produto em ritmo de startup: autenticação, UX e a infraestrutura Azure por baixo.',
  'exp.unifatecie.b1': 'Liderei a refatoração do sistema de autenticação do site da nossa startup, que resolveu um grande problema de negócio e aumentou o crescimento de usuários em 25%.',
  'exp.unifatecie.b2': 'Participei do redesign de UI/UX dos nossos principais serviços B2C e da refatoração da maior parte dos serviços de back-end, buscando desempenho e escalabilidade com Azure e Blob Storage.',
  'exp.unifatecie.b3': 'Usei serviços Azure para escalar a plataforma para novos usuários, mantendo nossos produtos escaláveis e com alta disponibilidade.',

  'exp.apice.date': 'jun 2023 — mar 2024',
  'exp.apice.summary': 'Onde a produção começou: APIs em Express, interfaces em React e Redux, rodando na AWS.',
  'exp.apice.b1': 'Construí e mantive APIs de back-end com Express.js, Node.js, TypeScript e JavaScript, e o front-end com React.js e Redux, além de projetos em MySQL, também na AWS.',

  'proj.title': 'Fora do <em>expediente.</em>',
  'proj.sub': 'Um trabalho de faculdade que levei longe demais, um cliente de verdade e um produto nascido de uma frustração.',
  'proj.new': 'NOVO!',
  'proj.nahero.tag': 'produto · no ar',
  'proj.nahero.desc': 'Simulados gratuitos. Começou quando não encontrei bons simulados para a prova AWS Cloud Practitioner, então eu mesmo fiz, com Python cuidando da coleta de dados.',
  'proj.divulgaif.tag': 'plataforma · faculdade',
  'proj.divulgaif.desc': 'Vitrine de projetos para estudantes do IFPR. Era trabalho de curso, mas exagerei: pipelines de CI/CD, padrões de projeto e arquitetura de microsserviços, para mostrar que dá para lidar com complexidade.',
  'proj.amaer.tag': 'cliente real · projeto de extensão',
  'proj.amaer.desc': 'Site da associação aeronáutica local. Projeto de extensão feito por um time grande usando Scrum de verdade, e ainda um dos meus favoritos.',

  'stack.title': 'Ferramentas que uso <em>todo dia.</em>',
  'stack.languages': 'linguagens',
  'stack.microservices': 'microsserviços',
  'stack.data': 'dados',
  'stack.testing': 'testes-ia',
  'stack.human': 'humano',
  'stack.agile': 'metodologias ágeis',
  'stack.communication': 'comunicação eficaz',
  'stack.problem': 'resolução de problemas',
  'stack.teamwork': 'trabalho em equipe',
  'stack.time': 'gestão do tempo',
  'stack.stress': 'gestão do estresse',
  'stack.resilience': 'resiliência',
  'stack.neighbor': 'bom vizinho',
  'stack.sum': '7 diretórios, 41 arquivos',

  'edu.title': 'Ainda em <em>treinamento.</em>',
  'edu.kDegree': 'curso',
  'edu.kSchool': 'instituição',
  'edu.kPeriod': 'período',
  'edu.kStatus': 'status',
  'edu.degree': 'Bacharelado em Engenharia de Software',
  'edu.school': 'Instituto Federal do Paraná · IFPR',
  'edu.date': '2023 — dez 2026 (previsto)',
  'edu.uc': 'diploma em construção',
  'edu.note': 'De onde vieram o DivulgaIF e o Amaer.',
  'edu.causeLabel': 'voluntário',
  'edu.causeTitle': 'Ajude a SPAP!',
  'edu.causeText': 'A sociedade protetora dos animais de Paranavaí. A Cleo aprova esta mensagem.',

  'contact.title': 'Vamos construir <em>algo.</em>',
  'contact.sub': 'Uma vaga, um projeto ou um problema difícil. Meu e-mail está aberto.',
  'contact.phone': 'telefone',
  'contact.cvLink': 'abrir o currículo ↗',
  'contact.location': 'local',
  'contact.locationText': 'Paraná, Brasil · UTC−3',
  'contact.hint': 'este terminal funciona. digite <kbd>help</kbd> e aperte enter.',
  'foot.counter': 'você já visitou esta página',
  'foot.times': 'vez(es) neste navegador',
  'foot.ring': 'o webring do Rakoski',
  'foot.prev': 'anterior',
  'foot.next': 'próximo',
  'foot.random': 'aleatório',
  'foot.updated': 'última atualização'
};

(function () {
  const STORAGE_KEY = 'preferredLanguage';
  const SUPPORTED = ['en', 'pt-br'];
  const listeners = [];
  let current = 'en';

  function initialLang() {
    const q = (location.search.match(/[?&]lang=(pt|en)/i) || [])[1];
    if (q) return q.toLowerCase() === 'pt' ? 'pt-br' : 'en';
    let stored = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (_) {}
    if (SUPPORTED.includes(stored)) return stored;
    return /^pt/i.test(navigator.language || '') ? 'pt-br' : 'en';
  }

  function apply(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      if (el.__en === undefined) el.__en = el.innerHTML;
      const key = el.getAttribute('data-i18n');
      let value = el.__en;
      if (lang === 'pt-br') {
        if (PT[key] !== undefined) value = PT[key];
        else console.warn('[i18n] missing pt key:', key);
      }
      if (el.tagName === 'TITLE') document.title = value;
      else if (el.innerHTML !== value) el.innerHTML = value;
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      if (el.__enAria === undefined) el.__enAria = el.getAttribute('aria-label');
      const v = lang === 'pt-br' ? PT[el.getAttribute('data-i18n-aria')] : undefined;
      el.setAttribute('aria-label', v !== undefined ? v : el.__enAria);
    });

    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
  }

  function setLanguage(lang, persist = true) {
    if (!SUPPORTED.includes(lang)) lang = 'en';
    current = lang;
    document.documentElement.lang = lang === 'pt-br' ? 'pt-BR' : 'en';
    apply(lang);
    document.documentElement.classList.remove('i18n-pending');
    if (persist) { try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {} }
    listeners.forEach(fn => fn(lang));
  }

  window.I18N = {
    get lang() { return current; },
    set: setLanguage,
    onChange(fn) { listeners.push(fn); }
  };

  setLanguage(initialLang(), false);

  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
})();
