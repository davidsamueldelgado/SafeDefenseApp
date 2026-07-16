/* ============================================================
   SAFEDEFENSE — app.js
   Simulación HTML/CSS/JavaScript puro · Sin frameworks
   ============================================================ */

'use strict';

const STORAGE_KEY = 'safedefense_state_v1';

const defaultChecklist = [
  { id: 'legal-conditions', label: 'Revisé condiciones legales', checked: false },
  { id: 'general-requirements', label: 'Revisé requisitos generales', checked: false },
  { id: 'psychosomatic', label: 'Certificado psicosomático obtenido', checked: false },
  { id: 'sworn-statement', label: 'Declaración jurada preparada', checked: false },
  { id: 'payment', label: 'Pago del trámite realizado', checked: false },
  { id: 'appointment', label: 'Cita programada', checked: false },
  { id: 'evaluation', label: 'Evaluación completada', checked: false },
  { id: 'expedient', label: 'Expediente consultado', checked: false }
];
// Asegúrate de que el ID coincida con el botón de "Cerrar sesión" en tu HTML
const btnLogout = document.getElementById('btn-logout'); 

if (btnLogout) {
    btnLogout.addEventListener('click', () => {
        // Limpiar el almacenamiento local y de sesión
        localStorage.removeItem('minsa_active_session');
        sessionStorage.removeItem('minsa_active_session');
        
        // Redirigir al archivo de login o inicio
        window.location.href = 'index.html'; 
    });
}

const defaultSteps = [
  {
    id: 'conditions',
    title: 'Revisar condiciones legales',
    description: 'Comprueba de forma informativa las condiciones generales y posibles impedimentos antes de avanzar.',
    status: 'in-progress'
  },
  {
    id: 'requirements',
    title: 'Ver requisitos',
    description: 'Identifica documentos, declaraciones, pagos y evaluaciones necesarias según la modalidad.',
    status: 'pending'
  },
  {
    id: 'psychosomatic-step',
    title: 'Realizar evaluación psicosomática',
    description: 'Ubica un centro autorizado y verifica la vigencia de la información en fuentes oficiales.',
    status: 'pending'
  },
  {
    id: 'documents',
    title: 'Preparar documentos',
    description: 'Organiza documentos referenciales sin subir archivos personales a esta simulación académica.',
    status: 'pending'
  },
  {
    id: 'official-platform',
    title: 'Registrar solicitud en plataforma oficial',
    description: 'El registro real se realiza en los canales oficiales correspondientes, no dentro de SafeDefense.',
    status: 'pending'
  },
  {
    id: 'appointment-step',
    title: 'Programar cita',
    description: 'Anota la fecha y hora para evitar omisiones o retrasos en el proceso.',
    status: 'pending'
  },
  {
    id: 'evaluations',
    title: 'Asistir a evaluaciones',
    description: 'Revisa qué evaluaciones corresponden y conserva constancias solo fuera de esta app académica.',
    status: 'pending'
  },
  {
    id: 'tracking',
    title: 'Consultar expediente',
    description: 'Haz seguimiento únicamente por los canales oficiales habilitados por la entidad competente.',
    status: 'pending'
  }
];

const requirements = [
  {
    id: 'identity',
    icon: 'ID',
    title: 'Documento de identidad vigente',
    description: 'Identificación personal vigente para iniciar la orientación del proceso.',
    status: 'Referencial',
    what: 'Documento que permite identificar al solicitante dentro del procedimiento administrativo.',
    purpose: 'Sirve para validar la identidad ante los canales oficiales correspondientes.',
    where: 'Se obtiene o actualiza en la entidad de identificación competente. SafeDefense no solicita ni almacena este documento.',
    avoid: ['No registrar datos falsos.', 'No subir fotografías de documentos reales a esta simulación.', 'Verificar que el documento esté vigente antes de iniciar el trámite oficial.'],
    validity: 'Según vigencia del documento emitido por la autoridad competente.',
    source: 'Fuente oficial referencial: Gob.pe / SUCAMEC.'
  },
  {
    id: 'psychosomatic',
    icon: 'PS',
    title: 'Certificado psicosomático',
    description: 'Evaluación emitida por un centro autorizado, según corresponda al procedimiento.',
    status: 'Verificar vigencia',
    what: 'Documento que acredita una evaluación psicosomática realizada en un centro autorizado.',
    purpose: 'Permite sustentar que se ha cumplido una evaluación obligatoria del proceso.',
    where: 'Debe realizarse en un centro autorizado. La vigencia y autorización deben verificarse en fuentes oficiales.',
    avoid: ['No guardar certificados médicos reales en la app.', 'No asumir que cualquier centro está autorizado.', 'No usar información desactualizada.'],
    validity: 'Vigencia referencial sujeta a normativa y fuente oficial vigente.',
    source: 'Fuente oficial referencial: SUCAMEC / Gob.pe.'
  },
  {
    id: 'sworn',
    icon: 'DJ',
    title: 'Declaración jurada',
    description: 'Documento declarativo sobre condiciones y cumplimiento de requisitos.',
    status: 'Pendiente',
    what: 'Declaración formal en la que el solicitante manifiesta cumplir condiciones exigidas por la normativa.',
    purpose: 'Sirve para respaldar información declarada dentro del procedimiento oficial.',
    where: 'Se presenta mediante el formato o canal oficial que corresponda.',
    avoid: ['No declarar información falsa.', 'No copiar formatos no verificados.', 'Revisar la versión vigente antes de presentarla.'],
    validity: 'Debe revisarse según formato oficial vigente.',
    source: 'Fuente oficial referencial: SUCAMEC.'
  },
  {
    id: 'payment',
    icon: 'S/',
    title: 'Pago del trámite',
    description: 'Pago del derecho administrativo correspondiente, según monto vigente.',
    status: 'Monto variable',
    what: 'Pago administrativo asociado a la solicitud o procedimiento oficial.',
    purpose: 'Permite continuar con el procedimiento administrativo cuando corresponda.',
    where: 'Se realiza en los medios autorizados por la entidad competente.',
    avoid: ['No pagar con información de terceros no verificada.', 'No usar montos antiguos.', 'Conservar la constancia fuera de esta simulación.'],
    validity: 'El monto y condiciones pueden cambiar. Verificar antes de pagar.',
    source: 'Fuente oficial referencial: TUPA / plataforma oficial.'
  },
  {
    id: 'evaluation',
    icon: 'EV',
    title: 'Evaluación teórica y práctica',
    description: 'Evaluaciones obligatorias que pueden formar parte del procedimiento oficial.',
    status: 'Referencial',
    what: 'Evaluaciones relacionadas con conocimientos, manejo responsable y procedimientos aplicables.',
    purpose: 'Permiten cumplir etapas formales del proceso de solicitud.',
    where: 'Se programan o realizan por canales oficiales o lugares autorizados según corresponda.',
    avoid: ['No confundir revisión informativa con aprobación real.', 'No asumir que la app reemplaza evaluaciones.', 'Confirmar fecha y sede en fuentes oficiales.'],
    validity: 'Según programación y normativa vigente.',
    source: 'Fuente oficial referencial: SUCAMEC.'
  },
  {
    id: 'conditions',
    icon: 'CL',
    title: 'Condiciones legales',
    description: 'Condiciones, impedimentos y responsabilidades que el solicitante debe revisar.',
    status: 'Revisar',
    what: 'Conjunto de condiciones legales, impedimentos, responsabilidades y restricciones aplicables.',
    purpose: 'Ayuda a comprender el marco de responsabilidad antes de iniciar un procedimiento oficial.',
    where: 'Debe contrastarse con ley, reglamento, TUPA y fuentes oficiales actualizadas.',
    avoid: ['No interpretar esta app como asesoría legal.', 'No considerar el resultado como aptitud.', 'Consultar fuentes oficiales y asesoría profesional cuando sea necesario.'],
    validity: 'Sujeta a normativa vigente.',
    source: 'Fuente oficial referencial: Ley, Reglamento, SUCAMEC y Gob.pe.'
  }
];

