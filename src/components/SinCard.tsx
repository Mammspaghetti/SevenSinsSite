import { useState } from 'react'
import type { Sin } from '../data/sins'
import './SinCard.css'

export function SinCard({ sin }: { sin: Sin }) {
  const [flipped, setFlipped] = useState(false)
  const Icon = sin.icon

  return (
    <div className={`card card-${sin.status}${flipped ? ' is-flipped' : ''}`}>
      <button
        type="button"
        className="card-flip"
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
            <span className="card-status">
              {sin.status === 'demo' ? 'Version démo' : 'Chapitre à venir'}
            </span>
          </span>
          <span className="card-face card-back">
            <span className="card-quote">« {sin.quote} »</span>
            <span className="card-original">{sin.original}</span>
            <span className="card-source">Dante, {sin.source}</span>
          </span>
        </span>
      </button>

      {/* Lien frère du bouton (un lien ne peut pas être imbriqué dans un bouton) */}
      {sin.download && (
        <a className="card-download" href={sin.download} download tabIndex={flipped ? -1 : 0}>
          Télécharger
        </a>
      )}
    </div>
  )
}
