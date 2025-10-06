import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-lg font-bold">
              <div className="h-8 w-8 rounded-full overflow-hidden bg-gradient-to-br from-[#2EC4F1] to-[#6A0DAD] flex items-center justify-center">
                <Image src="/logoexi.png" alt="Exo-Tracer Logo" width={32} height={32} />
              </div>
              <span>Exo-Tracer</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Educational platform for exploring exoplanets with machine learning
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/how-to" className="text-muted-foreground hover:text-[#2EC4F1]">
                  How to use
                </Link>
              </li>
              <li>
                <Link href="/app" className="text-muted-foreground hover:text-[#2EC4F1]">
                  Application
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-muted-foreground hover:text-[#2EC4F1]">
                  Team
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Project</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-[#2EC4F1]">
                  About the project
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-[#2EC4F1]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 Exo-Tracer. Educational project NASA Space Apps.</p>
        </div>
      </div>
    </footer>
  )
}
