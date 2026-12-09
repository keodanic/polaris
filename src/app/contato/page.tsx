import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense, type ReactNode } from "react";
import { AtSign, Clock, MapPin, MessageCircle, Navigation } from "lucide-react";
import { ContatoBuilder } from "@/components/ContatoBuilder";
import { OrcamentoBuilder } from "@/components/OrcamentoBuilder";
import { Container, ICON_STROKE, InnerHero, Section, WhatsAppButton } from "@/components/ui";
import { client } from "@/data/client";

const page = client.pages.contato;

export const metadata: Metadata = pageMetadata("contato", "/contato");

function InfoCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="border border-line bg-card p-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-10 shrink-0 items-center justify-center border border-line text-copper-dark">
          {icon}
        </span>
        <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper-dark">{title}</h2>
      </div>
      <div className="mt-4 text-base leading-relaxed text-body">{children}</div>
    </div>
  );
}

const ic = "size-5";

export default function ContatoPage() {
  const { contact, address, hours, location } = client;
  const builderCls = "border border-line border-t-[3px] border-t-copper";

  return (
    <>
      <InnerHero breadcrumb={page.breadcrumb} before={page.title} highlight={page.titleHighlight} intro={page.intro} />

      <Section surface="ice" id="orcamento">
        <Container className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Suspense fallback={<OrcamentoBuilder className={builderCls} />}>
              <ContatoBuilder className={builderCls} />
            </Suspense>
          </div>

          <div className="grid gap-4 lg:col-span-5">
            <InfoCard
              title={page.cards.whatsapp}
              icon={<MessageCircle className={ic} strokeWidth={ICON_STROKE} aria-hidden="true" />}
            >
              <p className="font-display text-2xl font-semibold text-ink">{contact.phoneDisplay}</p>
              <WhatsAppButton className="mt-4 w-full">{client.cta.header}</WhatsAppButton>
            </InfoCard>

            <InfoCard title={page.cards.address} icon={<MapPin className={ic} strokeWidth={ICON_STROKE} aria-hidden="true" />}>
              <address className="not-italic">
                {address.street}
                <br />
                {address.district}, {address.cityState}
                <br />
                <span className="font-mono text-sm text-meta">CEP {address.zip}</span>
              </address>
            </InfoCard>

            <InfoCard
              title={page.cards.coverage}
              icon={<Navigation className={ic} strokeWidth={ICON_STROKE} aria-hidden="true" />}
            >
              <ul className="flex flex-wrap gap-2">
                {location.coverage.map((c) => (
                  <li key={c} className="border border-line px-2.5 py-1 text-base">
                    {c}
                  </li>
                ))}
              </ul>
            </InfoCard>

            <InfoCard title={page.cards.hours} icon={<Clock className={ic} strokeWidth={ICON_STROKE} aria-hidden="true" />}>
              <ul className="space-y-1.5">
                {[hours.weekdays, hours.saturday].map((h) => (
                  <li key={h.label} className="flex flex-wrap justify-between gap-x-4 text-base">
                    <span>{h.label}</span>
                    <span className="font-mono text-sm text-ink">{h.value}</span>
                  </li>
                ))}
              </ul>
            </InfoCard>

            <InfoCard title={page.cards.social} icon={<AtSign className={ic} strokeWidth={ICON_STROKE} aria-hidden="true" />}>
              <ul className="space-y-1.5">
                <li className="text-base">
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-line underline-offset-4 hover:decoration-copper"
                  >
                    {contact.instagramHandle}
                  </a>
                </li>
                <li className="text-base break-all">
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-ink underline decoration-line underline-offset-4 hover:decoration-copper"
                  >
                    {contact.email}
                  </a>
                </li>
              </ul>
            </InfoCard>
          </div>
        </Container>
      </Section>
    </>
  );
}
