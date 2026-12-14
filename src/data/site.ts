export const siteConfig = {
  name: 'Porthole',
  siteUrl: 'https://porthole.app',
  version: 'v0.1.0',
  releaseDate: 'December 2026',
  macosRequirement: 'macOS 14+',
  appSize: '4.3 MB',
  githubUrl: 'https://github.com/thekeldeo/dev-bar',
  dmgUrl: 'https://github.com/thekeldeo/dev-bar/releases/latest/download/Porthole.dmg',
  issuesUrl: 'https://github.com/thekeldeo/dev-bar/issues',
  releasesUrl: 'https://github.com/thekeldeo/dev-bar/releases',
  defaultTitle: 'Porthole — End “port already in use” and terminal tab chaos on macOS.',
  defaultDescription:
    'Free, native macOS menu bar app and live log console. Fix port conflicts from scattered terminals and AI agents, spot forgotten ports eating RAM and CPU, start multi-service projects in one click, and inspect logs with built-in JSON & SQL formatting.',
  ogImage: '/images/og-card.png',
} as const;
