"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { client } from "@/data/client";
import { Container, ICON_STROKE, WhatsAppButton } from "./ui";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span
        className={`font-display text-[19px] font-bold leading-none tracking-[0.12em] ${dark ? "text-d-title" : "text-ink"}`}
      >
        {client.brand.name.toUpperCase()}
      </span>
      <span className="h-5 w-px bg-copper" aria-hidden="true" />
      <span className={`font-mono text-[10px] uppercase leading-none tracking-[0.18em] ${dark ? "text-d-meta" : "text-meta"}`}>
        {client.brand.suffix}
      </span>
    </span>
  );
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Fecha o menu mobile ao trocar de rota.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-navy">
        <Container className="flex h-9 items-center justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.12em] text-d-meta">
          <span className="hidden truncate md:block">{client.topBar.left}</span>
          <span className="truncate md:hidden">{client.topBar.mobile}</span>
          <span className="hidden truncate md:block md:text-right">{client.topBar.right}</span>
        </Container>
      </div>

      {/* Barra principal */}
      <div className="border-b border-line bg-paper/95 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-6 lg:h-[72px]">
          <Link href="/" aria-label={`${client.brand.fullName} — início`}>
            <Logo />
          </Link>

          <nav aria-label="Principal" className="hidden h-full items-stretch gap-8 lg:flex">
            {client.nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center font-display text-[13px] font-medium uppercase tracking-[0.12em] transition-colors ${
                    active ? "text-ink" : "text-meta hover:text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-px h-[2px] transition-colors ${active ? "bg-copper" : "bg-transparent"}`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <WhatsAppButton arrow={false} className="min-h-11 px-5 py-2.5">
                {client.cta.header}
              </WhatsAppButton>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="-mr-2 inline-flex size-11 items-center justify-center rounded-[2px] text-ink hover:bg-ice lg:hidden"
            >
              {open ? <X className="size-6" strokeWidth={ICON_STROKE} /> : <Menu className="size-6" strokeWidth={ICON_STROKE} />}
            </button>
          </div>
        </Container>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="max-h-[calc(100dvh-6.25rem)] overflow-y-auto border-b border-line bg-paper lg:hidden"
      >
        <Container className="py-2">
          <nav aria-label="Menu mobile" className="flex flex-col">
            {client.nav.map((item, i) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-line py-4 font-display text-[15px] font-medium uppercase tracking-[0.12em] ${
                    active ? "border-l-2 border-l-copper pl-3 text-ink" : "text-body"
                  }`}
                >
                  {item.label}
                  <span className="font-mono text-[11px] text-meta">0{i + 1}</span>
                </Link>
              );
            })}
          </nav>
          <WhatsAppButton className="mt-4 mb-4 w-full">{client.cta.header}</WhatsAppButton>
        </Container>
      </div>
    </header>
  );
}
