// EEFE — Login / Auth Logic

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  document.getElementById('form-aluno').classList.toggle('hidden', tab !== 'aluno');
  document.getElementById('form-servidor').classList.toggle('hidden', tab !== 'servidor');
}

function togglePwd(inputId, btn) {
  const input = document.getElementById(inputId);
  const icon  = btn.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye';
  }
}

function handleLogin(event, tipo) {
  event.preventDefault();

  const nome  = document.getElementById(`${tipo}-nome`).value.trim();
  const email = document.getElementById(`${tipo}-email`).value.trim();

  if (!nome || !email) {
    flashError('Preencha nome e e-mail para continuar.');
    return;
  }

  const btn = event.target.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.classList.add('loading');
  btn.querySelector('.btn-label').textContent = 'Verificando...';

  setTimeout(() => {
    const cargo = tipo === 'servidor'
      ? (document.getElementById('servidor-cargo').value || 'Professor(a)')
      : null;

    const user = { tipo, nome, email, cargo, ts: Date.now() };
    localStorage.setItem('eefe_user', JSON.stringify(user));

    window.location.href = tipo === 'aluno'
      ? 'dashboard-aluno.html'
      : 'dashboard-servidor.html';
  }, 1400);
}

function flashError(msg) {
  document.querySelector('.auth-error')?.remove();
  const el = document.createElement('div');
  el.className = 'auth-error';
  el.style.cssText =
    'background:#FFEBEE;color:#C62828;padding:10px 14px;border-radius:8px;' +
    'font-size:0.83rem;margin-top:10px;text-align:center;border-left:3px solid #C62828;';
  el.textContent = msg;
  document.querySelector('.login-card').appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

// Auto-redirect if already logged in
(function checkSession() {
  const raw = localStorage.getItem('eefe_user');
  if (!raw) return;
  const user = JSON.parse(raw);
  const path = location.pathname;
  if (path.includes('index') || path.endsWith('/') || path.endsWith('EEFE')) {
    location.href = user.tipo === 'aluno' ? 'dashboard-aluno.html' : 'dashboard-servidor.html';
  }
})();
