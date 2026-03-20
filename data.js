// ============================================================
// MOG Vastgoed — Data Store
// ============================================================

const STATUSES = {
  hot_lead: { label: 'Hot lead', color: '#22C55E', bg: '#DCFCE7', border: '#22C55E' },
  warm: { label: 'Warm', color: '#F59E0B', bg: '#FEF3C7', border: '#F59E0B' },
  nieuw: { label: 'Nieuw', color: '#3B82F6', bg: '#DBEAFE', border: '#3B82F6' },
  follow_up: { label: 'Follow-up', color: '#14B8A6', bg: '#CCFBF1', border: '#14B8A6' },
  prospect: { label: 'Prospect', color: '#8B5CF6', bg: '#EDE9FE', border: '#8B5CF6' },
  onbekend: { label: 'Onbekend', color: '#6B7280', bg: '#F3F4F6', border: '#9CA3AF' }
};

const AGENTS = [
  { name: 'Constant Brummer', initials: 'CB', color: '#3B82F6' },
  { name: 'Sophie van Dijk', initials: 'SD', color: '#8B5CF6' },
  { name: 'Pieter de Groot', initials: 'PG', color: '#14B8A6' },
  { name: 'Lisa Bakker', initials: 'LB', color: '#F59E0B' },
  { name: 'Thomas Visser', initials: 'TV', color: '#EF4444' }
];

