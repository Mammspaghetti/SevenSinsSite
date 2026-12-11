import { useEffect, useState } from 'react'

// Compteur de visites : service gratuit sans compte (abacus). `hit` incrémente, `get` lit seulement.
const VISITS_URL = 'https://abacus.jasoncameron.dev'
const VISITS_KEY = 'sevensins-mammspaghetti/visits'

// Téléchargements : somme des `download_count` des fichiers de toutes les releases du dépôt (API GitHub publique).
const RELEASES_URL = 'https://api.github.com/repos/Mammspaghetti/SevenSinsSite/releases'

// Une seule visite comptée par session de navigateur (pas à chaque rechargement ni changement de page).
const SESSION_FLAG = 'sevensins-visit-counted'

async function fetchVisits(): Promise<number | null> {
  let counted = false
  try {
    counted = sessionStorage.getItem(SESSION_FLAG) === '1'
  } catch {
    // stockage indisponible : on se contente de lire
    counted = true
  }
  const res = await fetch(`${VISITS_URL}/${counted ? 'get' : 'hit'}/${VISITS_KEY}`)
  if (!res.ok) return null
  const data: { value?: number } = await res.json()
  if (!counted) {
    try {
      sessionStorage.setItem(SESSION_FLAG, '1')
    } catch {
      // ignoré
    }
  }
  return typeof data.value === 'number' ? data.value : null
}

async function fetchDownloads(): Promise<number | null> {
  const res = await fetch(RELEASES_URL)
  if (!res.ok) return null
  const releases: { assets: { download_count: number }[] }[] = await res.json()
  return releases.reduce(
    (total, r) => total + r.assets.reduce((sum, a) => sum + a.download_count, 0),
    0,
  )
}

export type Stats = { visits: number | null; downloads: number | null }

// null = inconnu (chargement ou service indisponible) : l'affichage montre alors « … » ou « — ».
export function useStats(): Stats & { loading: boolean } {
  const [stats, setStats] = useState<Stats>({ visits: null, downloads: null })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    Promise.all([fetchVisits().catch(() => null), fetchDownloads().catch(() => null)]).then(
      ([visits, downloads]) => {
        if (cancelled) return
        setStats({ visits, downloads })
        setLoading(false)
      },
    )
    return () => {
      cancelled = true
    }
  }, [])

  return { ...stats, loading }
}
