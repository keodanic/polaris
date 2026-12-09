import Link from "next/link";
import { client } from "@/data/client";
import { Container } from "./ui";

const colTitle = "font-mono text-[11px] uppercase tracking-[0.16em] text-copper-light";

export function Footer() {
  const { brand, footer, contact, address, hours, nav } = client;
  return (
    <footer className="bg-footer text-d-body">
      <Container className="grid gap-12 border-t border-d-title/10 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <span className="font-display text-[19px] font-bold tracking-[0.12em] text-d-title">
              {brand.name.toUpperCase()}
            </span>
            <span className="h-5 w-px bg-copper" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-d-meta">{brand.suffix}</span>
          </div>
          <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-d-meta">{brand.tagline}</div>
          <p className="mt-6 max-w-sm text-base leading-relaxed">{brand.summary}</p>
        </div>

        <div className="lg:col-span-2">
          <h2 className={colTitle}>{footer.navTitle}</h2>
          <ul className="mt-5 space-y-3">
            {nav.map((n) => (
              <li key={n.href} className="text-base">
                <Link href={n.href} className="transition-colors hover:text-copper-light">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className={colTitle}>{footer.specialtiesTitle}</h2>
          <ul className="mt-5 space-y-3">
            {footer.specialties.map((s) => (
              <li key={s} className="text-base">
                <Link href="/servicos" className="transition-colors hover:text-copper-light">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className={colTitle}>{footer.contactTitle}</h2>
          <ul className="mt-5 space-y-3">
            <li className="text-base">
              <a
                href={`https://wa.me/${contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-copper-light"
              >
                {contact.phoneDisplay}
              </a>
            </li>
            <li className="text-base leading-relaxed">{address.short}</li>
            <li className="text-base">{hours.compact}</li>
            <li className="text-base">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-copper-light"
              >
                {contact.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-d-title/10">
        <Container className="flex flex-col gap-2 py-6 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <span className="text-d-meta">{footer.copyright}</span>
          <a href={footer.credit.href} className="text-d-meta/80 transition-colors hover:text-d-body">
            {footer.credit.label}
          </a>
        </Container>
      </div>
    </footer>
  );
}
