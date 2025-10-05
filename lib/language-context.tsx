"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "es" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  es: {
    // Navigation
    "nav.home": "Inicio",
    "nav.howTo": "Cómo usarlo",
    "nav.app": "Aplicación",
    "nav.team": "Equipo",
    "nav.about": "Sobre el proyecto",
    "nav.contact": "Contacto",
    "nav.login": "Iniciar sesión",
    "nav.profile": "Perfil",

    // Homepage Hero
    "home.hero.title": "Explora exoplanetas con Machine Learning",
    "home.hero.description":
      "Descubre y predice características de exoplanetas usando modelos de Machine Learning avanzados. Una plataforma educativa para explorar el universo con datos reales de NASA.",
    "home.hero.tryNow": "Probar ahora",
    "home.hero.howItWorks": "Cómo funciona",
    "home.features.achievements": "LOGROS",
    "home.features.achievements.desc": "Desbloquea logros mientras exploras",
    "home.features.ranking": "RANKING",
    "home.features.ranking.desc": "Compite con otros exploradores",
    "home.features.simulator": "SIMULADOR",
    "home.features.simulator.desc": "Simula descubrimientos espaciales",
    "home.benefits.title": "¿Por qué usar ExoPlanet ML?",
    "home.benefits.subtitle":
      "Una plataforma completa para el aprendizaje de Machine Learning aplicado a la astronomía",
    "home.benefits.onDemand": "Aprendizaje On-Demand",
    "home.benefits.onDemand.desc": "Entrena modelos cuando quieras con datos actualizados de NASA",
    "home.benefits.metrics": "Métricas Detalladas",
    "home.benefits.metrics.desc": "Visualiza accuracy, F1-score, ROC-AUC y más para evaluar tus modelos",
    "home.benefits.feedback": "Feedback Continuo",
    "home.benefits.feedback.desc": "Mejora los modelos con tu retroalimentación sobre las predicciones",
    "home.benefits.tuning": "Ajuste Fino",
    "home.benefits.tuning.desc": "Personaliza hiperparámetros para optimizar el rendimiento",
    "home.cta.title": "Comienza a explorar el universo hoy",
    "home.cta.description": "Únete a la comunidad de exploradores espaciales y descubre exoplanetas con IA",
    "home.cta.button": "Empezar ahora",

    // How To Page
    "howto.title": "Cómo usar la plataforma",
    "howto.subtitle": "Tres simples pasos para entrenar y predecir con Machine Learning",
    "howto.step1.title": "Sube tus datos",
    "howto.step1.desc":
      "Carga un archivo CSV con datos de exoplanetas o usa nuestra URL predeterminada con datos de NASA. La plataforma validará automáticamente las columnas necesarias como pl_name, pl_rade, pl_orbper, st_mass, st_teff, st_rad y sy_dist.",
    "howto.step1.drag": "Arrastra tu CSV aquí",
    "howto.step2.title": "Ajusta hiperparámetros",
    "howto.step2.desc":
      "Selecciona tu modelo (Logistic Regression, XGBoost o Random Forest) y ajusta los hiperparámetros como n_estimators, max_depth y learning_rate. Configura el número de trials para optimización automática.",
    "howto.step3.title": "Entrena y predice",
    "howto.step3.desc":
      "Entrena tu modelo y observa las métricas en tiempo real. Una vez entrenado, usa el formulario de predicción para clasificar nuevos exoplanetas. Proporciona feedback para mejorar continuamente el modelo.",

    // App Dashboard
    "app.tabs.datasets": "Datasets",
    "app.tabs.train": "Entrenar",
    "app.tabs.predict": "Predecir",
    "app.dataset.title": "Gestión de Datasets",
    "app.dataset.desc": "Carga y visualiza tus datos de exoplanetas",
    "app.dataset.upload": "Subir Dataset",
    "app.dataset.url": "URL del Dataset",
    "app.dataset.urlPlaceholder": "https://ejemplo.com/datos.csv",
    "app.dataset.load": "Cargar Dataset",
    "app.dataset.preview": "Vista Previa del Dataset",
    "app.dataset.rows": "filas cargadas",
    "app.dataset.empty": "No hay datos cargados",
    "app.dataset.emptyDesc": "Sube un archivo CSV o carga datos desde una URL para comenzar",

    // Train Tab
    "train.mode.title": "Modo de Entrenamiento",
    "train.mode.desc": "Elige entre usar modelos pre-entrenados o crear tu propio modelo",
    "train.mode.provided": "Usar Modelo Proporcionado",
    "train.mode.custom": "Entrenar Modelo Personalizado",
    "train.provided.title": "Modelos Pre-entrenados Disponibles",
    "train.provided.desc": "Selecciona un modelo ya entrenado y listo para usar",
    "train.provided.select": "Seleccionar Modelo",
    "train.provided.exoplanet": "Clasificador de Exoplanetas",
    "train.provided.exoplanet.desc": "Modelo XGBoost entrenado con 5000+ exoplanetas de NASA",
    "train.provided.habitability": "Predictor de Habitabilidad",
    "train.provided.habitability.desc": "Random Forest optimizado para zonas habitables",
    "train.provided.stellar": "Clasificador Estelar",
    "train.provided.stellar.desc": "Modelo de regresión logística para tipos estelares",
    "train.provided.use": "Usar este modelo",
    "train.provided.metrics": "Métricas del Modelo",
    "train.provided.trained": "Entrenado con",
    "train.provided.samples": "muestras",
    "train.provided.ready": "Modelo cargado y listo para usar en la pestaña Predecir",
    "train.custom.title": "Configuración del Modelo",
    "train.custom.desc": "Selecciona el modelo y ajusta los hiperparámetros",
    "train.target": "Variable objetivo",
    "train.model": "Modelo",
    "train.trials": "Trials (optimización)",
    "train.button": "Entrenar Modelo",
    "train.training": "Entrenando...",
    "train.progress": "Progreso del entrenamiento",
    "train.results.title": "Resultados del Entrenamiento",
    "train.results.desc": "Métricas de rendimiento del modelo",
    "train.results.params": "Mejores Hiperparámetros",
    "train.results.success": "Modelo entrenado exitosamente.",
    "train.results.use": "Puedes usar este modelo en la pestaña 'Predecir' para clasificar nuevos exoplanetas.",
    "train.results.empty": "Configura los parámetros y entrena un modelo para ver los resultados aquí",

    // Predict Tab
    "predict.title": "Hacer Predicciones",
    "predict.desc": "Ingresa las características del exoplaneta",
    "predict.name": "Nombre del planeta",
    "predict.namePlaceholder": "Ej: Kepler-452b",
    "predict.radius": "Radio del planeta (Earth radii)",
    "predict.period": "Período orbital (días)",
    "predict.stellarMass": "Masa estelar (Solar masses)",
    "predict.stellarTemp": "Temperatura estelar (K)",
    "predict.stellarRadius": "Radio estelar (Solar radii)",
    "predict.distance": "Distancia del sistema (parsecs)",
    "predict.button": "Predecir",
    "predict.predicting": "Prediciendo...",
    "predict.result.title": "Resultado de la Predicción",
    "predict.result.class": "Clase Predicha",
    "predict.result.confidence": "Confianza",
    "predict.result.feedback": "¿Fue útil esta predicción?",
    "predict.result.yes": "Sí, útil",
    "predict.result.no": "No útil",
    "predict.result.thanks": "¡Gracias por tu feedback!",
    "predict.empty": "Entrena un modelo primero",
    "predict.emptyDesc": "Ve a la pestaña 'Entrenar' para crear un modelo antes de hacer predicciones",

    // About Page
    "about.title": "Sobre el Proyecto",
    "about.subtitle": "Una plataforma educativa para explorar exoplanetas con Machine Learning",
    "about.mission.title": "Nuestra Misión",
    "about.mission.desc":
      "ExoPlanet ML es una plataforma educativa diseñada para democratizar el acceso al aprendizaje de Machine Learning aplicado a la astronomía. Utilizamos datos reales de NASA para enseñar conceptos de ciencia de datos mientras exploramos el fascinante mundo de los exoplanetas.",
    "about.features.title": "Características Principales",
    "about.features.data": "Datos Reales de NASA",
    "about.features.data.desc": "Acceso a datasets actualizados del archivo de exoplanetas de NASA",
    "about.features.models": "Múltiples Modelos ML",
    "about.features.models.desc": "Experimenta con Logistic Regression, XGBoost y Random Forest",
    "about.features.interactive": "Aprendizaje Interactivo",
    "about.features.interactive.desc": "Ajusta hiperparámetros y observa resultados en tiempo real",
    "about.features.metrics": "Métricas Detalladas",
    "about.features.metrics.desc": "Visualiza accuracy, F1-score, ROC-AUC y más",
    "about.tech.title": "Tecnologías Utilizadas",

    // Team Page
    "team.title": "Nuestro Equipo",
    "team.subtitle": "Conoce a las personas detrás de ExoPlanet ML",
    "team.affiliations": "Afiliaciones",
    "team.interests": "Intereses",

    // Contact Page
    "contact.title": "Contáctanos",
    "contact.subtitle": "¿Tienes preguntas? Nos encantaría saber de ti",
    "contact.name": "Nombre",
    "contact.namePlaceholder": "Tu nombre",
    "contact.email": "Email",
    "contact.emailPlaceholder": "tu@email.com",
    "contact.subject": "Asunto",
    "contact.subjectPlaceholder": "¿En qué podemos ayudarte?",
    "contact.message": "Mensaje",
    "contact.messagePlaceholder": "Escribe tu mensaje aquí...",
    "contact.send": "Enviar Mensaje",
    "contact.sending": "Enviando...",
    "contact.success": "¡Mensaje enviado!",
    "contact.successDesc": "Gracias por contactarnos. Te responderemos pronto.",
    "contact.info.title": "Información de Contacto",
    "contact.info.email": "Email",
    "contact.info.location": "Ubicación",
    "contact.info.locationValue": "Universidad XYZ, Ciudad",

    // Auth Pages
    "auth.login.title": "Iniciar Sesión",
    "auth.login.subtitle": "Accede a tu cuenta de ExoPlanet ML",
    "auth.login.email": "Email",
    "auth.login.password": "Contraseña",
    "auth.login.button": "Iniciar Sesión",
    "auth.login.noAccount": "¿No tienes cuenta?",
    "auth.login.signup": "Regístrate",
    "auth.signup.title": "Crear Cuenta",
    "auth.signup.name": "Nombre completo",
    "auth.signup.button": "Crear Cuenta",
    "auth.signup.hasAccount": "¿Ya tienes cuenta?",
    "auth.signup.login": "Inicia sesión",

    // Profile Page
    "profile.title": "Mi Perfil",
    "profile.subtitle": "Gestiona tu cuenta y revisa tu progreso",
    "profile.info.title": "Información Personal",
    "profile.info.name": "Nombre",
    "profile.info.email": "Email",
    "profile.info.member": "Miembro desde",
    "profile.stats.title": "Estadísticas",
    "profile.stats.trained": "Modelos Entrenados",
    "profile.stats.predictions": "Predicciones Realizadas",
    "profile.stats.accuracy": "Accuracy Promedio",
    "profile.history.title": "Historial de Entrenamiento",
    "profile.history.model": "Modelo",
    "profile.history.date": "Fecha",
    "profile.history.accuracy": "Accuracy",
    "profile.logout": "Cerrar Sesión",
  },
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.howTo": "How to Use",
    "nav.app": "Application",
    "nav.team": "Team",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.login": "Sign In",
    "nav.profile": "Profile",

    // Homepage Hero
    "home.hero.title": "Explore Exoplanets with Machine Learning",
    "home.hero.description":
      "Discover and predict exoplanet characteristics using advanced Machine Learning models. An educational platform to explore the universe with real NASA data.",
    "home.hero.tryNow": "Try Now",
    "home.hero.howItWorks": "How It Works",
    "home.features.achievements": "ACHIEVEMENTS",
    "home.features.achievements.desc": "Unlock achievements as you explore",
    "home.features.ranking": "RANKING",
    "home.features.ranking.desc": "Compete with other explorers",
    "home.features.simulator": "SIMULATOR",
    "home.features.simulator.desc": "Simulate space discoveries",
    "home.benefits.title": "Why Use ExoPlanet ML?",
    "home.benefits.subtitle": "A complete platform for learning Machine Learning applied to astronomy",
    "home.benefits.onDemand": "On-Demand Learning",
    "home.benefits.onDemand.desc": "Train models whenever you want with updated NASA data",
    "home.benefits.metrics": "Detailed Metrics",
    "home.benefits.metrics.desc": "Visualize accuracy, F1-score, ROC-AUC and more to evaluate your models",
    "home.benefits.feedback": "Continuous Feedback",
    "home.benefits.feedback.desc": "Improve models with your feedback on predictions",
    "home.benefits.tuning": "Fine Tuning",
    "home.benefits.tuning.desc": "Customize hyperparameters to optimize performance",
    "home.cta.title": "Start exploring the universe today",
    "home.cta.description": "Join the community of space explorers and discover exoplanets with AI",
    "home.cta.button": "Get Started",

    // How To Page
    "howto.title": "How to Use the Platform",
    "howto.subtitle": "Three simple steps to train and predict with Machine Learning",
    "howto.step1.title": "Upload Your Data",
    "howto.step1.desc":
      "Upload a CSV file with exoplanet data or use our default URL with NASA data. The platform will automatically validate necessary columns like pl_name, pl_rade, pl_orbper, st_mass, st_teff, st_rad and sy_dist.",
    "howto.step1.drag": "Drag your CSV here",
    "howto.step2.title": "Adjust Hyperparameters",
    "howto.step2.desc":
      "Select your model (Logistic Regression, XGBoost or Random Forest) and adjust hyperparameters like n_estimators, max_depth and learning_rate. Configure the number of trials for automatic optimization.",
    "howto.step3.title": "Train and Predict",
    "howto.step3.desc":
      "Train your model and observe metrics in real-time. Once trained, use the prediction form to classify new exoplanets. Provide feedback to continuously improve the model.",

    // App Dashboard
    "app.tabs.datasets": "Datasets",
    "app.tabs.train": "Train",
    "app.tabs.predict": "Predict",
    "app.dataset.title": "Dataset Management",
    "app.dataset.desc": "Upload and visualize your exoplanet data",
    "app.dataset.upload": "Upload Dataset",
    "app.dataset.url": "Dataset URL",
    "app.dataset.urlPlaceholder": "https://example.com/data.csv",
    "app.dataset.load": "Load Dataset",
    "app.dataset.preview": "Dataset Preview",
    "app.dataset.rows": "rows loaded",
    "app.dataset.empty": "No data loaded",
    "app.dataset.emptyDesc": "Upload a CSV file or load data from a URL to get started",

    // Train Tab
    "train.mode.title": "Training Mode",
    "train.mode.desc": "Choose between using pre-trained models or creating your own model",
    "train.mode.provided": "Use Provided Model",
    "train.mode.custom": "Train Custom Model",
    "train.provided.title": "Available Pre-trained Models",
    "train.provided.desc": "Select a model already trained and ready to use",
    "train.provided.select": "Select Model",
    "train.provided.exoplanet": "Exoplanet Classifier",
    "train.provided.exoplanet.desc": "XGBoost model trained with 5000+ NASA exoplanets",
    "train.provided.habitability": "Habitability Predictor",
    "train.provided.habitability.desc": "Random Forest optimized for habitable zones",
    "train.provided.stellar": "Stellar Classifier",
    "train.provided.stellar.desc": "Logistic regression model for stellar types",
    "train.provided.use": "Use this model",
    "train.provided.metrics": "Model Metrics",
    "train.provided.trained": "Trained with",
    "train.provided.samples": "samples",
    "train.provided.ready": "Model loaded and ready to use in the Predict tab",
    "train.custom.title": "Model Configuration",
    "train.custom.desc": "Select the model and adjust hyperparameters",
    "train.target": "Target variable",
    "train.model": "Model",
    "train.trials": "Trials (optimization)",
    "train.button": "Train Model",
    "train.training": "Training...",
    "train.progress": "Training progress",
    "train.results.title": "Training Results",
    "train.results.desc": "Model performance metrics",
    "train.results.params": "Best Hyperparameters",
    "train.results.success": "Model trained successfully.",
    "train.results.use": "You can use this model in the 'Predict' tab to classify new exoplanets.",
    "train.results.empty": "Configure parameters and train a model to see results here",

    // Predict Tab
    "predict.title": "Make Predictions",
    "predict.desc": "Enter the exoplanet characteristics",
    "predict.name": "Planet name",
    "predict.namePlaceholder": "e.g., Kepler-452b",
    "predict.radius": "Planet radius (Earth radii)",
    "predict.period": "Orbital period (days)",
    "predict.stellarMass": "Stellar mass (Solar masses)",
    "predict.stellarTemp": "Stellar temperature (K)",
    "predict.stellarRadius": "Stellar radius (Solar radii)",
    "predict.distance": "System distance (parsecs)",
    "predict.button": "Predict",
    "predict.predicting": "Predicting...",
    "predict.result.title": "Prediction Result",
    "predict.result.class": "Predicted Class",
    "predict.result.confidence": "Confidence",
    "predict.result.feedback": "Was this prediction helpful?",
    "predict.result.yes": "Yes, helpful",
    "predict.result.no": "Not helpful",
    "predict.result.thanks": "Thanks for your feedback!",
    "predict.empty": "Train a model first",
    "predict.emptyDesc": "Go to the 'Train' tab to create a model before making predictions",

    // About Page
    "about.title": "About the Project",
    "about.subtitle": "An educational platform to explore exoplanets with Machine Learning",
    "about.mission.title": "Our Mission",
    "about.mission.desc":
      "ExoPlanet ML is an educational platform designed to democratize access to Machine Learning applied to astronomy. We use real NASA data to teach data science concepts while exploring the fascinating world of exoplanets.",
    "about.features.title": "Key Features",
    "about.features.data": "Real NASA Data",
    "about.features.data.desc": "Access to updated datasets from NASA's exoplanet archive",
    "about.features.models": "Multiple ML Models",
    "about.features.models.desc": "Experiment with Logistic Regression, XGBoost and Random Forest",
    "about.features.interactive": "Interactive Learning",
    "about.features.interactive.desc": "Adjust hyperparameters and observe results in real-time",
    "about.features.metrics": "Detailed Metrics",
    "about.features.metrics.desc": "Visualize accuracy, F1-score, ROC-AUC and more",
    "about.tech.title": "Technologies Used",

    // Team Page
    "team.title": "Our Team",
    "team.subtitle": "Meet the people behind ExoPlanet ML",
    "team.affiliations": "Affiliations",
    "team.interests": "Interests",

    // Contact Page
    "contact.title": "Contact Us",
    "contact.subtitle": "Have questions? We'd love to hear from you",
    "contact.name": "Name",
    "contact.namePlaceholder": "Your name",
    "contact.email": "Email",
    "contact.emailPlaceholder": "your@email.com",
    "contact.subject": "Subject",
    "contact.subjectPlaceholder": "How can we help?",
    "contact.message": "Message",
    "contact.messagePlaceholder": "Write your message here...",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",
    "contact.success": "Message sent!",
    "contact.successDesc": "Thanks for contacting us. We'll respond soon.",
    "contact.info.title": "Contact Information",
    "contact.info.email": "Email",
    "contact.info.location": "Location",
    "contact.info.locationValue": "XYZ University, City",

    // Auth Pages
    "auth.login.title": "Sign In",
    "auth.login.subtitle": "Access your ExoPlanet ML account",
    "auth.login.email": "Email",
    "auth.login.password": "Password",
    "auth.login.button": "Sign In",
    "auth.login.noAccount": "Don't have an account?",
    "auth.login.signup": "Sign up",
    "auth.signup.title": "Create Account",
    "auth.signup.name": "Full name",
    "auth.signup.button": "Create Account",
    "auth.signup.hasAccount": "Already have an account?",
    "auth.signup.login": "Sign in",

    // Profile Page
    "profile.title": "My Profile",
    "profile.subtitle": "Manage your account and review your progress",
    "profile.info.title": "Personal Information",
    "profile.info.name": "Name",
    "profile.info.email": "Email",
    "profile.info.member": "Member since",
    "profile.stats.title": "Statistics",
    "profile.stats.trained": "Models Trained",
    "profile.stats.predictions": "Predictions Made",
    "profile.stats.accuracy": "Average Accuracy",
    "profile.history.title": "Training History",
    "profile.history.model": "Model",
    "profile.history.date": "Date",
    "profile.history.accuracy": "Accuracy",
    "profile.logout": "Sign Out",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es")

  useEffect(() => {
    const saved = localStorage.getItem("language") as Language
    if (saved && (saved === "es" || saved === "en")) {
      setLanguageState(saved)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)["es"]] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
