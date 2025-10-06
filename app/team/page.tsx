import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"
import image from "next/image"

const teamMembers = [
  {
    name: "Sandro Martel",
    role: "Tratamiento de datos",
    image: "/professional-portrait.png",
    affiliations: ["Universidad Nacional", "NASA Exoplanet Archive"],
    interests: ["Data Science", "Astrofísica", "Python"],
    social: {
      orcid: "0000-0001-2345-6789",
      github: "sandromartel",
      linkedin: "sandromartel",
      email: "sandro@exoplanet.ml",
    },
  },
  {
    name: "Marko Zapata",
    role: "Modelamiento",
    image: "/professional-portrait.png",
    affiliations: ["Instituto de Astrofísica", "ML Research Lab"],
    interests: ["Machine Learning", "Redes Neuronales", "Exoplanetas"],
    social: {
      orcid: "0000-0002-3456-7890",
      github: "markozapata",
      linkedin: "markozapata",
    },
  },
  {
    name: "Bill Zapata",
    role: "Frontend",
    image: "/professional-portrait.png",
    affiliations: ["Tech University", "Open Source Community"],
    interests: ["React", "UI/UX", "Visualización de Datos"],
    social: {
      github: "billzapata",
      linkedin: "billzapata",
      website: "billzapata.dev",
    },
  },
  {
    name: "Alexander",
    role: "ML/Infraestructura",
    image: "/professional-portrait.png",
    affiliations: ["Cloud Computing Institute", "DevOps Academy"],
    interests: ["MLOps", "Cloud Architecture", "Kubernetes"],
    social: {
      orcid: "0000-0003-4567-8901",
      github: "alexander-ml",
      linkedin: "alexander-ml",
    },
  },
  {
    name: "David",
    role: "PM/Fundamento",
    image: "/professional-portrait.png",
    affiliations: ["Observatorio Astronómico", "Research Institute"],
    interests: ["Astronomía", "Gestión de Proyectos", "Investigación"],
    social: {
      orcid: "0000-0004-5678-9012",
      linkedin: "david-astro",
      email: "david@exoplanet.ml",
    },
  },
  {
    name: "Mijael Leo",
    role: "Research",
    image: "/professional-portrait.png",
    affiliations: ["Observatorio Astronómico", "Research Institute"],
    interests: ["Astronomía", "Gestión de Proyectos", "Investigación"],
    social: {
      orcid: "0000-0004-5678-9012",
      linkedin: "david-astro",
      email: "david@exoplanet.ml",
    },
  },
]

export default function TeamPage() {
  return (
    <div className="bg-[#0A0A0A] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h1 className="text-balance text-4xl font-bold text-white sm:text-5xl">Nuestro Equipo</h1>
          <p className="mt-4 text-pretty text-lg text-[#A9A9A9]">Conoce a las personas detrás de ExoPlanet ML</p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <Card key={member.name} className="border-[#2EC4F1]/20 bg-card transition-all hover:border-[#2EC4F1]/50">
              <CardContent className="p-6">
                <div className="text-center">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="mx-auto h-32 w-32 rounded-full object-cover ring-2 ring-[#2EC4F1]/20"
                  />
                  <h3 className="mt-4 text-xl font-bold text-[#0B3D91]">{member.name}</h3>
                  <p className="mt-2 text-sm text-[#A9A9A9]">{member.role}</p>
                </div>

                {member.affiliations && member.affiliations.length > 0 && (
                  <div className="mt-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#2EC4F1]">Afiliaciones</p>
                    <div className="flex flex-wrap gap-2">
                      {member.affiliations.map((affiliation) => (
                        <span
                          key={affiliation}
                          className="rounded-full border border-[#0B3D91]/30 bg-[#0B3D91]/10 px-3 py-1 text-xs text-[#0B3D91]"
                        >
                          {affiliation}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {member.interests && member.interests.length > 0 && (
                  <div className="mt-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#F9C80E]">Intereses</p>
                    <div className="flex flex-wrap gap-2">
                      {member.interests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-full border border-[#F9C80E]/30 bg-[#F9C80E]/10 px-3 py-1 text-xs text-[#F9C80E]"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {member.social && (
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3 border-t border-[#2EC4F1]/10 pt-4">
                    {member.social.orcid && (
                      <a
                        href={`https://orcid.org/${member.social.orcid}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-[#A9A9A9] transition-colors hover:text-[#2EC4F1]"
                        title="ORCID"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 8.378c.525 0 .947-.431.947-.947 0-.525-.422-.947-.947-.947-.516 0-.947.422-.947.947 0 .516.431.947.947.947zm-.722 1.572v6.3h1.444v-6.3H6.647zm3.919 0v6.3h1.444v-3.431c0-1.275.984-1.556 1.378-1.556.394 0 1.125.281 1.125 1.556v3.431h1.444v-3.844c0-1.828-1.031-2.756-2.4-2.756-.844 0-1.556.394-1.969.947h-.028v-.647h-1.444z" />
                        </svg>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={`https://github.com/${member.social.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-[#A9A9A9] transition-colors hover:text-[#2EC4F1]"
                        title="GitHub"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {member.social.linkedin && (
                      <a
                        href={`https://linkedin.com/in/${member.social.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-[#A9A9A9] transition-colors hover:text-[#2EC4F1]"
                        title="LinkedIn"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {member.social.email && (
                      <a
                        href={`mailto:${member.social.email}`}
                        className="flex items-center gap-1 text-xs text-[#A9A9A9] transition-colors hover:text-[#2EC4F1]"
                        title="Email"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                          <polyline points="22,6 12,13 2,6" />
                        </svg>
                      </a>
                    )}
                    {member.social.website && (
                      <a
                        href={`https://${member.social.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-[#A9A9A9] transition-colors hover:text-[#2EC4F1]"
                        title="Website"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <line x1="2" y1="12" x2="22" y2="12" />
                          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                        </svg>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 rounded-lg border border-[#2EC4F1]/20 bg-[#0B3D91]/20 p-8 text-center">
          <h2 className="text-2xl font-bold text-white">¿Quieres unirte?</h2>
          <p className="mt-4 text-[#A9A9A9]">
            Estamos siempre buscando colaboradores apasionados por la astronomía y el Machine Learning. ¡Contáctanos!
          </p>
        </div>
      </div>
    </div>
  )
}
