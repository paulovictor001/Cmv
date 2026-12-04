// ========================================
// MEVO PACIENTES — PROTÓTIPO ACADEMICO
// Interações e comportamentos
// ========================================

// ========= NAVIGATION BETWEEN PAGES =========
function initNav() {
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      // Se for link externo, deixa abrir normalmente
      if (this.hostname && this.hostname !== window.location.hostname) return;
      
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      
      // Esconder todas as sections
      document.querySelectorAll('.page-section').forEach(section => {
        section.style.display = 'none';
      });
      
      // Mostrar a section alvo
      const target = document.getElementById(targetId);
      if (target) {
        target.style.display = 'block';
        // Anima suave
        target.scrollInto({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ========= COOKIE MODAL =========
function initCookieModal() {
  const modal = document.getElementById('cookie-modal');
  const modalBtn = document.querySelector('.cookie-btn-details');
  const closeBtn = modal ? modal.querySelector('.cookie-close') : null;
  const rejectBtn = modal ? modal.querySelector('.cookie-btn-reject') : null;
  const acceptBtn = modal ? modal.querySelector('.cookie-btn-accept') : null;

  if (!modal) return;

  // Abrir modal
  modalBtn.addEventListener('click', () => {
    modal.setAttribute('aria-hidden', 'false');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // scrolling bloqueado enquanto modal aberto
  });

  // Fechar modal
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  // Rejeitar todos
  if (rejectBtn) rejectBtn.addEventListener('click', () => {
    document.querySelectorAll('.cookie-section input[type="checkbox"]').forEach(cb => cb.checked = false);
    closeModal();
  });

  // Aceitar todas
  if (acceptBtn) acceptBtn.addEventListener('click', () => {
    document.querySelectorAll('.cookie-section input[type="checkbox"]').forEach(cb => cb.checked = true);
    closeModal();
  });
}

// ========= TABS =========
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remover ativo de todos
      tabBtns.forEach(b => b.classList.remove('active'));
      // Adicionar ativo ao clicado
      btn.classList.add('active');

      // Mostrar painel correspondente
      const target = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
      const panel = document.getElementById(target);
      if (panel) panel.classList.remove('hidden');
    });
  });
}

// ========= ACCORDION (Cookies) =========
function initAccordion() {
  const accordionQuestions = document.querySelectorAll('.cookie-section .switch');
  accordionQuestions.forEach(el => {
    el.addEventListener('click', () => {
      const isChecked = el.querySelector('input').checked;
      // Alterna visual
      el.querySelector('.slider').style.background = isChecked ? '#3D0E6B' : '#ccc';
    });
  });
}

// ========= SCROLL BEHAVIOR =========
function initScroll() {
  // Botão "voltar ao topo" suave
  const scrollContainer = document.querySelector('.main-content');
  if (!scrollContainer) return;

  let scrollTimeout;
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      // Esconder/mostrar barra baseado em posição
      const sections = document.querySelectorAll('.page-section');
      let maxPos = 0;
      sections.forEach(s => {
        const rect = s.getBoundingClientRect();
        if (rect.top > 0 && rect.top > -100) { // section partially visible
          maxPos = Math.max(maxPos, rect.top + rect.height);
        }
      });
    }, 10);
  }, { passive: true });
}

// ========= LINKS ATIVOS (Receita / Atestado) =========
function initLinksAtivos() {
  const links = document.querySelectorAll('.links > a');
  if (!links.length) return;

  const paginaAtual = window.location.pathname.split('/').pop();

  links.forEach((link) => {
    const href = link.getAttribute('href');
    if (href && href === paginaAtual) {
      link.classList.add('active');
    }
  });
}

// ========= DOWNLOAD DEMONSTRATIVO =========
function initDemoDownloads() {
  const modal = document.getElementById('download-atestado');
  const codeInputs = [...(modal?.querySelectorAll('.access-code input') || [])];
  const confirmBtn = modal?.querySelector('.download-confirm');

  function closeModal() {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openModal() {
    modal?.classList.add('open');
    modal?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    codeInputs.forEach((input) => { input.value = ''; });
    codeInputs[0]?.focus();
  }

  document.querySelectorAll('.baixar-atestado').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      openModal();
    });
  });

  codeInputs.forEach((input, index) => {
    input.addEventListener('input', () => {
      input.value = input.value.replace(/\D/g, '').slice(-1);
      if (input.value) codeInputs[index + 1]?.focus();
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Backspace' && !input.value) codeInputs[index - 1]?.focus();
    });
    input.addEventListener('paste', (event) => {
      const digits = event.clipboardData?.getData('text').replace(/\D/g, '').slice(0, 4);
      if (!digits) return;
      event.preventDefault();
      digits.split('').forEach((digit, offset) => { if (codeInputs[offset]) codeInputs[offset].value = digit; });
      codeInputs[Math.min(digits.length, 3)]?.focus();
    });
  });

  modal?.querySelector('.download-close')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
  confirmBtn?.addEventListener('click', () => {
    const code = codeInputs.map((input) => input.value).join('');
    if (!code) return;

    const downloadLink = document.createElement('a');
    downloadLink.href = '../atestado%20tarcila%2004.12.pdf';
    downloadLink.download = 'atestado tarcila 04.12.pdf';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    closeModal();
  });
  modal?.querySelector('.download-resend')?.addEventListener('click', (event) => {
    event.currentTarget.textContent = 'Reenvio indisponível neste protótipo';
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal?.classList.contains('open')) closeModal();
  });

  document.querySelectorAll('[data-download-demo]').forEach((button) => {
    button.addEventListener('click', () => {
      const howToModal = document.getElementById('howto-atestado');
      howToModal?.classList.remove('open');
      howToModal?.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      document.querySelector('.baixar-atestado')?.click();
    });
  });
}

