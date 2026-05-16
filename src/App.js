import React, { useState, useMemo } from 'react';

const BAREME_V = {
  '3CV-': [
    [5000, 0.529, 0],
    [20000, 0.316, 1065],
    [Infinity, 0.37, 0],
  ],
  '4CV': [
    [5000, 0.606, 0],
    [20000, 0.34, 1330],
    [Infinity, 0.407, 0],
  ],
  '5CV': [
    [5000, 0.636, 0],
    [20000, 0.357, 1395],
    [Infinity, 0.427, 0],
  ],
  '6CV': [
    [5000, 0.665, 0],
    [20000, 0.374, 1457],
    [Infinity, 0.447, 0],
  ],
  '7CV+': [
    [5000, 0.697, 0],
    [20000, 0.394, 1515],
    [Infinity, 0.47, 0],
  ],
};
function barem(km, t) {
  for (var i = 0; i < t.length; i++) {
    if (km <= t[i][0]) return km * t[i][1] + t[i][2];
  }
  return 0;
}
const REPAS_DOM = 5.2;
const F10_MIN = 495,
  F10_MAX = 14426;
const FUELS = [
  { v: 'essence', l: 'Essence' },
  { v: 'diesel', l: 'Diesel' },
  { v: 'hybride', l: 'Hybride' },
  { v: 'elec_r', l: 'Hybride R. +20%' },
  { v: 'elec', l: 'Electrique +20%' },
  { v: 'gpl', l: 'GPL' },
];
function toAn(val, unit) {
  if (unit === 'semaine') return val * 52;
  if (unit === 'mois') return val * 12;
  return val;
}

const G = '#22c55e',
  B = '#60a5fa',
  A = '#fbbf24',
  P = '#a78bfa',
  T = '#2dd4bf',
  O = '#f97316',
  VI = '#818cf8';
const BG = '#0b0f18',
  CARD = '#131c2a',
  BD = '#1a2535',
  MU = '#4a6070',
  DIM = '#2a3a50';

// Dates limites déclaration 2026 (revenus 2025)
const ZONES = [
  {
    label: 'Zone 1',
    detail: 'Dép. 01–19 et non-résidents',
    date: new Date('2026-05-20'),
  },
  { label: 'Zone 2', detail: 'Dép. 20–54', date: new Date('2026-05-27') },
  { label: 'Zone 3', detail: 'Dép. 55–976', date: new Date('2026-06-03') },
];

// ── Champ texte libre ─────────────────────────────────────
function TextInp({ label, value, onChange, placeholder, hint, list }) {
  return (
    <div style={{ marginTop: 12 }}>
      {label && (
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: MU,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: 4,
          }}
        >
          {label}
        </div>
      )}
      {hint && (
        <div style={{ fontSize: 11, color: DIM, marginBottom: 5 }}>{hint}</div>
      )}
      <input
        type="text"
        value={value}
        placeholder={placeholder || ''}
        list={list || undefined}
        onChange={function (e) {
          onChange(e.target.value);
        }}
        style={{
          width: '100%',
          padding: '11px 12px',
          background: '#090d14',
          border: '1px solid ' + BD,
          borderRadius: 8,
          color: '#dde4f0',
          fontSize: 14,
          outline: 'none',
          boxSizing: 'border-box',
        }}
      />
      {list && (
        <datalist id={list}>
          {VILLES_FR.map(function (v) {
            return <option key={v} value={v} />;
          })}
        </datalist>
      )}
    </div>
  );
}

// ── Liste des principales villes françaises ────────────────
var VILLES_FR = [
  'Paris',
  'Marseille',
  'Lyon',
  'Toulouse',
  'Nice',
  'Nantes',
  'Montpellier',
  'Strasbourg',
  'Bordeaux',
  'Lille',
  'Rennes',
  'Reims',
  'Saint-Étienne',
  'Toulon',
  'Le Havre',
  'Grenoble',
  'Dijon',
  'Angers',
  'Nîmes',
  'Villeurbanne',
  'Saint-Denis',
  'Le Mans',
  'Aix-en-Provence',
  'Clermont-Ferrand',
  'Brest',
  'Tours',
  'Limoges',
  'Amiens',
  'Perpignan',
  'Metz',
  'Besançon',
  'Boulogne-Billancourt',
  'Orléans',
  'Argenteuil',
  'Rouen',
  'Montreuil',
  'Mulhouse',
  'Caen',
  'Nancy',
  'Roubaix',
  'Tourcoing',
  'Nanterre',
  'Avignon',
  'Créteil',
  'Poitiers',
  'Versailles',
  'Fort-de-France',
  'Courbevoie',
  'Colombes',
  'Pau',
  'Vitry-sur-Seine',
  'Aulnay-sous-Bois',
  'Asnières-sur-Seine',
  'Rueil-Malmaison',
  'Saint-Pierre',
  'Champigny-sur-Marne',
  'Antibes',
  'Béziers',
  'Dunkerque',
  'Mérignac',
  'Saint-Nazaire',
  'Aubervilliers',
  'Cannes',
  'Calais',
  'Colmar',
  'Drancy',
  'Issy-les-Moulineaux',
  'Levallois-Perret',
  'Noisy-le-Grand',
  'Vénissieux',
  'Cergy',
  'Évry-Courcouronnes',
  'Pessac',
  'La Rochelle',
  'Troyes',
  'Valence',
  'Montauban',
  'Annecy',
  'Lorient',
  'Cayenne',
  'Chambéry',
  'Quimper',
  'Niort',
  'Noisiel',
  'Sarcelles',
  'Beauvais',
  'La Seyne-sur-Mer',
  'Hyères',
  'Meaux',
  'Livry-Gargan',
  "Villeneuve-d'Ascq",
  'Clichy',
  'Bourges',
  'Épinay-sur-Seine',
  'Pantin',
  'Ajaccio',
  'Cherbourg-en-Cotentin',
  'Massy',
  'Neuilly-sur-Seine',
  'Saint-Maur-des-Fossés',
  'Villepinte',
  'Arles',
  'Évreux',
  'Bobigny',
  'Chartres',
  'Laval',
  'Montrouge',
  'Caluire-et-Cuire',
  'Rézé',
  'Albi',
  'Bayonne',
];