const properties = [
  {
    id: 1,
    address: 'Industrieweg 52',
    postcode: '3641 RM',
    city: 'Mijdrecht',
    lat: 52.2070, lng: 4.8660,
    status: 'hot_lead',
    agent: AGENTS[0],
    bouwjaar: 1989,
    hoogte: 12.67,
    oppervlak_perceel: 13998,
    oppervlak_object: 9362,
    energielabel: 'A',
    gebruiksdoel: 'Industriefunctie',
    gesplitst: false,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2025-10-10',
    volgend_contact: '2026-01-30',
    contacts: [
      { name: 'Jan Vermeer', role: 'Acquisiteur', phone: '+31 6 12 34 56 78', initials: 'JV', color: '#3B82F6' },
      { name: 'Kees de Boer', role: 'Eigenaar', phone: '+31 6 98 76 54 32', initials: 'KB', color: '#22C55E' }
    ],
    followups: [
      { type: 'urgent', person: AGENTS[0], date: '2026-01-15', note: 'Eigenaar opnieuw bellen over verkoopprijs' }
    ],
    notes: 'Groot industrieel complex, eigenaar geïnteresseerd in verkoop.',
    files: []
  },
  {
    id: 2,
    address: 'Stadhouderskade 142A',
    postcode: '1074 BC',
    city: 'Amsterdam',
    lat: 52.3535, lng: 4.8918,
    status: 'warm',
    agent: AGENTS[1],
    bouwjaar: 1923,
    hoogte: 18.50,
    oppervlak_perceel: 420,
    oppervlak_object: 72,
    energielabel: 'C',
    gebruiksdoel: 'Woonfunctie',
    gesplitst: true,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2026-01-10',
    volgend_contact: '2026-03-25',
    contacts: [
      { name: 'Maria Jansen', role: 'Makelaar', phone: '+31 6 55 44 33 22', initials: 'MJ', color: '#F59E0B' }
    ],
    followups: [
      { type: 'normal', person: AGENTS[1], date: '2026-03-20', note: 'Bezichtiging inplannen met eigenaar' }
    ],
    notes: 'Monumentaal pand aan de gracht, gesplitst in appartementen.',
    files: []
  },
  {
    id: 3,
    address: 'Volkerakstraat 12',
    postcode: '1078 BW',
    city: 'Amsterdam',
    lat: 52.3480, lng: 4.9020,
    status: 'hot_lead',
    agent: AGENTS[0],
    bouwjaar: 1932,
    hoogte: 15.20,
    oppervlak_perceel: 580,
    oppervlak_object: 1924,
    energielabel: 'B',
    gebruiksdoel: 'Woonfunctie',
    gesplitst: false,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2025-12-05',
    volgend_contact: '2026-02-15',
    contacts: [
      { name: 'Peter van Rijn', role: 'Eigenaar', phone: '+31 6 11 22 33 44', initials: 'PR', color: '#14B8A6' },
      { name: 'Anna Smit', role: 'Notaris', phone: '+31 20 555 1234', initials: 'AS', color: '#8B5CF6' }
    ],
    followups: [
      { type: 'urgent', person: AGENTS[0], date: '2026-02-10', note: 'Bod bespreken met eigenaar, deadline nadert' },
      { type: 'normal', person: AGENTS[2], date: '2026-02-20', note: 'Taxatierapport opvragen' }
    ],
    notes: 'Rivierenbuurt, uitstekende locatie. Eigenaar wil snel verkopen.',
    files: []
  },
  {
    id: 4,
    address: 'Veerweg 2',
    postcode: '5145 NS',
    city: 'Waalwijk',
    lat: 51.6850, lng: 5.0670,
    status: 'nieuw',
    agent: AGENTS[2],
    bouwjaar: 2002,
    hoogte: 9.00,
    oppervlak_perceel: 18500,
    oppervlak_object: 14100,
    energielabel: 'B',
    gebruiksdoel: 'Industriefunctie',
    gesplitst: false,
    eigenaar: 'Bedrijf',
    loading_docks: 6,
    laatste_contact: '2026-02-28',
    volgend_contact: '2026-04-01',
    contacts: [
      { name: 'Rob Hendriks', role: 'Directeur', phone: '+31 6 77 88 99 00', initials: 'RH', color: '#EF4444' }
    ],
    followups: [],
    notes: 'Groot distributiecentrum met goede bereikbaarheid via A59.',
    files: []
  },
  {
    id: 5,
    address: 'Johannes Vermeerstraat 73',
    postcode: '1071 DN',
    city: 'Amsterdam',
    lat: 52.3555, lng: 4.8870,
    status: 'prospect',
    agent: AGENTS[3],
    bouwjaar: 1905,
    hoogte: 16.30,
    oppervlak_perceel: 310,
    oppervlak_object: 94,
    energielabel: 'D',
    gebruiksdoel: 'Woonfunctie',
    gesplitst: true,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2026-01-20',
    volgend_contact: '2026-04-10',
    contacts: [
      { name: 'Emma de Vries', role: 'Beheerder', phone: '+31 6 44 55 66 77', initials: 'EV', color: '#22C55E' }
    ],
    followups: [
      { type: 'normal', person: AGENTS[3], date: '2026-04-05', note: 'Eerste contact leggen met VvE' }
    ],
    notes: 'Museumkwartier locatie, hoge potentiële waarde.',
    files: []
  },
  {
    id: 6,
    address: 'Hemonylaan 25A',
    postcode: '1074 BJ',
    city: 'Amsterdam',
    lat: 52.3510, lng: 4.8945,
    status: 'follow_up',
    agent: AGENTS[0],
    bouwjaar: 1928,
    hoogte: 14.80,
    oppervlak_perceel: 450,
    oppervlak_object: 136,
    energielabel: 'C',
    gebruiksdoel: 'Woonfunctie',
    gesplitst: true,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2026-02-02',
    volgend_contact: '2026-03-28',
    contacts: [
      { name: 'Frans Molenaar', role: 'Eigenaar', phone: '+31 6 33 22 11 00', initials: 'FM', color: '#F59E0B' },
      { name: 'Linda Bos', role: 'Makelaar', phone: '+31 20 444 5678', initials: 'LB', color: '#3B82F6' }
    ],
    followups: [
      { type: 'urgent', person: AGENTS[0], date: '2026-03-25', note: 'Reactie op tegenbod afwachten' }
    ],
    notes: 'De Pijp buurt, eigenaar overweegt verkoop na renovatie.',
    files: []
  },
  {
    id: 7,
    address: 'Livingtonelaan 600',
    postcode: '3526 KA',
    city: 'Utrecht',
    lat: 52.0750, lng: 5.0990,
    status: 'warm',
    agent: AGENTS[4],
    bouwjaar: 1995,
    hoogte: 22.50,
    oppervlak_perceel: 8500,
    oppervlak_object: 15513,
    energielabel: 'A',
    gebruiksdoel: 'Kantoorfunctie',
    gesplitst: false,
    eigenaar: 'Bedrijf',
    loading_docks: 2,
    laatste_contact: '2026-02-15',
    volgend_contact: '2026-03-30',
    contacts: [
      { name: 'Dirk Kuijpers', role: 'Facility Manager', phone: '+31 6 88 77 66 55', initials: 'DK', color: '#14B8A6' }
    ],
    followups: [
      { type: 'normal', person: AGENTS[4], date: '2026-03-28', note: 'Jaarcijfers opvragen voor taxatie' }
    ],
    notes: 'Kantoorgebouw nabij Papendorp, veel leegstand momenteel.',
    files: []
  },
  {
    id: 8,
    address: 'Industrieweg 42',
    postcode: '3641 RM',
    city: 'Mijdrecht',
    lat: 52.2065, lng: 4.8680,
    status: 'hot_lead',
    agent: AGENTS[0],
    bouwjaar: 1985,
    hoogte: 10.20,
    oppervlak_perceel: 7200,
    oppervlak_object: 5263,
    energielabel: 'C',
    gebruiksdoel: 'Industriefunctie',
    gesplitst: false,
    eigenaar: 'Privaat',
    loading_docks: 3,
    laatste_contact: '2025-09-23',
    volgend_contact: '2026-02-20',
    contacts: [
      { name: 'Willem Groot', role: 'Eigenaar', phone: '+31 6 12 09 87 65', initials: 'WG', color: '#EF4444' }
    ],
    followups: [
      { type: 'urgent', person: AGENTS[0], date: '2026-02-18', note: 'Definitief bod uitbrengen' }
    ],
    notes: 'Naastgelegen perceel van Industrieweg 52, combinatie mogelijk.',
    files: []
  },
  {
    id: 9,
    address: 'Dalvindrechtdade 68K',
    postcode: '1096 HK',
    city: 'Amsterdam',
    lat: 52.3410, lng: 4.9230,
    status: 'nieuw',
    agent: AGENTS[1],
    bouwjaar: 2010,
    hoogte: 8.50,
    oppervlak_perceel: 1200,
    oppervlak_object: 600,
    energielabel: 'A',
    gebruiksdoel: 'Kantoorfunctie',
    gesplitst: false,
    eigenaar: 'Bedrijf',
    loading_docks: 1,
    laatste_contact: '2026-03-01',
    volgend_contact: '2026-04-15',
    contacts: [
      { name: 'Sanne Willems', role: 'Asset Manager', phone: '+31 6 55 66 77 88', initials: 'SW', color: '#8B5CF6' }
    ],
    followups: [],
    notes: 'Kantoorunit in bedrijventerrein Amstel, goed bereikbaar.',
    files: []
  },
  {
    id: 10,
    address: 'Noorrehekweg 1',
    postcode: '3641 RK',
    city: 'Mijdrecht',
    lat: 52.2055, lng: 4.8640,
    status: 'onbekend',
    agent: AGENTS[2],
    bouwjaar: 1978,
    hoogte: 7.30,
    oppervlak_perceel: 3400,
    oppervlak_object: 941,
    energielabel: 'E',
    gebruiksdoel: 'Industriefunctie',
    gesplitst: false,
    eigenaar: 'Privaat',
    loading_docks: 1,
    laatste_contact: '2025-08-14',
    volgend_contact: '2026-05-01',
    contacts: [],
    followups: [],
    notes: 'Oud bedrijfspand, mogelijk geschikt voor herontwikkeling.',
    files: []
  },
  {
    id: 11,
    address: 'Weena 505',
    postcode: '3013 AL',
    city: 'Rotterdam',
    lat: 51.9225, lng: 4.4700,
    status: 'prospect',
    agent: AGENTS[3],
    bouwjaar: 2001,
    hoogte: 45.00,
    oppervlak_perceel: 4200,
    oppervlak_object: 18000,
    energielabel: 'A',
    gebruiksdoel: 'Kantoorfunctie',
    gesplitst: false,
    eigenaar: 'Bedrijf',
    loading_docks: 0,
    laatste_contact: '2026-02-20',
    volgend_contact: '2026-04-05',
    contacts: [
      { name: 'Marco Timmerman', role: 'Vastgoedmanager', phone: '+31 10 234 5678', initials: 'MT', color: '#3B82F6' }
    ],
    followups: [
      { type: 'normal', person: AGENTS[3], date: '2026-04-01', note: 'Huurcontracten opvragen bij beheerder' }
    ],
    notes: 'Premium kantoorlocatie naast Rotterdam CS.',
    files: []
  },
  {
    id: 12,
    address: 'Laan van Oud-Kralingen 31',
    postcode: '3066 HA',
    city: 'Rotterdam',
    lat: 51.9280, lng: 4.5100,
    status: 'warm',
    agent: AGENTS[4],
    bouwjaar: 1994,
    hoogte: 10.50,
    oppervlak_perceel: 620,
    oppervlak_object: 311,
    energielabel: 'C',
    gebruiksdoel: 'Woonfunctie',
    gesplitst: false,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2026-01-28',
    volgend_contact: '2026-03-20',
    contacts: [
      { name: 'Anja Vermeulen', role: 'Eigenaar', phone: '+31 6 22 33 44 55', initials: 'AV', color: '#22C55E' }
    ],
    followups: [
      { type: 'normal', person: AGENTS[4], date: '2026-03-18', note: 'Prijsindicatie bespreken' }
    ],
    notes: 'Ruim woonhuis in Kralingen, goede staat.',
    files: []
  },
  {
    id: 13,
    address: 'Coolsingel 120',
    postcode: '3011 AG',
    city: 'Rotterdam',
    lat: 51.9200, lng: 4.4780,
    status: 'hot_lead',
    agent: AGENTS[0],
    bouwjaar: 1960,
    hoogte: 32.00,
    oppervlak_perceel: 3800,
    oppervlak_object: 12500,
    energielabel: 'D',
    gebruiksdoel: 'Winkelfunctie',
    gesplitst: true,
    eigenaar: 'Bedrijf',
    loading_docks: 2,
    laatste_contact: '2026-03-05',
    volgend_contact: '2026-03-22',
    contacts: [
      { name: 'Jeroen van Leeuwen', role: 'Directeur', phone: '+31 10 987 6543', initials: 'JL', color: '#EF4444' },
      { name: 'Natalie Prins', role: 'Makelaar', phone: '+31 6 99 88 77 66', initials: 'NP', color: '#F59E0B' }
    ],
    followups: [
      { type: 'urgent', person: AGENTS[0], date: '2026-03-20', note: 'Onderhandelingen afronden deze week' }
    ],
    notes: 'Iconisch winkelpand aan de Coolsingel, groot herontwikkelingspotentieel.',
    files: []
  },
  {
    id: 14,
    address: 'Maliebaan 45',
    postcode: '3581 CD',
    city: 'Utrecht',
    lat: 52.0880, lng: 5.1350,
    status: 'follow_up',
    agent: AGENTS[1],
    bouwjaar: 1890,
    hoogte: 14.00,
    oppervlak_perceel: 780,
    oppervlak_object: 520,
    energielabel: 'D',
    gebruiksdoel: 'Kantoorfunctie',
    gesplitst: false,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2026-02-10',
    volgend_contact: '2026-03-25',
    contacts: [
      { name: 'Hugo Brink', role: 'Eigenaar', phone: '+31 6 11 00 99 88', initials: 'HB', color: '#14B8A6' }
    ],
    followups: [
      { type: 'normal', person: AGENTS[1], date: '2026-03-22', note: 'Monumentenstatus verifiëren bij gemeente' }
    ],
    notes: 'Rijksmonument, momenteel in gebruik als kantoor. Transformatiepotentieel.',
    files: []
  },
  {
    id: 15,
    address: 'Spaklerweg 20',
    postcode: '1096 BA',
    city: 'Amsterdam',
    lat: 52.3380, lng: 4.9180,
    status: 'nieuw',
    agent: AGENTS[2],
    bouwjaar: 2015,
    hoogte: 11.00,
    oppervlak_perceel: 5600,
    oppervlak_object: 4200,
    energielabel: 'A',
    gebruiksdoel: 'Industriefunctie',
    gesplitst: false,
    eigenaar: 'Bedrijf',
    loading_docks: 4,
    laatste_contact: '2026-03-10',
    volgend_contact: '2026-04-20',
    contacts: [
      { name: 'Bart Scholten', role: 'Operations Manager', phone: '+31 6 66 55 44 33', initials: 'BS', color: '#3B82F6' }
    ],
    followups: [],
    notes: 'Modern bedrijfsgebouw in Amstel III, goede staat.',
    files: []
  },
  {
    id: 16,
    address: 'Blaak 8',
    postcode: '3011 TA',
    city: 'Rotterdam',
    lat: 51.9190, lng: 4.4870,
    status: 'warm',
    agent: AGENTS[3],
    bouwjaar: 1986,
    hoogte: 40.00,
    oppervlak_perceel: 2200,
    oppervlak_object: 8500,
    energielabel: 'B',
    gebruiksdoel: 'Kantoorfunctie',
    gesplitst: true,
    eigenaar: 'Bedrijf',
    loading_docks: 0,
    laatste_contact: '2026-02-25',
    volgend_contact: '2026-04-08',
    contacts: [
      { name: 'Iris van Dam', role: 'Asset Manager', phone: '+31 10 345 6789', initials: 'ID', color: '#8B5CF6' }
    ],
    followups: [
      { type: 'normal', person: AGENTS[3], date: '2026-04-05', note: 'Leegstandrapportage analyseren' }
    ],
    notes: 'Kantoorgebouw nabij Blaak station, gedeeltelijk leeg.',
    files: []
  },
  {
    id: 17,
    address: 'Bezuidenhoutseweg 50',
    postcode: '2594 AW',
    city: 'Den Haag',
    lat: 52.0800, lng: 4.3350,
    status: 'prospect',
    agent: AGENTS[4],
    bouwjaar: 1975,
    hoogte: 28.00,
    oppervlak_perceel: 5000,
    oppervlak_object: 9800,
    energielabel: 'C',
    gebruiksdoel: 'Kantoorfunctie',
    gesplitst: false,
    eigenaar: 'Bedrijf',
    loading_docks: 1,
    laatste_contact: '2026-01-15',
    volgend_contact: '2026-04-12',
    contacts: [
      { name: 'Paul Dekker', role: 'Beheerder', phone: '+31 70 123 4567', initials: 'PD', color: '#22C55E' }
    ],
    followups: [],
    notes: 'Groot kantoorcomplex nabij Den Haag CS, renovatie noodzakelijk.',
    files: []
  },
  {
    id: 18,
    address: 'Prinsegracht 28',
    postcode: '2512 GA',
    city: 'Den Haag',
    lat: 52.0770, lng: 4.3100,
    status: 'hot_lead',
    agent: AGENTS[0],
    bouwjaar: 1910,
    hoogte: 13.50,
    oppervlak_perceel: 420,
    oppervlak_object: 280,
    energielabel: 'E',
    gebruiksdoel: 'Woonfunctie',
    gesplitst: true,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2026-03-12',
    volgend_contact: '2026-03-22',
    contacts: [
      { name: 'Charlotte Mulder', role: 'Eigenaar', phone: '+31 6 77 66 55 44', initials: 'CM', color: '#F59E0B' },
      { name: 'Erik Jansen', role: 'Makelaar', phone: '+31 70 987 6543', initials: 'EJ', color: '#3B82F6' }
    ],
    followups: [
      { type: 'urgent', person: AGENTS[0], date: '2026-03-21', note: 'Koopovereenkomst tekenen bij notaris' }
    ],
    notes: 'Grachtenpand, gesplitst in 4 appartementen. Deal bijna rond.',
    files: []
  },
  {
    id: 19,
    address: 'Neherkade 1',
    postcode: '2521 AA',
    city: 'Den Haag',
    lat: 52.0700, lng: 4.3200,
    status: 'onbekend',
    agent: AGENTS[1],
    bouwjaar: 1965,
    hoogte: 18.00,
    oppervlak_perceel: 3200,
    oppervlak_object: 6400,
    energielabel: 'D',
    gebruiksdoel: 'Kantoorfunctie',
    gesplitst: false,
    eigenaar: 'Bedrijf',
    loading_docks: 0,
    laatste_contact: '2025-11-20',
    volgend_contact: '2026-06-01',
    contacts: [],
    followups: [],
    notes: 'Leegstaand kantoorgebouw, eigenaar onbekend.',
    files: []
  },
  {
    id: 20,
    address: 'Keizersgracht 520',
    postcode: '1017 EJ',
    city: 'Amsterdam',
    lat: 52.3640, lng: 4.8880,
    status: 'warm',
    agent: AGENTS[0],
    bouwjaar: 1680,
    hoogte: 16.00,
    oppervlak_perceel: 350,
    oppervlak_object: 480,
    energielabel: 'D',
    gebruiksdoel: 'Winkelfunctie',
    gesplitst: true,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2026-03-08',
    volgend_contact: '2026-04-02',
    contacts: [
      { name: 'Sophie Laurent', role: 'Eigenaar', phone: '+31 6 12 34 00 00', initials: 'SL', color: '#EF4444' }
    ],
    followups: [
      { type: 'normal', person: AGENTS[0], date: '2026-03-30', note: 'Erfpachtconstructie uitzoeken' }
    ],
    notes: 'Historisch grachtenpand, winkel op begane grond + appartementen.',
    files: []
  },
  {
    id: 21,
    address: 'Oudezijds Voorburgwal 197',
    postcode: '1012 EX',
    city: 'Amsterdam',
    lat: 52.3720, lng: 4.8980,
    status: 'follow_up',
    agent: AGENTS[2],
    bouwjaar: 1720,
    hoogte: 14.50,
    oppervlak_perceel: 280,
    oppervlak_object: 350,
    energielabel: 'E',
    gebruiksdoel: 'Winkelfunctie',
    gesplitst: true,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2026-02-18',
    volgend_contact: '2026-03-28',
    contacts: [
      { name: 'Oscar van den Berg', role: 'Beheerder', phone: '+31 6 44 33 22 11', initials: 'OB', color: '#14B8A6' }
    ],
    followups: [
      { type: 'normal', person: AGENTS[2], date: '2026-03-26', note: 'Bouwtechnische inspectie plannen' }
    ],
    notes: 'Centrum locatie, huurcontracten lopen af in 2027.',
    files: []
  },
  {
    id: 22,
    address: 'Schiekade 189',
    postcode: '3013 BR',
    city: 'Rotterdam',
    lat: 51.9250, lng: 4.4750,
    status: 'nieuw',
    agent: AGENTS[4],
    bouwjaar: 2018,
    hoogte: 35.00,
    oppervlak_perceel: 1800,
    oppervlak_object: 7200,
    energielabel: 'A',
    gebruiksdoel: 'Woonfunctie',
    gesplitst: true,
    eigenaar: 'Bedrijf',
    loading_docks: 0,
    laatste_contact: '2026-03-15',
    volgend_contact: '2026-04-25',
    contacts: [
      { name: 'Kim van Dijk', role: 'Projectmanager', phone: '+31 10 555 0000', initials: 'KD', color: '#8B5CF6' }
    ],
    followups: [],
    notes: 'Nieuwbouw appartementencomplex, ontwikkelaar wil blok verkopen.',
    files: []
  },
  {
    id: 23,
    address: 'Croeselaan 18',
    postcode: '3521 CB',
    city: 'Utrecht',
    lat: 52.0850, lng: 5.1100,
    status: 'hot_lead',
    agent: AGENTS[1],
    bouwjaar: 2008,
    hoogte: 20.00,
    oppervlak_perceel: 3500,
    oppervlak_object: 8400,
    energielabel: 'A',
    gebruiksdoel: 'Kantoorfunctie',
    gesplitst: false,
    eigenaar: 'Bedrijf',
    loading_docks: 0,
    laatste_contact: '2026-03-18',
    volgend_contact: '2026-03-24',
    contacts: [
      { name: 'Tom Berger', role: 'CFO', phone: '+31 30 234 5678', initials: 'TB', color: '#22C55E' },
      { name: 'Lotte Smeets', role: 'Makelaar', phone: '+31 6 88 99 00 11', initials: 'LS', color: '#F59E0B' }
    ],
    followups: [
      { type: 'urgent', person: AGENTS[1], date: '2026-03-22', note: 'Due diligence documenten ontvangen en controleren' }
    ],
    notes: 'Kantoorgebouw nabij Utrecht CS, volledig verhuurd, aantrekkelijk rendement.',
    files: []
  },
  {
    id: 24,
    address: 'Stationsplein 45',
    postcode: '3013 AK',
    city: 'Rotterdam',
    lat: 51.9240, lng: 4.4690,
    status: 'prospect',
    agent: AGENTS[3],
    bouwjaar: 2014,
    hoogte: 150.00,
    oppervlak_perceel: 6000,
    oppervlak_object: 44000,
    energielabel: 'A',
    gebruiksdoel: 'Kantoorfunctie',
    gesplitst: true,
    eigenaar: 'Bedrijf',
    loading_docks: 0,
    laatste_contact: '2026-01-05',
    volgend_contact: '2026-05-10',
    contacts: [
      { name: 'Mark Evers', role: 'Portfolio Manager', phone: '+31 10 111 2222', initials: 'ME', color: '#3B82F6' }
    ],
    followups: [
      { type: 'normal', person: AGENTS[3], date: '2026-05-01', note: 'Strategisch overleg plannen met investeerders' }
    ],
    notes: 'Iconisch gebouw bij Rotterdam Centraal. Langetermijninvestering.',
    files: []
  },
  {
    id: 25,
    address: 'Laan van Meerdervoort 100',
    postcode: '2517 AR',
    city: 'Den Haag',
    lat: 52.0750, lng: 4.2950,
    status: 'warm',
    agent: AGENTS[2],
    bouwjaar: 1935,
    hoogte: 15.00,
    oppervlak_perceel: 500,
    oppervlak_object: 320,
    energielabel: 'C',
    gebruiksdoel: 'Woonfunctie',
    gesplitst: true,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2026-02-22',
    volgend_contact: '2026-04-01',
    contacts: [
      { name: 'Roos van Vliet', role: 'Eigenaar', phone: '+31 6 55 44 33 00', initials: 'RV', color: '#EF4444' }
    ],
    followups: [
      { type: 'normal', person: AGENTS[2], date: '2026-03-29', note: 'Bezichtiging met taxateur inplannen' }
    ],
    notes: 'Herenhuis, 6 appartementen. Goed onderhouden.',
    files: []
  },
  {
    id: 26,
    address: 'Wittevrouwenstraat 18',
    postcode: '3512 CS',
    city: 'Utrecht',
    lat: 52.0920, lng: 5.1250,
    status: 'follow_up',
    agent: AGENTS[4],
    bouwjaar: 1900,
    hoogte: 12.00,
    oppervlak_perceel: 240,
    oppervlak_object: 180,
    energielabel: 'D',
    gebruiksdoel: 'Winkelfunctie',
    gesplitst: true,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2026-03-02',
    volgend_contact: '2026-03-26',
    contacts: [
      { name: 'Jasper Mol', role: 'Eigenaar', phone: '+31 6 11 22 00 99', initials: 'JM', color: '#22C55E' }
    ],
    followups: [
      { type: 'urgent', person: AGENTS[4], date: '2026-03-24', note: 'Huurder vertrekt, kans voor herontwikkeling' }
    ],
    notes: 'Winkelpand in centrum Utrecht, ideaal voor transformatie.',
    files: []
  },
  {
    id: 27,
    address: 'Amstelveenseweg 500',
    postcode: '1081 KL',
    city: 'Amsterdam',
    lat: 52.3450, lng: 4.8620,
    status: 'nieuw',
    agent: AGENTS[0],
    bouwjaar: 1970,
    hoogte: 24.00,
    oppervlak_perceel: 4000,
    oppervlak_object: 9600,
    energielabel: 'C',
    gebruiksdoel: 'Woonfunctie',
    gesplitst: true,
    eigenaar: 'Bedrijf',
    loading_docks: 0,
    laatste_contact: '2026-03-19',
    volgend_contact: '2026-04-30',
    contacts: [
      { name: 'Dennis Ruiter', role: 'Woningbouwvereniging', phone: '+31 20 333 4444', initials: 'DR', color: '#14B8A6' }
    ],
    followups: [],
    notes: 'Flatgebouw uit jaren 70, renovatieproject mogelijk.',
    files: []
  },
  {
    id: 28,
    address: 'Europaweg 210',
    postcode: '3525 SG',
    city: 'Utrecht',
    lat: 52.0780, lng: 5.0850,
    status: 'onbekend',
    agent: AGENTS[3],
    bouwjaar: 2005,
    hoogte: 8.00,
    oppervlak_perceel: 12000,
    oppervlak_object: 7500,
    energielabel: 'B',
    gebruiksdoel: 'Industriefunctie',
    gesplitst: false,
    eigenaar: 'Bedrijf',
    loading_docks: 8,
    laatste_contact: '2025-07-30',
    volgend_contact: '2026-07-01',
    contacts: [],
    followups: [],
    notes: 'Logistiek centrum Lage Weide, geen contact gelegd.',
    files: []
  },
  {
    id: 29,
    address: 'Koninginnegracht 15',
    postcode: '2514 AB',
    city: 'Den Haag',
    lat: 52.0820, lng: 4.3080,
    status: 'warm',
    agent: AGENTS[1],
    bouwjaar: 1880,
    hoogte: 16.50,
    oppervlak_perceel: 600,
    oppervlak_object: 450,
    energielabel: 'D',
    gebruiksdoel: 'Kantoorfunctie',
    gesplitst: false,
    eigenaar: 'Privaat',
    loading_docks: 0,
    laatste_contact: '2026-03-14',
    volgend_contact: '2026-04-08',
    contacts: [
      { name: 'Vincent de Jong', role: 'Eigenaar', phone: '+31 6 00 99 88 77', initials: 'VJ', color: '#F59E0B' }
    ],
    followups: [
      { type: 'normal', person: AGENTS[1], date: '2026-04-05', note: 'Kantoorruimte bezichtigen met investeerder' }
    ],
    notes: 'Statig pand aan de gracht, in gebruik als advocatenkantoor.',
    files: []
  },
  {
    id: 30,
    address: 'Maashaven Zuidzijde 2',
    postcode: '3081 AE',
    city: 'Rotterdam',
    lat: 51.9050, lng: 4.4850,
    status: 'hot_lead',
    agent: AGENTS[4],
    bouwjaar: 1955,
    hoogte: 10.00,
    oppervlak_perceel: 15000,
    oppervlak_object: 8000,
    energielabel: 'E',
    gebruiksdoel: 'Industriefunctie',
    gesplitst: false,
    eigenaar: 'Bedrijf',
    loading_docks: 5,
    laatste_contact: '2026-03-17',
    volgend_contact: '2026-03-25',
    contacts: [
      { name: 'Richard Smit', role: 'Directeur', phone: '+31 10 444 5555', initials: 'RS', color: '#EF4444' },
      { name: 'Sandra Pool', role: 'Notaris', phone: '+31 10 666 7777', initials: 'SP', color: '#8B5CF6' }
    ],
    followups: [
      { type: 'urgent', person: AGENTS[4], date: '2026-03-23', note: 'Laatste ronde onderhandelingen met verkoper' }
    ],
    notes: 'Haven-industriegebied, grote herontwikkeling gepland door gemeente.',
    files: []
  }
];

