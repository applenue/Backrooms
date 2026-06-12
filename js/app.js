/* =============================================
   BACKROOMS BLOG — APP
   ============================================= */

(function () {
  'use strict';

  /* --- ENTRY SCREEN --- */
  const entryScreen = document.getElementById('entry-screen');
  const app = document.getElementById('app');
  const entryCta = document.getElementById('entry-cta');

  function enterBlog() {
    entryScreen.classList.add('fade-out');
    setTimeout(() => {
      entryScreen.style.display = 'none';
      app.classList.add('visible');
      document.body.style.overflow = '';
    }, 700);
    sessionStorage.setItem('backrooms_entered', '1');
  }

  if (sessionStorage.getItem('backrooms_entered')) {
    entryScreen.style.display = 'none';
    app.classList.add('visible');
  } else {
    document.body.style.overflow = 'hidden';
    entryCta.addEventListener('click', enterBlog);
    entryScreen.addEventListener('click', function (e) {
      if (e.target === entryScreen || e.target.classList.contains('entry-bg') || e.target.classList.contains('entry-corridor')) {
        enterBlog();
      }
    });
  }

  /* --- NAVIGATION --- */
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('nav-mobile-menu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  function closeMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  }

  /* --- PAGE ROUTING --- */
  let currentPage = 'home';

  function navigateTo(page, data) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-links [data-nav]').forEach(l => l.classList.remove('active'));

    if (page === 'level-detail' || page === 'entity-detail' || page === 'object-detail') {
      renderDetailPage(page, data);
      document.getElementById('level-detail').classList.add('active');
    } else {
      const pageEl = document.getElementById(page);
      if (pageEl) {
        pageEl.classList.add('active');
        const navLink = document.querySelector(`.nav-links [data-nav="${page}"]`);
        if (navLink) navLink.classList.add('active');
      }
    }

    currentPage = page;
    window.scrollTo(0, 0);
    closeMenu();
    initReveal();
  }

  /* --- SCROLL REVEAL --- */
  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.page.active .reveal').forEach(el => {
      if (!el.classList.contains('visible')) observer.observe(el);
    });
  }

  /* --- HOME PAGE --- */
  function renderHome() {
    initReveal();
  }

  /* --- LEVELS PAGE --- */
  function renderLevels() {
    const grid = document.getElementById('levels-grid');
    const searchInput = document.getElementById('levels-search');
    const filterSelect = document.getElementById('levels-filter');

    function renderGrid(levels) {
      if (levels.length === 0) {
        grid.innerHTML = `
          <div class="no-results reveal">
            <p>"Sin registros documentados para esa búsqueda.<br>Los Backrooms guardan más secretos de los que revelan."</p>
            <p style="margin-top:1.5rem; font-size:12px;">Niveles populares: Level 0, Level 1, Level 2</p>
          </div>`;
      } else {
        grid.innerHTML = levels.map(l => `
          <div class="level-card reveal" data-id="${l.id}" role="button" tabindex="0" aria-label="Ver Level ${l.id}: ${l.name}">
            ${l.image ? `<div class="card-thumb"><img src="${l.image}" alt="Level ${l.id}" loading="lazy"></div>` : ''}
            <div class="level-number mono">NIVEL ${String(l.id).padStart(3,'0')}</div>
            <h3>${l.name}</h3>
            <div class="class-badge class-${l.class}">CLASE ${l.class} — ${l.classLabel}</div>
            <p>${l.description}</p>
          </div>`).join('');

        grid.querySelectorAll('.level-card').forEach(card => {
          card.addEventListener('click', () => navigateTo('level-detail', { type: 'level', id: parseInt(card.dataset.id) }));
          card.addEventListener('keydown', e => { if (e.key === 'Enter') navigateTo('level-detail', { type: 'level', id: parseInt(card.dataset.id) }); });
        });
      }
      initReveal();
    }

    function filter() {
      const q = searchInput.value.toLowerCase();
      const cls = filterSelect.value;
      let results = DATA.levels;
      if (q) results = results.filter(l => l.name.toLowerCase().includes(q) || String(l.id).includes(q));
      if (cls !== '') results = results.filter(l => String(l.class) === cls);
      renderGrid(results);
    }

    searchInput.addEventListener('input', filter);
    filterSelect.addEventListener('change', filter);
    renderGrid(DATA.levels);
  }

  /* --- ENTITIES PAGE --- */
  function renderEntities() {
    const grid = document.getElementById('entities-grid');
    grid.innerHTML = DATA.entities.map(e => {
      const threatLetter = e.threatClass.charAt(6);
      return `
        <div class="entity-card reveal" data-id="${e.id}" role="button" tabindex="0" aria-label="Ver entidad ${e.name}">
          ${e.image ? `<div class="card-thumb"><img src="${e.image}" alt="${e.name}" loading="lazy"></div>` : ''}
          <div class="threat-badge threat-${threatLetter}">${e.threatClass}</div>
          <h3>${e.name}</h3>
          <p>${e.description}</p>
        </div>`;
    }).join('');

    grid.querySelectorAll('.entity-card').forEach(card => {
      card.addEventListener('click', () => navigateTo('entity-detail', { type: 'entity', id: parseInt(card.dataset.id) }));
      card.addEventListener('keydown', ev => { if (ev.key === 'Enter') navigateTo('entity-detail', { type: 'entity', id: parseInt(card.dataset.id) }); });
    });
    initReveal();
  }

  /* --- OBJECTS PAGE --- */
  function renderObjects() {
    const list = document.getElementById('objects-list');
    list.innerHTML = DATA.objects.map(o => `
      <div class="object-item reveal" data-id="${o.id}">
        <div class="object-rarity rarity-${o.rarityClass}">${o.rarity}</div>
        <div class="object-info">
          <h3>${o.name}</h3>
          <p>${o.description}</p>
        </div>
      </div>`).join('');
    initReveal();
  }

  /* --- THEORIES PAGE --- */
  function renderTheories() {
    const list = document.getElementById('theories-list');
    list.innerHTML = DATA.theories.map(t => `
      <div class="theory-item reveal">
        <div class="theory-date mono">${t.date}</div>
        <h2>${t.title}</h2>
        <div class="theory-author">${t.author}</div>
        <div class="theory-body">${t.content}</div>
        <div class="theory-tags">
          ${t.tags.map(tag => `<span class="theory-tag">${tag}</span>`).join('')}
        </div>
      </div>`).join('');
    initReveal();
  }

  /* --- GLOSSARY PAGE --- */
  function renderGlossary() {
    const list = document.getElementById('glossary-list');
    list.innerHTML = DATA.glossary.map(g => `
      <div class="glossary-item reveal">
        <div class="glossary-term">${g.term}</div>
        <div class="glossary-def">${g.definition}</div>
      </div>`).join('');
    initReveal();
  }

  /* --- DETAIL PAGE --- */
  function renderDetailPage(pageType, data) {
    const detailEl = document.getElementById('level-detail');

    if (data.type === 'level') {
      const level = DATA.levels.find(l => l.id === data.id);
      if (!level) return;

      detailEl.innerHTML = `
        <button class="back-button" id="back-btn">← VOLVER A NIVELES</button>
        <div class="detail-overline">NIVEL ${String(level.id).padStart(3,'0')}</div>
        <h1 class="detail-title">${level.name}</h1>
        <div class="detail-meta">
          <div class="class-badge class-${level.class}">CLASE ${level.class} — ${level.classLabel}</div>
          <span class="muted">LEVEL ${level.id}</span>
        </div>

        ${level.image
          ? `<img class="detail-image" src="${level.image}" alt="Level ${level.id} — ${level.name}" loading="lazy">`
          : `<div class="detail-image-placeholder"><span class="placeholder-label">IMAGEN NO DISPONIBLE — ARCHIVO RESTRINGIDO</span></div>`
        }

        <div class="detail-body">
          <div class="detail-section">
            <div class="detail-section-label">DESCRIPCIÓN DEL ENTORNO</div>
            <p>${level.description}</p>
          </div>

          <div class="detail-section">
            <div class="detail-section-label">DATOS AMBIENTALES</div>
            <p>${level.environment}</p>
          </div>

          <div class="detail-section">
            <div class="detail-section-label">ENTIDADES DOCUMENTADAS</div>
            <ul>
              ${level.entities.map(e => `<li>${e}</li>`).join('')}
            </ul>
          </div>

          <div class="detail-section">
            <div class="detail-section-label">MÉTODOS DE ENTRADA CONOCIDOS</div>
            <ul>
              ${level.entryMethods.map(m => `<li>${m}</li>`).join('')}
            </ul>
          </div>

          <div class="detail-section">
            <div class="detail-section-label">MÉTODOS DE SALIDA CONOCIDOS</div>
            <ul>
              ${level.exitMethods.map(m => `<li>${m}</li>`).join('')}
            </ul>
          </div>

          <div class="detail-section">
            <div class="detail-section-label">OBJETOS ENCONTRADOS CON FRECUENCIA</div>
            <ul>
              ${level.objects.map(o => `<li>${o}</li>`).join('')}
            </ul>
          </div>

          <div class="detail-section">
            <div class="detail-section-label">⚠ NOTAS DE SUPERVIVENCIA</div>
            <div class="survival-notes">
              <p>${level.notes}</p>
            </div>
          </div>

          ${level.sketchfab ? `
          <div class="detail-section">
            <div class="detail-section-label">MODELO 3D — RECONSTRUCCIÓN DIGITAL</div>
            <div class="sketchfab-embed">
              <iframe
                title="Modelo 3D: ${level.name}"
                src="https://sketchfab.com/models/${level.sketchfab}/embed?autospin=0&autostart=0&ui_theme=dark&dnt=1"
                allow="autoplay; fullscreen; xr-spatial-tracking"
                allowfullscreen
                loading="lazy"
              ></iframe>
              <p class="sketchfab-credit">Fuente: <a href="https://sketchfab.com/models/${level.sketchfab}" target="_blank" rel="noopener noreferrer">Sketchfab</a></p>
            </div>
          </div>` : ''}
        </div>

        <div class="end-block">
          <p>REGISTRO MEG — ACTUALIZADO PERIÓDICAMENTE<br>LA INFORMACIÓN PUEDE ESTAR INCOMPLETA O SER INEXACTA</p>
          <div class="section-nav-buttons">
            <button class="btn-outline" id="back-levels-btn">← TODOS LOS NIVELES</button>
            <button class="btn-outline" id="go-entities-btn">VER ENTIDADES →</button>
          </div>
        </div>
        <footer>
          <span class="footer-text">THE BACKROOMS BLOG — DOCUMENTACIÓN NO OFICIAL</span>
          <span class="footer-cookies">Este sitio usa cookies de sesión para recordar tu visita.</span>
        </footer>`;

      document.getElementById('back-btn').addEventListener('click', () => navigateTo('levels'));
      document.getElementById('back-levels-btn').addEventListener('click', () => navigateTo('levels'));
      document.getElementById('go-entities-btn').addEventListener('click', () => navigateTo('entities'));

    } else if (data.type === 'entity') {
      const entity = DATA.entities.find(e => e.id === data.id);
      if (!entity) return;
      const threatLetter = entity.threatClass.charAt(6);

      detailEl.innerHTML = `
        <button class="back-button" id="back-btn">← VOLVER A ENTIDADES</button>
        <div class="detail-overline">ENTIDAD DOCUMENTADA</div>
        <h1 class="detail-title">${entity.name}</h1>
        <div class="detail-meta">
          <div class="class-badge threat-${threatLetter}" style="border-color:currentColor">${entity.threatClass}</div>
        </div>

        ${entity.image
          ? `<img class="detail-image" src="${entity.image}" alt="${entity.name}" loading="lazy">`
          : `<div class="detail-image-placeholder"><span class="placeholder-label">REPRESENTACIÓN VISUAL — ARCHIVO RESTRINGIDO</span></div>`
        }

        <div class="detail-body">
          <div class="detail-section">
            <div class="detail-section-label">DESCRIPCIÓN FÍSICA</div>
            <p>${entity.description}</p>
          </div>
          <div class="detail-section">
            <div class="detail-section-label">COMPORTAMIENTO DOCUMENTADO</div>
            <p>${entity.behavior}</p>
          </div>
          <div class="detail-section">
            <div class="detail-section-label">MÉTODOS DE EVASIÓN</div>
            <div class="survival-notes"><p>${entity.evasion}</p></div>
          </div>
          <div class="detail-section">
            <div class="detail-section-label">NIVELES DONDE HA SIDO DOCUMENTADA</div>
            <ul>${entity.levels.map(l => `<li>${l}</li>`).join('')}</ul>
          </div>

          ${entity.sketchfab ? `
          <div class="detail-section">
            <div class="detail-section-label">MODELO 3D — RECONSTRUCCIÓN DIGITAL</div>
            <div class="sketchfab-embed">
              <iframe
                title="Modelo 3D: ${entity.name}"
                src="https://sketchfab.com/models/${entity.sketchfab}/embed?autospin=0.3&autostart=0&ui_theme=dark&dnt=1"
                allow="autoplay; fullscreen; xr-spatial-tracking"
                allowfullscreen
                loading="lazy"
              ></iframe>
              <p class="sketchfab-credit">Fuente: <a href="https://sketchfab.com/models/${entity.sketchfab}" target="_blank" rel="noopener noreferrer">Sketchfab</a></p>
            </div>
          </div>` : ''}
        </div>

        <div class="end-block">
          <p>REGISTRO DE ENTIDADES — MEG / DIVISIÓN DE INVESTIGACIÓN</p>
          <div class="section-nav-buttons">
            <button class="btn-outline" id="back-ent-btn">← TODAS LAS ENTIDADES</button>
          </div>
        </div>
        <footer>
          <span class="footer-text">THE BACKROOMS BLOG — DOCUMENTACIÓN NO OFICIAL</span>
          <span class="footer-cookies">Este sitio usa cookies de sesión para recordar tu visita.</span>
        </footer>`;

      document.getElementById('back-btn').addEventListener('click', () => navigateTo('entities'));
      document.getElementById('back-ent-btn').addEventListener('click', () => navigateTo('entities'));
    }
  }

  /* --- LIGHTBOX --- */
  function openLightbox(url, caption) {
    const existing = document.getElementById('lightbox');
    if (existing) existing.remove();
    const lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.className = 'lightbox-overlay';
    lb.innerHTML = `
      <button class="lightbox-close" aria-label="Cerrar">✕ CERRAR</button>
      <img src="${url}" alt="${caption}">
      <span class="lightbox-caption">${caption}</span>`;
    document.body.appendChild(lb);
    lb.addEventListener('click', () => lb.remove());
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { lb.remove(); document.removeEventListener('keydown', esc); }
    });
  }

  /* --- GALLERY PAGE --- */
  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    grid.innerHTML = DATA.gallery.map((img, i) => `
      <div class="gallery-item reveal" style="transition-delay:${(i % 6) * 60}ms" data-url="${img.url}" data-caption="${img.caption}" role="button" tabindex="0" aria-label="Ampliar: ${img.caption}">
        <div class="gallery-img-wrap">
          <img src="${img.url}" alt="${img.caption}" loading="lazy">
        </div>
        <div class="gallery-caption">
          <span>${img.caption}</span>
          <span class="muted">${img.credit}</span>
        </div>
      </div>`).join('');

    grid.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => openLightbox(item.dataset.url, item.dataset.caption));
      item.addEventListener('keydown', e => { if (e.key === 'Enter') openLightbox(item.dataset.url, item.dataset.caption); });
    });
    initReveal();
  }

  /* --- EVENT DELEGATION & NAV SETUP --- */
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => {
      const target = el.dataset.nav;
      navigateTo(target);
      if (target === 'levels') renderLevels();
      else if (target === 'entities') renderEntities();
      else if (target === 'objects') renderObjects();
      else if (target === 'theories') renderTheories();
      else if (target === 'glossary') renderGlossary();
      else if (target === 'gallery') renderGallery();
    });
  });

  /* Logo → home */
  document.getElementById('nav-logo').addEventListener('click', () => navigateTo('home'));

  /* Entry cards */
  document.querySelectorAll('[data-entry-card]').forEach(card => {
    card.addEventListener('click', () => {
      const target = card.dataset.entryCard;
      navigateTo(target);
      if (target === 'levels') renderLevels();
      else if (target === 'entities') renderEntities();
      else if (target === 'objects') renderObjects();
      else if (target === 'theories') renderTheories();
    });
  });

  /* Level 0 featured button */
  const level0Btn = document.getElementById('go-level-0');
  if (level0Btn) {
    level0Btn.addEventListener('click', () => {
      navigateTo('level-detail', { type: 'level', id: 0 });
    });
  }

  /* --- INTERACTIVE DEPTH (parallax + pointer glow) --- */
  function initInteractiveDepth() {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    var heroBg = document.querySelector('.home-hero-bg');
    var heroContent = document.querySelector('.home-hero-content');

    /* Scroll parallax on the hero */
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY || window.pageYOffset;
        if (y < window.innerHeight) {
          if (heroBg) heroBg.style.backgroundPositionY = (30 + y * 0.04) + '%';
          if (heroContent) {
            heroContent.style.transform = 'translateY(' + (y * 0.18) + 'px)';
            heroContent.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.85)));
          }
        }
        ticking = false;
      });
    }, { passive: true });

    /* Pointer-reactive amber glow on the hero */
    var hero = document.querySelector('.home-hero');
    if (hero) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        var px = ((e.clientX - r.left) / r.width) * 100;
        var py = ((e.clientY - r.top) / r.height) * 100;
        hero.style.setProperty('--mx', px + '%');
        hero.style.setProperty('--my', py + '%');
      });
    }
  }

  /* --- INIT --- */
  navigateTo('home');
  initInteractiveDepth();

})();
