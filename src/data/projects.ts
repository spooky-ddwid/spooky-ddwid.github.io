import type { Project } from '../types/project'

export const projects: Project[] = [
  {
    id: 'evosal',
    title: 'EvoSal - B2B E-commerce & Brand Landing Page',
    description:
      'Nowoczesna strona wizerunkowa i system dystrybucji dla marki tabletek solnych. Optymalizacja pod kątem klientów biznesowych i logistyki hurtowej.',
    links: [
      {
        label: 'Odwiedź stronę',
        href: 'https://www.evosal.pl/',
        external: true,
      },
    ],
  },
  {
    id: 'github-academic',
    title: 'Academic & Software Architecture Repositories',
    description:
      'Centralne repozytorium zawierające projekty akademickie, w tym zaawansowane modelowanie systemów, diagramy klas oraz implementacje wzorców projektowych.',
    links: [
      {
        label: 'Zobacz profil GitHub',
        href: 'https://github.com/s33682',
        external: true,
      },
    ],
  },
  {
    id: 'moneylends',
    title: 'MoneyLends - FinTech App with AI Integration',
    description:
      'Prywatna aplikacja finansowa wspomagana sztuczną inteligencją, służąca do zarządzania rozliczeniami i optymalizacji przepływów finansowych.',
    links: [
      {
        label: 'Odwiedź stronę',
        href: 'https://moneylends.vercel.app/',
        external: true,
      },
      {
        label: 'GitHub Repozytorium',
        href: 'https://github.com/spooky-ddwid/MoneyLends',
        external: true,
      },
    ],
  },
  {
    id: 'youtube-timestamp',
    title: 'YouTube Comments Timestamp Rework',
    description:
      'Autorska wtyczka optymalizująca nawigację po materiałach wideo poprzez dynamiczne renderowanie i strukturyzację komentarzy zawierających znaczniki czasu.',
    links: [
      {
        label: 'GitHub Repozytorium',
        href: 'https://github.com/spooky-ddwid/Youtube-Timestamps-Rework',
        external: true,
      },
    ],
  },
  {
    id: 'ai-research',
    title: 'Autonomous Agent Training & Edge AI Systems',
    description:
      'Dwa niezależne projekty badawcze oparte na sztucznej inteligencji: (1) Trenowanie modeli RL (Reinforcement Learning) do automatycznego przechodzenia gier mobilnych na podstawie symulacji ludzkich zachowań. (2) Inteligentny system wideorejestracji i analizy ruchu w czasie rzeczywistym. Wykorzystuje zaawansowane modele YOLO do precyzyjnej detekcji obiektów/pojazdów specjalnych oraz sieć LPRnet do automatycznego rozpoznawania i odczytu tablic rejestracyjnych na urządzeniach typu Edge.',
  },
]
