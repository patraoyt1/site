/**
 * P4TR40 — Configuração e Lógica do Site
 *
 * COMO CONECTAR SEUS VÍDEOS REAIS DO YOUTUBE:
 * 1) Automático: Cole o ID do seu canal em YOUTUBE_CHANNEL_ID (ex: 'UCxxxxxxxxxxxxxxxx').
 *    O site buscará os vídeos mais recentes automaticamente via RSS do YouTube.
 * 2) Manual: Edite a lista EXAMPLE_VIDEOS abaixo colocando o `youtubeId` real de cada vídeo.
 */

const CONFIG = {
  channelHandle: '@P4TR40',
  YOUTUBE_CHANNEL_ID: 'UCVCNJOPmYvHUTV2xIWAzH1w',
};

/**
 * Gera uma thumbnail SVG estilizada para os vídeos de exemplo (funciona 100% offline).
 */
function createExampleThumb(label, accentA, accentB, tag) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${accentA}" />
          <stop offset="100%" stop-color="${accentB}" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="#0d0d12"/>
      <circle cx="540" cy="60" r="180" fill="url(#g)" opacity="0.28"/>
      <circle cx="90" cy="310" r="150" fill="url(#g)" opacity="0.18"/>
      <rect x="28" y="28" width="118" height="32" rx="8" fill="rgba(255,255,255,0.1)"/>
      <text x="87" y="49" fill="#ffffff" font-family="Arial, sans-serif" font-weight="700" font-size="14" text-anchor="middle">${tag}</text>
      <text x="32" y="215" fill="#ffffff" font-family="Arial, sans-serif" font-weight="800" font-size="38">${label}</text>
      <text x="32" y="255" fill="#a1a1aa" font-family="Arial, sans-serif" font-weight="600" font-size="20">CANAL P4TR40 • YOUTUBE</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const EXAMPLE_VIDEOS = [
  {
    id: 'demo-1',
    youtubeId: '', // Cole o ID real do YouTube aqui, ex: 'dQw4w9WgXcQ'
    title: 'TESTANDO O SETUP DEFINITIVO DE 2026! (Valeu a pena?)',
    views: '48 mil views',
    published: 'há 1 dia',
    duration: '14:22',
    isNew: true,
    tag: 'NOVO',
    thumbnail: createExampleThumb('SETUP 2026', '#1d6fff', '#00d4ff', 'EPISÓDIO #42'),
  },
  {
    id: 'demo-2',
    youtubeId: '',
    title: 'O DESAFIO MAIS DIFÍCIL QUE JÁ FIZ NO CANAL',
    views: '92 mil views',
    published: 'há 4 dias',
    duration: '18:05',
    isNew: true,
    tag: 'EM ALTA',
    thumbnail: createExampleThumb('DESAFIO EXTREMO', '#7c3aed', '#ff2a4b', 'ESPECIAL'),
  },
  {
    id: 'demo-3',
    youtubeId: '',
    title: 'REACT AOS MELHORES MOMENTOS DA COMUNIDADE P4TR40',
    views: '65 mil views',
    published: 'há 1 semana',
    duration: '11:48',
    isNew: false,
    tag: 'COMUNIDADE',
    thumbnail: createExampleThumb('REACT DA GALERA', '#2563eb', '#06b6d4', 'COMUNIDADE'),
  },
  {
    id: 'demo-4',
    youtubeId: '',
    title: 'TUDO QUE MUDOU NA NOVA ATUALIZAÇÃO — ANÁLISE COMPLETA',
    views: '110 mil views',
    published: 'há 2 semanas',
    duration: '16:30',
    isNew: false,
    tag: 'ANÁLISE',
    thumbnail: createExampleThumb('NOVA ATUALIZAÇÃO', '#f59e0b', '#ef4444', 'REVIEW'),
  },
  {
    id: 'demo-5',
    youtubeId: '',
    title: 'BASTIDORES: COMO PRODUZO MEUS VÍDEOS DO ZERO',
    views: '39 mil views',
    published: 'há 3 semanas',
    duration: '09:54',
    isNew: false,
    tag: 'BASTIDORES',
    thumbnail: createExampleThumb('BASTIDORES P4', '#10b981', '#3b82f6', 'VLOG'),
  },
  {
    id: 'demo-6',
    youtubeId: '',
    title: 'RESPONDENDO PERGUNTAS POLÊMICAS DOS INSCRITOS',
    views: '74 mil views',
    published: 'há 1 mês',
    duration: '21:10',
    isNew: false,
    tag: 'Q&A',
    thumbnail: createExampleThumb('RESPONDE #10', '#ec4899', '#8b5cf6', 'P4TR40 Q&A'),
  },
];