// Search assignments (Zoekopdrachten)
const searchAssignments = [
  { id: 1, name: 'Rivierenbuurt, Amsterdam', status: 'klaar', addresses: 547, panden: 189, area: 'Amsterdam', filters: 'Woonfunctie, >50m², Bouwjaar <1940' },
  { id: 2, name: 'Wijk 00 Baarn', status: 'klaar', addresses: 1983, panden: 412, area: 'Baarn', filters: 'Alle functies, >100m²' },
  { id: 3, name: 'Scheldebuurt, Amsterdam', status: 'actief', addresses: 22, panden: 8, area: 'Amsterdam', filters: 'Woonfunctie, Gesplitst, Energielabel C-E' },
  { id: 4, name: 'Oud-Kralingen, Rotterdam', status: 'actief', addresses: 156, panden: 67, area: 'Rotterdam', filters: 'Woonfunctie, Bouwjaar 1990-2000' },
  { id: 5, name: 'Gompenstraat, Mijdrecht', status: 'klaar', addresses: 36, panden: 12, area: 'Mijdrecht', filters: 'Industriefunctie, >500m²' },
  { id: 6, name: 'Moreelsestraat, Utrecht', status: 'nieuw', addresses: 10, panden: 4, area: 'Utrecht', filters: 'Kantoorfunctie, >200m²' },
  { id: 7, name: 'Centrum, Den Haag', status: 'nieuw', addresses: 88, panden: 31, area: 'Den Haag', filters: 'Winkelfunctie, Bouwjaar <1950' },
  { id: 8, name: 'Kop van Zuid, Rotterdam', status: 'actief', addresses: 234, panden: 78, area: 'Rotterdam', filters: 'Alle functies, >200m², Energielabel A-B' },
  { id: 9, name: 'Zuidas, Amsterdam', status: 'gearchiveerd', addresses: 45, panden: 15, area: 'Amsterdam', filters: 'Kantoorfunctie, >1000m²' },
  { id: 10, name: 'Leidsche Rijn, Utrecht', status: 'gearchiveerd', addresses: 312, panden: 104, area: 'Utrecht', filters: 'Woonfunctie, Bouwjaar >2010' }
];

