"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { useLocale, useTheme } from "./Providers";
import { t } from "@/lib/i18n";
import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const { data: session } = useSession();
  const { locale, setLocale, dir } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        backgroundColor:
          theme === "dark"
            ? "rgba(16, 18, 31, 0.85)"
            : "rgba(255, 253, 247, 0.85)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Site Name */}
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight transition-colors hover:opacity-80"
            style={{ color: "var(--accent)" }}
          >
            {process.env.NEXT_PUBLIC_SITE_NAME || "Bilingual Library"}
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <Link href="/" className="btn-ghost text-sm">
              {t(locale, "home")}
            </Link>
            <Link href="/works" className="btn-ghost text-sm">
              {t(locale, "works")}
            </Link>
            {session?.user && (
              <Link href="/me" className="btn-ghost text-sm">
                {t(locale, "profile")}
              </Link>
            )}
            {session?.user?.isAdmin && (
              <Link href="/admin" className="btn-ghost text-sm">
                {t(locale, "admin")}
              </Link>
            )}

            {/* Divider */}
            <div
              className="w-px h-6 mx-2"
              style={{ backgroundColor: "var(--border-color)" }}
            />

            {/* Language toggle */}
            <button
              onClick={() => setLocale(locale === "en" ? "ar" : "en")}
              className="btn-ghost text-sm"
              aria-label="Toggle language"
            >
              {t(locale, "language")}
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="btn-ghost text-sm p-2"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <SunIcon />
              ) : (
                <MoonIcon />
              )}
            </button>

            {/* Auth */}
            {session?.user ? (
              <div className="flex items-center gap-2">
                {session.user.image && (
                  <Image
                    src={session.user.image}
                    alt={session.user.name || ""}
                    width={28}
                    height={28}
                    className="rounded-full"
                  />
                )}
                <button
                  onClick={() => signOut()}
                  className="btn-ghost text-sm"
                >
                  {t(locale, "signOut")}
                </button>
              </div>
            ) : (
              <button
                onClick={() => signIn("google")}
                className="btn-primary text-sm"
              >
                {t(locale, "signIn")}
              </button>
            )}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden btn-ghost p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-1">
            <Link
              href="/"
              className="block btn-ghost text-sm w-full text-start"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t(locale, "home")}
            </Link>
            <Link
              href="/works"
              className="block btn-ghost text-sm w-full text-start"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t(locale, "works")}
            </Link>
            {session?.user && (
              <Link
                href="/me"
                className="block btn-ghost text-sm w-full text-start"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t(locale, "profile")}
              </Link>
            )}
            {session?.user?.isAdmin && (
              <Link
                href="/admin"
                className="block btn-ghost text-sm w-full text-start"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t(locale, "admin")}
              </Link>
            )}
            <div
              className="border-t my-2"
              style={{ borderColor: "var(--border-color)" }}
            />
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLocale(locale === "en" ? "ar" : "en")}
                className="btn-ghost text-sm"
              >
                {t(locale, "language")}
              </button>
              <button onClick={toggleTheme} className="btn-ghost text-sm p-2">
                {theme === "dark" ? <SunIcon /> : <MoonIcon />}
              </button>
            </div>
            <div className="pt-1">
              {session?.user ? (
                <button
                  onClick={() => signOut()}
                  className="btn-secondary text-sm w-full"
                >
                  {t(locale, "signOut")}
                </button>
              ) : (
                <button
                  onClick={() => signIn("google")}
                  className="btn-primary text-sm w-full"
                >
                  {t(locale, "signIn")}
                </button>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

function SunIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M4 6h16M4 12h16M4 18h16"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}
