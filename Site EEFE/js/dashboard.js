// EEFE — Dashboard Core

// =====================
//  DATA
// =====================
const DEFAULT_POSTS = [
  {
    id: 1,
    titulo: 'Inscrições para o ENEM 2025 abertas — prazo até 28 de junho',
    excerpt: 'A Escola Estadual Frei Eustáquio informa que as inscrições para o ENEM 2025 estão abertas até o dia 28 de junho. Alunos do 3° ano devem comparecer à secretaria com RG, CPF e comprovante de residência para regularizar a situação. O ENEM será aplicado nos dias 02 e 03 de novembro de 2025.',
    categoria: 'aviso',
    data: '2025-06-10',
    autor: 'Secretaria Escolar',
    publicado: true
  },
  {
    id: 2,
    titulo: '12ª Gincana Cultural EEFE — Tema: "Minas Gerais: Raízes e Futuro"',
    excerpt: 'A 12ª edição da Gincana Cultural da EEFE está confirmada para o dia 10 de julho! Este ano o tema celebra a cultura e identidade mineira. Cada turma deverá apresentar um trabalho artístico, uma pesquisa histórica e participar das provas esportivas. Inscrições abertas até 30 de junho.',
    categoria: 'evento',
    data: '2025-06-08',
    autor: 'Coordenação Pedagógica',
    publicado: true
  },
  {
    id: 3,
    titulo: 'EEFE conquista 3 ouros na Olimpíada de Matemática Regional',
    excerpt: 'Parabéns aos alunos que representaram nossa escola na fase regional das Olimpíadas de Matemática! A E.E. Frei Eustáquio conquistou 3 medalhas de ouro, 2 de prata e 1 de bronze — o melhor resultado da história da escola na competição. Os campeões irão para a fase estadual em agosto.',
    categoria: 'noticia',
    data: '2025-06-05',
    autor: 'Prof. João Victor',
    publicado: true
  },
  {
    id: 4,
    titulo: 'Reunião de Pais e Mestres — 2º Bimestre · 15 de julho',
    excerpt: 'A reunião bimestral de pais e responsáveis acontecerá no dia 15 de julho de 2025, das 14h às 17h30, no auditório da escola. Será apresentado o desempenho das turmas no 2° bimestre e discutidas ações de apoio pedagógico. A presença dos responsáveis é imprescindível.',
    categoria: 'comunicado',
    data: '2025-06-03',
    autor: 'Direção',
    publicado: true
  },
  {
    id: 5,
    titulo: 'Torneio Esportivo Inter-Turmas — Futsal e Vôlei',
    excerpt: 'O Torneio Esportivo Inter-Turmas acontecerá nos dias 20 e 21 de junho, a partir das 7h30 na quadra poliesportiva. Modalidades: futsal masculino/feminino e vôlei misto. Inscrições pelo professor de Educação Física até 17 de junho. Venha torcer e representar sua turma!',
    categoria: 'esporte',
    data: '2025-06-01',
    autor: 'Prof. Educação Física',
    publicado: true
  },
  {
    id: 6,
    titulo: 'Semana do Meio Ambiente — Plantio de Mudas e Exposição Fotográfica',
    excerpt: 'Em comemoração ao Dia Mundial do Meio Ambiente, a EEFE realizará uma série de atividades especiais na semana de 5 a 9 de junho: plantio de mudas no jardim da escola, palestra com biólogo da EMATER, exposição fotográfica sobre o Rio das Velhas e concurso de desenho ambiental para o Ensino Fundamental.',
    categoria: 'evento',
    data: '2025-05-28',
    autor: 'Professores de Ciências',
    publicado: true
  },
  {
    id: 7,
    titulo: 'Calendário de Recuperação Paralela — 1º Semestre',
    excerpt: 'Informamos que a recuperação paralela do 1º semestre ocorrerá às terças e quintas-feiras, das 17h às 18h. Alunos com nota abaixo de 60 em qualquer disciplina devem comparecer obrigatoriamente. O cronograma completo por disciplina está disponível na secretaria e no mural da escola.',
    categoria: 'comunicado',
    data: '2025-05-22',
    autor: 'Coordenação',
    publicado: true
  },
  {
    id: 8,
    titulo: 'Visita Pedagógica ao Museu Regional de Curvelo',
    excerpt: 'As turmas do 8° e 9° ano do Ensino Fundamental e 2° ano do Ensino Médio realizarão visita pedagógica ao Museu Regional de Curvelo no dia 25 de junho. A saída será às 7h00 da escola. Os alunos devem trazer autorização assinada pelos responsáveis até o dia 20/06.',
    categoria: 'evento',
    data: '2025-05-18',
    autor: 'Coord. de Turno',
    publicado: true
  }
];