// Elementos do DOM
const marqueeWrapper = document.getElementById('marqueeWrapper');
const marqueeTrack = document.getElementById('marqueeTrack');
const toggleMarqueeBtn = document.getElementById('toggleMarqueeBtn');
const controlIcon = document.getElementById('controlIcon');
const controlLabel = document.getElementById('controlLabel');
const videoCountStat = document.getElementById('videoCountStat');

const videoModal = document.getElementById('videoModal');
const modalPlayer = document.getElementById('modalPlayer');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalBadge = document.getElementById('modalBadge');
const modalYoutubeLink = document.getElementById('modalYoutubeLink');
const closeModalBtn = document.getElementById('closeModalBtn');

let isPaused = false;
let currentVideos = [...EXAMPLE_VIDEOS];
let currentLang = 'pt';

const I18N = {
  pt: {
    html_lang: 'pt-BR',
    locale: 'pt-BR',
    page_title: 'P4TR40 — Criador de Conteúdo',
    page_desc: 'Site oficial de P4TR40. Criador de conteúdo digital: vídeos, ferramentas e projetos HTML.',
    hero_pill: 'CONTEÚDO NOVO TODA SEMANA',
    verified_label: 'Perfil Verificado',
    hero_subtitle: 'Criador de conteúdo digital',
    videos_title: 'Vídeos Mais Recentes',
    pause: 'Pausar',
    resume: 'Retomar',
    marquee_hint: 'Toque em qualquer vídeo para assistir • Deslize ou pause quando quiser',
    tools_eyebrow: 'SETUP & PRODUÇÃO',
    tools_title: 'Ferramentas de Uso',
    recordx_tag: 'GRAVADOR DE TELA',
    recordx_desc: 'Um gravador de tela profissional feito para Criadores de Conteúdo.',
    creations_eyebrow: 'CÓDIGO & PROJETOS',
    creations_title: 'Criações HTML',
    creations_desc: 'Projetos desenvolvidos em HTML.',
    github_title: 'Acessar GitHub',
    github_subtitle: 'Algumas criações minhas',
    github_btn: 'Explorar',
    games_eyebrow: 'GAMING & CONTEÚDO',
    games_title: 'Jogos Mobile',
    games_desc: 'Os melhores mods estão aqui.',
    games_cta_title: 'Ver Jogos',
    games_cta_subtitle: 'Lista completa do canal',
    footer_rights: 'Todos os direitos reservados.',
    modal_open_yt: 'Abrir no App do YouTube',
    badge_new: 'NOVO',
    badge_new_video: 'NOVO VÍDEO',
    badge_recent: 'RECENTE',
    watch_aria: 'Assistir',
  },
  en: {
    html_lang: 'en',
    locale: 'en-US',
    page_title: 'P4TR40 — Content Creator',
    page_desc: 'Official site of P4TR40. Digital content creator: latest videos, tools, and HTML projects.',
    hero_pill: 'NEW CONTENT EVERY WEEK',
    verified_label: 'Verified Profile',
    hero_subtitle: 'Digital content creator',
    videos_title: 'Latest Videos',
    pause: 'Pause',
    resume: 'Resume',
    marquee_hint: 'Tap any video to watch • Swipe or pause anytime',
    tools_eyebrow: 'SETUP & PRODUCTION',
    tools_title: 'Tools I Use',
    recordx_tag: 'SCREEN RECORDER',
    recordx_desc: 'A professional screen recorder built for Content Creators.',
    creations_eyebrow: 'CODE & PROJECTS',
    creations_title: 'HTML Creations',
    creations_desc: 'Projects built with HTML.',
    github_title: 'Visit GitHub',
    github_subtitle: 'Some of my creations',
    github_btn: 'Explore',
    games_eyebrow: 'GAMING & CONTENT',
    games_title: 'Mobile Games',
    games_desc: 'The best mods are right here.',
    games_cta_title: 'View Games',
    games_cta_subtitle: 'Complete channel list',
    footer_rights: 'All rights reserved.',
    modal_open_yt: 'Open in YouTube App',
    badge_new: 'NEW',
    badge_new_video: 'NEW VIDEO',
    badge_recent: 'RECENT',
    watch_aria: 'Watch',
  },
  es: {
    html_lang: 'es',
    locale: 'es-ES',
    page_title: 'P4TR40 — Creador de Contenido',
    page_desc: 'Sitio oficial de P4TR40. Creador de contenido digital: últimos videos, herramientas y proyectos HTML.',
    hero_pill: 'CONTENIDO NUEVO CADA SEMANA',
    verified_label: 'Perfil Verificado',
    hero_subtitle: 'Creador de contenido digital',
    videos_title: 'Videos Más Recientes',
    pause: 'Pausar',
    resume: 'Reanudar',
    marquee_hint: 'Toca cualquier video para ver • Desliza o pausa cuando quieras',
    tools_eyebrow: 'SETUP Y PRODUCCIÓN',
    tools_title: 'Herramientas de Uso',
    recordx_tag: 'GRABADOR DE PANTALLA',
    recordx_desc: 'Un grabador de pantalla profesional hecho para Creadores de Contenido.',
    creations_eyebrow: 'CÓDIGO Y PROYECTOS',
    creations_title: 'Creaciones HTML',
    creations_desc: 'Proyectos desarrollados en HTML.',
    github_title: 'Visitar GitHub',
    github_subtitle: 'Algunas creaciones mías',
    github_btn: 'Explorar',
    games_eyebrow: 'GAMING Y CONTENIDO',
    games_title: 'Juegos Móviles',
    games_desc: 'Los mejores mods están aquí.',
    games_cta_title: 'Ver Juegos',
    games_cta_subtitle: 'Lista completa del canal',
    footer_rights: 'Todos los derechos reservados.',
    modal_open_yt: 'Abrir en la App de YouTube',
    badge_new: 'NUEVO',
    badge_new_video: 'NUEVO VIDEO',
    badge_recent: 'RECIENTE',
    watch_aria: 'Ver',
  },
};

