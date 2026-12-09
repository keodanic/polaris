import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Check } from "lucide-react";
import {
  ConversionLink,
  Container,
  Eyebrow,
  FramedPhoto,
  ICON_STROKE,
  IconSquare,
  InnerHero,
  OutlineButton,
  Section,
  SpecBadge,
  Title,
  WhatsAppButton,
} from "@/components/ui";
import { client } from "@/data/client";

const page = client.pages.servicos;

export const metadata: Metadata = pageMetadata("servicos", "/servicos");

export default function ServicosPage() {
  return (
    <>
      <InnerHero breadcrumb={page.breadcrumb} before={page.title} highlight={page.titleHighlight} intro={page.intro}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <WhatsAppButton>{client.cta.heroPrimary}</WhatsAppButton>
          <OutlineButton href="/contato" dark>
            {client.closingCta.secondary}
          </OutlineButton>
        </div>
        <nav aria-label="Serviços" className="mt-12 grid gap-px border border-d-title/10 bg-d-title/10 sm:grid-cols-2 lg:grid-cols-4">
          {client.services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="flex items-center gap-3 bg-navy px-4 py-4 text-d-body transition-colors hover:bg-slate-deep hover:text-d-title"
            >
              <span className="font-mono text-[11px] tracking-[0.16em] text-copper-light">{s.code}{" //"}</span>
              <span className="font-display text-[15px] font-medium">{s.shortTitle}</span>
            </a>
          ))}
        </nav>
      </InnerHero>

      {client.services.map((s, i) => {
        const d = s.detail;
        const dark = d.surface === "dark";
        const reversed = i % 2 === 1;
        return (
          <Section key={s.id} id={s.id} surface={d.surface}>
            <Container className="grid items-start gap-12 lg:grid-cols-12">
              <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
                <div className="flex items-center justify-between gap-4">
                  <Eyebrow code={s.code} dark={dark}>
                    {d.eyebrow}
                  </Eyebrow>
                  <IconSquare name={s.icon} dark={dark} />
                </div>
                <Title before={d.title} highlight={d.titleHighlight} dark={dark} className="mt-5" />
                <div className="mt-6 flex flex-wrap gap-2">
                  {d.specs.map((spec) => (
                    <SpecBadge key={spec} dark={dark}>
                      {spec}
                    </SpecBadge>
                  ))}
                </div>
                <div className="mt-7 space-y-4">
                  {d.paragraphs.map((p) => (
                    <p key={p} className={`text-base leading-relaxed md:text-[17px] ${dark ? "text-d-body" : "text-body"}`}>
                      {p}
                    </p>
                  ))}
                </div>

                <div
                  className={`mt-9 border p-6 sm:p-7 ${
                    dark ? "border-copper/30 bg-slate-deep" : "border-line bg-card"
                  }`}
                >
                  <div
                    className={`font-mono text-[11px] uppercase tracking-[0.16em] ${dark ? "text-copper-light" : "text-copper-dark"}`}
                  >
                    {d.deliverablesTitle}
                  </div>
                  <ul className="mt-4 grid gap-3">
                    {d.deliverables.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-3 text-base leading-relaxed ${dark ? "text-d-body" : "text-body"}`}
                      >
                        <Check className="mt-1 size-4 shrink-0 text-copper" strokeWidth={ICON_STROKE} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <ConversionLink href={`/contato?servico=${s.id}#orcamento`} className="mt-8 w-full sm:w-auto">
                  {client.cta.serviceDetail}
                </ConversionLink>
              </div>

              <div className={`lg:col-span-5 lg:sticky lg:top-36 ${reversed ? "lg:order-1" : ""}`}>
                <FramedPhoto photo={d.photo} dark={dark} sizes="(min-width: 1024px) 480px, 100vw" />
              </div>
            </Container>
          </Section>
        );
      })}
    </>
  );
}
