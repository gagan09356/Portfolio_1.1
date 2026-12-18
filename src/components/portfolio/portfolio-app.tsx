"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  MapPin,
  Moon,
  Search,
  Sun,
  Terminal,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import type { GithubSnapshot } from "@/lib/github"
import {
  filterProjects,
  focus,
  heroFiles,
  lanes,
  practice,
  profile,
  projectBySlug,
  projects,
  sections,
  skillById,
  skillGroups,
  type Lane,
  type Project,
} from "@/lib/profile"
import { runCommand, welcomeText, type TermKind } from "@/lib/terminal"
import { cn } from "@/lib/utils"

type Line = { id: number; kind: TermKind; text: string }

const draftStarter = `Hi Gagan — I read through Host Your Event, the catalog MCP server, and the auth service. I'd like to talk about a backend role.`

export function PortfolioApp({ github }: { github: GithubSnapshot }) {
  const [lane, setLane] = useState<Lane | "all">("all")
  const [skill, setSkill] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const [activeSlug, setActiveSlug] = useState(projects[0].slug)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [paletteQuery, setPaletteQuery] = useState("")
  const [paletteIndex, setPaletteIndex] = useState(0)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [clock, setClock] = useState("--:--")
  const [lines, setLines] = useState<Line[]>([
    { id: 0, kind: "out", text: welcomeText },
  ])
  const [command, setCommand] = useState("")
  const [copied, setCopied] = useState(false)
  const [note, setNote] = useState(draftStarter)
  const lineId = useRef(1)
  const logRef = useRef<HTMLDivElement>(null)
  const terminalInputRef = useRef<HTMLInputElement>(null)
  const desktop = useMedia("(min-width: 1024px)")

  const visible = useMemo(
    () => filterProjects({ query, lane, skill }),
    [query, lane, skill]
  )
  const active = projectBySlug(activeSlug) ?? visible[0] ?? null
  const selectedSkill = skill ? skillById(skill) : null
  const repoCount = github.ok ? github.totalPublic : profile.publicRepos

  useEffect(() => {
    const paint = () => {
      setClock(
        new Intl.DateTimeFormat("en-IE", {
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23",
          timeZone: profile.timezone,
        }).format(new Date())
      )
    }
    const kick = window.setTimeout(paint, 0)
    const timer = window.setInterval(paint, 30_000)
    return () => {
      window.clearTimeout(kick)
      window.clearInterval(timer)
    }
  }, [])

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [lines, terminalOpen])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark")
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("gs-theme", next ? "dark" : "light")
  }

  function go(id: string) {
    const node = document.getElementById(id)
    node?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  function openProject(slug: string) {
    setActiveSlug(slug)
    setLane("all")
    setSkill(null)
    setQuery("")
    go("work")
    if (!desktop) setSheetOpen(true)
  }

  function chooseProject(slug: string) {
    setActiveSlug(slug)
    if (!desktop) setSheetOpen(true)
  }

  function append(next: { kind: TermKind; text: string }[]) {
    setLines((current) => [
      ...current,
      ...next.map((line) => ({ ...line, id: lineId.current++ })),
    ])
  }

  function submitCommand(raw: string) {
    const text = raw.trim()
    if (!text) return
    const result = runCommand(text)
    if (result.effect.type === "clear") {
      setLines([])
      return
    }
    append([{ kind: "in", text }, ...result.lines])
    if (result.effect.type === "theme") toggleTheme()
    if (result.effect.type === "navigate") go(result.effect.id)
    if (result.effect.type === "open") openProject(result.effect.slug)
  }

  const paletteItems = useMemo(() => buildPalette(paletteQuery), [paletteQuery])

  function runPalette(index: number) {
    const item = paletteItems[index]
    if (!item) return
    setPaletteOpen(false)
    setPaletteQuery("")
    if (item.kind === "section") go(item.id)
    if (item.kind === "project") openProject(item.id)
    if (item.kind === "theme") toggleTheme()
    if (item.kind === "terminal") {
      setTerminalOpen(true)
      window.setTimeout(() => terminalInputRef.current?.focus(), 50)
    }
  }

  return (
    <div id="top" className={cn("relative min-h-screen", terminalOpen ? "pb-80" : "pb-16")}>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to work
      </a>
      <header className="sticky top-0 z-30 border-b border-border/80 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-12 max-w-6xl items-center gap-2 px-4">
          <div className="flex shrink-0 items-center gap-2 font-mono text-xs">
            <span className="text-[var(--syn-string)]" aria-hidden>
              &gt;_
            </span>
            <span className="text-foreground">gagan.sharma</span>
            <span className="hidden text-muted-foreground sm:inline">/ portfolio</span>
          </div>
          <nav className="ml-auto hidden min-w-0 items-center gap-1 overflow-x-auto md:flex" aria-label="Sections">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => go(section.id)}
                className="rounded-md px-2 py-1 font-mono text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {section.label}
              </button>
            ))}
          </nav>
          <div className="hidden items-center gap-2 font-mono text-[11px] text-muted-foreground md:flex">
            <MapPin className="size-3" aria-hidden />
            <span>Dublin {clock}</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setPaletteQuery("")
              setPaletteIndex(0)
              setPaletteOpen(true)
            }}
            className="ml-auto font-mono md:ml-0"
            aria-label="Open command palette"
          >
            <Command className="size-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-border px-1 text-[10px] sm:inline">⌘K</kbd>
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
          >
            <Sun className="hidden dark:block" />
            <Moon className="dark:hidden" />
          </Button>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-20 px-4 py-12 sm:py-16">
        <Hero onOpenWork={() => go("work")} onOpenTerminal={() => {
          setTerminalOpen(true)
          window.setTimeout(() => terminalInputRef.current?.focus(), 50)
        }} />

        <section id="about" className="scroll-mt-16 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--syn-keyword)] uppercase">
              About
            </p>
            <h2 className="mt-3 max-w-xl text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
              {profile.creed}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              {profile.summary}
            </p>
            <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
              {profile.summaryMore}
            </p>
            <ul className="mt-6 space-y-2 font-mono text-sm text-foreground">
              <li>Building microservices, APIs, authentication, and event platforms.</li>
              <li>Exploring AI agents, MCP servers, Docker, Kubernetes, and cloud-native Java.</li>
              <li>Practicing data structures through NeetCode, in Java.</li>
            </ul>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {focus.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setLane(item.id)
                  setSkill(null)
                  go("work")
                }}
                className="rounded-xl border border-border bg-card p-4 text-left transition hover:-translate-y-0.5 hover:border-[var(--syn-keyword)]"
              >
                <span className="font-mono text-[11px] text-[var(--syn-comment)]">
                  focus/{item.id}
                </span>
                <span className="mt-2 block font-medium">{item.title}</span>
                <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                  {item.copy}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section id="stack" className="scroll-mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[var(--syn-keyword)] uppercase">
                Stack
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-tight">What the work is made of</h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Pick a tool. The workbench keeps the projects that actually use it.
            </p>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.id} className="rounded-xl border border-border bg-card/70 p-3">
                <h3 className="px-1 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                  {group.label}
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {group.items.map((item) => {
                    const pressed = skill === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={pressed}
                        onClick={() => {
                          setSkill(pressed ? null : item.id)
                          go("work")
                        }}
                        className={cn(
                          "rounded-md border px-2 py-1 font-mono text-xs transition",
                          pressed
                            ? "border-[var(--syn-keyword)] bg-[var(--syn-keyword)]/15 text-foreground"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {item.name}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
          {selectedSkill && (
            <p className="mt-4 rounded-lg border border-dashed border-border px-3 py-2 font-mono text-sm text-muted-foreground">
              <span className="text-[var(--syn-keyword)]">{selectedSkill.name}</span>
              {" · "}
              {selectedSkill.note}
            </p>
          )}
        </section>

        <section id="work" className="scroll-mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[var(--syn-keyword)] uppercase">
                Workbench
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-tight">Public repositories, filed</h2>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              {repoCount} public repos · showing {visible.length}
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, stack, or idea"
                aria-label="Search projects"
                className="pl-8 font-mono"
              />
            </div>
            <div role="radiogroup" aria-label="Project lane" className="flex flex-wrap gap-1">
              {lanes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={lane === item.id}
                  onClick={() => setLane(item.id)}
                  className={cn(
                    "rounded-md px-2.5 py-1 font-mono text-xs",
                    lane === item.id
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {(skill || lane !== "all" || query) && (
            <button
              type="button"
              className="mt-3 font-mono text-xs text-[var(--syn-keyword)] underline-offset-4 hover:underline"
              onClick={() => {
                setSkill(null)
                setLane("all")
                setQuery("")
              }}
            >
              Clear filters
            </button>
          )}

          <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]">
            {visible.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border px-4 py-10 text-center">
                <p className="font-medium">Nothing in this drawer.</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {selectedSkill
                    ? selectedSkill.note
                    : "Try auth, react, or mcp, or clear the filters."}
                </p>
              </div>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {visible.map((project) => {
                  const selected = project.slug === active?.slug
                  return (
                    <li key={project.slug}>
                      <button
                        type="button"
                        onClick={() => chooseProject(project.slug)}
                        aria-pressed={selected}
                        className={cn(
                          "flex h-full w-full flex-col rounded-xl border bg-card p-4 text-left transition hover:border-[var(--syn-keyword)]",
                          selected ? "border-[var(--syn-keyword)]" : "border-border"
                        )}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-[var(--syn-comment)]">
                            {project.slug}
                          </span>
                          <Badge variant="outline">{project.language}</Badge>
                        </span>
                        <span className="mt-2 font-medium">{project.name}</span>
                        <span className="mt-1 text-sm leading-6 text-muted-foreground">
                          {project.summary}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
            <aside className="sticky top-16 hidden lg:block">
              {active ? <Inspector project={active} /> : null}
            </aside>
          </div>

          {github.ok ? (
            <div className="mt-8">
              <h3 className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                Recently pushed
              </h3>
              <ul className="mt-2 divide-y divide-border overflow-hidden rounded-xl border border-border">
                {github.recent.map((repo) => (
                  <li key={repo.name}>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-3 px-3 py-2 font-mono text-xs hover:bg-muted"
                    >
                      <span className="truncate text-foreground">{repo.name}</span>
                      <span className="shrink-0 text-muted-foreground">
                        {repo.language ?? "—"} · {formatPush(repo.pushedAt)}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-6 rounded-lg border border-dashed border-border px-3 py-2 text-sm text-muted-foreground">
              GitHub activity is quiet from this server right now. The workbench above is the curated public profile.
            </p>
          )}
        </section>

        <section id="practice" className="scroll-mt-16">
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--syn-keyword)] uppercase">
            Practice
          </p>
          <h2 className="mt-2 text-2xl font-medium tracking-tight">The reps beside the services</h2>
          <ul className="mt-5 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {practice.map((item) => (
              <li key={item.slug}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-4 px-4 py-4 hover:bg-muted"
                >
                  <span>
                    <span className="block font-medium">{item.name}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{item.summary}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-muted-foreground">
                    {item.meta}
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="scroll-mt-16 grid gap-6 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--syn-keyword)] uppercase">
              Contact
            </p>
            <h2 className="mt-2 text-2xl font-medium tracking-tight">Write, then send it yourself</h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
              The public profile points at LinkedIn, X, LeetCode, and GitHub. Copy a note and take it there.
            </p>
            <ul className="mt-5 space-y-2">
              <ContactLink label="GitHub" href={profile.github} value={profile.name} />
              <ContactLink label="LinkedIn" href={profile.linkedin} value="gagan-sharma" />
              <ContactLink label="X" href={profile.x} value="@DevGagu" />
              <ContactLink label="LeetCode" href={profile.leetcode} value="practice" />
            </ul>
          </div>
          <form
            className="rounded-xl border border-border bg-card p-4"
            onSubmit={(event) => {
              event.preventDefault()
              void navigator.clipboard.writeText(note).then(
                () => {
                  setCopied(true)
                  window.setTimeout(() => setCopied(false), 1600)
                },
                () => setCopied(false)
              )
            }}
          >
            <label htmlFor="note" className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
              Draft
            </label>
            <textarea
              id="note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={6}
              className="mt-2 w-full resize-y rounded-lg border border-input bg-background px-3 py-2 font-mono text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">Stays in the browser. Nothing is sent.</p>
              <Button type="submit">
                {copied ? <Check /> : <Copy />}
                {copied ? "Copied" : "Copy note"}
              </Button>
            </div>
          </form>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
          <span>
            {profile.name} · {profile.location} · {profile.role}
          </span>
          <a href={profile.github} className="hover:text-foreground" target="_blank" rel="noreferrer">
            github.com/{profile.handle}
          </a>
        </footer>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-6xl">
          <button
            type="button"
            className="flex h-11 w-full items-center gap-2 px-4 font-mono text-xs text-muted-foreground"
            onClick={() => {
              setTerminalOpen((open) => !open)
              window.setTimeout(() => terminalInputRef.current?.focus(), 50)
            }}
            aria-expanded={terminalOpen}
          >
            <Terminal className="size-3.5 text-[var(--syn-string)]" />
            <span>terminal</span>
            <span className="text-foreground">
              {profile.name}
            </span>
            <span className="ml-auto">{terminalOpen ? "hide" : "open"}</span>
          </button>
          {terminalOpen && (
            <div className="border-t border-border px-4 pb-3">
              <div ref={logRef} className="h-44 overflow-auto py-2 font-mono text-xs leading-5">
                {lines.map((line) => (
                  <pre
                    key={line.id}
                    className={cn(
                      "whitespace-pre-wrap",
                      line.kind === "err" && "text-[var(--syn-deleted)]",
                      line.kind === "in" && "text-foreground",
                      line.kind === "out" && "text-muted-foreground"
                    )}
                  >
                    {line.kind === "in" ? `❯ ${line.text}` : line.text}
                  </pre>
                ))}
              </div>
              <form
                className="flex items-center gap-2 border-t border-border pt-2"
                onSubmit={(event) => {
                  event.preventDefault()
                  submitCommand(command)
                  setCommand("")
                }}
              >
                <label htmlFor="shell" className="font-mono text-xs text-[var(--syn-string)]">
                  ❯
                </label>
                <input
                  id="shell"
                  ref={terminalInputRef}
                  value={command}
                  onChange={(event) => setCommand(event.target.value)}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="help"
                  className="h-8 min-w-0 flex-1 bg-transparent font-mono text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                />
              </form>
            </div>
          )}
        </div>
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-auto lg:hidden">
          <SheetHeader>
            <SheetTitle>{active?.name ?? "Project"}</SheetTitle>
            <SheetDescription>{active?.summary}</SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-6">{active ? <Inspector project={active} bare /> : null}</div>
        </SheetContent>
      </Sheet>

      <Dialog open={paletteOpen} onOpenChange={setPaletteOpen}>
        <DialogContent className="sm:max-w-lg!" showCloseButton>
          <DialogHeader>
            <DialogTitle>Command palette</DialogTitle>
            <DialogDescription>Jump to a section, open a repo, or change the theme.</DialogDescription>
          </DialogHeader>
          <Input
            // 21st-review-disable-next-line a11y-autofocus -- the palette exists to take a command, so focus starts in the field
            autoFocus
            value={paletteQuery}
            onChange={(event) => {
              setPaletteQuery(event.target.value)
              setPaletteIndex(0)
            }}
            placeholder="about, auth, theme…"
            aria-label="Command palette"
            aria-activedescendant={paletteItems[paletteIndex]?.domId}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault()
                setPaletteIndex((index) => Math.min(index + 1, paletteItems.length - 1))
              }
              if (event.key === "ArrowUp") {
                event.preventDefault()
                setPaletteIndex((index) => Math.max(index - 1, 0))
              }
              if (event.key === "Enter") {
                event.preventDefault()
                runPalette(paletteIndex)
              }
            }}
          />
          <ul className="max-h-72 overflow-auto" role="listbox" aria-label="Commands">
            {paletteItems.length === 0 ? (
              <li className="px-2 py-6 text-center text-sm text-muted-foreground">
                No command matches.
              </li>
            ) : (
              paletteItems.map((item, index) => (
                <li key={item.domId} id={item.domId} role="option" aria-selected={index === paletteIndex}>
                  <button
                    type="button"
                    onMouseEnter={() => setPaletteIndex(index)}
                    onClick={() => runPalette(index)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-md px-2 py-2 text-left text-sm",
                      index === paletteIndex ? "bg-muted" : "hover:bg-muted/60"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-muted-foreground">{item.hint}</span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function Hero({
  onOpenWork,
  onOpenTerminal,
}: {
  onOpenWork: () => void
  onOpenTerminal: () => void
}) {
  const reduced = useMedia("(prefers-reduced-motion: reduce)")
  const [fileId, setFileId] = useState<(typeof heroFiles)[number]["id"]>(heroFiles[0].id)
  const [ranFor, setRanFor] = useState<string | null>(null)
  const file = heroFiles.find((item) => item.id === fileId) ?? heroFiles[0]
  const ran = ranFor === file.id

  return (
    <section className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div>
        <div className="flex items-center gap-3">
          <Image
            src={profile.avatar}
            alt=""
            width={48}
            height={48}
            className="size-12 rounded-lg border border-border object-cover"
          />
          <div className="font-mono text-xs text-muted-foreground">
            <p className="text-foreground">{profile.name}</p>
            <p>
              {profile.location} · {profile.years} years
            </p>
          </div>
        </div>
        <h1 className="mt-6 text-4xl leading-[1.05] font-medium tracking-tight sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-4 min-h-7 font-mono text-sm text-[var(--syn-keyword)] sm:text-base">
          <Typing lines={profile.lines} reduced={reduced} />
        </p>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">{profile.headline}</p>
        <p className="mt-2 max-w-xl text-base leading-7 text-muted-foreground">{profile.summary}</p>
        <p className="mt-4 font-mono text-xs text-muted-foreground">Now · {profile.now}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button onClick={onOpenWork}>Open the workbench</Button>
          <Button variant="outline" onClick={onOpenTerminal}>
            <Terminal />
            Open the terminal
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_24px_80px_-40px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-2 border-b border-border px-3 py-2">
          <span className="size-2.5 rounded-full bg-[var(--syn-deleted)]" />
          <span className="size-2.5 rounded-full bg-[var(--syn-number)]" />
          <span className="size-2.5 rounded-full bg-[var(--syn-string)]" />
          <span className="ml-2 font-mono text-[11px] text-muted-foreground">{file.caption}</span>
        </div>
        <div className="flex gap-1 overflow-x-auto border-b border-border px-2 py-1" role="tablist" aria-label="Code samples">
          {heroFiles.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === file.id}
              onClick={() => setFileId(item.id)}
              className={cn(
                "rounded-md px-2 py-1 font-mono text-xs",
                item.id === file.id ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.filename}
            </button>
          ))}
        </div>
        <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-6 text-[var(--syn-plain)]">
          {file.body}
        </pre>
        <div className="flex items-center justify-between gap-3 border-t border-border px-3 py-2">
          <p className="truncate font-mono text-[11px] text-muted-foreground">
            {ran ? file.output : "Run walks through the flow."}
          </p>
          <Button size="sm" variant="secondary" onClick={() => setRanFor(file.id)}>
            Run
          </Button>
        </div>
      </div>
    </section>
  )
}

function Inspector({ project, bare = false }: { project: Project; bare?: boolean }) {
  return (
    <article className={cn("rounded-xl border border-border bg-card", bare && "border-0 bg-transparent")}>
      <div className={cn("p-4", bare && "px-0")}>
        {bare ? null : (
          <>
            <p className="font-mono text-[11px] text-[var(--syn-comment)]">{project.language}</p>
            <h3 className="mt-1 text-lg font-medium">{project.name}</h3>
          </>
        )}
        <p className={cn("text-sm leading-6 text-muted-foreground", bare ? "mt-1" : "mt-2")}>
          {project.detail}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <Badge key={item} variant="secondary">
              {item}
            </Badge>
          ))}
        </div>
        <ul className="mt-4 space-y-1 font-mono text-xs text-muted-foreground">
          {project.files.map((file) => (
            <li key={file}>{file}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-foreground">{project.note}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.links.map((link) => (
            <Button
              key={link.href}
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<a href={link.href} target="_blank" rel="noreferrer" />}
            >
              {link.label}
              <ArrowUpRight />
            </Button>
          ))}
        </div>
      </div>
    </article>
  )
}

function ContactLink({ label, href, value }: { label: string; href: string; value: string }) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-between rounded-lg border border-border px-3 py-2 hover:bg-muted"
      >
        <span className="font-mono text-xs text-muted-foreground">{label}</span>
        <span className="flex items-center gap-1 text-sm">
          {value}
          <ArrowUpRight className="size-3.5" />
        </span>
      </a>
    </li>
  )
}

function Typing({ lines, reduced }: { lines: readonly string[]; reduced: boolean }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced) return
    const full = lines[index] ?? ""
    const pause = !deleting && text === full
    const delay = pause ? 1300 : deleting ? 26 : 42
    const timer = window.setTimeout(() => {
      if (pause) {
        setDeleting(true)
        return
      }
      if (deleting && text.length === 0) {
        setDeleting(false)
        setIndex((current) => (current + 1) % lines.length)
        return
      }
      const nextLength = text.length + (deleting ? -1 : 1)
      setText(full.slice(0, nextLength))
    }, delay)
    return () => window.clearTimeout(timer)
  }, [text, deleting, index, lines, reduced])

  if (reduced) return <span>{lines.join(" · ")}</span>

  return (
    <span>
      {text}
      <span className="ml-0.5 inline-block w-2 animate-pulse text-[var(--syn-string)]" aria-hidden>
        ▍
      </span>
      <span className="sr-only">{lines[index]}</span>
    </span>
  )
}

type PaletteItem = {
  domId: string
  kind: "section" | "project" | "theme" | "terminal"
  id: string
  label: string
  hint: string
}

function buildPalette(query: string): PaletteItem[] {
  const needle = query.trim().toLowerCase()
  const items: PaletteItem[] = [
    ...sections.map((section) => ({
      domId: `pal-section-${section.id}`,
      kind: "section" as const,
      id: section.id,
      label: section.label,
      hint: "section",
    })),
    ...projects.map((project) => ({
      domId: `pal-${project.slug}`,
      kind: "project" as const,
      id: project.slug,
      label: project.name,
      hint: project.language,
    })),
    {
      domId: "pal-theme",
      kind: "theme",
      id: "theme",
      label: "Toggle theme",
      hint: "night / paper",
    },
    {
      domId: "pal-terminal",
      kind: "terminal",
      id: "terminal",
      label: "Focus terminal",
      hint: "shell",
    },
  ]
  if (!needle) return items
  return items.filter((item) => `${item.label} ${item.hint} ${item.id}`.toLowerCase().includes(needle))
}

function useMedia(query: string) {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const media = window.matchMedia(query)
    const sync = () => setMatches(media.matches)
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [query])
  return matches
}

function formatPush(iso: string) {
  return new Intl.DateTimeFormat("en-IE", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(iso))
}