const centers = [
  {
    id: 'talara-med',
    name: 'Centro Médico Referencial Talara',
    city: 'Talara',
    address: 'Av. Principal 245, Talara — dirección ficticia para prototipo',
    type: 'salud',
    typeLabel: 'Centro de salud',
    status: 'Verificar vigencia',
    hours: 'Lunes a viernes, 08:00 a 17:00',
    note: 'Dato referencial para simulación académica.'
  },
  {
    id: 'piura-psico',
    name: 'Centro Psicosomático Piura',
    city: 'Piura',
    address: 'Calle Los Algarrobos 120, Piura — dirección ficticia',
    type: 'salud',
    typeLabel: 'Centro de salud',
    status: 'Verificar vigencia',
    hours: 'Lunes a sábado, 09:00 a 16:00',
    note: 'Confirma siempre la autorización en fuente oficial.'
  },
  {
    id: 'sullana-est',
    name: 'Centro Autorizado Sullana',
    city: 'Sullana',
    address: 'Jr. Comercio 430, Sullana — dirección ficticia',
    type: 'establecimiento',
    typeLabel: 'Establecimiento',
    status: 'Verificar vigencia',
    hours: 'Lunes a viernes, 08:30 a 18:00',
    note: 'No representa recomendación comercial.'
  },
  {
    id: 'lima-info',
    name: 'Punto Informativo Lima',
    city: 'Lima',
    address: 'Av. Central 900, Lima — dirección ficticia',
    type: 'establecimiento',
    typeLabel: 'Establecimiento',
    status: 'Verificar vigencia',
    hours: 'Lunes a viernes, 09:00 a 17:00',
    note: 'Información de ejemplo para probar el buscador.'
  }
];

