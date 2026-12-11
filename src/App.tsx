import { useState } from 'react'
import { SinCard } from './components/SinCard'
import { SINS } from './data/sins'
import { useStats } from './hooks/useStats'
import './App.css'

type Page = 'home' | 'note'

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

// Braises montantes en fond : positions déterministes (pas de Math.random au rendu)
const EMBERS = Array.from({ length: 45 }, (_, i) => ({
  left: (i * 47) % 100,
  size: 2 + ((i * 5) % 5),
  duration: 7 + ((i * 7) % 11),
  delay: -((i * 3) % 14),
  drift: ((i * 13) % 80) - 40,
}))

// Langues de feu en bas de page : positions déterministes
const FLAMES = Array.from({ length: 16 }, (_, i) => ({
  left: i * 6.6 - 4,
  width: 14 + ((i * 7) % 12),
  height: 9 + ((i * 11) % 9),
  duration: 0.7 + ((i * 5) % 9) / 10,
  delay: -((i * 3) % 7) / 3,
}))

function Embers() {
  return (
    <div className="infernal" aria-hidden="true">
      <div className="infernal-glow" />
      <div className="infernal-fire">
        {FLAMES.map((f, i) => (
          <span
            key={i}
            className="flame"
            style={{
              left: `${f.left}%`,
              width: `${f.width}%`,
              height: `${f.height}svh`,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
            }}
          />
        ))}
      </div>
      {EMBERS.map((e, i) => (
        <span
          key={i}
          className="ember"
          style={{
            left: `${e.left}%`,
            width: e.size,
            height: e.size,
            animationDuration: `${e.duration}s`,
            animationDelay: `${e.delay}s`,
            ['--drift' as string]: `${e.drift}px`,
          }}
        />
      ))}
    </div>
  )
}

function Counters() {
  const { visits, downloads, loading } = useStats()
  const show = (n: number | null) =>
    n === null ? (loading ? '…' : '—') : n.toLocaleString('fr-FR')

  return (
    <ul className="counters" aria-label="Statistiques">
      <li>
        <strong>{show(visits)}</strong>
        <span>canards ont visité cette page</span>
      </li>
      <li>
        <strong>{show(downloads)}</strong>
        <span>canards ont téléchargé le jeu</span>
      </li>
    </ul>
  )
}

function Home() {
  return (
    <main className="page page-home">
      <p className="eyebrow">Jeu d'horreur 2D</p>
      <h1>Seven Sins</h1>
      <img className="home-logo" src={`${import.meta.env.BASE_URL}logo.svg`} alt="" />
      <p className="tagline">
        Sept péchés. Sept pièces d'un même cauchemar. Chaque faute laisse une trace, et rien ne
        s'oublie dans le noir.
      </p>

      {/* Jeu complet : grisé tant qu'il n'est pas disponible. La démo se télécharge depuis la carte Préambule. */}
      <a
        className="download"
        href="#"
        aria-disabled="true"
        onClick={(e) => e.preventDefault()}
      >
        Télécharger
        <small>Jeu complet · bientôt</small>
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

      <Counters />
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
      <Embers />
      <Crown />
      <Coin />
      <Flame />

      <nav className="nav">
        <span className="nav-brand">
          <img className="nav-logo" src={`${import.meta.env.BASE_URL}logo.svg`} alt="" />
          Seven Sins
        </span>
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
