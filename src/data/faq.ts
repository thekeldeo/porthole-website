export interface FaqItem {
  question: string;
  answer: string;
  linkHref?: string;
  linkLabel?: string;
}

export const faqItems: FaqItem[] = [
  {
    question: 'Does Devsport require root (sudo) or Full Disk Access?',
    answer:
      'No. Devsport inspects your user-owned processes, listening ports, Git worktrees, and Docker CLI state using standard macOS APIs without requiring sudo or Full Disk Access.',
  },
  {
    question: 'How do I capture logs from a server already running in another terminal?',
    answer:
      'Select the process in Devsport Console and choose Relaunch Supervised. Devsport restarts the process under its supervisor so it can stream live stdout and stderr directly into the console and menu bar log drawer.',
  },
  {
    question: 'Which databases does the Databases (DB) tab recognize automatically?',
    answer:
      'Devsport automatically detects 25+ engines across both local host processes and Docker, OrbStack, or Lima containers—including PostgreSQL (and PostGIS, pgvector, TimescaleDB), MySQL, MariaDB, Redis, Valkey, KeyDB, Dragonfly, Memcached, MongoDB, ClickHouse, MinIO, CockroachDB, InfluxDB, Qdrant, Meilisearch, Typesense, SurrealDB, DuckDB, Cassandra, Neo4j, etcd, Elasticsearch, and OpenSearch. Recognition uses host binary names, container image/service tokens, and standard database ports with zero manual setup.',
  },
  {
    question: 'How does Git worktree grouping work?',
    answer:
      'Devsport resolves each listening process back to its working directory and parent runner, detects the Git repository and active branch or worktree, and groups sibling servers together. That makes it easy to tell apart localhost:5173 on main from localhost:5174 on an AI agent worktree.',
    linkHref: '/guides/git-worktree-local-servers/',
    linkLabel: 'Read the Git worktree guide',
  },
  {
    question: 'What does "Copy for AI" do, and which agents are supported?',
    answer:
      'Copy for AI formats your selected log lines, errors, process metadata, and port context into clean Markdown ready to paste anywhere. You can also launch the exported context directly with an installed Claude Code, Codex, Gemini CLI, or OpenCode CLI.',
    linkHref: '/guides/ai-agent-log-context/',
    linkLabel: 'See how AI log export works',
  },
  {
    question: 'How do I save running servers as a project and start them all together?',
    answer:
      'Select one or multiple live processes in the Devsport Console sidebar, right-click, and choose Create Project from Selection… (or Add to Project). Devsport prefills each launch command, working directory, and port for you. Once saved, the project appears in both Devsport Console and the menu bar Dev tab, where you can start or stop the entire project together—or control individual processes—in one click.',
  },
  {
    question: 'Which project import and export formats does Devsport support?',
    answer:
      'Devsport imports projects from package.json (interactive script picker with automatic npm, pnpm, yarn, and bun detection), Devsport Project JSON, and mprocs.yaml—and lets you export any saved project as JSON to share local dev stacks with teammates.',
  },
  {
    question: 'Does Devsport collect telemetry or send my logs to any server?',
    answer:
      'Never. Devsport is 100% local and open source. There are no accounts, no analytics SDKs, and no background network calls—log parsing, JSON/SQL highlighting, and Notes storage happen entirely on your Mac.',
  },
  {
    question: 'What macOS version is required?',
    answer:
      'Devsport requires macOS 14 (Sonoma) or later and is built natively with Swift 6 and SwiftUI. The menu bar utility stays responsive in the background even when the Console window is closed.',
  },
  {
    question: 'What happens when I press Cmd+Q, and how do I quit Devsport completely?',
    answer:
      'Pressing Cmd+Q (or using App menu Quit / Dock Quit) closes only the desktop Console and Settings windows and hides Devsport from the Dock and Cmd+Tab, keeping the menu bar companion and supervised processes running in the background. To quit the entire app, right-click the menu bar icon and choose Quit Devsport, press Cmd+Shift+Q, or click Quit in the menu bar popover.',
  },
  {
    question: 'How do I open Devsport if macOS Gatekeeper warns on first launch?',
    answer:
      'Early open-source releases (v0.3.1) are ad-hoc signed while Apple Developer ID notarization is being finalized. Install via Homebrew with brew install --cask thekeldeo/tap/devsport or drag Devsport.app from the DMG into /Applications. If macOS Gatekeeper warns on first launch, run xattr -dr com.apple.quarantine /Applications/Devsport.app once in Terminal or click Open Anyway in System Settings → Privacy & Security. You can also build directly from source with ./scripts/bundle-app.sh release.',
  },
  {
    question: 'How do I uninstall Devsport?',
    answer:
      'If you installed Devsport via Homebrew, run brew uninstall --zap devsport. Otherwise right-click the menu bar icon and choose Quit Devsport (or press Cmd+Shift+Q), then drag Devsport.app from /Applications to the Trash.',
  },
];
