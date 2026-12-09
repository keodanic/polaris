"use client";

import Image from "next/image";
import { useState } from "react";
import { client, projectWhatsappMessage, type ProjectCategory } from "@/data/client";
import { Container, InnerHero, WhatsAppButton } from "./ui";

type Filter = ProjectCategory | "todos";

export function ProjectsPortfolio() {
  const page = client.pages.projetos;
  const [filter, setFilter] = useState<Filter>("todos");
  const visible = filter === "todos" ? client.projects : client.projects.filter((p) => p.category === filter);

  return (
    <>
      <InnerHero breadcrumb={page.breadcrumb} before={page.title} highlight={page.titleHighlight} intro={page.intro}>
        <div role="group" aria-label="Filtrar projetos por categoria" className="mt-10 flex flex-wrap gap-2">
          {client.projectFilters.map((f) => {
            const active = filter === f.id;
            const count =
              f.id === "todos" ? client.projects.length : client.projects.filter((p) => p.category === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.id)}
                className={`min-h-11 rounded-[2px] border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "border-copper bg-copper text-navy"
                    : "border-d-title/20 text-d-body hover:border-copper-light hover:text-copper-light"
                }`}
              >
                [{f.label}
                {f.id === "todos" ? ` (${count})` : ""}]
              </button>
            );
          })}
        </div>
      </InnerHero>

      <section className="bg-paper py-16 sm:py-20" aria-live="polite">
        <Container>
          <div className="mb-8 font-mono text-[11px] uppercase tracking-[0.16em] text-meta">
            {String(visible.length).padStart(2, "0")} {visible.length === 1 ? page.countSingular : page.countPlural}
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {visible.map((p) => (
              <article key={p.id} className="flex flex-col border border-line bg-card">
                <div className="relative aspect-[16/10] overflow-hidden bg-ice">
                  <Image
                    src={p.photo.src}
                    alt={p.photo.alt}
                    fill
                    sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-navy px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-copper-light">
                    {p.tag}
                  </span>
                </div>

                <dl className="grid grid-cols-3 border-t border-line font-mono">
                  {(
                    [
                      [page.sheetLabels.area, p.sheet.area],
                      [page.sheetLabels.sistema, p.sheet.sistema],
                      [page.sheetLabels.local, p.sheet.local],
                    ] as const
                  ).map(([label, value], i) => (
                    <div key={label} className={`min-w-0 px-3 py-4 sm:px-5 ${i > 0 ? "border-l border-line" : ""}`}>
                      <dt className="text-[10px] uppercase tracking-[0.14em] text-meta">{label}</dt>
                      <dd className="mt-1.5 text-[13px] leading-snug text-ink sm:text-sm">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-1 flex-col border-t border-line p-6 sm:p-8">
                  <h2 className="font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">{p.title}</h2>
                  <div className="mt-5 space-y-4">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper-dark">
                        {page.challengeLabel}
                      </div>
                      <p className="mt-1.5 text-base leading-relaxed">{p.challenge}</p>
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper-dark">
                        {page.solutionLabel}
                      </div>
                      <p className="mt-1.5 text-base leading-relaxed">{p.solution}</p>
                    </div>
                  </div>
                  <div className="mt-auto pt-8">
                    <WhatsAppButton message={projectWhatsappMessage(p)} className="w-full xl:w-auto">
                      {client.cta.similarProject}
                    </WhatsAppButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
