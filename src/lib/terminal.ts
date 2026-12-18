import { profile, projects, skillGroups } from "./profile.ts"

export type TermKind = "in" | "out" | "err"

export type TermEffect =
  | { type: "none" }
  | { type: "clear" }
  | { type: "theme" }
  | { type: "open"; slug: string }
  | { type: "navigate"; id: string }

export type TermResult = {
  lines: { kind: TermKind; text: string }[]
  effect: TermEffect
}

const help = [
  "help                 show commands",
  "whoami               name, role, location",
  "about                the short version",
  "skills               stack, grouped",
  "ls                   project slugs",
  "open <name>          open a project in the workbench",
  "cat <name>           print a project summary",
  "contact              where to reach me",
  "goto <section>       about, stack, work, practice, contact",
  "theme                toggle night and paper",
  "clear                clear the buffer",
].join("\n")

function findProjects(token: string) {
  const query = token.toLowerCase()
  return projects.filter(
    (project) =>
      project.slug.includes(query) ||
      project.name.toLowerCase().includes(query)
  )
}

export function runCommand(raw: string): TermResult {
  const input = raw.trim()
  if (!input) return { lines: [], effect: { type: "none" } }

  const [command, ...rest] = input.split(/\s+/)
  const arg = rest.join(" ").trim()
  const name = command.toLowerCase()

  if (name === "help" || name === "?") {
    return { lines: [{ kind: "out", text: help }], effect: { type: "none" } }
  }

  if (name === "clear") {
    return { lines: [], effect: { type: "clear" } }
  }

  if (name === "whoami") {
    return {
      lines: [
        {
          kind: "out",
          text: `${profile.name}\n${profile.role} · ${profile.location} · ${profile.years} years`,
        },
      ],
      effect: { type: "none" },
    }
  }

  if (name === "about") {
    return {
      lines: [
        { kind: "out", text: `${profile.summary}\n\n${profile.creed}` },
      ],
      effect: { type: "navigate", id: "about" },
    }
  }

  if (name === "skills" || name === "stack") {
    const text = skillGroups
      .map(
        (group) =>
          `${group.label}\n  ${group.items.map((item) => item.name).join(" · ")}`
      )
      .join("\n")
    return {
      lines: [{ kind: "out", text }],
      effect: { type: "navigate", id: "stack" },
    }
  }

  if (name === "ls" || name === "projects") {
    const text = projects.map((project) => project.slug.padEnd(22) + project.language).join("\n")
    return {
      lines: [{ kind: "out", text }],
      effect: { type: "navigate", id: "work" },
    }
  }

  if (name === "contact") {
    return {
      lines: [
        {
          kind: "out",
          text: `GitHub    ${profile.github}\nLinkedIn  ${profile.linkedin}\nX         ${profile.x}\nLeetCode  ${profile.leetcode}`,
        },
      ],
      effect: { type: "navigate", id: "contact" },
    }
  }

  if (name === "theme") {
    return {
      lines: [{ kind: "out", text: "Toggled the editor theme." }],
      effect: { type: "theme" },
    }
  }

  if (name === "goto" || name === "cd") {
    const section = arg.toLowerCase()
    const ids = ["about", "stack", "work", "practice", "contact", "top"]
    if (!ids.includes(section)) {
      return {
        lines: [
          {
            kind: "err",
            text: `No section "${arg}". Try ${ids.join(", ")}.`,
          },
        ],
        effect: { type: "none" },
      }
    }
    return {
      lines: [{ kind: "out", text: `→ ${section}` }],
      effect: { type: "navigate", id: section === "top" ? "top" : section },
    }
  }

  if (name === "open" || name === "cat") {
    if (!arg) {
      return {
        lines: [{ kind: "err", text: `Usage: ${name} <project>` }],
        effect: { type: "none" },
      }
    }
    const matches = findProjects(arg)
    if (matches.length === 0) {
      return {
        lines: [
          {
            kind: "err",
            text: `No project matches "${arg}". Try ls.`,
          },
        ],
        effect: { type: "none" },
      }
    }
    if (matches.length > 1 && !matches.some((project) => project.slug === arg.toLowerCase())) {
      return {
        lines: [
          {
            kind: "err",
            text: `Several matches:\n${matches.map((project) => `  ${project.slug}`).join("\n")}`,
          },
        ],
        effect: { type: "none" },
      }
    }
    const project =
      matches.find((item) => item.slug === arg.toLowerCase()) ?? matches[0]
    if (name === "cat") {
      return {
        lines: [
          {
            kind: "out",
            text: `${project.name}\n${project.summary}\n\n${project.detail}`,
          },
        ],
        effect: { type: "open", slug: project.slug },
      }
    }
    return {
      lines: [{ kind: "out", text: `Opened ${project.name}.` }],
      effect: { type: "open", slug: project.slug },
    }
  }

  return {
    lines: [
      {
        kind: "err",
        text: `command not found: ${command}\nType help.`,
      },
    ],
    effect: { type: "none" },
  }
}

export const welcomeText = `${profile.name} · dublin:~/portfolio
${profile.creed}

Type help. Or try: open host-your-event`