const models = [
  {
    id: 'p320-compact',
    visual: 'pistol',
    code: 'P-01',
    type: 'Pistola semiautomática',
    name: 'P320 Compact',
    modality: 'Defensa personal',
    status: 'Información referencial',
    legalClass: 'Uso civil referencial',
    legalStatus: 'No autorizado automáticamente',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJHs9Mf1PzsJq_uWGvr8jRBdSIIJS2JTUgvkFHjASe5UpZjjRKiK_Sy-Eh&s=10',
    heroImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJHs9Mf1PzsJq_uWGvr8jRBdSIIJS2JTUgvkFHjASe5UpZjjRKiK_Sy-Eh&s=10',
    primaryRestriction: 'La visualización de este modelo no garantiza autorización de compra, porte o uso.',
    lastReview: 'Prototipo académico 2026',
    features: [
      'Modelo referencial usado solo para fines de diseño y orientación.',
      'No representa recomendación de adquisición ni disponibilidad comercial.',
      'La modalidad compatible debe verificarse siempre en fuentes oficiales.'
    ],
    restrictions: [
      'La licencia, adquisición y tarjeta de propiedad son procedimientos distintos.',
      'La autorización final depende exclusivamente de la entidad competente.',
      'La información técnica puede variar según fabricante, versión y normativa vigente.'
    ],
    specs: [
      { label: 'Tipo', value: 'Pistola semiautomática' },
      { label: 'Modelo', value: 'P320 Compact' },
      { label: 'Modalidad', value: 'Defensa personal' },
      { label: 'Estado', value: 'Información referencial' },
      { label: 'Clase', value: 'Uso civil referencial' },
      { label: 'Fuente', value: 'Ficha simulada' }
    ],
    source: 'Fuente referencial: ficha simulada para prototipo académico. Verificar siempre en fuentes oficiales.'
  },
  {
    id: 'revolver-686',
    visual: 'revolver',
    code: 'R-02',
    type: 'Revólver',
    name: '686 Plus',
    modality: 'Defensa personal',
    status: 'Información referencial',
    legalClass: 'Uso civil referencial',
    legalStatus: 'No autorizado automáticamente',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeSYEoGBPq2MznstuCmO8UyFheHLuNfWmlGljwOXyd8WbXaA8SkWhWOPX-&s=10',
    heroImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeSYEoGBPq2MznstuCmO8UyFheHLuNfWmlGljwOXyd8WbXaA8SkWhWOPX-&s=10',
    primaryRestriction: 'La visualización del modelo no habilita porte, uso ni adquisición.',
    lastReview: 'Prototipo académico 2026',
    features: [
      'Modelo mostrado como ficha informativa institucional.',
      'No incluye precio, stock, descuentos ni opción de compra.',
      'La clasificación debe verificarse según modalidad y normativa aplicable.'
    ],
    restrictions: [
      'La visualización no equivale a autorización de porte.',
      'La adquisición requiere procedimientos separados y documentación válida.',
      'Debe confirmarse la información en fuentes oficiales vigentes.'
    ],
    specs: [
      { label: 'Tipo', value: 'Revólver' },
      { label: 'Modelo', value: '686 Plus' },
      { label: 'Modalidad', value: 'Defensa personal' },
      { label: 'Estado', value: 'Información referencial' },
      { label: 'Clase', value: 'Uso civil referencial' },
      { label: 'Fuente', value: 'Ficha simulada' }
    ],
    source: 'Fuente referencial: registro simulado para demostración académica.'
  },
  {
    id: 'mossberg-500',
    visual: 'shotgun',
    code: 'E-03',
    type: 'Escopeta deportiva',
    name: 'Mossberg 500',
    modality: 'Deportivo',
    status: 'Información referencial',
    legalClass: 'Modalidad diferenciada',
    legalStatus: 'Requiere revisión específica',
    image: 'https://carbinstore.com/cdn/shop/files/CP_6072-4.jpg?v=1751002831&width=533',
    heroImage: 'https://armeriamunoz.com/33770-thickbox_default/escopeta-de-corredera-Mossberg-590a1-nfa-class-3-6t-12-76.jpg',
    primaryRestriction: 'Puede no corresponder a defensa personal; se muestra para diferenciar modalidades.',
    lastReview: 'Prototipo académico 2026',
    features: [
      'Vista incluida para diferenciar modalidades de licencia.',
      'No forma parte del flujo principal de defensa personal de esta app.',
      'Representación institucional, informativa y no comercial.'
    ],
    restrictions: [
      'Puede no corresponder a defensa personal.',
      'No debe interpretarse como recomendación de adquisición.',
      'La modalidad aplicable debe confirmarse en la normativa vigente.'
    ],
    specs: [
      { label: 'Tipo', value: 'Escopeta deportiva' },
      { label: 'Modelo', value: 'Mossberg 500' },
      { label: 'Modalidad', value: 'Deportivo / caza según norma' },
      { label: 'Estado', value: 'Información referencial' },
      { label: 'Clase', value: 'Modalidad diferenciada' },
      { label: 'Fuente', value: 'Ficha simulada' }
    ],
    source: 'Fuente referencial: contenido académico simulado para explicar diferencias de modalidad.'
  }
];

const defaultReminders = [
  { id: 'r1', title: 'Evaluación psicosomática', date: '2026-07-18', time: '09:00' },
  { id: 'r2', title: 'Revisión de requisitos', date: '2026-07-20', time: '18:30' },
  { id: 'r3', title: 'Cita pendiente', date: '2026-07-23', time: '10:15' },
  { id: 'r4', title: 'Renovación futura', date: '2026-09-01', time: '08:00' }
];

let appState = {
  user: {
    name: 'Usuario',
    email: 'usuario@safedefense.app',
    isGuest: false
  },
  currentScreen: 'welcome',
  previousScreens: [],
  checklist: structuredCloneSafe(defaultChecklist),
  steps: structuredCloneSafe(defaultSteps),
  reminders: structuredCloneSafe(defaultReminders),
  centerFilter: 'all'
};

function structuredCloneSafe(value) {
  return JSON.parse(JSON.stringify(value));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (error) {
    console.warn('No se pudo guardar el estado local:', error);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      appState.currentScreen = 'welcome';
      return;
    }
    const parsed = JSON.parse(raw);
    appState = {
      ...appState,
      ...parsed,
      currentScreen: 'welcome',
      checklist: Array.isArray(parsed.checklist) ? parsed.checklist : structuredCloneSafe(defaultChecklist),
      steps: Array.isArray(parsed.steps) ? parsed.steps : structuredCloneSafe(defaultSteps),
      reminders: Array.isArray(parsed.reminders) ? parsed.reminders : structuredCloneSafe(defaultReminders),
      previousScreens: []
    };
  } catch (error) {
    console.warn('No se pudo cargar el estado local:', error);
    appState.currentScreen = 'welcome';
  }
}

