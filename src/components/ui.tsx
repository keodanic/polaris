import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  FileCheck2,
  MapPin,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Thermometer,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { whatsappLink, type IconName, type Photo } from "@/data/client";

export const ICON_STROKE = 1.5;

export const icons: Record<IconName, LucideIcon> = {
  wind: Wind,
  thermometer: Thermometer,
  "shield-check": ShieldCheck,
  "file-check": FileCheck2,
  building: Building2,
  wrench: Wrench,
  ruler: Ruler,
  "map-pin": MapPin,
};

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

const surfaces = {
  light: "bg-paper",
  ice: "bg-ice",
  dark: "bg-navy",
  white: "bg-card border-y border-line",
} as const;

export type SectionSurface = keyof typeof surfaces;

export function Section({
  surface,
  id,
  children,
  className = "py-20 sm:py-24",
}: {
  surface: SectionSurface;
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`${surfaces[surface]} ${className}`}>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Tipografia editorial                                                */
/* ------------------------------------------------------------------ */

/** Prefixo cadastral `01 //` + régua de cobre. */
export function Eyebrow({ code, children, dark = false }: { code?: string; children: ReactNode; dark?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] ${
        dark ? "text-copper-light" : "text-copper-dark"
      }`}
    >
      {code && <span>{code}{" //"}</span>}
      <span className="h-px w-8 shrink-0 bg-copper" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

type TitleProps = {
  as?: "h1" | "h2";
  before: string;
  highlight: string;
  after?: string;
  dark?: boolean;
  size?: "hero" | "section" | "inner";
  className?: string;
};

const titleSizes = {
  hero: "text-[2.6rem] sm:text-5xl lg:text-[60px] leading-[1.04]",
  inner: "text-[2.5rem] sm:text-5xl lg:text-[56px] leading-[1.05]",
  section: "text-[2.25rem] sm:text-[2.75rem] lg:text-5xl leading-[1.06]",
};

/** Título serifado com destaque em cobre itálico. */
export function Title({ as: Tag = "h2", before, highlight, after, dark = false, size = "section", className = "" }: TitleProps) {
  return (
    <Tag
      className={`font-serif font-normal text-balance ${titleSizes[size]} ${dark ? "text-d-title" : "text-ink"} ${className}`}
    >
      {before}{" "}
      <span className={`italic font-normal ${dark ? "text-copper-light" : "text-copper-dark"}`}>{highlight}</span>
      {after ? ` ${after}` : ""}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Botões                                                              */
/* ------------------------------------------------------------------ */

const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[2px] px-6 py-3 text-center lg:whitespace-nowrap text-[13px] font-medium uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

/** CTA de conversão — único uso do verde-esmeralda. */
export function WhatsAppButton({
  children,
  message,
  className = "",
  arrow = true,
}: {
  children: ReactNode;
  message?: string;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${btnBase} bg-wa text-white hover:bg-wa-hover focus-visible:outline-wa ${className}`}
    >
      <MessageCircle className="size-4 shrink-0" strokeWidth={ICON_STROKE} aria-hidden="true" />
      <span>{children}</span>
      {arrow && <ArrowRight className="size-4 shrink-0" strokeWidth={ICON_STROKE} aria-hidden="true" />}
    </a>
  );
}

/** CTA de conversão interno: leva ao montador de orçamento (que finaliza no WhatsApp). */
export function ConversionLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`${btnBase} bg-wa text-white hover:bg-wa-hover focus-visible:outline-wa ${className}`}>
      <MessageCircle className="size-4 shrink-0" strokeWidth={ICON_STROKE} aria-hidden="true" />
      <span>{children}</span>
      <ArrowRight className="size-4 shrink-0" strokeWidth={ICON_STROKE} aria-hidden="true" />
    </Link>
  );
}

/** Botão secundário reto (contorno). */
export function OutlineButton({
  href,
  children,
  dark = false,
  className = "",
  icon,
}: {
  href: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
  icon?: ReactNode;
}) {
  const colors = dark
    ? "border border-d-title/30 text-d-title hover:border-copper-light hover:text-copper-light focus-visible:outline-copper-light"
    : "border border-ink/30 text-ink hover:border-copper hover:text-copper-dark focus-visible:outline-copper";
  const inner = (
    <>
      <span>{children}</span>
      {icon ?? <ArrowRight className="size-4 shrink-0" strokeWidth={ICON_STROKE} aria-hidden="true" />}
    </>
  );
  if (href.startsWith("#")) {
    return (
      <a href={href} className={`${btnBase} ${colors} ${className}`}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={`${btnBase} ${colors} ${className}`}>
      {inner}
    </Link>
  );
}

/** Link de texto técnico em caixa alta com seta. */
export function ArrowLink({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] transition-colors ${
        dark ? "text-copper-light hover:text-d-title" : "text-copper-dark hover:text-ink"
      }`}
    >
      {children}
      <ArrowRight
        className="size-4 transition-transform group-hover:translate-x-0.5"
        strokeWidth={ICON_STROKE}
        aria-hidden="true"
      />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Fotografia                                                          */
/* ------------------------------------------------------------------ */

/** Foto em moldura arquitetônica (borda + passe-partout branco). */
export function FramedPhoto({
  photo,
  aspect = "aspect-[4/3]",
  sizes,
  priority = false,
  dark = false,
  children,
}: {
  photo: Photo;
  aspect?: string;
  sizes: string;
  priority?: boolean;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`relative border p-2 ${dark ? "border-copper/30 bg-slate-deep" : "border-ink/15 bg-card"}`}>
      <div className={`relative overflow-hidden bg-ice ${aspect}`}>
        <Image src={photo.src} alt={photo.alt} fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
      {children}
    </div>
  );
}

/** Ícone limpo dentro de quadrado técnico (sem bolha colorida). */
export function IconSquare({ name, dark = false }: { name: IconName; dark?: boolean }) {
  const Icon = icons[name];
  return (
    <span
      className={`inline-flex size-10 shrink-0 items-center justify-center border ${
        dark ? "border-copper/40 text-copper-light" : "border-line text-copper-dark"
      }`}
    >
      <Icon className="size-5" strokeWidth={ICON_STROKE} aria-hidden="true" />
    </span>
  );
}

/** Micro-badge técnico em azul-aço. */
export function SpecBadge({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center border px-2 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] ${
        dark ? "border-d-meta/40 text-d-body" : "border-steel/30 text-steel"
      }`}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Inner hero (páginas internas)                                       */
/* ------------------------------------------------------------------ */

export function InnerHero({
  breadcrumb,
  before,
  highlight,
  intro,
  children,
}: {
  breadcrumb: string;
  before: string;
  highlight: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(#F6F7F9_1px,transparent_1px),linear-gradient(90deg,#F6F7F9_1px,transparent_1px)] [background-size:64px_64px]"
      />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.16em] text-d-meta">
          <Link href="/" className="hover:text-copper-light">
            Início
          </Link>
          <span className="mx-2 text-copper" aria-hidden="true">
            /
          </span>
          <span className="text-d-body" aria-current="page">
            {breadcrumb}
          </span>
        </nav>
        <Title as="h1" size="inner" before={before} highlight={highlight} dark className="mt-6 max-w-4xl" />
        {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-d-body md:text-[17px]">{intro}</p>}
        {children}
      </Container>
    </section>
  );
}
