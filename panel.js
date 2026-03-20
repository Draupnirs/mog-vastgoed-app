// ============================================================
// MOG Vastgoed — Property Detail Panel
// ============================================================

let currentProperty = null;
let panelOpen = false;

function openPropertyPanel(prop) {
  currentProperty = prop;
  const panel = document.getElementById('property-panel');

  // Set header
  document.getElementById('panel-address').textContent = prop.address;
  document.getElementById('panel-location').textContent = `${prop.postcode} ${prop.city}`;

  // Set status badge
  const statusEl = document.getElementById('panel-status');
  const statusInfo = STATUSES[prop.status] || STATUSES.onbekend;
  statusEl.textContent = statusInfo.label;
  statusEl.className = 'badge';
  statusEl.style.background = statusInfo.bg;
  statusEl.style.color = statusInfo.color;

  // Render all tabs
  renderInformatieTab(prop);
  renderEigendomTab(prop);
  renderContactenTab(prop);
  renderFollowupsTab(prop);
  renderBestandenTab(prop);

  // Reset to Informatie tab
  setActiveTab('informatie');

  // Open panel
  panel.classList.add('open');
  panelOpen = true;
}

function closePropertyPanel() {
  const panel = document.getElementById('property-panel');
  panel.classList.remove('open');
  panelOpen = false;
  currentProperty = null;
}