// ── Génère un fichier .ics téléchargeable ─────────────────
function genICS(titre, date, rappels) {
  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }
  function fmtDate(d) {
    return (
      d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T090000'
    );
  }
  var uid = Date.now() + '@reelo.fr';
  var lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Reelo//FR',
    'BEGIN:VEVENT',
    'UID:' + uid,
    'SUMMARY:' + titre,
    'DTSTART;TZID=Europe/Paris:' + fmtDate(date),
    'DTEND;TZID=Europe/Paris:' + fmtDate(date),
    'DESCRIPTION:Déclaration de revenus sur impots.gouv.fr — généré par Reelo',
  ];
  rappels.forEach(function (minutes) {
    lines.push('BEGIN:VALARM');
    lines.push('TRIGGER:-PT' + minutes + 'M');
    lines.push('ACTION:DISPLAY');
    lines.push('DESCRIPTION:Rappel Reelo : ' + titre);
    lines.push('END:VALARM');
  });
  lines.push('END:VEVENT', 'END:VCALENDAR');
  return lines.join('\r\n');
}

function AlerteDelai() {
  var [zone, setZone] = useState(0);
  var [calOk, setCalOk] = useState(false);
  var now = new Date();
  var deadline = ZONES[zone].date;
  var diff = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
  var expired = diff < 0;
  var urgent = !expired && diff <= 5;
  var warning = !expired && diff > 5 && diff <= 15;

  var color = expired || urgent ? '#f87171' : warning ? A : G;
  var bg = expired || urgent ? '#f8717115' : warning ? A + '15' : G + '12';
  var border = expired || urgent ? '#f8717140' : warning ? A + '40' : G + '30';
  var icon = expired || urgent ? '🔴' : warning ? '🟡' : '🟢';
  var msg = expired
    ? 'La date limite est dépassée pour cette zone.'
    : diff === 0
    ? "C'est aujourd'hui ! Déclarez maintenant sur impots.gouv.fr."
    : 'Il vous reste ' +
      diff +
      ' jour' +
      (diff > 1 ? 's' : '') +
      ' pour déclarer en ligne.';

  function downloadCal() {
    var ics = genICS(
      '⚠️ Limite déclaration impôts — ' + ZONES[zone].label,
      ZONES[zone].date,
      [14400, 7200, 1440] // J-10j, J-5j, J-1j en minutes
    );
    var blob = new Blob([ics], { type: 'text/calendar' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'reelo-rappel-impots.ics';
    a.click();
    URL.revokeObjectURL(url);
    setCalOk(true);
    setTimeout(function () {
      setCalOk(false);
    }, 3000);
  }

  return (
    <div
      style={{
        background: bg,
        border: '1px solid ' + border,
        borderRadius: 12,
        padding: '14px 16px',
        marginBottom: 14,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 20 }}>{icon}</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: color }}>
              {expired ? 'Délai dépassé' : 'Déclaration en ligne 2026'}
            </div>
            <div style={{ fontSize: 11, color: MU, marginTop: 1 }}>
              Revenus 2025 · impots.gouv.fr
            </div>
          </div>
        </div>
        {!expired && (
          <div
            style={{
              textAlign: 'center',
              background: color + '20',
              borderRadius: 10,
              padding: '6px 12px',
              minWidth: 52,
            }}
          >
            <div
              style={{
                fontSize: 24,
                fontWeight: 800,
                color: color,
                fontFamily: 'monospace',
                lineHeight: 1,
              }}
            >
              {diff}
            </div>
            <div
              style={{
                fontSize: 9,
                color: color,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              jour{diff > 1 ? 's' : ''}
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          fontSize: 12,
          color: color,
          marginBottom: 12,
          fontWeight: 600,
        }}
      >
        {msg}
      </div>

      {/* Zones */}
      <div
        style={{
          fontSize: 11,
          color: MU,
          marginBottom: 8,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
        }}
      >
        Votre zone :
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          marginBottom: 14,
        }}
      >
        {ZONES.map(function (z, i) {
          var sel = zone === i;
          var dz = Math.ceil((z.date - now) / (1000 * 60 * 60 * 24));
          var dzExp = dz < 0;
          return (
            <button
              key={i}
              onClick={function () {
                setZone(i);
              }}
              style={{
                padding: '10px 14px',
                borderRadius: 8,
                border: '1px solid ' + (sel ? color : BD),
                background: sel ? color + '18' : 'transparent',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: sel ? color : '#9ab0c0',
                  }}
                >
                  {z.label}
                </div>
                <div style={{ fontSize: 11, color: MU }}>{z.detail}</div>
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: sel ? color : MU,
                  fontFamily: 'monospace',
                }}
              >
                {dzExp
                  ? 'Expiré'
                  : z.date.toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                    })}
              </div>
            </button>
          );
        })}
      </div>

      {/* Rappels */}
      {!expired && (
        <div style={{ borderTop: '1px solid ' + border, paddingTop: 12 }}>
          <div
            style={{
              fontSize: 11,
              color: MU,
              marginBottom: 8,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            📅 Ajouter des rappels
          </div>
          <div
            style={{
              fontSize: 11,
              color: MU,
              marginBottom: 10,
              lineHeight: 1.5,
            }}
          >
            Rappels automatiques inclus : J−10, J−5 et J−1 avant la date limite.
          </div>
          <button
            onClick={downloadCal}
            style={{
              width: '100%',
              padding: '11px',
              borderRadius: 9,
              border: 'none',
              cursor: 'pointer',
              background: calOk ? G + '22' : color,
              color: calOk ? G : '#000',
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {calOk
              ? "✓ Fichier téléchargé ! Ouvre-le pour l'ajouter"
              : '📆 Ajouter au calendrier (iPhone / Google)'}
          </button>
          <div
            style={{
              fontSize: 10,
              color: DIM,
              marginTop: 6,
              textAlign: 'center',
            }}
          >
            Ouvre le fichier .ics → il s'importe automatiquement dans Calendrier
            iPhone ou Google Calendar
          </div>
        </div>
      )}
    </div>
  );
}

function Logo() {
  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
      <defs>
        <linearGradient
          id="rg"
          x1="0"
          y1="0"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="9" fill="url(#rg)" />
      <text
        x="7"
        y="26"
        fontSize="19"
        fill="white"
        fontWeight="900"
        fontFamily="Georgia,serif"
      >
        €
      </text>
      <path
        d="M25 9 L30 9 L30 14"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30 9 L23 16"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Inp({ label, value, onChange, suffix, hint, note }) {
  var [d, setD] = useState(String(value));
  React.useEffect(
    function () {
      setD(String(value));
    },
    [value]
  );
  return (
    <div style={{ marginTop: 12 }}>
      {label && (
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: MU,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: 4,
          }}
        >
          {label}
        </div>
      )}
      {hint && (
        <div
          style={{ fontSize: 11, color: DIM, marginBottom: 5, lineHeight: 1.4 }}
        >
          {hint}
        </div>
      )}
      <div style={{ display: 'flex' }}>
        <input
          type="number"
          min="0"
          value={d}
          onFocus={function () {
            if (parseFloat(d) === 0) setD('');
          }}
          onBlur={function () {
            if (d === '' || isNaN(parseFloat(d))) {
              setD('0');
              onChange(0);
            }
          }}
          onChange={function (e) {
            setD(e.target.value);
            var p = parseFloat(e.target.value);
            if (!isNaN(p)) onChange(p);
          }}
          style={{
            flex: 1,
            padding: '11px 12px',
            background: '#090d14',
            border: '1px solid ' + BD,
            borderRadius: suffix ? '8px 0 0 8px' : '8px',
            color: '#dde4f0',
            fontSize: 15,
            outline: 'none',
            minWidth: 0,
            boxSizing: 'border-box',
          }}
        />
        {suffix && (
          <span
            style={{
              padding: '11px 10px',
              background: '#060910',
              border: '1px solid ' + BD,
              borderLeft: 'none',
              borderRadius: '0 8px 8px 0',
              fontSize: 12,
              color: DIM,
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {suffix}
          </span>
        )}
      </div>
      {note && (
        <div
          style={{
            fontSize: 11,
            color: G,
            marginTop: 5,
            fontFamily: 'monospace',
          }}
        >
          {note}
        </div>
      )}
    </div>
  );
}

function Sel({ label, value, onChange, opts, hint }) {
  return (
    <div style={{ marginTop: 12 }}>
      {label && (
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: MU,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: 4,
          }}
        >
          {label}
        </div>
      )}
      {hint && (
        <div style={{ fontSize: 11, color: DIM, marginBottom: 5 }}>{hint}</div>
      )}
      <select
        value={value}
        onChange={function (e) {
          onChange(e.target.value);
        }}
        style={{
          width: '100%',
          padding: '11px 12px',
          background: '#090d14',
          border: '1px solid ' + BD,
          borderRadius: 8,
          color: '#dde4f0',
          fontSize: 14,
          outline: 'none',
        }}
      >
        {opts.map(function (o) {
          return (
            <option key={o.v} value={o.v}>
              {o.l}
            </option>
          );
        })}
      </select>
    </div>
  );
}