function detectBrowserLanguage() {
  try {
    const saved = localStorage.getItem('p4tr40_lang');
    if (saved && I18N[saved]) return saved;
  } catch (_) {}

  const browserLangs = (navigator.languages && navigator.languages.length)
    ? navigator.languages
    : [navigator.language || navigator.userLanguage || 'en'];

  for (const raw of browserLangs) {
    const code = String(raw).toLowerCase().split('-')[0];
    if (code === 'pt') return 'pt';
    if (code === 'es') return 'es';
    if (code === 'en') return 'en';
  }

  // Qualquer outro idioma estrangeiro cai automaticamente em inglês
  return 'en';
}

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.pt[key] || key;
}

function applyLanguage(lang, savePreference = false) {
  currentLang = I18N[lang] ? lang : 'en';
  const dict = I18N[currentLang];

  document.documentElement.lang = dict.html_lang;
  document.title = dict.page_title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.page_desc);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });

  controlLabel.textContent = isPaused ? dict.resume : dict.pause;

  if (savePreference) {
    try {
      localStorage.setItem('p4tr40_lang', currentLang);
    } catch (_) {}
  }

  // Atualiza datas e badges dos vídeos para o idioma selecionado
  currentVideos = currentVideos.map((video) => {
    if (!video.rawPubDate) return video;
    return {
      ...video,
      published: new Date(video.rawPubDate).toLocaleDateString(dict.locale),
    };
  });
  renderMarquee(currentVideos);
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    applyLanguage(btn.dataset.lang, true);
  });
});

/**
 * Cria o HTML de um card de vídeo para o carrossel.
 */
function createVideoCard(video) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'video-card';
  card.setAttribute('aria-label', `${t('watch_aria')}: ${video.title}`);

  const thumbUrl = video.youtubeId
    ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
    : video.thumbnail;

  card.innerHTML = `
    <div class="thumb-box">
      <img src="${thumbUrl}" alt="${escapeHtml(video.title)}" loading="lazy" />
      <div class="thumb-overlay">
        <span class="play-circle" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <polygon points="6 4 20 12 6 20 6 4"></polygon>
          </svg>
        </span>
      </div>
      ${video.isNew ? `<span class="badge-new">${t('badge_new')}</span>` : ''}
      <span class="badge-duration">${escapeHtml(video.duration || 'HD')}</span>
    </div>
    <div class="video-info">
      <h3 class="video-title">${escapeHtml(video.title)}</h3>
      <div class="video-meta">
        <span>${escapeHtml(video.views)}</span>
        <span>•</span>
        <span>${escapeHtml(video.published)}</span>
      </div>
    </div>
  `;

  card.addEventListener('click', () => openVideoModal(video, thumbUrl));
  return card;
}

/**
 * Renderiza o carrossel duplicando os cards para um loop infinito perfeito da direita para a esquerda.
 */
