import { useState, type JSX } from 'react'
import './App.css'

type Page = 'home' | 'note'

type Sin = {
  numeral: string
  name: string
  object: string
  icon: () => JSX.Element
  quote: string
  original: string
  source: string
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

const SINS: Sin[] = [
  {
    numeral: 'I',
    name: 'Orgueil',
    object: 'La couronne',
    icon: () => (
      <svg viewBox="0 0 100 100" {...stroke}>
        <path d="M14 72 L8 32 L32 50 L50 22 L68 50 L92 32 L86 72 Z" />
        <path d="M14 82 H86" />
      </svg>
    ),
    quote: 'Ô vaine gloire des forces humaines !',
    original: "Oh vana gloria de l'umane posse!",
    source: 'Purgatoire, XI',
  },
  {
    numeral: 'II',
    name: 'Avarice',
    object: 'La pièce',
    icon: () => (
      <svg viewBox="0 0 100 100" {...stroke}>
        <circle cx="50" cy="50" r="38" />
        <circle cx="50" cy="50" r="28" strokeWidth="1.5" />
        <path d="M58 36 C50 30 38 34 40 43 C42 52 60 50 60 60 C60 69 48 72 40 66 M50 26 V74" />
      </svg>
    ),
    quote: 'Sois maudite, antique louve, toi qui as plus de proie que toutes les autres bêtes !',
    original: "Maledetta sie tu, antica lupa, che più che tutte l'altre bestie hai preda",
    source: 'Purgatoire, XX',
  },
  {
    numeral: 'III',
    name: 'Luxure',
    object: 'La rose',
    icon: () => (
      <svg viewBox="0 0 100 100" {...stroke}>
        <path d="M50 14 C34 14 28 30 36 40 C28 48 34 62 50 62 C66 62 72 48 64 40 C72 30 66 14 50 14 Z" />
        <path d="M42 30 C46 24 56 26 56 34 C56 40 46 42 44 36" />
        <path d="M50 62 V90 M50 78 C40 76 34 70 34 70 M50 72 C60 70 66 64 66 64" />
      </svg>
    ),
    quote: "Amour, qui n'épargne à nul être aimé d'aimer en retour.",
    original: "Amor, ch'a nullo amato amar perdona",
    source: 'Enfer, V',
  },
  {
    numeral: 'IV',
    name: 'Envie',
    object: "L'œil",
    icon: () => (
      <svg viewBox="0 0 100 100" {...stroke}>
        <path d="M6 50 C22 24 78 24 94 50 C78 76 22 76 6 50 Z" />
        <circle cx="50" cy="50" r="12" />
        <circle cx="50" cy="50" r="3" fill="currentColor" />
      </svg>
    ),
    quote:
      "Mon sang fut si brûlé d'envie que, si j'avais vu un homme se réjouir, tu m'aurais vu couvert de lividité.",
    original: "Fu il sangue mio d'invidia sì riarso, che se veduto avesse uom farsi lieto, visto m'avresti di livore sparso",
    source: 'Purgatoire, XIV',
  },
  {
    numeral: 'V',
    name: 'Gourmandise',
    object: 'Le calice',
    icon: () => (
      <svg viewBox="0 0 100 100" {...stroke}>
        <path d="M24 16 H76 C76 46 66 58 50 58 C34 58 24 46 24 16 Z" />
        <path d="M50 58 V84 M32 86 H68" />
        <path d="M27 30 H73" strokeWidth="1.5" />
      </svg>
    ),
    quote:
      "Vous, citoyens, m'appeliez Ciacco : pour la funeste faute de gloutonnerie, comme tu vois, je m'abats sous la pluie.",
    original: 'per la dannosa colpa de la gola, come tu vedi, a la pioggia mi fiacco',
    source: 'Enfer, VI',
  },
  {
    numeral: 'VI',
    name: 'Colère',
    object: 'La flamme',
    icon: () => (
      <svg viewBox="0 0 100 100" {...stroke}>
        <path d="M50 8 C54 30 78 40 78 64 C78 82 66 92 50 92 C34 92 22 82 22 64 C22 52 30 46 34 36 C38 44 42 46 46 46 C44 32 46 20 50 8 Z" />
        <path d="M50 92 C42 92 38 84 40 76 C46 78 50 72 50 66 C58 72 60 84 50 92 Z" strokeWidth="2" />
      </svg>
    ),
    quote: 'Des gens boueux dans ce marais, tout nus, au visage outragé.',
    original: 'vidi genti fangose in quel pantano, ignude tutte, con sembiante offeso',
    source: 'Enfer, VII',
  },
  {
    numeral: 'VII',
    name: 'Paresse',
    object: 'Le sablier',
    icon: () => (
      <svg viewBox="0 0 100 100" {...stroke}>
        <path d="M24 10 H76 M24 90 H76" />
        <path d="M30 10 C30 40 46 44 50 50 C54 56 70 60 70 90 M70 10 C70 40 54 44 50 50 C46 56 30 60 30 90" />
        <path d="M40 82 H60" strokeWidth="2" />
      </svg>
    ),
    quote: "Nous fûmes tristes dans l'air doux que le soleil réjouit, portant en nous une fumée d'acédie.",
    original: "Tristi fummo ne l'aere dolce che dal sol s'allegra, portando dentro accidioso fummo",
    source: 'Enfer, VII',
  },
]

function SinCard({ sin }: { sin: Sin }) {
  const [flipped, setFlipped] = useState(false)
  const Icon = sin.icon

  return (
    <button
      type="button"
      className={`card${flipped ? ' is-flipped' : ''}`}
      aria-pressed={flipped}
      aria-label={`${sin.name} — retourner la carte`}
      onClick={() => setFlipped((f) => !f)}
    >
      <span className="card-inner">
        <span className="card-face card-front">
          <span className="card-numeral">{sin.numeral}</span>
          <span className="card-icon">
            <Icon />
          </span>
          <span className="card-name">{sin.name}</span>
          <span className="card-object">{sin.object}</span>
        </span>
        <span className="card-face card-back">
          <span className="card-quote">« {sin.quote} »</span>
          <span className="card-original">{sin.original}</span>
          <span className="card-source">Dante, {sin.source}</span>
        </span>
      </span>
    </button>
  )
}

// Objets liés aux péchés : couronne (orgueil), pièce (avarice), flamme (colère)
function Crown() {
  return (
    <svg className="relic relic-crown" viewBox="0 0 100 70" fill="currentColor" aria-hidden="true">
      <path d="M8 58 L2 18 L26 36 L50 6 L74 36 L98 18 L92 58 Z" />
      <circle cx="2" cy="16" r="4" />
      <circle cx="50" cy="4" r="4" />
      <circle cx="98" cy="16" r="4" />
      <rect x="8" y="62" width="84" height="6" />
    </svg>
  )
}

function Coin() {
  return (
    <svg className="relic relic-coin" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" strokeWidth="2" />
      <path
        d="M58 34 C50 28 38 32 40 41 C42 50 60 48 60 58 C60 67 48 70 40 64 M50 24 V76"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function Flame() {
  return (
    <svg className="relic relic-flame" viewBox="0 0 60 90" fill="currentColor" aria-hidden="true">
      <path d="M30 2 C34 22 56 34 56 58 C56 76 44 88 30 88 C16 88 4 76 4 58 C4 46 12 38 16 28 C20 36 22 38 26 38 C24 24 26 12 30 2 Z" />
    </svg>
  )
}

function Home() {
  return (
    <main className="page page-home">
      <p className="eyebrow">Jeu d'horreur 2D</p>
      <h1>Seven Sins</h1>
      <p className="tagline">
        Sept péchés. Sept pièces d'un même cauchemar. Chaque faute laisse une trace, et rien ne
        s'oublie dans le noir.
      </p>

      {/* TODO: remplacer par le vrai lien quand une build sera disponible */}
      <a
        className="download"
        href="#"
        aria-disabled="true"
        onClick={(e) => e.preventDefault()}
      >
        Télécharger
        <small>En cours de développement</small>
      </a>

      <section className="sins-section" aria-labelledby="sins-title">
        <h2 id="sins-title">Les sept péchés</h2>
        <p className="hint">Touche une carte pour la retourner.</p>
        <div className="cards">
          {SINS.map((sin) => (
            <SinCard key={sin.name} sin={sin} />
          ))}
        </div>
      </section>
    </main>
  )
}

function Note() {
  return (
    <main className="page note">
      <p className="eyebrow">Seven Sins</p>
      <h2>Note de l'éditeur</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
        ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
        ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
      <p>
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
        nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
        deserunt mollit anim id est laborum.
      </p>
      <p>
        Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et
        commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.
      </p>
      <p className="signature">— L'éditeur</p>
    </main>
  )
}

function App() {
  const [page, setPage] = useState<Page>('home')

  const links: { id: Page; label: string }[] = [
    { id: 'home', label: 'Accueil' },
    { id: 'note', label: "Note de l'éditeur" },
  ]

  return (
    <div className="app">
      <Crown />
      <Coin />
      <Flame />

      <nav className="nav">
        <span className="nav-brand">Seven Sins</span>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                aria-current={page === l.id ? 'page' : undefined}
                onClick={() => setPage(l.id)}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {page === 'home' ? <Home /> : <Note />}
    </div>
  )
}

export default App
