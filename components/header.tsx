"use client"

import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { RESOURCE_GROUPS } from "@/lib/resources"

const navigation = [
  { name: "About", href: "/about" },
  { name: "Specialties", href: "/specialties" },
  { name: "Assessment", href: "/assessment" },
  { name: "Fees", href: "/fees" },
  { name: "Get in Touch", href: "/contact" },
]

function ResourcesMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onPointer = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 text-[13px] font-medium tracking-wide uppercase text-[var(--ink)] hover:text-[var(--ink-muted)] transition-colors duration-300"
      >
        Resources
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true" className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-4 w-72 bg-[var(--background)] border border-[var(--border)] shadow-lg py-4">
          <ResourceLinks onNavigate={() => setOpen(false)} />
        </div>
      )}
    </div>
  )
}

function ResourceLinks({ onNavigate }: { onNavigate: () => void }) {
  return (
    <>
      {RESOURCE_GROUPS.map((group) => (
        <div key={group.heading} className="pb-3 last:pb-0">
          <p className="px-5 pb-1 text-[11px] font-medium tracking-[0.15em] uppercase text-[var(--ink-muted)]">{group.heading}</p>
          {group.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={onNavigate}
              className="block px-5 py-1.5 text-[15px] text-[var(--ink)] hover:bg-[var(--sage-muted)] transition-colors duration-200"
            >
              {item.label}
            </Link>
          ))}
        </div>
      ))}
      <Link
        href="/resources"
        onClick={onNavigate}
        className="block mx-5 mt-3 pt-3 border-t border-[var(--border)] text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors duration-200"
      >
        View all resources
      </Link>
    </>
  )
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#D1D5D5]/70 backdrop-blur-md"
          : "bg-[#D1D5D5]/70"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group" aria-label="Dr. Madrone Love">
          <img
            src="/logo.png"
            alt="Dr. Madrone Love logo"
            className="block h-[3.6rem] w-[3.6rem] object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-[var(--font-classic)] font-light text-lg md:text-xl text-[var(--ink)] tracking-tight">
              Madrone Love, PsyD
            </span>
            <span
              className="block text-[11px] font-medium uppercase text-[var(--ink-muted)] mt-1"
              style={{
                textAlign: "justify",
                textAlignLast: "justify",
                textJustify: "inter-character",
              }}
            >
              Clinical Psychologist
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex lg:items-center lg:gap-x-10">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-[13px] font-medium tracking-wide uppercase text-[var(--ink)] hover:text-[var(--ink-muted)] transition-colors duration-300"
            >
              {item.name}
            </Link>
          ))}
          <ResourcesMenu />
          <Link
            href="https://www.oliveclinical.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-medium tracking-wide uppercase text-[var(--ink)] hover:text-[var(--ink-muted)] transition-colors duration-300"
          >
            Olive Clinical
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden p-2 text-[var(--ink)]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`block h-px bg-current transition-all duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block h-px bg-current transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-px bg-current transition-all duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-500 ${
          mobileMenuOpen ? "max-h-[80vh] overflow-y-auto opacity-100" : "max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <div className="bg-[var(--background)] border-t border-[var(--border)] px-6 py-8 space-y-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block text-sm font-medium tracking-wide uppercase text-[var(--ink)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="-mx-5 border-t border-[var(--border)] pt-6">
            <ResourceLinks onNavigate={() => setMobileMenuOpen(false)} />
          </div>
          <Link
            href="https://www.oliveclinical.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm font-medium tracking-wide uppercase text-[var(--ink)]"
            onClick={() => setMobileMenuOpen(false)}
          >
            Olive Clinical
          </Link>
        </div>
      </div>
    </header>
  )
}