function renderMarquee(videos) {
  marqueeTrack.innerHTML = '';
  const fragment = document.createDocumentFragment();

  // Lista original + cópia idêntica para animação contínua (-50%)
  [...videos, ...videos].forEach((video) => {
    fragment.appendChild(createVideoCard(video));
  });

  marqueeTrack.appendChild(fragment);

  if (videoCountStat) {
    videoCountStat.textContent = String(videos.length).padStart(2, '0') + '+';
  }
}

/**
 * Abre o player em modal estilo bottom-sheet no celular.
 */
function openVideoModal(video, thumbUrl) {
  modalTitle.textContent = video.title;
  modalMeta.textContent = `${video.views} • ${video.published}`;
  modalBadge.textContent = video.isNew ? t('badge_new_video') : t('badge_recent');

  const watchUrl = video.youtubeId
    ? `https://www.youtube.com/watch?v=${encodeURIComponent(video.youtubeId)}`
    : `https://www.youtube.com/${CONFIG.channelHandle}`;

  const highResThumb = video.youtubeId
    ? `https://i.ytimg.com/vi/${encodeURIComponent(video.youtubeId)}/maxresdefault.jpg`
    : thumbUrl;

  modalPlayer.innerHTML = `
    <a
      href="${watchUrl}"
      target="_blank"
      rel="noopener noreferrer"
      class="modal-cover-link"
      aria-label="Assistir ${escapeHtml(video.title)} no YouTube"
    >
      <img
        src="${highResThumb}"
        alt="${escapeHtml(video.title)}"
        class="modal-cover-img"
        onerror="this.onerror=null;this.src='${thumbUrl}';"
      />
      <div class="modal-cover-overlay">
        <span class="modal-cover-play" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <polygon points="6 4 20 12 6 20 6 4"></polygon>
          </svg>
        </span>
      </div>
    </a>
  `;

  modalYoutubeLink.href = watchUrl;
  videoModal.hidden = false;
  videoModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  videoModal.hidden = true;
  videoModal.setAttribute('aria-hidden', 'true');
  modalPlayer.innerHTML = '';
  document.body.style.overflow = '';
}

/**
 * Alterna pausa/play do carrossel.
 */
function setMarqueePaused(paused) {
  isPaused = paused;
  marqueeWrapper.classList.toggle('is-paused', paused);
  toggleMarqueeBtn.setAttribute('aria-pressed', String(paused));
  controlIcon.textContent = paused ? '▶' : '❚❚';
  controlLabel.textContent = paused ? t('resume') : t('pause');
}

toggleMarqueeBtn.addEventListener('click', () => {
  setMarqueePaused(!isPaused);
});

// Pausa suave enquanto o usuário segura o dedo no carrossel (mobile)
marqueeWrapper.addEventListener('touchstart', () => {
  if (!isPaused) marqueeWrapper.classList.add('is-paused');
}, { passive: true });

marqueeWrapper.addEventListener('touchend', () => {
  if (!isPaused) marqueeWrapper.classList.remove('is-paused');
}, { passive: true });

closeModalBtn.addEventListener('click', closeVideoModal);
videoModal.addEventListener('click', (e) => {
  if (e.target === videoModal) closeVideoModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !videoModal.hidden) closeVideoModal();
});

/**
 * Tenta buscar vídeos reais do YouTube caso YOUTUBE_CHANNEL_ID esteja preenchido.
 */
async function loadChannelVideosIfConfigured() {
  if (!CONFIG.YOUTUBE_CHANNEL_ID) return;

  const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(CONFIG.YOUTUBE_CHANNEL_ID)}`;
  const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;

  try {
    const res = await fetch(apiUrl);
    if (!res.ok) return;
    const data = await res.json();
    if (!data.items || !data.items.length) return;

    currentVideos = data.items.slice(0, 8).map((item, index) => {
      const urlObj = new URL(item.link);
      const ytId = urlObj.searchParams.get('v') || '';
      return {
        id: ytId || `yt-${index}`,
        youtubeId: ytId,
        title: item.title,
        views: 'YouTube',
        rawPubDate: item.pubDate,
        published: new Date(item.pubDate).toLocaleDateString(I18N[currentLang].locale),
        duration: 'HD',
        isNew: index < 2,
        tag: index < 2 ? 'NOVO' : 'RECENTE',
        thumbnail: item.thumbnail || '',
      };
    });

    renderMarquee(currentVideos);
  } catch (err) {
    console.warn('Não foi possível carregar o feed do YouTube; mantendo exemplos.', err);
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Inicialização
document.getElementById('currentYear').textContent = new Date().getFullYear();
applyLanguage(detectBrowserLanguage(), false);
loadChannelVideosIfConfigured();