function escapeHTML(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function getElement(id) {
  return document.getElementById(id);
}

function setText(id, text) {
  const el = getElement(id);
  if (el) el.textContent = text;
}

function setHTML(id, html) {
  const el = getElement(id);
  if (el) el.innerHTML = html;
}

/* ── FUNCIÓN AUXILIAR DE SKELETONS (ALTA VISIBILIDAD) ── */
function showSkeletons(containerId, type = 'card', count = 3) {
  const container = getElement(containerId);
  if (!container) return;

  let skeletonHTML = '';

  for (let i = 0; i < count; i++) {
    if (type === 'catalog') {
      skeletonHTML += `
        <div class="model-card-pro" style="align-items: center; margin-bottom: 14px;">
          <div class="skeleton" style="width: 100%; height: 160px; border-radius: 18px;"></div>
          <div class="model-body-pro">
            <div class="skeleton skeleton-text short" style="margin-bottom: 6px;"></div>
            <div class="skeleton skeleton-title" style="width: 80%; margin-bottom: 12px;"></div>
            <div class="model-divider"></div>
            <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px;">
              <div class="skeleton skeleton-text medium"></div>
              <div class="skeleton skeleton-text long"></div>
            </div>
            <div class="skeleton skeleton-btn" style="height: 40px; border-radius: 13px;"></div>
          </div>
        </div>`;
    } else {
      skeletonHTML += `
        <div class="step-card" style="margin-bottom: 10px;">
          <div class="skeleton skeleton-circle"></div>
          <div class="step-body" style="width: 100%;">
            <div class="skeleton skeleton-title" style="margin-bottom: 10px;"></div>
            <div class="skeleton skeleton-text long" style="margin-bottom: 6px;"></div>
            <div class="skeleton skeleton-text medium" style="margin-bottom: 14px;"></div>
            <div class="step-footer">
              <div class="skeleton skeleton-text short" style="height: 16px; border-radius: 100px;"></div>
              <div class="skeleton skeleton-btn" style="width: 110px; height: 36px; border-radius: 8px;"></div>
            </div>
          </div>
        </div>`;
    }
  }

  container.innerHTML = skeletonHTML;
}

function getProgressData() {
  const total = appState.checklist.length;
  const completed = appState.checklist.filter(item => item.checked).length;
  const percent = total ? Math.round((completed / total) * 100) : 0;
  return { total, completed, percent };
}

function updateProgressUI() {
  const { total, completed, percent } = getProgressData();
  const text = `${completed} de ${total} elementos completados`;

  setText('dash-percent', `${percent}%`);
  setText('check-percent', `${percent}%`);
  setText('profile-percent', `${percent}%`);

  setText('dash-completed-text', text.replace('completados', 'revisados'));
  setText('check-completed-text', text);
  setText('profile-completed-text', text);

  ['dash-progress-bar', 'check-progress-bar', 'profile-progress-bar'].forEach(id => {
    const bar = getElement(id);
    if (bar) bar.style.width = `${percent}%`;
  });

  const nextItem = appState.checklist.find(item => !item.checked);
  setText('dash-next-step', completed >= total ? 'Completo' : `Paso ${completed + 1}`);
  setText('dash-next-action', nextItem ? nextItem.label : 'Revisión informativa completada');
}

function updateUserUI() {
  const name = appState.user?.name || 'Usuario';
  const email = appState.user?.email || 'usuario@safedefense.app';
  const firstName = name.split(' ')[0] || 'Usuario';

  setText('user-greeting', firstName);
  setText('profile-name', name);
  setText('profile-email', email);
  setText('profile-avatar', firstName.charAt(0).toUpperCase());
}

/* ── NAVEGACIÓN SPA CON DETECCIÓN Y RENDERIZACIÓN DE ESQUELETOS ── */
/* ── NAVEGACIÓN SPA CORREGIDA ── */
function showScreen(screenName, shouldTrack = true) {
  const target = getElement(`screen-${screenName}`);
  if (!target) {
    console.warn(`Pantalla no encontrada: ${screenName}`);
    return;
  }

  if (shouldTrack && appState.currentScreen && appState.currentScreen !== screenName) {
    appState.previousScreens.push(appState.currentScreen);
    if (appState.previousScreens.length > 20) appState.previousScreens.shift();
  }

  document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
  target.classList.add('active');
  appState.currentScreen = screenName;

  const bottomNav = getElement('bottom-nav');
  const showNav = target.classList.contains('has-navbar');
  if (bottomNav) bottomNav.style.display = showNav ? 'flex' : 'none';

  updateActiveNav(screenName);
  updateProgressUI();
  updateUserUI();
  saveState();

  const body = target.querySelector('.screen-body');
  if (body) body.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'instant' });

  // ── LOGICA DE TRANSICIÓN UNIFICADA (Sin duplicados) ──
  if (screenName === 'guide') {
    showSkeletons('steps-list', 'card', 3);
    setTimeout(renderSteps, 700);
  } else if (screenName === 'requirements') {
    showSkeletons('requirements-list', 'card', 4);
    setTimeout(renderRequirements, 700);
  } else if (screenName === 'catalog') {
    showSkeletons('catalog-list', 'catalog', 2);
    setTimeout(renderCatalog, 700);
  } else if (screenName === 'centers') {
    showSkeletons('centers-list', 'card', 2);
    setTimeout(() => renderCenters(getFilteredCenters()), 700);
  } else if (screenName === 'profile') {
    showSkeletonsProfile();
    setTimeout(renderProfile, 700);
  }
}

/* ── FUNCIÓN DE RENDERIZADO DE PERFIL (Faltante) ── */
function renderProfile() {
  if (appState.currentScreen !== 'profile') return;

  const name = appState.user?.name || 'Usuario';
  const email = appState.user?.email || 'usuario@safedefense.app';
  const firstName = name.split(' ')[0] || 'Usuario';
  const { percent, completed, total } = getProgressData();

  const html = `
    <div class="profile-header">
      <div class="profile-avatar">${escapeHTML(firstName.charAt(0).toUpperCase())}</div>
      <h2 class="profile-name">${escapeHTML(name)}</h2>
      <p class="profile-email">${escapeHTML(email)}</p>
    </div>

    <div class="progress-card">
      <div class="progress-card-header">
        <span class="progress-label">Mi progreso</span>
        <span class="progress-percent">${percent}%</span>
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" style="width:${percent}%"></div>
      </div>
      <div class="progress-card-footer">
        <span>${completed} de ${total} elementos completados</span>
      </div>
    </div>

    <div class="profile-section-title">Preferencias</div>
    <div class="toggle-row">
      <span>Notificaciones de recordatorios</span>
      <label class="toggle-switch">
        <input type="checkbox" id="pref-notif" checked />
        <span class="toggle-knob"></span>
      </label>
    </div>
    <div class="toggle-row">
      <span>Recordatorios de vencimiento</span>
      <label class="toggle-switch">
        <input type="checkbox" id="pref-expiry" />
        <span class="toggle-knob"></span>
      </label>
    </div>

    <div class="profile-section-title">Información</div>
    <button class="list-btn" onclick="showScreen('legal')">
      Aviso legal
    </button>
    <button class="list-btn" onclick="showScreen('privacy')">
      Política de privacidad
    </button>
    <button class="btn-danger" onclick="handleLogout()">
      Cerrar sesión
    </button>
  `;

  setHTML('profile-body-container', html);
}
if (screenName === 'guide') {
    showSkeletons('steps-list', 'card', 3);
    setTimeout(renderSteps, 700);
  } else if (screenName === 'requirements') {
    showSkeletons('requirements-list', 'card', 4);
    setTimeout(renderRequirements, 700);
  } else if (screenName === 'catalog') {
    showSkeletons('catalog-list', 'catalog', 2);
    setTimeout(renderCatalog, 700);
  } else if (screenName === 'centers') {
    showSkeletons('centers-list', 'card', 2);
    setTimeout(() => renderCenters(getFilteredCenters()), 700);
  } else if (screenName === 'profile') {
    // Renderiza el esqueleto de perfil temporal antes de inyectar los datos reales
    showSkeletonsProfile();
    setTimeout(renderProfile, 700);
  }
  function showSkeletonsProfile() {
  const html = `
    <div class="profile-header" style="align-items: center;">
      <div class="skeleton skeleton-circle" style="width: 72px; height: 72px; margin-bottom: 8px;"></div>
      <div class="skeleton skeleton-title" style="width: 50%; height: 20px; margin-bottom: 6px;"></div>
      <div class="skeleton skeleton-text" style="width: 35%; height: 12px; margin-bottom: 4px;"></div>
    </div>
    <div class="progress-card">
      <div class="progress-card-header">
        <span class="progress-label">Mi progreso</span>
        <div class="skeleton skeleton-title" style="width: 40px; height: 20px;"></div>
      </div>
      <div class="progress-bar-track">
        <div class="skeleton" style="width: 100%; height: 8px; border-radius: 100px;"></div>
      </div>
      <div class="progress-card-footer">
        <div class="skeleton skeleton-text" style="width: 60%; height: 12px;"></div>
      </div>
    </div>
    <div class="profile-section-title">Preferencias</div>
    <div class="toggle-row" style="align-items: center; gap: 12px;">
      <div class="skeleton skeleton-text" style="width: 60%; height: 14px;"></div>
      <div class="skeleton" style="width: 48px; height: 28px; border-radius: 28px; margin-left: auto;"></div>
    </div>
    <div class="toggle-row" style="align-items: center; gap: 12px;">
      <div class="skeleton skeleton-text" style="width: 50%; height: 14px;"></div>
      <div class="skeleton" style="width: 48px; height: 28px; border-radius: 28px; margin-left: auto;"></div>
    </div>
  `;
  setHTML('profile-body-container', html);
}