const EVENTS = [
  { dia:'20', mes:'Jun', titulo:'Torneio Esportivo Inter-Turmas', local:'Quadra poliesportiva', hora:'07h30' },
  { dia:'28', mes:'Jun', titulo:'Prazo ENEM — Inscrições encerram', local:'Portal INEP (online)', hora:'23h59' },
  { dia:'05', mes:'Jul', titulo:'Provas do 2° Bimestre — início', local:'Salas de aula', hora:'07h30' },
  { dia:'10', mes:'Jul', titulo:'12ª Gincana Cultural EEFE', local:'Pátio e quadra escolar', hora:'08h00' },
  { dia:'15', mes:'Jul', titulo:'Reunião de Pais e Mestres', local:'Auditório', hora:'14h00' },
  { dia:'31', mes:'Jul', titulo:'Início do Recesso Escolar', local:'—', hora:'—' },
];

const CAT = {
  aviso:      { label:'Aviso',      icon:'fa-exclamation-circle', cls:'c-aviso' },
  evento:     { label:'Evento',     icon:'fa-calendar-star',      cls:'c-evento' },
  noticia:    { label:'Notícia',    icon:'fa-newspaper',          cls:'c-noticia' },
  comunicado: { label:'Comunicado', icon:'fa-bullhorn',           cls:'c-comunicado' },
  esporte:    { label:'Esporte',    icon:'fa-futbol',             cls:'c-esporte' },
};

// =====================
//  STATE
// =====================
let currentUser = null;

// =====================
//  INIT
// =====================
function initDashboard() {
  currentUser = JSON.parse(localStorage.getItem('eefe_user'));
  if (!currentUser) { location.href = 'index.html'; return; }

  // Set display names
  const initials = getInitials(currentUser.nome);
  document.querySelectorAll('.u-name').forEach(el => el.textContent = currentUser.nome);
  document.querySelectorAll('.u-email').forEach(el => el.textContent = currentUser.email);
  document.querySelectorAll('.u-initials').forEach(el => el.textContent = initials);
  document.querySelectorAll('.u-cargo').forEach(el =>
    el.textContent = currentUser.cargo || 'Aluno(a)');

  // Date
  const dateEl = document.getElementById('topbar-date');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('pt-BR', {
      weekday:'long', day:'numeric', month:'long', year:'numeric'
    });
  }

  renderPosts();
  renderEvents();

  // Close modal on backdrop click
  document.querySelectorAll('.modal-overlay').forEach(ov => {
    ov.addEventListener('click', e => {
      if (e.target === ov) ov.classList.remove('open');
    });
  });
}

function initStaffDashboard() {
  initDashboard();
  renderPostsTable();
}

// =====================
//  HELPERS
// =====================
function getInitials(name) {
  return (name || 'U')
    .split(' ')
    .filter(Boolean)
    .map(w => w[0].toUpperCase())
    .slice(0, 2)
    .join('');
}

function fmtDate(str) {
  const d    = new Date(str + 'T12:00:00');
  const now  = new Date();
  const diff = Math.floor((now - d) / 864e5);
  if (diff === 0) return 'Hoje';
  if (diff === 1) return 'Ontem';
  if (diff <  7)  return `${diff} dias atrás`;
  return d.toLocaleDateString('pt-BR', { day:'2-digit', month:'short', year:'numeric' });
}

function getPosts() {
  return JSON.parse(localStorage.getItem('eefe_posts') || 'null') || DEFAULT_POSTS;
}

function savePosts(posts) {
  localStorage.setItem('eefe_posts', JSON.stringify(posts));
}

// =====================
//  RENDER
// =====================
function renderPosts(filter) {
  const container = document.getElementById('posts-feed');
  if (!container) return;

  let posts = getPosts();
  if (filter && filter !== 'all') posts = posts.filter(p => p.categoria === filter);

  if (!posts.length) {
    container.innerHTML = '<p style="text-align:center;color:#aaa;padding:40px 0;font-size:0.88rem">Nenhuma publicação encontrada.</p>';
    return;
  }

  container.innerHTML = posts.map(post => {
    const cat = CAT[post.categoria] || CAT.noticia;
    return `
    <div class="post-item" onclick="openPost(${post.id})">
      <div class="post-meta">
        <span class="post-cat ${cat.cls}"><i class="fas ${cat.icon}"></i> ${cat.label}</span>
        <span class="post-date">${fmtDate(post.data)}</span>
      </div>
      <div class="post-title">${escHtml(post.titulo)}</div>
      <div class="post-excerpt">${escHtml(post.excerpt)}</div>
      <div class="post-author">
        <div class="author-av">${getInitials(post.autor)}</div>
        ${escHtml(post.autor)}
      </div>
    </div>`;
  }).join('');
}

function renderEvents() {
  const el = document.getElementById('events-list');
  if (!el) return;
  el.innerHTML = EVENTS.map(ev => `
    <div class="event-item">
      <div class="ev-date"><span class="day">${ev.dia}</span><span class="mon">${ev.mes}</span></div>
      <div class="ev-info">
        <h4>${ev.titulo}</h4>
        <p><i class="fas fa-map-marker-alt"></i> ${ev.local}</p>
        <p><i class="fas fa-clock"></i> ${ev.hora}</p>
      </div>
    </div>`).join('');
}