// Campaigns
const campaigns = [
  { id: 1, name: 'Brief campagne Q1', type: 'Brief', sent: 342, openRate: 68, responses: 42, status: 'actief', date: '2026-01-15' },
  { id: 2, name: 'Email Rotterdam West', type: 'Email', sent: 156, openRate: 54, responses: 24, status: 'voltooid', date: '2025-11-20' },
  { id: 3, name: 'Industrieterreinen NH', type: 'Brief', sent: 89, openRate: 72, responses: 18, status: 'actief', date: '2026-02-28' },
  { id: 4, name: 'Follow-up email Amsterdam', type: 'Email', sent: 210, openRate: 48, responses: 31, status: 'concept', date: '2026-03-10' },
  { id: 5, name: 'Brief Den Haag Centrum', type: 'Brief', sent: 0, openRate: 0, responses: 0, status: 'concept', date: '2026-03-18' }
];

// Recent calls
const recentCalls = [
  { id: 1, name: 'Jan Vermeer', number: '+31 6 12 34 56 78', date: '2026-03-20', duration: '4:32', outcome: 'Beantwoord', property: 'Industrieweg 52, Mijdrecht' },
  { id: 2, name: 'Charlotte Mulder', number: '+31 6 77 66 55 44', date: '2026-03-19', duration: '12:15', outcome: 'Beantwoord', property: 'Prinsegracht 28, Den Haag' },
  { id: 3, name: 'Tom Berger', number: '+31 30 234 5678', date: '2026-03-19', duration: '0:00', outcome: 'Geen gehoor', property: 'Croeselaan 18, Utrecht' },
  { id: 4, name: 'Richard Smit', number: '+31 10 444 5555', date: '2026-03-18', duration: '8:45', outcome: 'Beantwoord', property: 'Maashaven Zuidzijde 2, Rotterdam' },
  { id: 5, name: 'Sophie Laurent', number: '+31 6 12 34 00 00', date: '2026-03-18', duration: '2:10', outcome: 'Voicemail', property: 'Keizersgracht 520, Amsterdam' },
  { id: 6, name: 'Anja Vermeulen', number: '+31 6 22 33 44 55', date: '2026-03-17', duration: '6:20', outcome: 'Beantwoord', property: 'Laan van Oud-Kralingen 31, Rotterdam' },
  { id: 7, name: 'Hugo Brink', number: '+31 6 11 00 99 88', date: '2026-03-16', duration: '0:00', outcome: 'Geen gehoor', property: 'Maliebaan 45, Utrecht' },
  { id: 8, name: 'Willem Groot', number: '+31 6 12 09 87 65', date: '2026-03-15', duration: '15:30', outcome: 'Beantwoord', property: 'Industrieweg 42, Mijdrecht' }
];

// Helper: format date Dutch style
function formatDateNL(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  const day = d.getDate();
  const month = d.getMonth() + 1;
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
}

function formatDateTimeNL(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  const day = d.getDate();
  const month = d.getMonth() + 1;
  const year = d.getFullYear();
  return `${day}-${month}-${year} om ${(9 + Math.floor(Math.random() * 8))}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`;
}

function formatNumber(n) {
  return n ? n.toLocaleString('nl-NL') : '—';
}
