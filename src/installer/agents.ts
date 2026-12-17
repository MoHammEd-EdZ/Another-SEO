import { existsSync } from "node:fs";
import path from "node:path";

export type InstallScope = "project" | "global";

export interface AgentDefinition {
  id: string;
  name: string;
  skillsDir: string;
  rolesDir: string;
  nativeSubagents: boolean;
  notes: string;
}

export const AGENTS = {
  "claude-code": {
    id: "claude-code",
    name: "Claude Code",
    skillsDir: ".claude/skills",
    rolesDir: ".claude/agents",
    nativeSubagents: true,
    notes: "Native subagents and skills. Reload the project after install.",
  },
  "claude-desktop": {
    id: "claude-desktop",
    name: "Claude Desktop",
    skillsDir: ".another-seo/exports/claude-desktop/skills",
    rolesDir: ".another-seo/exports/claude-desktop/roles",
    nativeSubagents: false,
    notes: "No verified project skill auto-discovery. Install writes an import bundle under .another-seo/exports/claude-desktop/; import it from the app's Skills settings.",
  },
  cursor: {
    id: "cursor",
    name: "Cursor",
    skillsDir: ".cursor/skills",
    rolesDir: ".cursor/agents",
    nativeSubagents: false,
    notes: "Skills load from the project; roles run as prompts or rules.",
  },
  "gemini-cli": {
    id: "gemini-cli",
    name: "Gemini CLI",
    skillsDir: ".agents/skills",
    rolesDir: ".agents/roles",
    nativeSubagents: false,
    notes: "Uses the cross-runtime .agents/skills alias.",
  },
  codex: {
    id: "codex",
    name: "Codex CLI",
    skillsDir: ".agents/skills",
    rolesDir: ".agents/roles",
    nativeSubagents: false,
    notes: "Codex CLI uses the cross-runtime .agents/skills alias.",
  },
  "deepseek-harness": {
    id: "deepseek-harness",
    name: "DeepSeek Harness",
    skillsDir: ".dsh/skills",
    rolesDir: ".dsh/roles",
    nativeSubagents: false,
    notes: "Uses the native project skill root .dsh/skills, ranked ahead of .agents/skills. Developer preview: verify discovery in your installed version; roles run as sequential prompts.",
  },
  "agent-harness": {
    id: "agent-harness",
    name: "Agent Harness",
    skillsDir: ".agents/skills",
    rolesDir: ".agents/roles",
    nativeSubagents: false,
    notes: "Generic cross-runtime harness using .agents/skills. Verify the host's discovery path before claiming native support.",
  },
  pi: {
    id: "pi",
    name: "Pi",
    skillsDir: ".agents/skills",
    rolesDir: ".agents/roles",
    nativeSubagents: false,
    notes: "Discovers project and user .agents/skills. Trust the project if Pi prompts; roles run as sequential prompts. Use /skill:seo to force loading and /reload after edits.",
  },
  "hermes-agent": {
    id: "hermes-agent",
    name: "Hermes Agent",
    skillsDir: ".hermes/skills",
    rolesDir: ".hermes/roles",
    nativeSubagents: false,
    notes: "Uses the native project root .hermes/skills (and ~/.hermes/skills globally). Run `hermes skills trust` once for project skills; roles run as sequential prompts.",
  },
  "antigravity2.0": {
    id: "antigravity2.0",
    name: "Antigravity 2.0",
    skillsDir: ".antigravity/skills",
    rolesDir: ".antigravity/agents",
    nativeSubagents: false,
    notes: "Project-local skills and role prompts.",
  },
  "antigravity-cli": {
    id: "antigravity-cli",
    name: "Antigravity CLI",
    skillsDir: ".antigravity/skills",
    rolesDir: ".antigravity/roles",
    nativeSubagents: false,
    notes: "Project-local skills and role prompts.",
  },
  "github-copilot": {
    id: "github-copilot",
    name: "GitHub Copilot",
    skillsDir: ".github/skills",
    rolesDir: ".github/agents",
    nativeSubagents: true,
    notes: "Agent profiles are written where the host supports them.",
  },
  "kiro-cli": {
    id: "kiro-cli",
    name: "Kiro CLI",
    skillsDir: ".kiro/skills",
    rolesDir: ".kiro/agents",
    nativeSubagents: false,
    notes: "Project-local skills; roles run as sequential prompts.",
  },
  opencode: {
    id: "opencode",
    name: "OpenCode",
    skillsDir: ".agents/skills",
    rolesDir: ".opencode/agent",
    nativeSubagents: true,
    notes: "Native subagents plus the cross-runtime skills alias.",
  },
  adal: {
    id: "adal",
    name: "AdaL",
    skillsDir: ".adal/skills",
    rolesDir: ".adal/roles",
    nativeSubagents: false,
    notes: "Project-local skills and role prompts.",
  },
} as const satisfies Record<string, AgentDefinition>;

export type AgentId = keyof typeof AGENTS;

export interface AgentTarget {
  id: AgentId;
  name: string;
  scope: InstallScope;
  root: string;
  skillsDir: string;
  rolesDir: string;
  nativeSubagents: boolean;
  notes: string;
}

export function isAgentId(value: string): value is AgentId {
  return Object.prototype.hasOwnProperty.call(AGENTS, value);
}

export function resolveAgentTarget(
  agent: string,
  scope: InstallScope,
  cwd: string,
  home: string,
): AgentTarget {
  if (!isAgentId(agent)) {
    throw new Error(
      `Unknown agent "${agent}". Supported: ${Object.keys(AGENTS).join(", ")}.`,
    );
  }
  const definition = AGENTS[agent];
  const root = scope === "project" ? path.resolve(cwd) : path.resolve(home);
  return {
    id: agent,
    name: definition.name,
    scope,
    root,
    skillsDir: path.resolve(root, definition.skillsDir),
    rolesDir: path.resolve(root, definition.rolesDir),
    nativeSubagents: definition.nativeSubagents,
    notes: definition.notes,
  };
}

export function detectAgents(
  cwd: string,
  home: string,
): Array<{ id: AgentId; scope: InstallScope; skillsDir: string }> {
  const found: Array<{ id: AgentId; scope: InstallScope; skillsDir: string }> = [];
  for (const id of Object.keys(AGENTS) as AgentId[]) {
    for (const scope of ["project", "global"] as const) {
      const target = resolveAgentTarget(id, scope, cwd, home);
      const configRoot = path.dirname(target.skillsDir);
      if (existsSync(configRoot) || existsSync(target.skillsDir)) {
        found.push({ id, scope, skillsDir: target.skillsDir });
      }
    }
  }
  return found;
}
