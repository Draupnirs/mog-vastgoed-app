// ============================================================
// MOG Vastgoed — Main App Controller
// ============================================================

// State — stored in JS variables only
let isLoggedIn = false;
let currentView = 'map';
let appInitialized = false;

// ===== LOGIN =====
document.getElementById('login-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  if (email === 'demo@mogvastgoed.nl' && password === 'demo123') {
    isLoggedIn = true;
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('app-shell').style.display = 'flex';
    initApp();
    window.location.hash = '#map';
  } else {
    document.getElementById('login-error').style.display = 'block';
    setTimeout(() => {
      document.getElementById('login-error').style.display = 'none';
    }, 3000);
  }
});

// ===== APP INIT =====
function initApp() {
  if (appInitialized) return;
  appInitialized = true;

  // Initialize all modules
  initPanel();
  initCRM();
  initZoeken();
  initCommunicatie();
  initCampagnes();
  initAnalyse();

  // Initialize map after DOM is ready
  setTimeout(() => {
    initMainMap();
  }, 100);

  // Hash routing
  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}

// ===== ROUTING =====
function handleRoute() {
  if (!isLoggedIn) return;

  const hash = window.location.hash.replace('#', '') || 'map';
  navigateTo(hash);
}

function navigateTo(viewName) {
  // Hide all views
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));

  // Update sidebar
  document.querySelectorAll('.sidebar-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.view === viewName) {
      item.classList.add('active');
    }
  });

  // Show target view
  const targetView = document.getElementById(`view-${viewName}`);
  if (targetView) {
    targetView.classList.add('active');
    currentView = viewName;
  } else {
    // Default to map
    document.getElementById('view-map').classList.add('active');
    currentView = 'map';
  }

  // Close property panel on navigation
  if (panelOpen) closePropertyPanel();

  // Initialize view-specific stuff
  switch (currentView) {
    case 'map':
      setTimeout(() => {
        if (mainMap) mainMap.invalidateSize();
        else initMainMap();
      }, 50);
      break;
    case 'analyse':
      setTimeout(() => initAnalyseMap(), 100);
      break;
    case 'communicatie':
      setTimeout(() => initCommMap(), 100);
      break;
    case 'crm':
      renderCRMTable();
      break;
    case 'campagnes':
      renderCampaignsList('campagnes-overview');
      break;
  }
}

// ===== SIDEBAR CLICK HANDLERS =====
document.querySelectorAll('.sidebar-item').forEach(item => {
  item.addEventListener('click', function (e) {
    // Let hash routing handle it — link hrefs already set
  });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', function (e) {
  if (!isLoggedIn) return;

  // Cmd/Ctrl + K → focus search
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    if (currentView === 'map') {
      document.getElementById('map-search-input').focus();
    } else if (currentView === 'crm') {
      document.getElementById('crm-search-input').focus();
    }
  }
});

// ===== START =====
// Check if we should auto-login for demo convenience
(function () {
  // Show login screen by default
  document.getElementById('login-screen').style.display = 'flex';
  document.getElementById('app-shell').style.display = 'none';
})();
