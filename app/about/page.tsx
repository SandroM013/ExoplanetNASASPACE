import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="bg-[#0A0A0A] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-balance text-4xl font-bold text-white sm:text-5xl">Sobre el proyecto</h1>

        <div className="mt-12 space-y-8 leading-relaxed text-[#A9A9A9]">
          <p className="text-lg">
            ExoPlanet ML es un proyecto educativo desarrollado para{" "}
            <span className="font-semibold text-white">NASA Space Apps Challenge</span>, diseñado para democratizar el
            acceso al análisis de datos astronómicos mediante Machine Learning.
          </p>

          <div className="rounded-lg border border-[#2EC4F1]/20 bg-[#0B3D91]/20 p-6">
            <h2 className="text-xl font-semibold text-white">Propósito Educativo</h2>
            <p className="mt-4">
              Esta plataforma tiene fines exclusivamente educativos y de investigación. Utilizamos datos públicos de
              NASA para enseñar conceptos de Machine Learning aplicados a la astronomía y la búsqueda de exoplanetas.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">Fuentes de Datos</h2>
            <p className="mt-4">
              Los datos de exoplanetas provienen del{" "}
              <Link
                href="https://exoplanetarchive.ipac.caltech.edu/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#2EC4F1] hover:underline"
              >
                NASA Exoplanet Archive
              </Link>
              , una base de datos pública mantenida por el Instituto de Tecnología de California (Caltech) bajo contrato
              con NASA.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">Tecnologías Utilizadas</h2>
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
                  <strong className="text-white">Machine Learning:</strong> Scikit-learn, XGBoost, Optuna
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#2EC4F1]">•</span>
                <span>
                  <strong className="text-white">Datos:</strong> Pandas, NumPy
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-[#6A0DAD]/20 bg-[#6A0DAD]/10 p-6">
            <h2 className="text-xl font-semibold text-white">Licencia y Uso</h2>
            <p className="mt-4">
              Este proyecto está disponible bajo licencia MIT para fines educativos. Los datos de NASA son de dominio
              público. Si utilizas este proyecto, por favor da crédito apropiado a NASA y al equipo de desarrollo.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">Contacto</h2>
            <p className="mt-4">
              Para preguntas, sugerencias o colaboraciones, visita nuestra{" "}
              <Link href="/contact" className="font-semibold text-[#2EC4F1] hover:underline">
                página de contacto
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
