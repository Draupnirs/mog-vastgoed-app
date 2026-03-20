// ============================================================
// MOG Vastgoed — CRM Module
// ============================================================

let crmFilter = 'all';
let crmSearch = '';
let crmSortField = 'address';
let crmSortDir = 'asc';

function initCRM() {
  // Filter buttons
  document.querySelectorAll('.crm-filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.crm-filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      crmFilter = this.dataset.filter;
      renderCRMTable();
    });
  });

  // Search input
  document.getElementById('crm-search-input').addEventListener('input', function (e) {
    crmSearch = e.target.value.toLowerCase();
    renderCRMTable();
  });

  // Sort headers
  document.querySelectorAll('.crm-table thead th[data-sort]').forEach(th => {
    th.addEventListener('click', function () {
      const field = this.dataset.sort;
      if (crmSortField === field) {
        crmSortDir = crmSortDir === 'asc' ? 'desc' : 'asc';
      } else {
        crmSortField = field;
        crmSortDir = 'asc';
      }
      renderCRMTable();
    });
  });

  renderCRMTable();
}

function renderCRMTable() {
  let filtered = [...properties];

  // Apply status filter
  if (crmFilter !== 'all') {
    filtered = filtered.filter(p => p.status === crmFilter);
  }

  // Apply search
  if (crmSearch) {
    filtered = filtered.filter(p =>
      p.address.toLowerCase().includes(crmSearch) ||
      p.city.toLowerCase().includes(crmSearch) ||
      p.postcode.toLowerCase().includes(crmSearch)
    );
  }

  // Apply sorting
  filtered.sort((a, b) => {
    let valA, valB;
    switch (crmSortField) {
      case 'address':
        valA = a.address.toLowerCase();
        valB = b.address.toLowerCase();
        break;
      case 'oppervlakte':
        valA = a.oppervlak_object;
        valB = b.oppervlak_object;
        break;
      case 'status':
        valA = a.status;
        valB = b.status;
        break;
      case 'agent':
        valA = a.agent.name;
        valB = b.agent.name;
        break;
      case 'laatste':
        valA = new Date(a.laatste_contact);
        valB = new Date(b.laatste_contact);
        break;
      case 'volgend':
        valA = new Date(a.volgend_contact);
        valB = new Date(b.volgend_contact);
        break;
      default:
        valA = a.address.toLowerCase();
        valB = b.address.toLowerCase();
    }
    if (valA < valB) return crmSortDir === 'asc' ? -1 : 1;
    if (valA > valB) return crmSortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const tbody = document.getElementById('crm-table-body');
  tbody.innerHTML = filtered.map(prop => {
    const statusInfo = STATUSES[prop.status] || STATUSES.onbekend;
    const badgeClass = getBadgeClass(prop.status);

    // Contact avatars
    let contactsHtml = '';
    if (prop.contacts.length > 0) {
      const shown = prop.contacts.slice(0, 2);
      contactsHtml = shown.map(c =>
        `<div class="crm-contact-avatar" style="background:${c.color}" title="${c.name}">${c.initials}</div>`
      ).join('');
      if (prop.contacts.length > 2) {
        contactsHtml += `<div class="crm-contact-more">+${prop.contacts.length - 2}</div>`;
      }
    }

    return `
      <tr data-id="${prop.id}">
        <td>
          <div class="crm-address">${prop.address}</div>
          <div class="crm-city">${prop.city}</div>
        </td>
        <td><span class="crm-functie">${shortenFunctie(prop.gebruiksdoel)}</span></td>
        <td>${formatNumber(prop.oppervlak_object)} m²</td>
        <td><div class="crm-contacts">${contactsHtml || '<span style="color:var(--text-light);font-size:12px;">—</span>'}</div></td>
        <td>
          <div class="crm-agent">
            <div class="crm-agent-avatar" style="background:${prop.agent.color}">${prop.agent.initials}</div>
            <span class="crm-agent-name">${prop.agent.name}</span>
          </div>
        </td>
        <td><span class="badge ${badgeClass}">${statusInfo.label}</span></td>
        <td style="font-size:12px;color:var(--text-muted);">${formatDateNL(prop.laatste_contact)}</td>
        <td style="font-size:12px;color:var(--text-muted);">${formatDateNL(prop.volgend_contact)}</td>
      </tr>
    `;
  }).join('');

  // Row click events
  tbody.querySelectorAll('tr').forEach(row => {
    row.addEventListener('click', function () {
      const id = parseInt(this.dataset.id);
      const prop = properties.find(p => p.id === id);
      if (prop) openPropertyPanel(prop);
    });
  });
}

function getBadgeClass(status) {
  switch (status) {
    case 'hot_lead': return 'badge-green';
    case 'warm': return 'badge-orange';
    case 'nieuw': return 'badge-blue';
    case 'follow_up': return 'badge-teal';
    case 'prospect': return 'badge-purple';
    default: return 'badge-gray';
  }
}

function shortenFunctie(f) {
  if (!f) return '—';
  return f.replace('functie', '').replace('Industrie', 'Industrie').replace('Woon', 'Woon').replace('Kantoor', 'Kantoor').replace('Winkel', 'Winkel');
}
