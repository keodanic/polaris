import { client } from "@/data/client";
import { Container, Eyebrow, OutlineButton, Section, Title, WhatsAppButton } from "./ui";

/** Faixa de fechamento em Cinza-Gelo — evita dois blocos escuros antes do rodapé. */
export function ClosingCta() {
  const c = client.closingCta;
  return (
    <Section surface="ice" className="py-16 sm:py-20">
      <Container className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <Title before={c.title} highlight={c.titleHighlight} className="mt-5" />
          <p className="mt-5 max-w-xl text-base leading-relaxed md:text-[17px]">{c.text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
          <WhatsAppButton>{client.cta.heroPrimary}</WhatsAppButton>
          <OutlineButton href="/contato">{c.secondary}</OutlineButton>
        </div>
      </Container>
    </Section>
  );
}
