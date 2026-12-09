import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ClosingCta } from "@/components/ClosingCta";
import { Container, Eyebrow, FramedPhoto, IconSquare, InnerHero, Section, Title } from "@/components/ui";
import { client } from "@/data/client";

const page = client.pages.sobre;

export const metadata: Metadata = pageMetadata("sobre", "/sobre");

export default function SobrePage() {
  return (
    <>
      <InnerHero breadcrumb={page.breadcrumb} before={page.title} highlight={page.titleHighlight} />

      {/* História e padrão de execução — Off-White */}
      <Section surface="light">
        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <FramedPhoto photo={client.photos.team} sizes="(min-width: 1024px) 480px, 100vw">
              <div className="relative -mt-5 mr-4 ml-4 border-l-2 border-copper bg-navy px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-copper-light sm:absolute sm:bottom-6 sm:left-6 sm:m-0">
                {page.photoSeal}
              </div>
            </FramedPhoto>
          </div>
          <div className="lg:col-span-7">
            <Eyebrow code="01">{page.storyEyebrow}</Eyebrow>
            <Title before={page.storyTitle} highlight={page.storyTitleHighlight} className="mt-5" />
            <div className="mt-7 space-y-5">
              {page.story.map((p) => (
                <p key={p} className="text-base leading-relaxed md:text-[17px]">
                  {p}
                </p>
              ))}
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
              {client.metrics.map((m) => (
                <div key={m.value} className="bg-paper p-4">
                  <dd className="font-display text-lg font-semibold uppercase text-ink">{m.value}</dd>
                  <dt className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-meta">{m.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Section>

      {/* Compromissos — Escuro */}
      <Section surface="dark">
        <Container>
          <Eyebrow code="02" dark>
            {page.commitmentsEyebrow}
          </Eyebrow>
          <Title
            before={page.commitmentsTitle}
            highlight={page.commitmentsTitleHighlight}
            dark
            className="mt-5 max-w-3xl"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.commitments.map((c, i) => (
              <article key={c.title} className="flex flex-col border border-copper/28 border-t-2 border-t-copper bg-slate-deep p-6">
                <div className="flex items-start justify-between">
                  <IconSquare name={c.icon} dark />
                  <span className="font-mono text-[11px] tracking-[0.16em] text-d-meta">0{i + 1}{" //"}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold leading-snug text-d-title">{c.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-d-body">{c.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <ClosingCta />
    </>
  );
}
