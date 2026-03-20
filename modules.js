// ============================================================
// MOG Vastgoed — Zoeken, Communicatie, Analyse, Campagnes
// ============================================================

// ===== ZOEKEN (Kanban Board) =====
function initZoeken() {
  renderKanbanBoard();
}

function renderKanbanBoard() {
  const board = document.getElementById('kanban-board');
  const columns = [
    { key: 'nieuw', label: 'Nieuw', color: '#3B82F6' },
    { key: 'actief', label: 'Actief', color: '#F59E0B' },
    { key: 'klaar', label: 'Klaar', color: '#22C55E' },
    { key: 'gearchiveerd', label: 'Gearchiveerd', color: '#6B7280' }
  ];

  board.innerHTML = columns.map(col => {
    const items = searchAssignments.filter(s => s.status === col.key);
    return `
      <div class="kanban-column">
        <div class="kanban-column-header">
          <span class="kanban-column-title" style="color:${col.color}">${col.label}</span>
          <span class="kanban-column-count">${items.length}</span>
        </div>
        <div class="kanban-cards">
          ${items.map(item => {
            const progress = col.key === 'klaar' ? 100 : col.key === 'actief' ? 60 : col.key === 'nieuw' ? 10 : 100;
            return `
              <div class="kanban-card" data-id="${item.id}">
                <div class="kanban-card-title">${item.name}</div>
                <div class="kanban-card-meta">${item.area} · ${item.filters.split(',')[0]}</div>
                <div class="kanban-card-footer">
                  <span class="kanban-card-addresses">${item.addresses} adressen · ${item.panden} panden</span>
                </div>
                <div class="kanban-card-progress" style="margin-top:8px;">
                  <div class="kanban-card-progress-fill" style="width:${progress}%;background:${col.color}"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');

  // Card click handlers
  board.querySelectorAll('.kanban-card').forEach(card => {
    card.addEventListener('click', function () {
      const id = parseInt(this.dataset.id);
      const item = searchAssignments.find(s => s.id === id);
      if (item) {
        showSearchDetail(item, this);
      }
    });
  });
}

function showSearchDetail(item, cardEl) {
  // Toggle expanded state
  const existing = cardEl.querySelector('.kanban-card-detail');
  if (existing) {
    existing.remove();
    return;
  }

  const detail = document.createElement('div');
  detail.className = 'kanban-card-detail';
  detail.style.cssText = 'margin-top:10px;padding-top:10px;border-top:1px solid var(--border-light);font-size:12px;';
  detail.innerHTML = `
    <div style="color:var(--text-muted);margin-bottom:4px;"><strong>Filters:</strong> ${item.filters}</div>
    <div style="color:var(--text-muted);margin-bottom:4px;"><strong>Gebied:</strong> ${item.area}</div>
    <div style="color:var(--text-muted);"><strong>Resultaten:</strong> ${item.addresses} adressen gevonden in ${item.panden} panden</div>
  `;
  cardEl.appendChild(detail);
}

// ===== COMMUNICATIE =====
function initCommunicatie() {
  // Tab switching
  document.querySelectorAll('.comm-tab').forEach(tab => {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.comm-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.comm-section').forEach(s => s.classList.remove('active'));
      this.classList.add('active');
      const target = this.dataset.comm;
      document.getElementById(`comm-${target}`).classList.add('active');

      if (target === 'telefoon') {
        setTimeout(() => { if (commMap) commMap.invalidateSize(); }, 100);
      }
    });
  });

  renderRecentCalls();
  initDialer();
}

function renderRecentCalls() {
  const list = document.getElementById('recent-calls-list');
  list.innerHTML = recentCalls.map(call => {
    const initials = call.name.split(' ').map(n => n[0]).join('');
    let outcomeClass = 'beantwoord';
    if (call.outcome === 'Geen gehoor') outcomeClass = 'missed';
    if (call.outcome === 'Voicemail') outcomeClass = 'voicemail';

    return `
      <div class="call-item">
        <div class="call-avatar">${initials}</div>
        <div class="call-info">
          <div class="call-name">${call.name}</div>
          <div class="call-property">${call.property}</div>
        </div>
        <div class="call-meta">
          <div class="call-date">${formatDateNL(call.date)}</div>
          <div class="call-duration">${call.duration}</div>
          <span class="call-outcome-badge ${outcomeClass}">${call.outcome}</span>
        </div>
      </div>
    `;
  }).join('');
}

function initDialer() {
  const display = document.getElementById('dialer-display');

  document.querySelectorAll('.dialer-key').forEach(key => {
    key.addEventListener('click', function () {
      const val = this.dataset.key;
      if (val === 'del') {
        const current = display.textContent;
        if (current.length > 0) {
          display.textContent = current.slice(0, -1);
        }
      } else {
        display.textContent += val;
      }
    });
  });

  document.querySelector('.dialer-call-btn').addEventListener('click', function () {
    const number = display.textContent;
    if (number.length > 3) {
      this.style.background = '#EF4444';
      this.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M23 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 23 16.92z"/></svg>';
      const btn = this;
      setTimeout(() => {
        btn.style.background = '#2DB37C';
        btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" stroke="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
      }, 2000);
    }
  });
}

// ===== CAMPAGNES =====
function initCampagnes() {
  renderCampaignsList('campaigns-list');
  renderCampaignsList('campagnes-overview');
}

function renderCampaignsList(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = campaigns.map(c => {
    const iconClass = c.type === 'Brief' ? 'brief' : 'email';
    const icon = c.type === 'Brief' ? '📬' : '📧';
    const statusClass = c.status === 'actief' ? 'actief' : c.status === 'voltooid' ? 'voltooid' : 'concept';

    return `
      <div class="campaign-card">
        <div class="campaign-icon ${iconClass}">${icon}</div>
        <div class="campaign-info">
          <div class="campaign-name">${c.name}</div>
          <div class="campaign-meta">
            <span>${c.type}</span>
            <span>${formatDateNL(c.date)}</span>
          </div>
        </div>
        <div class="campaign-stats">
          <div class="campaign-stat">
            <div class="campaign-stat-value">${c.sent}</div>
            <div class="campaign-stat-label">Verstuurd</div>
          </div>
          <div class="campaign-stat">
            <div class="campaign-stat-value">${c.openRate}%</div>
            <div class="campaign-stat-label">Open rate</div>
          </div>
          <div class="campaign-stat">
            <div class="campaign-stat-value">${c.responses}</div>
            <div class="campaign-stat-label">Reacties</div>
          </div>
        </div>
        <span class="campaign-status ${statusClass}">${capitalizeFirst(c.status)}</span>
      </div>
    `;
  }).join('');
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ===== ANALYSE =====
function initAnalyse() {
  // Analyse map will be initialized when the view is shown
}