// ========= PASSO A PASSO DO ATESTADO ============
function initHowToAtestado() {
  const modal = document.getElementById('howto-atestado');
  if (!modal) return;

  const openers = document.querySelectorAll('[data-open-howto]');
  const closeBtn = modal.querySelector('.howto-close');

  function openModal(event) {
    event?.preventDefault();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openers.forEach((button) => button.addEventListener('click', openModal));
  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

// Initialize hamburger menu (only on atestado page)
function initHamburgerMenu() {
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const sidebar = document.querySelector('.atesto-sidebar');

  if (!hamburgerBtn || !sidebar) return;

  // Create overlay if it doesn't exist
  let overlay = document.querySelector('.overlay-mobile');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'overlay-mobile';
    document.body.appendChild(overlay);
  }

  // Toggle sidebar on hamburger click
  hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
    hamburgerBtn.classList.toggle('active');
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
  });

  // Fecha o menu lateral e redefine o ícone do hamburguer
  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }

  // Close sidebar on overlay click
  overlay.addEventListener('click', closeSidebar);

  // Fecha o menu ao clicar em qualquer link do sidebar (a navegação prossegue normalmente)
  sidebar.querySelectorAll('.sidebar-nav a').forEach((link) => {
    link.addEventListener('click', closeSidebar);
  });

  // Close sidebar on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
      closeSidebar();
    }
  });
}

// ========= MODAL VER DOCUMENTOS ============
function initModalDocs() {
  const btn = document.querySelector('.bt-docs');
  const modal = document.getElementById('modal-docs');
  const closeBtn = modal ? modal.querySelector('.modal-close') : null;
  const voltarBtn = modal ? modal.querySelector('.modal-btn-voltar') : null;
  let lastTrigger = null;

  if (!btn || !modal) return;

  function openModal(trigger) {
    lastTrigger = trigger || document.activeElement;
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove('open');
    document.body.style.overflow = '';
    lastTrigger?.focus();
  }

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openModal(btn);
  });

  document.querySelectorAll('[data-open-docs]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeSidebarForDocs();
      openModal(link);
    });
  });

  function closeSidebarForDocs() {
    document.querySelector('.atesto-sidebar')?.classList.remove('open');
    document.querySelector('.overlay-mobile')?.classList.remove('open');
    const menuButton = document.querySelector('.hamburger-btn');
    menuButton?.classList.remove('active');
    menuButton?.setAttribute('aria-expanded', 'false');
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (voltarBtn) voltarBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeModal();
  });

  // Fecha ao clicar no backdrop (fora do container)
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Fecha com tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // Copiar código para a área de transferência (botão de cópia - ícone de clipboard)
  modal.querySelectorAll('.doc-btn-icon[data-code]').forEach((copyBtn) => {
    copyBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const code = copyBtn.getAttribute('data-code');
      try {
        await navigator.clipboard.writeText(code);
        copyBtn.classList.add('copied');
        const svg = copyBtn.querySelector('svg');
        if (svg) svg.style.display = 'none';
        const check = document.createElement('span');
        check.textContent = '✓';
        check.style.fontSize = '14px';
        check.style.fontWeight = '700';
        check.style.color = '#5CD17E';
        copyBtn.appendChild(check);
        setTimeout(() => {
          copyBtn.classList.remove('copied');
          if (svg) svg.style.display = '';
          if (check) copyBtn.removeChild(check);
        }, 1500);
      } catch (err) {
        // fallback para navegadores antigos
        const textArea = document.createElement('textarea');
        textArea.value = code;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        copyBtn.classList.add('copied');
        const svg = copyBtn.querySelector('svg');
        if (svg) svg.style.display = 'none';
        const check = document.createElement('span');
        check.textContent = '✓';
        check.style.fontSize = '14px';
        check.style.fontWeight = '700';
        check.style.color = '#5CD17E';
        copyBtn.appendChild(check);
        setTimeout(() => {
          copyBtn.classList.remove('copied');
          if (svg) svg.style.display = '';
          if (check) copyBtn.removeChild(check);
        }, 1500);
      }
    });
  });

  // Botões de visualizar abrem o documento correspondente.
  modal.querySelectorAll('.doc-btn-icon:not([data-code])').forEach((viewBtn) => {
    viewBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const type = viewBtn.getAttribute('data-type');
      closeModal();
      if (type === 'receita') {
        window.location.href = 'prescricao.html';
      } else if (type === 'atestado') {
        document.getElementById('documento-atestado')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// Initialize all
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initCookieModal();
  initAccordion();
  initDemoDownloads();
  initHowToAtestado();
  initHamburgerMenu();
  initLinksAtivos();
  initModalDocs();
});
