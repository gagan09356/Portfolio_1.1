import { Suspense } from "react"

import { PortfolioApp } from "@/components/portfolio/portfolio-app"
import { getGithubSnapshot } from "@/lib/github"

export default function Page() {
  return (
    <Suspense fallback={<LoadingProfile />}>
      <LiveProfile />
    </Suspense>
  )
}

async function LiveProfile() {
  const github = await getGithubSnapshot()
  return <PortfolioApp github={github} />
}

function LoadingProfile() {
  return (
    <div className="min-h-screen px-6 py-16">
      <p className="font-mono text-sm text-muted-foreground">Loading Gagan Sharma …</p>
    </div>
  )
}