function Tog({ label, sub, value, onChange }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 0',
        borderBottom: '1px solid ' + BD + '33',
      }}
    >
      <div style={{ flex: 1, paddingRight: 14 }}>
        <div style={{ fontSize: 14, color: '#9ab0c0' }}>{label}</div>
        {sub && (
          <div style={{ fontSize: 11, color: DIM, marginTop: 2 }}>{sub}</div>
        )}
      </div>
      <button
        onClick={function () {
          onChange(!value);
        }}
        style={{
          width: 46,
          height: 26,
          borderRadius: 13,
          border: 'none',
          cursor: 'pointer',
          background: value ? G : BD,
          position: 'relative',
          flexShrink: 0,
          transition: 'background .2s',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 3,
            left: value ? 22 : 3,
            width: 20,
            height: 20,
            borderRadius: '50%',
            background: '#fff',
            transition: 'left .15s',
          }}
        />
      </button>
    </div>
  );
}

function Info({ children, color }) {
  color = color || MU;
  var [open, setOpen] = useState(false);
  return (
    <div
      style={{
        marginTop: 10,
        padding: '10px 12px',
        background: color + '10',
        border: '1px solid ' + color + '25',
        borderRadius: 8,
        fontSize: 12,
        color: '#9ab0b8',
        lineHeight: 1.6,
      }}
    >
      {children}
    </div>
  );
}

function Sec({ icon, title, amount, color, open, onToggle, children }) {
  color = color || G;
  return (
    <div
      style={{
        background: CARD,
        border: '1px solid ' + (open ? color + '55' : BD),
        borderRadius: 12,
        marginBottom: 10,
      }}
    >
      <div
        onClick={onToggle}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 16px',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <span style={{ fontSize: 14, fontWeight: 700, color: '#c0d4e8' }}>
          {icon} {title}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {amount > 0 && (
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: color,
                background: color + '18',
                padding: '2px 10px',
                borderRadius: 20,
                fontFamily: 'monospace',
              }}
            >
              {amount.toFixed(0)} €
            </span>
          )}
          <span
            style={{
              color: DIM,
              fontSize: 18,
              display: 'inline-block',
              transform: open ? 'rotate(180deg)' : 'none',
              transition: 'transform .2s',
            }}
          >
            ▾
          </span>
        </div>
      </div>
      {open && (
        <div style={{ padding: '4px 16px 18px', borderTop: '1px solid ' + BD }}>
          {children}
        </div>
      )}
    </div>
  );
}

function mkEmp(id) {
  return {
    id: id,
    nom: '',
    lieu: '',
    tcMontant: 0,
    tcUnit: 'mois',
    tcTaux: 50,
    tcTauxType: 'pct',
    vOn: false,
    cv: '5CV',
    fuel: 'essence',
    kmAller: 0,
    joursV: 0,
    douxKm: 0,
    douxJours: 0,
  };
}

