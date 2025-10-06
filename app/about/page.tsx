import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="bg-[#0A0A0A] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-balance text-4xl font-bold text-white sm:text-5xl">About the Project</h1>

        <div className="mt-12 space-y-8 leading-relaxed text-[#A9A9A9]">
          <p className="text-lg">
            Exo-Tracer is an educational project developed for{" "}
            <span className="font-semibold text-white">NASA Space Apps Challenge</span>, designed to democratize access to
            astronomical data analysis through Machine Learning.
          </p>

          <div className="rounded-lg border border-[#2EC4F1]/20 bg-[#0B3D91]/20 p-6">
            <h2 className="text-xl font-semibold text-white">Educational Purpose</h2>
            <p className="mt-4">
              This platform is for educational and research purposes only. We use public NASA data to teach Machine Learning concepts applied to astronomy and the search for exoplanets.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">Data Sources</h2>
            <p className="mt-4">
              Exoplanet data comes from the{" "}
              <Link
                href="https://exoplanetarchive.ipac.caltech.edu/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#2EC4F1] hover:underline"
              >
                NASA Exoplanet Archive
              </Link>
              , a public database maintained by the California Institute of Technology (Caltech) under contract with NASA.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">Technologies Used</h2>
            <ul className="mt-4 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-[#2EC4F1]">•</span>
                <span>
                  <strong className="text-white">Frontend:</strong> Next.js, React, Tailwind CSS
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#2EC4F1]">•</span>
                <span>
                  <strong className="text-white">Machine Learning:</strong> Scikit-learn, XGBoost, Optuna, Random Forest
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#2EC4F1]">•</span>
                <span>
                  <strong className="text-white">Data:</strong> Pandas, NumPy
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-[#6A0DAD]/20 bg-[#6A0DAD]/10 p-6">
            <h2 className="text-xl font-semibold text-white">License and Use</h2>
            <p className="mt-4">
              This project is available under the MIT License for educational purposes. NASA data is in the public domain.
              If you use this project, please give appropriate credit to NASA and the development team.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">Contact</h2>
            <p className="mt-4">
              For questions, suggestions, or collaborations, please visit our{" "}
              <Link href="/contact" className="font-semibold text-[#2EC4F1] hover:underline">
                contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
