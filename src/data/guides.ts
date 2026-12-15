export interface GuideMeta {
  slug: string;
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  summary: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
}

export const guides: GuideMeta[] = [
  {
    slug: 'find-process-on-port-mac',
    href: '/guides/find-process-on-port-mac/',
    eyebrow: 'LOCALHOST PORTS',
    title: 'How to find and stop what is using a port on macOS',
    description:
      'Use lsof and ps in Terminal—or Devsport in your macOS menu bar—to inspect listening TCP ports, navigate macOS AirPlay and Docker edge cases, and stop stray local servers.',
    summary:
      'Exact lsof commands, IPv4/IPv6 and AirPlay/Docker edge cases on macOS, plus how Devsport resolves ports back to Git repos, worktrees, and live logs.',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-14',
    readingTime: '5 min read',
  },
  {
    slug: 'fix-eaddrinuse-port-3000-mac',
    href: '/guides/fix-eaddrinuse-port-3000-mac/',
    eyebrow: 'EADDRINUSE FIXES',
    title: 'How to fix EADDRINUSE: address already in use :::3000 on macOS',
    description:
      'Fix EADDRINUSE :::3000 in Node.js, Next.js, Vite, and Docker on macOS without killing browser sockets or leaving orphaned workers behind.',
    summary:
      'Safe Terminal commands using -sTCP:LISTEN, why :::3000 collides on macOS across suspended jobs and Docker containers, and one-click resolution.',
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-14',
    readingTime: '5 min read',
  },
  {
    slug: 'git-worktree-local-servers',
    href: '/guides/git-worktree-local-servers/',
    eyebrow: 'GIT WORKTREES',
    title: 'Managing localhost dev servers across multiple Git worktrees',
    description:
      'Run parallel feature branches and Git worktrees on macOS without port collisions, orphaned servers, or losing track of which branch owns each port.',
    summary:
      'Keep parallel feature branches and AI-agent worktrees organized with clean port separation, Terminal inspection scripts, and 1-click saved stacks.',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-14',
    readingTime: '5 min read',
  },
  {
    slug: 'claude-code-git-worktree-ports',
    href: '/guides/claude-code-git-worktree-ports/',
    eyebrow: 'AI AGENTS & WORKTREES',
    title: 'Running parallel Claude Code & Codex agents in Git worktrees without port collisions',
    description:
      'Isolate localhost ports, shared Docker databases, and background servers when running multiple Claude Code, Codex, Gemini CLI, or OpenCode agents in Git worktrees on macOS.',
    summary:
      'Prevent parallel AI coding agents from fighting over :3000/:5173, colliding on Postgres, or leaving zombie servers draining MacBook battery.',
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-14',
    readingTime: '5 min read',
  },
  {
    slug: 'ai-agent-log-context',
    href: '/guides/ai-agent-log-context/',
    eyebrow: 'AI WORKFLOWS',
    title: 'Sending local server & Docker logs to Claude Code, Codex, and Gemini CLI',
    description:
      'Capture clean local server and Docker logs on macOS without noisy terminal scrollback, inspect JSON/SQL inline, and hand structured context to Claude Code, Codex, Gemini CLI, and OpenCode.',
    summary:
      'Capture clean errors, expanded JSON/SQL, and stack traces without burning tokens on raw terminal scrollback.',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-14',
    readingTime: '5 min read',
  },
];

export function getGuideBySlug(slug: string): GuideMeta {
  const match = guides.find((guide) => guide.slug === slug);
  if (!match) {
    throw new Error(`Unknown guide slug: ${slug}`);
  }
  return match;
}

export function getRelatedGuides(slug: string, limit = 2): GuideMeta[] {
  const index = guides.findIndex((guide) => guide.slug === slug);
  if (index === -1) {
    return guides.slice(0, limit);
  }
  const rotated = [...guides.slice(index + 1), ...guides.slice(0, index)];
  return rotated.slice(0, limit);
}
