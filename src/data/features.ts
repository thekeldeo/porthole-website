export interface FeatureTab {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  guideHref?: string;
  guideLabel?: string;
  image?: string;
  imageAlt: string;
}

export const featureTabs: FeatureTab[] = [
  {
    id: 'ports-worktrees',
    title: 'Ports & worktrees',
    subtitle: 'See every Mac port, resolve collisions, and spot forgotten processes.',
    badge: 'MENU BAR POPOVER',
    description:
      'Started a dev server or database in another terminal—or had an AI agent spin one up in the background—and hit “port already in use”? See every listening port on your Mac across Dev, DB, AI, Docker, and Other tabs, resolved to its runner, repo, and Git worktree with live RAM/CPU so you can jump to it or stop it in one click.',
    highlights: [
      'Instantly see what owns a blocked port across terminals, worktrees, and AI agent sessions',
      'Spot every open port on your Mac so forgotten processes never linger in the background',
      'Open in Editor, Terminal, or Finder; stop or restart from the menu bar',
    ],
    guideHref: '/guides/find-process-on-port-mac/',
    guideLabel: 'Guide: Find & manage localhost ports on macOS',
    image: '/images/shot-menubar-worktrees.png',
    imageAlt: 'Devsport menu bar popover showing active ports grouped by Git worktree',
  },
  {
    id: 'databases-tab',
    title: 'Databases tab',
    subtitle: 'Local and Docker databases auto-detected in one dedicated view.',
    badge: 'AUTO DB RECOGNITION',
    description:
      'Devsport automatically recognizes 25+ database engines—PostgreSQL, MySQL, MariaDB, Redis, Valkey, MongoDB, ClickHouse, Qdrant, Meilisearch, MinIO, Elasticsearch, and more—whether running locally via Homebrew or inside Docker, OrbStack, or Lima. Every data store lands in the dedicated DB tab automatically, keeping your Dev servers clean.',
    highlights: [
      'Detects host binaries, Docker images, Compose services, and standard DB ports (:5432, :3306, :6379, :27017, :6333…)',
      'Separates database containers from generic Docker services with zero manual tagging',
      'Inspect database ports, jump straight to container or host logs, and catch port collisions fast',
    ],
    image: '/images/shot-databases-tab.png',
    imageAlt: 'Devsport Databases tab automatically grouping local and Docker database ports',
  },
  {
    id: 'live-console',
    title: 'Live process console',
    subtitle: 'All service logs in one place, sorted by live RAM and CPU.',
    badge: 'DEVSPORT CONSOLE',
    description:
      'Stop switching between ten terminal tabs when an error happens. Search every running macOS process by port, PID, command, or path, sort by live RAM or CPU to catch forgotten resource hogs, and stream logs from supervised apps, Docker containers, log files, and Unified Logging in one window.',
    highlights: [
      'Sort all Mac processes by RAM or CPU to catch forgotten servers draining your battery',
      'Watch multiple services in one searchable console instead of hunting terminal tabs',
      'Relaunch Supervised captures live output from servers started in another terminal',
    ],
    image: '/images/shot-console-live-logs.png',
    imageAlt: 'Devsport Console streaming live logs with process sidebar and severity filters',
  },
  {
    id: 'notes-ai',
    title: 'JSON/SQL formatting & AI',
    subtitle: 'Format JSON & SQL inline to find root causes—no external tools.',
    badge: 'DEBUGGING & AI',
    description:
      'No more copying raw terminal logs into web JSON or SQL formatters to debug an error. Expand and syntax-highlight JSON, SQL, and ORM queries right inside the log stream, append clues to the autosaved Notes editor with Cmd+Shift+N, or click Copy for AI to hand clean context straight to Claude Code, Codex, Gemini CLI, or OpenCode.',
    highlights: [
      'Built-in inline JSON, SQL, Prisma, Mongoose, Sequelize, TypeORM, and stack trace formatting',
      'Autosaved Notes editor with code folding survives process switches and log clears',
      'One-click Copy for AI or direct handoff to Claude Code, Codex, Gemini CLI, and OpenCode',
    ],
    guideHref: '/guides/ai-agent-log-context/',
    guideLabel: 'Guide: Hand local server logs to AI coding agents',
    image: '/images/shot-notes-ai-export.png',
    imageAlt: 'Devsport Notes editor with syntax-highlighted JSON, SQL, stack trace, and Copy for AI menu',
  },
  {
    id: 'projects-docker',
    title: 'Saved projects & Start All',
    subtitle: 'Start multi-service projects in one click instead of manual tabs.',
    badge: 'ONE-CLICK STACKS',
    description:
      'Working on a project with multiple services shouldn’t mean opening five terminal tabs and starting each one by hand every morning. Select your running processes in Devsport Console, save them as a project with commands, folders, and ports prefilled, and launch or stop the entire stack together in one click.',
    highlights: [
      'Save running processes into a reusable project with prefilled commands, folders, and ports',
      'Import package.json scripts (npm, pnpm, yarn, bun), Devsport JSON, or mprocs.yaml—and export as JSON',
      'Start All or Stop All from the menu bar Dev tab, and control Docker Compose stacks together',
    ],
    guideHref: '/guides/git-worktree-local-servers/',
    guideLabel: 'Guide: Managing stacks across Git worktrees',
    image: '/images/shot-saved-projects-docker.png',
    imageAlt: 'Devsport Create Project from Selection sheet and Start All project controls',
  },
];