function goBack() {
  const previous = appState.previousScreens.pop();
  showScreen(previous || 'welcome', false);
}

function updateActiveNav(screenName) {
  const map = {
    home: 'nav-home',
    guide: 'nav-guide',
    checklist: 'nav-guide',
    reminders: 'nav-guide',
    requirements: 'nav-requirements',
    'req-detail': 'nav-requirements',
    centers: 'nav-centers',
    'center-detail': 'nav-centers',
    profile: 'nav-profile'
  };

  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  const nav = getElement(map[screenName]);
  if (nav) nav.classList.add('active');
}

function showInlineMessage(id, message, type = 'error') {
  const el = getElement(id);
  if (!el) return;
  el.textContent = message;
  el.className = `alert alert-${type}`;
  el.style.display = 'flex';
}

function hideInlineMessages(...ids) {
  ids.forEach(id => {
    const el = getElement(id);
    if (el) el.style.display = 'none';
  });
}

function handleLogin() {
  hideInlineMessages('login-error');
  const email = getElement('login-email')?.value.trim() || '';
  const password = getElement('login-password')?.value.trim() || '';

  if (!email || !password) {
    showInlineMessage('login-error', 'Por favor, ingresa tu correo y contraseña.');
    return;
  }

  if (email === 'admin@safedefense.app' && password === 'admin123') {
    appState.user = {
      name: 'Administrador',
      email: 'admin@safedefense.app',
      isGuest: false
    };
    saveState();
    showToast('Acceso Administrador concedido. Redireccionando...');
    
    setTimeout(() => {
      window.location.href = 'administrador.html';
    }, 800);
    return;
  }

  const nameFromEmail = email.split('@')[0].replace(/[._-]+/g, ' ');
  appState.user = {
    name: capitalizeWords(nameFromEmail || 'Usuario'),
    email,
    isGuest: false
  };
  showToast('Ingreso correcto');
  showScreen('home');
}

function handleRegister() {
  hideInlineMessages('register-error', 'register-success');
  const name = getElement('reg-name')?.value.trim() || '';
  const email = getElement('reg-email')?.value.trim() || '';
  const password = getElement('reg-password')?.value || '';
  const confirm = getElement('reg-confirm')?.value || '';
  const terms = getElement('reg-terms')?.checked || false;

  if (!name || !email || !password || !confirm) {
    showInlineMessage('register-error', 'Completa todos los campos obligatorios.');
    return;
  }
  if (password.length < 6) {
    showInlineMessage('register-error', 'La contraseña debe tener al menos 6 caracteres.');
    return;
  }
  if (password !== confirm) {
    showInlineMessage('register-error', 'Las contraseñas no coinciden.');
    return;
  }
  if (!terms) {
    showInlineMessage('register-error', 'Debes aceptar términos y política de privacidad.');
    return;
  }

  appState.user = { name, email, isGuest: false };
  showInlineMessage('register-success', 'Cuenta simulada creada correctamente.', 'success');
  showToast('Registro simulado creado');
  setTimeout(() => showScreen('home'), 500);
}

function handleLogout() {
  appState.previousScreens = [];
  appState.user = {
    name: 'Usuario',
    email: 'usuario@safedefense.app',
    isGuest: false
  };
  saveState();
  showToast('Sesión cerrada');
  showScreen('welcome', false);
}