function setActiveTab(tabName) {
  document.querySelectorAll('.panel-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelector(`.panel-tab[data-tab="${tabName}"]`).classList.add('active');
  document.getElementById(`tab-${tabName}`).classList.add('active');
}

function renderInformatieTab(prop) {
  const el = document.getElementById('tab-informatie');
  const statusInfo = STATUSES[prop.status] || STATUSES.onbekend;

  el.innerHTML = `
    <div class="panel-section">
      <div class="panel-section-title">Agent</div>
      <div class="panel-agent">
        <div class="panel-agent-avatar" style="background:${prop.agent.color}">${prop.agent.initials}</div>
        <div class="panel-agent-info">
          <div class="panel-agent-name">${prop.agent.name}</div>
          <div class="panel-agent-role">Acquisiteur</div>
        </div>
      </div>
    </div>

    <div class="panel-dates">
      <div class="panel-date-item">
        <label>Laatste contact</label>
        <span>${formatDateNL(prop.laatste_contact)}</span>
      </div>
      <div class="panel-date-item">
        <label>Volgend contact</label>
        <span>${formatDateNL(prop.volgend_contact)}</span>
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-section-title">Kenmerken</div>
      <div class="panel-props">
        <div class="panel-prop">
          <span class="panel-prop-label">Bouwjaar</span>
          <span class="panel-prop-value">${prop.bouwjaar}</span>
        </div>
        <div class="panel-prop">
          <span class="panel-prop-label">Hoogte</span>
          <span class="panel-prop-value">${prop.hoogte} meter</span>
        </div>
        <div class="panel-prop">
          <span class="panel-prop-label">Gesplitst</span>
          <span class="panel-prop-value">${prop.gesplitst ? 'Ja' : 'Nee'}</span>
        </div>
        <div class="panel-prop">
          <span class="panel-prop-label">Status</span>
          <span class="badge" style="background:${statusInfo.bg};color:${statusInfo.color}">${statusInfo.label}</span>
        </div>
        <div class="panel-prop">
          <span class="panel-prop-label">Energielabel</span>
          <span class="energy-label energy-${prop.energielabel}">${prop.energielabel}</span>
        </div>
        <div class="panel-prop">
          <span class="panel-prop-label">Gebruiksdoel</span>
          <span class="panel-prop-value">${prop.gebruiksdoel}</span>
        </div>
        <div class="panel-prop">
          <span class="panel-prop-label">Loading docks</span>
          <span class="panel-prop-value">${prop.loading_docks}</span>
        </div>
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-section-title">Oppervlakten</div>
      <div class="panel-areas">
        <div class="panel-area-card">
          <div class="panel-area-value">${formatNumber(prop.oppervlak_perceel)}</div>
          <div class="panel-area-label">Perceel m²</div>
        </div>
        <div class="panel-area-card">
          <div class="panel-area-value">${formatNumber(prop.oppervlak_object)}</div>
          <div class="panel-area-label">Object m²</div>
        </div>
      </div>
    </div>

    ${prop.notes ? `
    <div class="panel-section">
      <div class="panel-section-title">Notities</div>
      <p style="font-size:13px;color:var(--text-dark);line-height:1.5;">${prop.notes}</p>
    </div>
    ` : ''}
  `;
}

function renderEigendomTab(prop) {
  const el = document.getElementById('tab-eigendom');
  el.innerHTML = `
    <div class="eigendom-section">
      <div style="width:64px;height:64px;background:var(--cream);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;font-size:28px;">🏠</div>
      <div class="eigendom-type">Eigenaar type</div>
      <div class="eigendom-value">${prop.eigenaar}</div>
      <h3 style="font-size:15px;font-weight:600;margin-bottom:16px;">Eigendomsinformatie</h3>
      <button class="eigendom-btn">Vraag op</button>
      <a class="eigendom-link">Open eigendomsinformatie →</a>
    </div>
  `;
}

function renderContactenTab(prop) {
  const el = document.getElementById('tab-contacten');
  if (!prop.contacts || prop.contacts.length === 0) {
    el.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">👤</div>
        <div class="empty-state-text">Nog geen contacten</div>
        <button class="contact-add-btn">+ Voeg contact toe</button>
      </div>
    `;
    return;
  }

  el.innerHTML = `
    ${prop.contacts.map(c => `
      <div class="contact-card">
        <div class="contact-avatar" style="background:${c.color}">${c.initials}</div>
        <div class="contact-info">
          <div class="contact-name">${c.name}</div>
          <div class="contact-role">${c.role}</div>
          <div class="contact-phone">${c.phone}</div>
        </div>
      </div>
    `).join('')}
    <button class="contact-add-btn">+ Voeg contact toe</button>
  `;
}

function renderFollowupsTab(prop) {
  const el = document.getElementById('tab-followups');
  if (!prop.followups || prop.followups.length === 0) {
    el.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📋</div>
        <div class="empty-state-text">Nog geen follow-ups</div>
      </div>
      <button class="followup-add-btn">+ Voeg follow up toe</button>
    `;
    return;
  }

  el.innerHTML = `
    ${prop.followups.map(f => `
      <div class="followup-card">
        <div class="followup-header">
          <span class="followup-priority ${f.type}">${f.type === 'urgent' ? 'Urgent Follow up' : 'Follow up'}</span>
          <button style="color:var(--text-light);font-size:16px;">⋮</button>
        </div>
        <div class="followup-person">
          <div class="followup-person-avatar" style="background:${f.person.color}">${f.person.initials}</div>
          <span class="followup-person-name">${f.person.name}</span>
        </div>
        <div class="followup-date">📅 ${formatDateNL(f.date)}</div>
        <div class="followup-note">${f.note}</div>
      </div>
    `).join('')}
    <button class="followup-add-btn">+ Voeg follow up toe</button>
  `;
}

function renderBestandenTab(prop) {
  const el = document.getElementById('tab-bestanden');
  el.innerHTML = `
    <div class="empty-state">
      <div class="empty-state-icon">📁</div>
      <div class="empty-state-text">Nog geen bestanden</div>
      <div class="upload-area">
        <div style="font-size:24px;margin-bottom:8px;">⬆️</div>
        <div>Sleep bestanden hierheen of klik om te uploaden</div>
      </div>
    </div>
  `;
}

// Initialize panel events
function initPanel() {
  // Close button
  document.getElementById('panel-close').addEventListener('click', closePropertyPanel);

  // Tab clicks
  document.querySelectorAll('.panel-tab').forEach(tab => {
    tab.addEventListener('click', function () {
      setActiveTab(this.dataset.tab);
    });
  });

  // Close on escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panelOpen) {
      closePropertyPanel();
    }
  });
}
