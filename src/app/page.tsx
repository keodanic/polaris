import Image from "next/image";
import { ArrowDown, Check } from "lucide-react";
import { Faq } from "@/components/Faq";
import { OrcamentoBuilder } from "@/components/OrcamentoBuilder";
import {
  ArrowLink,
  Container,
  Eyebrow,
  FramedPhoto,
  ICON_STROKE,
  IconSquare,
  OutlineButton,
  Section,
  SpecBadge,
  Title,
  WhatsAppButton,
} from "@/components/ui";
import { client } from "@/data/client";

const { home } = client;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  name: client.brand.fullName,
  description: client.seo.description,
  url: client.seo.siteUrl,
  telephone: `+${client.contact.whatsappNumber}`,
  email: client.contact.email,
  sameAs: [client.contact.instagramUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: client.address.street,
    addressLocality: client.location.city,
    addressRegion: client.location.state,
    postalCode: client.address.zip,
    addressCountry: "BR",
  },
  areaServed: client.location.coverage,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* 1. Hero — Off-White */}
      <Section surface="light" className="py-14 lg:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>{home.hero.eyebrow}</Eyebrow>
            <Title as="h1" size="hero" before={home.hero.title} highlight={home.hero.titleHighlight} className="mt-6" />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-body md:text-[17px]">{home.hero.subtitle}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppButton>{client.cta.heroPrimary}</WhatsAppButton>
              <OutlineButton
                href="#simulador"
                icon={<ArrowDown className="size-4 shrink-0" strokeWidth={ICON_STROKE} aria-hidden="true" />}
              >
                {client.cta.heroSecondary}
              </OutlineButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <FramedPhoto
              photo={client.photos.hero}
              aspect="aspect-[4/3] lg:aspect-[5/4]"
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
              priority
            >
              <div className="relative -mt-6 ml-4 mr-4 border-l-2 border-copper bg-navy px-5 py-3.5 sm:absolute sm:bottom-6 sm:left-6 sm:m-0 sm:max-w-[80%]">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-copper-light">
                  {home.hero.plateLabel}
                </div>
                <div className="mt-1 text-sm text-d-title">{home.hero.plateTitle}</div>
              </div>
            </FramedPhoto>
          </div>
        </Container>
      </Section>

      {/* 2. Faixa de credibilidade — Escuro */}
      <section aria-label="Credenciais" className="bg-navy">
        <Container>
          <dl className="grid divide-y divide-d-title/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {client.metrics.map((m, i) => (
              <div
                key={m.value}
                className={`flex flex-col gap-2 py-8 lg:px-8 lg:first:pl-0 ${
                  i % 2 === 1 ? "sm:border-l sm:border-d-title/12 sm:pl-8 lg:border-l-0" : ""
                } ${i > 1 ? "sm:border-t sm:border-d-title/12 lg:border-t-0" : ""}`}
              >
                <dd className="order-1 font-display text-[28px] font-semibold uppercase tracking-tight text-d-title">
                  {m.value}
                </dd>
                <dt className="order-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-d-meta">
                  {m.label}
                </dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* 3. Serviços — Cinza-Gelo */}
      <Section surface="ice">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow code="01">{home.services.eyebrow}</Eyebrow>
              <Title before={home.services.title} highlight={home.services.titleHighlight} className="mt-5" />
            </div>
            <ArrowLink href="/servicos">{home.services.link}</ArrowLink>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {client.services.map((s) => (
              <article key={s.id} className="flex flex-col border border-line border-t-2 border-t-copper bg-card p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper-dark">{s.code}{" //"}</span>
                  <IconSquare name={s.icon} />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-ink sm:text-[22px]">{s.title}</h3>
                <p className="mt-3 text-base leading-relaxed">{s.summary}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-base">
                      <Check className="mt-1 size-4 shrink-0 text-copper" strokeWidth={ICON_STROKE} aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <ArrowLink href={`/servicos#${s.id}`}>{home.services.cardLink}</ArrowLink>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. Galeria de obras — Off-White */}
      <Section surface="light">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow code="02">{home.projects.eyebrow}</Eyebrow>
              <Title before={home.projects.title} highlight={home.projects.titleHighlight} className="mt-5" />
            </div>
            <OutlineButton href="/projetos">{home.projects.link}</OutlineButton>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {client.projects.map((p) => (
              <article key={p.id} className="group flex flex-col border border-line bg-card">
                <div className="relative aspect-[4/3] overflow-hidden bg-ice">
                  <Image
                    src={p.photo.src}
                    alt={p.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 300px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel">{p.tag}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-ink">{p.title}</h3>
                  <div className="mt-auto border-t border-line pt-3 font-mono text-[12px] text-meta">{p.compactSpec}</div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. Montador interativo — Escuro */}
      <Section surface="dark" id="simulador">
        <Container className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow code="03" dark>
              {home.simulator.eyebrow}
            </Eyebrow>
            <Title
              before={home.simulator.title}
              highlight={home.simulator.titleHighlight}
              after={home.simulator.titleEnd}
              dark
              className="mt-5"
            />
            <ul className="mt-8 space-y-4 border-t border-d-title/10 pt-6">
              {home.simulator.guarantees.map((g) => (
                <li key={g} className="flex items-start gap-3 text-base leading-relaxed text-d-body">
                  <Check className="mt-1 size-4 shrink-0 text-copper-light" strokeWidth={ICON_STROKE} aria-hidden="true" />
                  {g}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-2">
              {home.simulator.badges.map((b) => (
                <SpecBadge key={b} dark>
                  {b}
                </SpecBadge>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <OrcamentoBuilder className="border-t-[3px] border-t-copper" />
          </div>
        </Container>
      </Section>

      {/* 6. Diferenciais técnicos — Cinza-Gelo */}
      <Section surface="ice">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <FramedPhoto photo={client.photos.team} sizes="(min-width: 1024px) 600px, 100vw" />
          <div>
            <Eyebrow code="04">{home.differentials.eyebrow}</Eyebrow>
            <Title before={home.differentials.title} highlight={home.differentials.titleHighlight} className="mt-5" />
            <div className="mt-10 grid gap-x-8 sm:grid-cols-2">
              {home.differentials.items.map((d) => (
                <div key={d.title} className="border-t border-line py-6">
                  <IconSquare name={d.icon} />
                  <h3 className="mt-4 font-display text-[17px] font-semibold leading-snug text-ink">{d.title}</h3>
                  <p className="mt-2 text-base leading-relaxed">{d.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 7a. Faixa multimarcas — superfície de card */}
      <Section surface="white" className="py-10">
        <Container className="flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-meta">{home.brands.label}</span>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 lg:gap-x-14">
            {client.brands.map((b) => (
              <li key={b} className="font-display text-base font-semibold uppercase tracking-[0.2em] text-meta">
                {b}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 7b. FAQ — Off-White */}
      <Section surface="light">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow code="05">{home.faq.eyebrow}</Eyebrow>
            <Title before={home.faq.title} highlight={home.faq.titleHighlight} className="mt-5" />
            <div className="mt-8">
              <WhatsAppButton>{client.cta.header}</WhatsAppButton>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Faq items={client.faq} />
          </div>
        </Container>
      </Section>
    </>
  );
}