function EmpBloc({ emp, index, onChange, onDelete, joursPresent }) {
  var an = toAn(emp.tcMontant, emp.tcUnit);
  var remb =
    emp.tcTauxType === 'pct'
      ? an * (emp.tcTaux / 100)
      : toAn(emp.tcTaux, emp.tcUnit);
  var tcDed = Math.max(0, an - remb);
  var kmTot = emp.kmAller * 2 * emp.joursV;
  var boost = emp.fuel === 'elec' || emp.fuel === 'elec_r' ? 1.2 : 1;
  var vMontant = emp.vOn
    ? Math.max(0, barem(kmTot, BAREME_V[emp.cv]) * boost)
    : 0;
  var douxMontant = emp.douxKm * 2 * emp.douxJours * 0.25;

  return (
    <div
      style={{
        background: '#090d14',
        border: '1px solid ' + BD,
        borderRadius: 10,
        padding: '14px',
        marginBottom: 10,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 700, color: G }}>
          Employeur {index + 1}
        </span>
        {index > 0 && (
          <button
            onClick={onDelete}
            style={{
              background: 'none',
              border: 'none',
              color: '#f87171',
              cursor: 'pointer',
              fontSize: 18,
              padding: '0 4px',
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        )}
      </div>

      <TextInp
        label="Nom de l'employeur"
        value={emp.nom}
        onChange={function (v) {
          onChange('nom', v);
        }}
        placeholder="Ex : Hospices Civils de Lyon"
      />
      <TextInp
        label="Ville du lieu de travail"
        value={emp.lieu}
        onChange={function (v) {
          onChange('lieu', v);
        }}
        placeholder="Recherchez une ville..."
        list={'villes-' + emp.id}
      />
      <datalist id={'villes-' + emp.id}>
        {VILLES_FR.map(function (v) {
          return React.createElement('option', { key: v, value: v });
        })}
      </datalist>

      {/* TC */}
      <div
        style={{ marginTop: 14, paddingTop: 12, borderTop: '1px dashed ' + BD }}
      >
        <div
          style={{ fontSize: 12, fontWeight: 700, color: B, marginBottom: 8 }}
        >
          🚇 Transports en commun
        </div>
        <Info color={B}>
          Saisissez le coût total de l'abonnement puis le remboursement de
          l'employeur (minimum légal : 50%). Seule votre part réelle est
          déductible.
        </Info>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}>
          <Inp
            label="Coût abonnement"
            value={emp.tcMontant}
            onChange={function (v) {
              onChange('tcMontant', v);
            }}
            suffix="€"
          />
          <Sel
            label="Période"
            value={emp.tcUnit}
            onChange={function (v) {
              onChange('tcUnit', v);
            }}
            opts={[
              { v: 'semaine', l: '/ sem.' },
              { v: 'mois', l: '/ mois' },
              { v: 'annee', l: '/ an' },
            ]}
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}>
          <Sel
            label="Remboursement employeur"
            value={emp.tcTauxType}
            onChange={function (v) {
              onChange('tcTauxType', v);
            }}
            opts={[
              { v: 'pct', l: 'En %' },
              { v: 'montant', l: 'Montant fixe' },
            ]}
          />
          <Inp
            label={emp.tcTauxType === 'pct' ? 'Taux %' : 'Montant'}
            value={emp.tcTaux}
            onChange={function (v) {
              onChange('tcTaux', v);
            }}
            suffix={emp.tcTauxType === 'pct' ? '%' : '€/' + emp.tcUnit}
          />
        </div>
        {emp.tcMontant > 0 && (
          <div
            style={{
              marginTop: 6,
              fontSize: 11,
              color: B,
              fontFamily: 'monospace',
            }}
          >
            {an.toFixed(0)} €/an − {remb.toFixed(0)} € remboursés ={' '}
            <b>{tcDed.toFixed(2)} € déductibles</b>
          </div>
        )}
      </div>

      {/* Voiture */}
      <div
        style={{ marginTop: 14, paddingTop: 12, borderTop: '1px dashed ' + BD }}
      >
        <Tog
          label="🚗 Voiture — barème kilométrique"
          value={emp.vOn}
          onChange={function (v) {
            onChange('vOn', v);
          }}
          sub="Couvre : carburant, assurance, entretien, amortissement"
        />
        {emp.vOn && (
          <div>
            <Info color={P}>
              Barème officiel DGFIP 2024. Véhicule électrique ou hybride
              rechargeable : majoration de 20%. Distance max habituelle : 40 km
              aller (au-delà, justification requise).
            </Info>
            <Sel
              label="Puissance fiscale (carte grise, case P.6)"
              value={emp.cv}
              onChange={function (v) {
                onChange('cv', v);
              }}
              opts={Object.keys(BAREME_V).map(function (k) {
                return { v: k, l: k };
              })}
            />
            <div style={{ marginTop: 12 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: MU,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: 8,
                }}
              >
                Carburant / motorisation
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {FUELS.map(function (f) {
                  var on = emp.fuel === f.v;
                  return (
                    <span
                      key={f.v}
                      onClick={function () {
                        onChange('fuel', f.v);
                      }}
                      style={{
                        padding: '6px 12px',
                        borderRadius: 20,
                        fontSize: 12,
                        cursor: 'pointer',
                        border: '1px solid ' + (on ? P : BD),
                        background: on ? P + '22' : 'transparent',
                        color: on ? P : MU,
                        fontWeight: on ? 700 : 400,
                      }}
                    >
                      {f.l}
                    </span>
                  );
                })}
              </div>
            </div>
            <div
              style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}
            >
              <Inp
                label="Distance aller (km)"
                value={emp.kmAller}
                onChange={function (v) {
                  onChange('kmAller', v);
                }}
                suffix="km"
                hint="Simple — A/R calculé auto"
              />
              <Inp
                label="Jours/an en voiture"
                value={emp.joursV}
                onChange={function (v) {
                  onChange('joursV', v);
                }}
                suffix="jours"
                hint={'Max conseillé : ' + joursPresent + ' j'}
              />
            </div>
            {emp.kmAller > 0 && emp.joursV > 0 && (
              <div
                style={{
                  marginTop: 6,
                  fontSize: 11,
                  color: P,
                  fontFamily: 'monospace',
                }}
              >
                {kmTot} km × barème {emp.cv}
                {boost > 1 ? ' × 1,20' : ''} = <b>{vMontant.toFixed(2)} €</b>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Transports doux */}
      <div
        style={{ marginTop: 14, paddingTop: 12, borderTop: '1px dashed ' + BD }}
      >
        <div
          style={{ fontSize: 12, fontWeight: 700, color: T, marginBottom: 8 }}
        >
          🚴 Vélo / Trottinette
        </div>
        <Info color={T}>
          Taux légal : 0,25 €/km (aller-retour). Valable pour vélo classique,
          VAE et trottinette personnelle — Loi LOM 2019.
        </Info>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}>
          <Inp
            label="Distance aller"
            value={emp.douxKm}
            onChange={function (v) {
              onChange('douxKm', v);
            }}
            suffix="km"
          />
          <Inp
            label="Jours/an"
            value={emp.douxJours}
            onChange={function (v) {
              onChange('douxJours', v);
            }}
            suffix="jours"
          />
        </div>
        {emp.douxKm > 0 && emp.douxJours > 0 && (
          <div
            style={{
              marginTop: 6,
              fontSize: 11,
              color: T,
              fontFamily: 'monospace',
            }}
          >
            {(emp.douxKm * 2 * emp.douxJours).toFixed(0)} km × 0,25 € ={' '}
            <b>{douxMontant.toFixed(2)} €</b>
          </div>
        )}
      </div>
    </div>
  );
}

function ExportBox({ r }) {
  var [copied, setCopied] = useState(false);
  var lines = [
    'REELO · Frais Reels 2024 · art. 83 CGI',
    'Déclaration impôts 2025',
    '========================================',
    '',
    'Salaire net imposable    : ' + r.salaire.toFixed(0) + ' €',
    'Jours travaillés         : ' + r.joursTotal + ' jours',
    'Forfait 10%              : ' + r.forfait.toFixed(0) + ' € (référence)',
    '',
    '--- DETAIL ---',
    '',
    'Transport net            : ' + r.transport.toFixed(2) + ' €',
    'Repas                    : ' + r.repas.toFixed(2) + ' €',
    'Télétravail              : ' + r.tele.toFixed(2) + ' €',
    'Formation & doc          : ' + r.form.toFixed(2) + ' €',
    'Autres                   : ' + r.autres.toFixed(2) + ' €',
    '',
    'TOTAL FRAIS RÉELS        : ' + r.total.toFixed(2) + ' €',
    '',
    r.gain > 0
      ? '✅ FRAIS RÉELS : +' + r.gain.toFixed(0) + '€ vs forfait'
      : '⚠️ GARDEZ LE FORFAIT 10% (' +
        Math.abs(r.gain).toFixed(0) +
        '€ de plus)',
    '',
    '--- COMMENT SAISIR ---',
    '',
    '1. impots.gouv.fr → Déclaration de revenus',
    '2. Étape 3 → Traitements et salaires',
    '3. Cochez « Frais réels » (décochez forfait)',
    '4. Montant à saisir : ' + r.total.toFixed(2) + ' €',
    '',
    '⚠️ Conservez tous vos justificatifs !',
    '',
    'Généré par Reelo · reelo.fr',
  ];
  var txt = lines.join('\n');
  return (
    <div style={{ marginTop: 12 }}>
      <div
        style={{
          background: '#090d14',
          border: '1px solid ' + BD,
          borderRadius: 10,
          padding: '12px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 10,
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 700, color: '#8a9ab0' }}>
            Prêt à coller sur impots.gouv.fr
          </span>
          <button
            onClick={function () {
              navigator.clipboard.writeText(txt).then(function () {
                setCopied(true);
                setTimeout(function () {
                  setCopied(false);
                }, 2500);
              });
            }}
            style={{
              padding: '7px 14px',
              borderRadius: 7,
              border: 'none',
              cursor: 'pointer',
              background: copied ? G + '22' : G,
              color: copied ? G : '#000',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {copied ? '✓ Copié !' : 'Copier'}
          </button>
        </div>
        <pre
          style={{
            fontSize: 11,
            color: '#3a6050',
            lineHeight: 1.6,
            margin: 0,
            whiteSpace: 'pre-wrap',
            maxHeight: 200,
            overflowY: 'auto',
            fontFamily: 'monospace',
          }}
        >
          {txt}
        </pre>
      </div>
    </div>
  );
}

// ════════════════════════ APP ════════════════════════
export default function App() {
  var [sec, setSec] = useState('jours');
  function o(id) {
    setSec(function (p) {
      return p === id ? null : id;
    });
  }

  var [salaire, setSalaire] = useState(36000);
  var [joursOuvres, setJoursOuvres] = useState(228);
  var [joursCP, setJoursCP] = useState(25);
  var [joursFeries, setJoursFeries] = useState(8);
  var [joursArret, setJoursArret] = useState(0);
  var [teleParSem, setTeleParSem] = useState(0);

  var [emps, setEmps] = useState([mkEmp(1)]);
  function addEmp() {
    setEmps(function (p) {
      return p.concat([mkEmp(Date.now())]);
    });
  }
  function delEmp(id) {
    setEmps(function (p) {
      return p.filter(function (e) {
        return e.id !== id;
      });
    });
  }
  function updEmp(id, k, v) {
    setEmps(function (p) {
      return p.map(function (e) {
        return e.id === id ? Object.assign({}, e, { [k]: v }) : e;
      });
    });
  }

  var [repasOn, setRepasOn] = useState(false);
  var [repasType, setRepasType] = useState('normal');
  var [repasCout, setRepasCout] = useState(0);
  var [repasJours, setRepasJours] = useState(0);
  var [repasAvant, setRepasAvant] = useState(0);

  var [teleOn, setTeleOn] = useState(false);
  var [teleMeth, setTeleMeth] = useState('forfait');
  var [teleSurf, setTeleSurf] = useState(0);
  var [teleSurfTot, setTeleSurfTot] = useState(0);
  var [teleLoy, setTeleLoy] = useState(0);
  var [teleCharg, setTeleCharg] = useState(0);

  var [formOn, setFormOn] = useState(false);
  var [formCout, setFormCout] = useState(0);
  var [docCout, setDocCout] = useState(0);

  var [autres, setAutres] = useState(0);
  var [showExp, setShowExp] = useState(false);

  var calc = useMemo(
    function () {
      var joursTele = Math.round(teleParSem * 52);
      var joursTotal = Math.max(
        0,
        joursOuvres - joursCP - joursFeries - joursArret
      );
      var joursPresent = Math.max(0, joursTotal - joursTele);

      var totalTC = 0,
        totalV = 0,
        totalDoux = 0;
      emps.forEach(function (e) {
        var an = toAn(e.tcMontant, e.tcUnit);
        var remb =
          e.tcTauxType === 'pct'
            ? an * (e.tcTaux / 100)
            : toAn(e.tcTaux, e.tcUnit);
        totalTC += Math.max(0, an - remb);
        if (e.vOn) {
          var km = e.kmAller * 2 * e.joursV;
          var boost = e.fuel === 'elec' || e.fuel === 'elec_r' ? 1.2 : 1;
          totalV += Math.max(0, barem(km, BAREME_V[e.cv]) * boost);
        }
        totalDoux += e.douxKm * 2 * e.douxJours * 0.25;
      });
      var transport = totalTC + totalV + totalDoux;

      var repas = 0;
      if (repasOn) {
        repas = Math.max(0, repasCout - REPAS_DOM - repasAvant) * repasJours;
      }

      var tele = 0;
      if (teleOn) {
        if (teleMeth === 'forfait') {
          tele = Math.min(joursTele * 2.5, 580);
        } else {
          var ratio = teleSurfTot > 0 ? teleSurf / teleSurfTot : 0;
          tele = (teleLoy + teleCharg) * 12 * ratio;
        }
      }

      var form = formOn ? formCout + docCout : 0;
      var total = transport + repas + tele + form + autres;
      var forfait = Math.min(Math.max(salaire * 0.1, F10_MIN), F10_MAX);

      return {
        joursTotal: joursTotal,
        joursPresent: joursPresent,
        joursTele: joursTele,
        totalTC: totalTC,
        totalV: totalV,
        totalDoux: totalDoux,
        transport: transport,
        repas: repas,
        tele: tele,
        form: form,
        autres: autres,
        total: total,
        forfait: forfait,
        gain: total - forfait,
        salaire: salaire,
      };
    },
    [
      salaire,
      joursOuvres,
      joursCP,
      joursFeries,
      joursArret,
      teleParSem,
      emps,
      repasOn,
      repasCout,
      repasJours,
      repasAvant,
      teleOn,
      teleMeth,
      teleSurf,
      teleSurfTot,
      teleLoy,
      teleCharg,
      formOn,
      formCout,
      docCout,
      autres,
    ]
  );

  var joursPresent = calc.joursPresent;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: BG,
        color: '#dde4f0',
        fontFamily: 'system-ui,-apple-system,sans-serif',
      }}
    >
      {/* NAV */}
      <div
        style={{
          background: '#0f1520',
          borderBottom: '1px solid ' + BD,
          padding: '0 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 52,
          position: 'sticky',
          top: 0,
          zIndex: 99,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Logo />
          <div>
            <div
              style={{
                fontWeight: 800,
                fontSize: 18,
                letterSpacing: '-0.03em',
                lineHeight: 1,
              }}
            >
              Ree<span style={{ color: G }}>lo</span>
            </div>
            <div
              style={{
                fontSize: 9,
                color: DIM,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Frais réels · 2025
            </div>
          </div>
        </div>
        <span
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: G,
            background: '#22c55e15',
            border: '1px solid #22c55e30',
            padding: '3px 10px',
            borderRadius: 20,
          }}
        >
          Bêta gratuite
        </span>
      </div>

      {/* HERO */}
      <div
        style={{
          background: 'linear-gradient(160deg,#0d1a0d,#0b0f18 70%)',
          borderBottom: '1px solid ' + BD,
          padding: '18px 16px 16px',
        }}
      >
        <h1
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: '#fff',
            margin: '0 0 6px',
            lineHeight: 1.2,
          }}
        >
          Récupérez ce qui
          <br />
          <span style={{ color: G }}>vous appartient.</span>
        </h1>
        <p style={{ fontSize: 12, color: '#3a6040', margin: 0 }}>
          Barèmes DGFIP 2024 · Tous postes · Export impots.gouv.fr
        </p>
      </div>

      {/* RÉSUMÉ MOBILE (toujours visible) */}
      <div
        style={{
          background: '#0f1a0f',
          borderBottom: '1px solid #1a3020',
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div
            style={{
              fontSize: 10,
              color: DIM,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            Total frais réels
          </div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: G,
              fontFamily: 'monospace',
              lineHeight: 1.1,
            }}
          >
            {calc.total.toFixed(0)} €
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 10, color: DIM, marginBottom: 2 }}>
            Forfait 10%
          </div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: A,
              fontFamily: 'monospace',
            }}
          >
            {calc.forfait.toFixed(0)} €
          </div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: calc.gain > 0 ? G : A,
              marginTop: 3,
            }}
          >
            {calc.gain > 0
              ? '✅ +' + calc.gain.toFixed(0) + '€ gagné'
              : '⚠️ Forfait préférable'}
          </div>
        </div>
      </div>

      {/* CONTENU */}
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '14px 12px' }}>
        {/* ALERTE DÉLAI */}
        <AlerteDelai />

        {/* SALAIRE */}
        <Sec
          icon="💰"
          title="Salaire net imposable"
          open={sec === 'sal'}
          onToggle={function () {
            o('sal');
          }}
          color={B}
        >
          <Inp
            label="Salaire net imposable annuel"
            value={salaire}
            onChange={setSalaire}
            suffix="€/an"
            hint="Case 1AJ de votre déclaration"
          />
        </Sec>

        {/* JOURS */}
        <Sec
          icon="📅"
          title="Jours travaillés"
          amount={calc.joursTotal}
          open={sec === 'jours'}
          onToggle={function () {
            o('jours');
          }}
          color={B}
        >
          <Info color={B}>
            228 jours = référence salarié classique 2025 (365 − 104 week-ends −
            25 CP − 8 fériés). 218 jours = cadres au forfait-jours. Ajustez
            selon votre situation réelle.
          </Info>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}>
            <Inp
              label="Jours ouvrés de l'année"
              value={joursOuvres}
              onChange={setJoursOuvres}
              suffix="j"
              hint="228 salarié / 218 cadre"
            />
            <Inp
              label="Congés payés (+ RTT)"
              value={joursCP}
              onChange={setJoursCP}
              suffix="j"
              hint="Légal : 25 jours CP"
            />
            <Inp
              label="Jours fériés en semaine"
              value={joursFeries}
              onChange={setJoursFeries}
              suffix="j"
              hint="~8 jours en 2025"
            />
            <Inp
              label="Arrêts / absences"
              value={joursArret}
              onChange={setJoursArret}
              suffix="j"
              hint="Maladie, congé parental…"
            />
          </div>
          <Inp
            label="Jours de télétravail par semaine"
            value={teleParSem}
            onChange={setTeleParSem}
            suffix="j/sem."
            hint="Calcul automatique × 52 semaines"
            note={
              '→ ' +
              calc.joursTele +
              ' j/an télétravail · ' +
              calc.joursPresent +
              ' j/an présentiel'
            }
          />
        </Sec>

        {/* TRANSPORT */}
        <Sec
          icon="🚉"
          title="Transports professionnels"
          amount={calc.transport}
          open={sec === 'trans'}
          onToggle={function () {
            o('trans');
          }}
          color={P}
        >
          <Info color={P}>
            Renseignez un bloc par employeur. Si vous avez changé d'employeur
            dans l'année, ou travaillé sur plusieurs sites, ajoutez autant de
            blocs que nécessaire.
          </Info>
          <div style={{ marginTop: 12 }}>
            {emps.map(function (e, i) {
              return (
                <EmpBloc
                  key={e.id}
                  emp={e}
                  index={i}
                  joursPresent={joursPresent}
                  onChange={function (k, v) {
                    updEmp(e.id, k, v);
                  }}
                  onDelete={function () {
                    delEmp(e.id);
                  }}
                />
              );
            })}
          </div>
          <button
            onClick={addEmp}
            style={{
              width: '100%',
              padding: '12px',
              background: P + '12',
              border: '1px dashed ' + P + '44',
              borderRadius: 8,
              color: P,
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            + Ajouter un employeur
          </button>
        </Sec>

        {/* REPAS */}
        <Sec
          icon="🍽️"
          title="Frais de repas"
          amount={repasOn ? calc.repas : 0}
          open={sec === 'repas'}
          onToggle={function () {
            o('repas');
          }}
          color={O}
        >
          <Tog label="Activer" value={repasOn} onChange={setRepasOn} />
          {repasOn && (
            <div>
              <Sel
                label="Votre situation"
                value={repasType}
                onChange={setRepasType}
                opts={[
                  { v: 'normal', l: "Pas d'avantage employeur" },
                  { v: 'ticket', l: 'Ticket-restaurant' },
                  { v: 'cantine', l: 'Cantine subventionnée' },
                  { v: 'panier', l: 'Panier repas (terrain, chantier…)' },
                ]}
              />
              <Info color={O}>
                {repasType === 'normal' &&
                  "Sans avantage : vous déduisez la différence entre le coût réel et 5,20 € (valeur d'un repas à domicile). Ex : repas à 10 € → 10 − 5,20 = 4,80 €/repas déductible."}
                {repasType === 'ticket' &&
                  'Ticket-restaurant : déduisez la part patronale du ticket. Ex : ticket 11 € / employeur 60% (6,60 €) / repas 12 € → 12 − 5,20 − 6,60 = 0,20 €/repas déductible.'}
                {repasType === 'cantine' &&
                  "Cantine : déduisez la subvention par repas. Si vous payez moins de 5,20 €, vous n'avez rien à déduire (vous êtes déjà avantagé par l'entreprise)."}
                {repasType === 'panier' &&
                  "Panier repas : l'indemnité versée par l'employeur réduit votre déductible. Ex : indemnité 8 € / repas 14 € → 14 − 5,20 − 8 = 0,80 €/repas."}
              </Info>
              <div
                style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}
              >
                <Inp
                  label="Coût/repas"
                  value={repasCout}
                  onChange={setRepasCout}
                  suffix="€"
                  hint="Ce que vous payez"
                />
                <Inp
                  label="Nb repas/an"
                  value={repasJours}
                  onChange={setRepasJours}
                  suffix="repas"
                  hint={'Max : ' + joursPresent + ' j'}
                />
                <Inp
                  label={
                    repasType === 'ticket'
                      ? 'Part patronale'
                      : repasType === 'panier'
                      ? 'Montant panier'
                      : 'Subvention/repas'
                  }
                  value={repasAvant}
                  onChange={setRepasAvant}
                  suffix="€"
                  hint="Avantage employeur"
                />
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 11,
                  color: O,
                  fontFamily: 'monospace',
                }}
              >
                {Math.max(0, repasCout - REPAS_DOM - repasAvant).toFixed(2)}{' '}
                €/repas × {repasJours} = <b>{calc.repas.toFixed(2)} €</b>
              </div>
            </div>
          )}
        </Sec>

        {/* TÉLÉTRAVAIL */}
        <Sec
          icon="🏠"
          title="Télétravail / Bureau à domicile"
          amount={teleOn ? calc.tele : 0}
          open={sec === 'tele'}
          onToggle={function () {
            o('tele');
          }}
          color={VI}
        >
          <Tog label="Activer" value={teleOn} onChange={setTeleOn} />
          {teleOn && (
            <div>
              <Info color={VI}>
                Jours de télétravail repris automatiquement :{' '}
                <b style={{ color: VI }}>{calc.joursTele} jours/an</b> (
                {teleParSem} j/semaine × 52). Modifiez dans la section "Jours
                travaillés".
              </Info>
              <Sel
                label="Méthode de calcul"
                value={teleMeth}
                onChange={setTeleMeth}
                opts={[
                  {
                    v: 'forfait',
                    l:
                      'Forfait : ' +
                      calc.joursTele +
                      ' j × 2,50 € = ' +
                      Math.min(calc.joursTele * 2.5, 580).toFixed(0) +
                      ' € (max 580 €)',
                  },
                  { v: 'reel', l: 'Frais réels (quote-part loyer + charges)' },
                ]}
              />
              {teleMeth === 'reel' && (
                <div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr',
                      gap: 8,
                    }}
                  >
                    <Inp
                      label="Surface bureau"
                      value={teleSurf}
                      onChange={setTeleSurf}
                      suffix="m²"
                    />
                    <Inp
                      label="Surface totale"
                      value={teleSurfTot}
                      onChange={setTeleSurfTot}
                      suffix="m²"
                    />
                    <Inp
                      label="Loyer mensuel"
                      value={teleLoy}
                      onChange={setTeleLoy}
                      suffix="€/mois"
                    />
                    <Inp
                      label="Charges mensuelles"
                      value={teleCharg}
                      onChange={setTeleCharg}
                      suffix="€/mois"
                      hint="Élec, internet, chauffage…"
                    />
                  </div>
                  {teleSurfTot > 0 && (
                    <div
                      style={{
                        marginTop: 6,
                        fontSize: 11,
                        color: VI,
                        fontFamily: 'monospace',
                      }}
                    >
                      Quote-part {((teleSurf / teleSurfTot) * 100).toFixed(1)}%
                      → <b>{calc.tele.toFixed(2)} €/an</b>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </Sec>

        {/* FORMATION */}
        <Sec
          icon="📚"
          title="Formation & documentation"
          amount={formOn ? calc.form : 0}
          open={sec === 'form'}
          onToggle={function () {
            o('form');
          }}
          color={A}
        >
          <Tog label="Activer" value={formOn} onChange={setFormOn} />
          {formOn && (
            <div>
              <div
                style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 8 }}
              >
                <Inp
                  label="Frais de formation"
                  value={formCout}
                  onChange={setFormCout}
                  suffix="€/an"
                  hint="Non remboursés"
                />
                <Inp
                  label="Documentation pro"
                  value={docCout}
                  onChange={setDocCout}
                  suffix="€/an"
                  hint="Livres, revues…"
                />
              </div>
              <Info color={A}>
                Cotisations syndicales : déclarez-les en crédit d'impôt (case
                7AC = 66% du montant) — généralement plus avantageux.
              </Info>
            </div>
          )}
        </Sec>

        {/* AUTRES */}
        <Sec
          icon="📎"
          title="Autres frais professionnels"
          amount={autres > 0 ? autres : 0}
          open={sec === 'autres'}
          onToggle={function () {
            o('autres');
          }}
          color="#94a3b8"
        >
          <Inp
            label="Montant total"
            value={autres}
            onChange={setAutres}
            suffix="€/an"
            hint="Matériel pro, vêtements imposés, double résidence…"
          />
          <Info color="#94a3b8">
            Exemples : EPI / uniforme imposé · Outillage ≤ 500 € (déduction
            immédiate) · Double résidence professionnelle · Frais de
            déménagement suite à mutation.
          </Info>
        </Sec>

        {/* RÉCAPITULATIF COMPLET */}
        <div
          style={{
            background: CARD,
            border: '1px solid ' + BD,
            borderRadius: 12,
            marginTop: 6,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '14px 16px',
              background: '#0d1520',
              borderBottom: '1px solid ' + BD,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: DIM,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 4,
              }}
            >
              Récapitulatif complet
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
              }}
            >
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 800,
                  color: G,
                  fontFamily: 'monospace',
                }}
              >
                {calc.total.toFixed(0)} €
              </div>
              <div style={{ fontSize: 11, color: DIM }}>
                {calc.joursTotal} j · {calc.joursPresent} présent ·{' '}
                {calc.joursTele} télétravail
              </div>
            </div>
          </div>

          <div style={{ padding: '12px 16px' }}>
            {[
              ['🚇 Transports en commun', calc.totalTC, B],
              ['🚗 Voiture (barème km)', calc.totalV, P],
              ['🚴 Transports doux', calc.totalDoux, T],
              ['🍽️ Repas', calc.repas, O],
              ['🏠 Télétravail', calc.tele, VI],
              ['📚 Formation & doc', calc.form, A],
              ['📎 Autres', calc.autres, '#94a3b8'],
            ].map(function (row, i) {
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '7px 0',
                    borderBottom: '1px solid ' + BD + '22',
                    opacity: row[1] === 0 ? 0.3 : 1,
                  }}
                >
                  <span style={{ fontSize: 13, color: MU }}>{row[0]}</span>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: row[2],
                      fontFamily: 'monospace',
                    }}
                  >
                    {row[1].toFixed(0)} €
                  </span>
                </div>
              );
            })}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px 0',
                borderTop: '2px solid ' + BD,
                marginTop: 4,
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 700, color: '#c0d4e8' }}>
                Transport net
              </span>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: B,
                  fontFamily: 'monospace',
                }}
              >
                {calc.transport.toFixed(0)} €
              </span>
            </div>
          </div>

          {/* Comparaison */}
          <div style={{ padding: '12px 16px', borderTop: '1px solid ' + BD }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: 8,
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  background: '#090d14',
                  borderRadius: 8,
                  padding: '10px 12px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 10, color: DIM, marginBottom: 4 }}>
                  Frais réels Reelo
                </div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: G,
                    fontFamily: 'monospace',
                  }}
                >
                  {calc.total.toFixed(0)} €
                </div>
              </div>
              <div
                style={{
                  background: '#090d14',
                  borderRadius: 8,
                  padding: '10px 12px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 10, color: DIM, marginBottom: 4 }}>
                  Forfait 10%
                </div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: A,
                    fontFamily: 'monospace',
                  }}
                >
                  {calc.forfait.toFixed(0)} €
                </div>
              </div>
            </div>
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 10,
                background: calc.gain > 0 ? '#22c55e12' : '#fbbf2412',
                border: '1px solid ' + (calc.gain > 0 ? G + '30' : A + '30'),
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: calc.gain > 0 ? G : A,
                }}
              >
                {calc.gain > 0
                  ? '✅ Les frais réels vous font économiser +' +
                    calc.gain.toFixed(0) +
                    ' €'
                  : '⚠️ Le forfait 10% est plus avantageux'}
              </div>
              <div style={{ fontSize: 12, color: MU, marginTop: 4 }}>
                {calc.gain > 0
                  ? 'Optez pour les frais réels dans votre déclaration.'
                  : 'Vos frais réels sont inférieurs au forfait de ' +
                    Math.abs(calc.gain).toFixed(0) +
                    ' €.'}
              </div>
            </div>
          </div>

          {/* Export */}
          <div style={{ padding: '12px 16px', borderTop: '1px solid ' + BD }}>
            <button
              onClick={function () {
                setShowExp(function (p) {
                  return !p;
                });
              }}
              style={{
                width: '100%',
                padding: '13px',
                borderRadius: 10,
                border: 'none',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: 14,
                background: showExp ? G + '18' : G,
                color: showExp ? G : '#000',
              }}
            >
              {showExp
                ? "▲ Masquer l'export"
                : '📄 Exporter pour impots.gouv.fr'}
            </button>
            {showExp && <ExportBox r={calc} />}
          </div>

          <div
            style={{
              padding: '10px 16px',
              borderTop: '1px solid ' + BD,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Logo />
            <span style={{ fontSize: 10, color: DIM }}>
              Reelo · DGFIP 2024 · À titre indicatif · Conservez vos
              justificatifs
            </span>
          </div>
        </div>
      </div>
      <style>
        {
          '* { box-sizing:border-box } input[type=number]::-webkit-inner-spin-button { opacity:.25 } select option { background:#090d14 }'
        }
      </style>
    </div>
  );
}