function renderPostsTable() {
  const tbody = document.getElementById('posts-tbody');
  if (!tbody) return;

  const posts = getPosts();
  tbody.innerHTML = posts.map(post => {
    const cat = CAT[post.categoria] || CAT.noticia;
    return `
    <tr>
      <td class="title-cell">
        ${escHtml(post.titulo)}
        <p>${escHtml(post.excerpt.substring(0,80))}…</p>
      </td>
      <td><span class="post-cat ${cat.cls}">${cat.label}</span></td>
      <td>${fmtDate(post.data)}</td>
      <td>${escHtml(post.autor)}</td>
      <td>
        <span class="status-pill ${post.publicado ? 's-pub' : 's-draft'}">
          <i class="fas fa-${post.publicado ? 'check' : 'clock'}"></i>
          ${post.publicado ? 'Publicado' : 'Rascunho'}
        </span>
      </td>
      <td>
        <div class="tbl-actions">
          <button class="btn btn-edit btn-sm" onclick="toggleStatus(${post.id})" title="Alternar status">
            <i class="fas fa-toggle-on"></i>
          </button>
          <button class="btn btn-danger2 btn-sm" onclick="deletePost(${post.id})" title="Excluir">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>`;
  }).join('');

  // Update count badges
  const countEl = document.getElementById('post-count');
  if (countEl) countEl.textContent = posts.length;
}

// =====================
//  ACTIONS
// =====================
function openPost(id) {
  const post = getPosts().find(p => p.id === id);
  if (!post) return;

  const cat = CAT[post.categoria] || CAT.noticia;
  document.getElementById('modal-cat').innerHTML =
    `<span class="post-cat ${cat.cls}"><i class="fas ${cat.icon}"></i> ${cat.label}</span>`;
  document.getElementById('modal-title').textContent  = post.titulo;
  document.getElementById('modal-date').textContent   = fmtDate(post.data);
  document.getElementById('modal-author').textContent = `Por ${post.autor}`;
  document.getElementById('modal-body').innerHTML     = `<p>${escHtml(post.excerpt)}</p>`;

  openModal('post-modal');
}

function createPost(event) {
  event.preventDefault();

  const titulo    = document.getElementById('np-title').value.trim();
  const categoria = document.getElementById('np-cat').value;
  const conteudo  = document.getElementById('np-content').value.trim();

  if (!titulo || !categoria || !conteudo) {
    showToast('Preencha todos os campos antes de publicar.', 'error');
    return;
  }

  const posts  = getPosts();
  const newId  = Date.now();
  const newPost = {
    id: newId,
    titulo,
    excerpt: conteudo,
    categoria,
    data: new Date().toISOString().split('T')[0],
    autor: currentUser.nome,
    publicado: true
  };

  posts.unshift(newPost);
  savePosts(posts);

  event.target.reset();
  renderPosts();
  renderPostsTable();
  showToast('Publicação criada com sucesso!', 'success');
}

function deletePost(id) {
  if (!confirm('Deseja realmente excluir esta publicação? Essa ação não pode ser desfeita.')) return;
  const posts = getPosts().filter(p => p.id !== id);
  savePosts(posts);
  renderPosts();
  renderPostsTable();
  showToast('Publicação removida.', 'warning');
}

function toggleStatus(id) {
  const posts = getPosts();
  const post  = posts.find(p => p.id === id);
  if (!post) return;
  post.publicado = !post.publicado;
  savePosts(posts);
  renderPosts();
  renderPostsTable();
  showToast(`Publicação ${post.publicado ? 'publicada' : 'transformada em rascunho'}.`, 'info');
}

function filterPosts(cat) {
  renderPosts(cat);
  document.querySelectorAll('.filter-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.cat === cat));
}

// =====================
//  UI HELPERS
// =====================
function toggleSidebar() {
  const sb   = document.querySelector('.sidebar');
  const main = document.querySelector('.main-content');
  const ov   = document.getElementById('sb-overlay');

  if (window.innerWidth <= 768) {
    sb.classList.toggle('mobile-open');
    ov?.classList.toggle('show', sb.classList.contains('mobile-open'));
  } else {
    sb.classList.toggle('collapsed');
    main.classList.toggle('expanded');
  }
}

function closeSidebarMobile() {
  document.querySelector('.sidebar')?.classList.remove('mobile-open');
  document.getElementById('sb-overlay')?.classList.remove('show');
}

function logout() {
  localStorage.removeItem('eefe_user');
  location.href = 'index.html';
}

function openModal(id) { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }

function showToast(msg, type = 'info') {
  let container = document.getElementById('toast-wrap');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-wrap';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success:'fa-check-circle', error:'fa-times-circle', info:'fa-info-circle', warning:'fa-exclamation-triangle' };
  const toast = document.createElement('div');
  toast.className = `toast t-${type}`;
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i><span>${escHtml(msg)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.cssText = 'opacity:0;transform:translateX(110%);transition:all 0.3s';
    setTimeout(() => toast.remove(), 320);
  }, 3400);
}

function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

function setActiveNav(id) {
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.getElementById(id)?.classList.add('active');
}

// =====================
//  BOOT
// =====================
document.addEventListener('DOMContentLoaded', () => {
  if (document.body.classList.contains('dash-aluno'))    initDashboard();
  if (document.body.classList.contains('dash-servidor')) initStaffDashboard();
});