function capitalizeWords(value) {
  return value
    .split(' ')
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function renderSteps() {
  if (appState.currentScreen !== 'guide') return;

  const html = appState.steps.map((step, index) => {
    const statusClass = step.status === 'reviewed' ? 'status-reviewed' : step.status === 'in-progress' ? 'status-progress' : 'status-pending';
    const cardClass = step.status === 'reviewed' ? 'reviewed' : step.status === 'in-progress' ? 'in-progress' : '';
    const statusText = step.status === 'reviewed' ? 'Revisado' : step.status === 'in-progress' ? 'En revisión' : 'Pendiente';
    const buttonText = step.status === 'reviewed' ? 'Revisado' : 'Marcar como revisado';
    const buttonClass = step.status === 'reviewed' ? 'btn-mark done' : 'btn-mark';

    return `
      <article class="step-card ${cardClass}">
        <div class="step-number">${index + 1}</div>
        <div class="step-body">
          <h3 class="step-title">${escapeHTML(step.title)}</h3>
          <p class="step-desc">${escapeHTML(step.description)}</p>
          <div class="step-footer">
            <span class="step-status ${statusClass}">${statusText}</span>
            <button class="${buttonClass}" onclick="markStepReviewed('${step.id}')">${buttonText}</button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  setHTML('steps-list', html);
}

function markStepReviewed(stepId) {
  const index = appState.steps.findIndex(step => step.id === stepId);
  if (index === -1) return;

  appState.steps[index].status = 'reviewed';
  const next = appState.steps.findIndex(step => step.status !== 'reviewed');
  appState.steps.forEach((step, i) => {
    if (step.status !== 'reviewed') step.status = i === next ? 'in-progress' : 'pending';
  });

  renderSteps();
  saveState();
  showToast('Paso marcado como revisado');
}

function renderRequirements() {
  if (appState.currentScreen !== 'requirements') return;

  const html = requirements.map(req => `
    <article class="req-card">
      <div class="req-icon" aria-hidden="true">${escapeHTML(req.icon)}</div>
      <div class="req-body">
        <h3 class="req-title">${escapeHTML(req.title)}</h3>
        <p class="req-desc">${escapeHTML(req.description)}</p>
        <div class="req-footer">
          <span class="status-badge">${escapeHTML(req.status)}</span>
          <button class="btn-secondary" onclick="showRequirementDetail('${req.id}')">Ver información</button>
        </div>
      </div>
    </article>
  `).join('');

  setHTML('requirements-list', html);
}

function showRequirementDetail(requirementId) {
  const req = requirements.find(item => item.id === requirementId) || requirements[0];
  const html = `
    <div class="detail-header">
      <div class="detail-icon">${escapeHTML(req.icon)}</div>
      <div>
        <h2 class="detail-title">${escapeHTML(req.title)}</h2>
        <p class="detail-subtitle">${escapeHTML(req.status)}</p>
      </div>
    </div>

    <section class="detail-section">
      <h3 class="detail-section-title">Qué es</h3>
      <p>${escapeHTML(req.what)}</p>
    </section>

    <section class="detail-section">
      <h3 class="detail-section-title">Para qué sirve</h3>
      <p>${escapeHTML(req.purpose)}</p>
    </section>

    <section class="detail-section">
      <h3 class="detail-section-title">Dónde se obtiene</h3>
      <p>${escapeHTML(req.where)}</p>
    </section>

    <section class="detail-section">
      <h3 class="detail-section-title">Errores que debes evitar</h3>
      <ul>${req.avoid.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>
    </section>

    <div class="detail-meta">
      <div class="meta-item">
        <div class="meta-label">Vigencia</div>
        <div class="meta-value">${escapeHTML(req.validity)}</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Fuente</div>
        <div class="meta-value">${escapeHTML(req.source)}</div>
      </div>
    </div>

    <div class="alert alert-info">La información es referencial. Verifica siempre en la fuente oficial.</div>
    <button class="btn-primary" onclick="markRequirementReviewed('${req.id}')">Marcar como revisado</button>
    <button class="btn-outline" onclick="showScreen('requirements')">Volver a requisitos</button>
  `;

  setHTML('req-detail-content', html);
  showScreen('req-detail');
}

function markRequirementReviewed(requirementId) {
  const map = {
    identity: 'general-requirements',
    psychosomatic: 'psychosomatic',
    sworn: 'sworn-statement',
    payment: 'payment',
    evaluation: 'evaluation',
    conditions: 'legal-conditions'
  };
  const checkId = map[requirementId];
  const item = appState.checklist.find(check => check.id === checkId);
  if (item) item.checked = true;
  renderChecklist();
  updateProgressUI();
  saveState();
  showToast('Requisito marcado en el checklist');
}

function renderChecklist() {
  const html = appState.checklist.map(item => `
    <label class="check-item ${item.checked ? 'checked' : ''}" for="check-${item.id}">
      <input id="check-${item.id}" type="checkbox" ${item.checked ? 'checked' : ''} onchange="toggleChecklistItem('${item.id}', this.checked)" />
      <span class="check-label">${escapeHTML(item.label)}</span>
    </label>
  `).join('');

  setHTML('checklist-items', html);
  updateProgressUI();
}

function toggleChecklistItem(itemId, checked) {
  const item = appState.checklist.find(check => check.id === itemId);
  if (!item) return;
  item.checked = Boolean(checked);
  renderChecklist();
  saveState();
}

function resetChecklist() {
  appState.checklist = structuredCloneSafe(defaultChecklist);
  renderChecklist();
  saveState();
  showToast('Avance borrado');
}

function renderCenters(list = centers) {
  if (appState.currentScreen !== 'centers') return;

  if (!list.length) {
    setHTML('centers-list', `
      <div class="empty-state">
        <div class="empty-icon">⌕</div>
        <div class="empty-title">Sin resultados</div>
        <p class="empty-desc">Prueba con otra ciudad o cambia el filtro.</p>
      </div>
    `);
    return;
  }

  const html = list.map(center => `
    <article class="center-card">
      <div class="center-card-header">
        <h3 class="center-name">${escapeHTML(center.name)}</h3>
        <span class="center-type-badge">${escapeHTML(center.typeLabel)}</span>
      </div>
      <p class="center-city">📍 ${escapeHTML(center.city)}</p>
      <p class="center-addr">${escapeHTML(center.address)}</p>
      <div class="center-footer">
        <span class="status-badge">${escapeHTML(center.status)}</span>
        <button class="btn-secondary" onclick="showCenterDetail('${center.id}')">Ver detalle</button>
      </div>
    </article>
  `).join('');

  setHTML('centers-list', html);
}

function getFilteredCenters() {
  const query = (getElement('centers-search')?.value || '').trim().toLowerCase();
  return centers.filter(center => {
    const matchesType = appState.centerFilter === 'all' || center.type === appState.centerFilter;
    const haystack = `${center.name} ${center.city} ${center.address} ${center.typeLabel}`.toLowerCase();
    return matchesType && haystack.includes(query);
  });
}

function filterCenters() {
  renderCenters(getFilteredCenters());
}

function filterByType(type, button) {
  appState.centerFilter = type;
  document.querySelectorAll('.chip').forEach(chip => chip.classList.remove('active'));
  if (button) button.classList.add('active');
  filterCenters();
}

function showCenterDetail(centerId) {
  const center = centers.find(item => item.id === centerId) || centers[0];
  const html = `
    <div class="center-detail-header">
      <h2 class="center-detail-name">${escapeHTML(center.name)}</h2>
      <p class="center-detail-type">${escapeHTML(center.typeLabel)}</p>
    </div>

    <div class="info-rows-card">
      ${infoRow('Ciudad', center.city)}
      ${infoRow('Dirección referencial', center.address)}
      ${infoRow('Horario referencial', center.hours)}
      ${infoRow('Estado', center.status)}
      ${infoRow('Nota', center.note)}
    </div>

    <div class="alert alert-warning">Confirma la vigencia del centro en la fuente oficial antes de acudir.</div>
    <button class="btn-primary" onclick="showToast('Mapa simulado para prototipo académico')">Ver en mapa</button>
    <button class="btn-outline" onclick="showScreen('centers')">Volver</button>
  `;

  setHTML('center-detail-content', html);
  showScreen('center-detail');
}

function infoRow(label, value) {
  return `
    <div class="info-row">
      <span aria-hidden="true">•</span>
      <div class="info-row-content">
        <div class="info-row-label">${escapeHTML(label)}</div>
        <div class="info-row-value">${escapeHTML(value)}</div>
      </div>
    </div>
  `;
}

function modelIcon(model) {
  if (model.visual === 'revolver') return '↻';
  if (model.visual === 'shotgun') return '⌁';
  return '▱';
}

function renderWeaponVisual(model, size = 'card') {
  const imgClass = size === 'large' ? 'weapon-real-img weapon-real-img-lg' : 'weapon-real-img';
  const wrapClass = size === 'large' ? 'weapon-photo-card weapon-photo-card-lg' : 'weapon-photo-card';
  return `
    <figure class="${wrapClass}" aria-label="Imagen referencial de ${escapeHTML(model.name)}">
      <img class="${imgClass}" src="${escapeHTML(model.image)}" alt="Imagen referencial de ${escapeHTML(model.name)}" loading="lazy">
      
    </figure>
  `;
}

function renderCatalog() {
  if (appState.currentScreen !== 'catalog') return;

  const html = models.map(model => `
    <article class="model-card model-card-pro">
      <div class="model-visual-pro">
        ${renderWeaponVisual(model)}
      </div>
      <div class="model-body model-body-pro">
        <div class="model-title-line">
          <span class="model-icon-badge" aria-hidden="true">${modelIcon(model)}</span>
          <div>
            <p class="model-type">${escapeHTML(model.type)}</p>
            <h3 class="model-name">${escapeHTML(model.name)}</h3>
            <p class="model-referential">Modelo referencial</p>
          </div>
        </div>

        <div class="model-divider"></div>

        <div class="model-data-grid">
          <div class="model-data-item">
            <span class="model-data-icon">◎</span>
            <div>
              <span class="model-data-label">Modalidad compatible</span>
              <strong>${escapeHTML(model.modality)}</strong>
            </div>
          </div>
          <div class="model-data-item">
            <span class="model-data-icon">i</span>
            <div>
              <span class="model-data-label">Estado</span>
              <strong>${escapeHTML(model.status)}</strong>
            </div>
          </div>
        </div>

        <button class="model-action-btn" onclick="showModelDetail('${model.id}')">
          <span>Ver vista del arma</span>
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </article>
  `).join('');

  setHTML('catalog-list', html);
}

function showModelDetail(modelId) {
  const model = models.find(item => item.id === modelId) || models[0];
  const html = `
    <section class="weapon-detail-hero">
      <img src="${escapeHTML(model.heroImage || model.image)}" alt="Vista referencial de ${escapeHTML(model.name)}" loading="lazy">
      <div class="weapon-thumb-row" aria-hidden="true">
        <span class="weapon-thumb active"><img src="${escapeHTML(model.image)}" alt=""></span>
        <span class="weapon-thumb"><img src="${escapeHTML(model.image)}" alt=""></span>
        <span class="weapon-thumb"><img src="${escapeHTML(model.image)}" alt=""></span>
      </div>
    </section>

    <section class="model-summary-card">
      <div class="model-title-line">
        <span class="model-icon-badge model-icon-badge-lg" aria-hidden="true">${modelIcon(model)}</span>
        <div>
          <p class="model-detail-type">${escapeHTML(model.type)}</p>
          <h2 class="model-detail-name">${escapeHTML(model.name)}</h2>
          <p class="model-detail-modal">Modelo referencial</p>
        </div>
      </div>
      <div class="model-divider"></div>
      <div class="summary-two-cols">
        <div class="model-data-item">
          <span class="model-data-icon">◎</span>
          <div>
            <span class="model-data-label">Modalidad compatible</span>
            <strong>${escapeHTML(model.modality)}</strong>
          </div>
        </div>
        <div class="model-data-item">
          <span class="model-data-icon">i</span>
          <div>
            <span class="model-data-label">Estado</span>
            <strong>${escapeHTML(model.status)}</strong>
          </div>
        </div>
      </div>
    </section>

    <section class="detail-section detail-section-pro">
      <h3 class="detail-section-title">Características básicas</h3>
      <div class="weapon-spec-grid weapon-spec-grid-pro">
        ${model.specs.map(spec => `
          <div class="weapon-spec-item">
            <span class="weapon-spec-label">${escapeHTML(spec.label)}</span>
            <strong>${escapeHTML(spec.value)}</strong>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="detail-section detail-section-pro">
      <h3 class="detail-section-title">Restricciones</h3>
      <p>${escapeHTML(model.primaryRestriction)}</p>
      <ul>${model.restrictions.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>
    </section>

    <section class="detail-section detail-section-pro">
      <h3 class="detail-section-title">Fuente referencial</h3>
      <p>${escapeHTML(model.source)}</p>
      <p class="detail-muted">Última revisión referencial: ${escapeHTML(model.lastReview)}</p>
    </section>

    <div class="alert alert-warning warning-pro">La visualización de este modelo no garantiza autorización de compra, porte o uso.</div>
    <button class="btn-primary back-catalog-btn" onclick="showScreen('catalog')">← Volver al catálogo</button>
  `;

  setHTML('model-detail-content', html);
  showScreen('model-detail');
}

function renderReminders() {
  if (!appState.reminders.length) {
    setHTML('reminders-list', `
      <div class="empty-state">
        <div class="empty-icon">⏰</div>
        <div class="empty-title">Sin recordatorios</div>
        <p class="empty-desc">Agrega una fecha para simular seguimiento de tu proceso.</p>
      </div>
    `);
    return;
  }

  const sorted = [...appState.reminders].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  const html = sorted.map(reminder => `
    <article class="reminder-card">
      <div class="reminder-icon">⏰</div>
      <div class="reminder-body">
        <h3 class="reminder-title">${escapeHTML(reminder.title)}</h3>
        <p class="reminder-date">${formatDate(reminder.date)} · ${escapeHTML(reminder.time || 'Sin hora')}</p>
      </div>
      <button class="reminder-delete" onclick="deleteReminder('${reminder.id}')" aria-label="Eliminar recordatorio">×</button>
    </article>
  `).join('');

  setHTML('reminders-list', html);
}

function toggleReminderForm() {
  const form = getElement('reminder-form');
  if (!form) return;
  form.style.display = form.style.display === 'none' || !form.style.display ? 'flex' : 'none';
}

function addReminder() {
  const title = getElement('rem-title')?.value.trim() || '';
  const date = getElement('rem-date')?.value || '';
  const time = getElement('rem-time')?.value || '';

  if (!title || !date || !time) {
    showToast('Completa título, fecha y hora');
    return;
  }

  appState.reminders.push({
    id: `r-${Date.now()}`,
    title,
    date,
    time
  });

  getElement('rem-title').value = '';
  getElement('rem-date').value = '';
  getElement('rem-time').value = '';
  getElement('reminder-form').style.display = 'none';

  renderReminders();
  saveState();
  showToast('Recordatorio agregado');
}

function deleteReminder(reminderId) {
  appState.reminders = appState.reminders.filter(item => item.id !== reminderId);
  renderReminders();
  saveState();
  showToast('Recordatorio eliminado');
}

function formatDate(dateValue) {
  if (!dateValue) return 'Sin fecha';
  const [year, month, day] = dateValue.split('-');
  if (!year || !month || !day) return dateValue;
  return `${day}/${month}/${year}`;
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function setDefaultReminderDate() {
  const dateInput = getElement('rem-date');
  const timeInput = getElement('rem-time');
  if (dateInput && !dateInput.value) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.value = tomorrow.toISOString().slice(0, 10);
  }
  if (timeInput && !timeInput.value) timeInput.value = '09:00';
}

function init() {
  loadState();
  renderChecklist();
  renderReminders();
  updateUserUI();
  updateProgressUI();
  setDefaultReminderDate();

  showScreen('welcome', false);
}

// Exponer funciones globales
window.showScreen = showScreen;
window.goBack = goBack;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.handleLogout = handleLogout;
window.markStepReviewed = markStepReviewed;
window.showRequirementDetail = showRequirementDetail;
window.markRequirementReviewed = markRequirementReviewed;
window.toggleChecklistItem = toggleChecklistItem;
window.resetChecklist = resetChecklist;
window.filterCenters = filterCenters;
window.filterByType = filterByType;
window.showCenterDetail = showCenterDetail;
window.showModelDetail = showModelDetail;
window.toggleReminderForm = toggleReminderForm;
window.addReminder = addReminder;
window.deleteReminder = deleteReminder;
window.showToast = showToast;

document.addEventListener('DOMContentLoaded', init);
function renderProfile() {
  if (appState.currentScreen !== 'profile') return;

  const name = appState.user?.name || 'Usuario';
  const email = appState.user?.email || 'usuario@safedefense.app';
  const firstName = name.split(' ')[0] || 'Usuario';
  const { percent, completed, total } = getProgressData();

  const html = `
    <div class="profile-header">
      <div class="profile-avatar">${escapeHTML(firstName.charAt(0).toUpperCase())}</div>
      <h2 class="profile-name">${escapeHTML(name)}</h2>
      <p class="profile-email">${escapeHTML(email)}</p>
    </div>

    <div class="progress-card">
      <div class="progress-card-header">
        <span class="progress-label">Mi progreso</span>
        <span class="progress-percent">${percent}%</span>
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" style="width:${percent}%"></div>
      </div>
      <div class="progress-card-footer">
        <span>${completed} de ${total} elementos completados</span>
      </div>
    </div>

    <div class="profile-section-title">Preferencias</div>
    <div class="toggle-row">
      <span>Notificaciones de recordatorios</span>
      <label class="toggle-switch">
        <input type="checkbox" id="pref-notif" checked />
        <span class="toggle-knob"></span>
      </label>
    </div>
    <div class="toggle-row">
      <span>Recordatorios de vencimiento</span>
      <label class="toggle-switch">
        <input type="checkbox" id="pref-expiry" />
        <span class="toggle-knob"></span>
      </label>
    </div>

    <div class="profile-section-title">Información</div>
    <button class="list-btn" onclick="showScreen('legal')">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
      Aviso legal
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="list-arrow">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </button>
    <button class="list-btn" onclick="showScreen('privacy')">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
      Política de privacidad
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="list-arrow">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </button>

    <button class="btn-danger" onclick="handleLogout()">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </svg>
      Cerrar sesión
    </button>
  `;

  setHTML('profile-body-container', html);
}