"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, User, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isAuthenticated] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  const navItems = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.howTo"), href: "/how-to" },
    { label: t("nav.app"), href: "/app" },
    { label: t("nav.team"), href: "/team" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.contact"), href: "/contact" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }

    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [isOpen])

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-[#0B3D91]/95 backdrop-blur-sm shadow-lg" : "bg-[#0B3D91]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white">
            <div className="h-8 w-8 rounded-full overflow-hidden bg-gradient-to-br from-[#2EC4F1] to-[#6A0DAD] flex items-center justify-center">
              <Image src="/logoexi.png" alt="Exo-Tracer Logo" width={32} height={32} />
            </div>
            <span>Exo-Tracer</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 hover:text-[#2EC4F1]"
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => setLanguage(language === "es" ? "en" : "es")}
              className="ml-2 rounded-md px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 hover:text-[#2EC4F1] flex items-center gap-1"
              aria-label="Toggle language"
            >
              <Globe className="h-4 w-4" />
              {language === "es" ? "EN" : "ES"}
            </button>
            {isAuthenticated ? (
              <Button asChild variant="ghost" className="ml-4 text-white hover:bg-white/10 hover:text-[#2EC4F1]">
                <Link href="/profile">
                  <User className="mr-2 h-4 w-4" />
                  {t("nav.profile")}
                </Link>
              </Button>
            ) : (
              <Button asChild className="ml-4 bg-[#2EC4F1] text-black hover:bg-[#2EC4F1]/90">
                <Link href="/login">{t("nav.login")}</Link>
              </Button>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden rounded-md p-2 text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#2EC4F1]"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <div className="relative h-6 w-6">
              <Menu
                className={`absolute inset-0 h-6 w-6 transition-all duration-200 ${
                  isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                }`}
              />
              <X
                className={`absolute inset-0 h-6 w-6 transition-all duration-200 ${
                  isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 top-16 z-40 bg-[#0A0A0A] transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col px-4 py-6">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-4 py-3 text-lg font-medium text-white transition-colors hover:bg-white/10 hover:text-[#2EC4F1]"
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setLanguage(language === "es" ? "en" : "es")
                setIsOpen(false)
              }}
              className="rounded-md px-4 py-3 text-lg font-medium text-white transition-colors hover:bg-white/10 hover:text-[#2EC4F1] flex items-center gap-2"
            >
              <Globe className="h-5 w-5" />
              {language === "es" ? "English" : "Español"}
            </button>
          </div>
          <div className="mt-6">
            {isAuthenticated ? (
              <Button
                asChild
                variant="outline"
                className="w-full border-[#2EC4F1] text-[#2EC4F1] hover:bg-[#2EC4F1]/10 bg-transparent"
                size="lg"
              >
                <Link href="/profile" onClick={() => setIsOpen(false)}>
                  <User className="mr-2 h-4 w-4" />
                  {t("nav.profile")}
                </Link>
              </Button>
            ) : (
              <Button asChild className="w-full bg-[#2EC4F1] text-black hover:bg-[#2EC4F1]/90" size="lg">
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  {t("nav.login")}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
