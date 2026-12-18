import { cacheLife } from "next/cache"

export type Activity = {
  name: string
  language: string | null
  pushedAt: string
  url: string
  description: string | null
}

export type GithubSnapshot = {
  ok: boolean
  totalPublic: number
  recent: Activity[]
}

const empty: GithubSnapshot = { ok: false, totalPublic: 0, recent: [] }

export async function getGithubSnapshot(): Promise<GithubSnapshot> {
  "use cache"
  cacheLife("hours")

  try {
    const response = await fetch(
      "https://api.github.com/users/gagan09356/repos?per_page=100&sort=pushed",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "gagan-sharma-portfolio",
        },
      }
    )
    if (!response.ok) return empty
    const repos: Array<{
      name: string
      fork: boolean
      size: number
      language: string | null
      pushed_at: string
      html_url: string
      description: string | null
    }> = await response.json()

    const own = repos.filter((repo) => !repo.fork)
    const recent = own
      .filter((repo) => repo.name !== "gagan09356" && repo.size > 0)
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        language: repo.language,
        pushedAt: repo.pushed_at,
        url: repo.html_url,
        description: repo.description,
      }))

    return { ok: true, totalPublic: own.length, recent }
  } catch {
    return empty
  }
}
