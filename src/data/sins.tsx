import type { JSX } from 'react'

export type Sin = {
  numeral: string
  name: string
  object: string
  icon: () => JSX.Element
  quote: string
  original: string
  source: string
  status: 'demo' | 'locked'
  download?: string
}

// Archive de la démo, publiée en « Release » sur ce dépôt.
// `latest/download/` suit toujours la dernière release : le nom du fichier (SevenSinsDemo.zip)
// doit rester identique d'une version à l'autre pour que ce lien reste valable.
export const DEMO_DOWNLOAD_URL =
  'https://github.com/Mammspaghetti/SevenSinsSite/releases/latest/download/SevenSinsDemo.zip'

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export const SINS: Sin[] = [
  {
    numeral: '0',
    name: 'Les Limbes',
    object: 'Préambule',
    status: 'demo',
    download: DEMO_DOWNLOAD_URL,
    icon: () => (
      <svg viewBox="0 0 100 100" {...stroke}>
        <path d="M22 90 V44 C22 22 36 10 50 10 C64 10 78 22 78 44 V90" />
        <path d="M32 90 V46 C32 30 41 20 50 20 C59 20 68 30 68 46 V90" strokeWidth="1.5" />
        <path d="M12 90 H88" />
        <circle cx="50" cy="58" r="5" />
        <path d="M50 63 V76" />
      </svg>
    ),
    quote: 'Abandonnez toute espérance, vous qui entrez.',
    original: "Lasciate ogne speranza, voi ch'intrate",
    source: 'Enfer, III',
  },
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
    status: 'locked',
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
    status: 'locked',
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
    status: 'locked',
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
    status: 'locked',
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
    status: 'locked',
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
    status: 'locked',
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
    status: 'locked',
  },
]
