"use client";

import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { client, whatsappLink, type LocalId, type Option, type QuantidadeId, type ServiceId } from "@/data/client";
import { ICON_STROKE } from "./ui";

const { builder } = client;

export interface OrcamentoBuilderProps {
  initialLocal?: LocalId;
  initialServico?: ServiceId;
  initialQuantidade?: QuantidadeId;
  className?: string;
}

function labelOf<T extends string>(options: readonly Option<T>[], id: T | undefined) {
  return options.find((o) => o.id === id)?.label;
}

export function buildOrcamentoMessage(v: {
  local?: LocalId;
  servico?: ServiceId;
  quantidade?: QuantidadeId;
  nome: string;
  cidade: string;
}) {
  const lines: string[] = [builder.messageGreeting, ""];
  lines.push(`• ${builder.stepLocal}: ${labelOf(builder.locais, v.local) ?? builder.toBeDefined}`);
  lines.push(`• ${builder.stepServico}: ${labelOf(builder.servicos, v.servico) ?? builder.toBeDefined}`);
  lines.push(`• ${builder.stepQuantidade}: ${labelOf(builder.quantidades, v.quantidade) ?? builder.toBeDefined}`);
  if (v.nome.trim()) lines.push(`• ${builder.nameLabel}: ${v.nome.trim()}`);
  if (v.cidade.trim()) lines.push(`• ${builder.cityLabel}: ${v.cidade.trim()}`);
  lines.push("", builder.messageFooter);
  return lines.join("\n");
}

function OptionGroup<T extends string>({
  step,
  label,
  name,
  options,
  value,
  onChange,
}: {
  step: number;
  label: string;
  name: string;
  options: readonly Option<T>[];
  value: T | undefined;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 flex items-center gap-3">
        <span
          className={`flex size-6 shrink-0 items-center justify-center border font-mono text-[11px] transition-colors ${
            value ? "border-copper bg-copper text-white" : "border-line text-meta"
          }`}
        >
          {value ? <Check className="size-3.5" strokeWidth={2} aria-hidden="true" /> : step}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-meta">
          Passo {step} — <span className="text-ink">{label}</span>
        </span>
      </legend>
      <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">
        {options.map((opt) => {
          const active = value === opt.id;
          return (
            <label
              key={opt.id}
              className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-[2px] border px-3.5 py-2.5 text-[15px] leading-snug transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-copper ${
                active ? "border-copper bg-copper/[0.07] text-ink" : "border-line bg-card text-body hover:border-meta"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={opt.id}
                checked={active}
                onChange={() => onChange(opt.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`size-2.5 shrink-0 border ${active ? "border-copper bg-copper" : "border-meta/50"}`}
              />
              {opt.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function OrcamentoBuilder({ initialLocal, initialServico, initialQuantidade, className = "" }: OrcamentoBuilderProps) {
  const uid = useId();
  const [local, setLocal] = useState<LocalId | undefined>(initialLocal);
  const [servico, setServico] = useState<ServiceId | undefined>(initialServico);
  const [quantidade, setQuantidade] = useState<QuantidadeId | undefined>(initialQuantidade);
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");

  const message = useMemo(
    () => buildOrcamentoMessage({ local, servico, quantidade, nome, cidade }),
    [local, servico, quantidade, nome, cidade],
  );
  const done = [local, servico, quantidade].filter(Boolean).length;
  const complete = done === 3;

  const inputCls =
    "h-12 w-full min-w-0 rounded-[2px] border border-line bg-card px-3.5 text-base text-ink placeholder:text-meta/80 focus:border-copper focus:outline-none";

  return (
    <div className={`bg-card ${className}`}>
      <div className="space-y-7 p-5 sm:p-8">
        <OptionGroup
          step={1}
          label={builder.stepLocal}
          name={`${uid}-local`}
          options={builder.locais}
          value={local}
          onChange={setLocal}
        />
        <OptionGroup
          step={2}
          label={builder.stepServico}
          name={`${uid}-servico`}
          options={builder.servicos}
          value={servico}
          onChange={setServico}
        />
        <OptionGroup
          step={3}
          label={builder.stepQuantidade}
          name={`${uid}-quantidade`}
          options={builder.quantidades}
          value={quantidade}
          onChange={setQuantidade}
        />

        <div>
          <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-meta">{builder.optionalTitle}</div>
          <div className="grid gap-2 sm:grid-cols-2">
            <label className="min-w-0">
              <span className="sr-only">{builder.namePlaceholder}</span>
              <input
                type="text"
                autoComplete="name"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder={builder.namePlaceholder}
                className={inputCls}
              />
            </label>
            <label className="min-w-0">
              <span className="sr-only">{builder.cityPlaceholder}</span>
              <input
                type="text"
                autoComplete="address-level2"
                value={cidade}
                onChange={(e) => setCidade(e.target.value)}
                placeholder={builder.cityPlaceholder}
                className={inputCls}
              />
            </label>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-meta">
            <span>{builder.previewLabel}</span>
            <span aria-live="polite">{done}/3</span>
          </div>
          <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words border border-line bg-paper p-3 font-mono text-xs leading-relaxed text-body">
            {message}
          </pre>
        </div>
      </div>

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-3 bg-wa px-5 py-4 text-center text-[13px] font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-wa-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wa"
      >
        <MessageCircle className="size-4 shrink-0" strokeWidth={ICON_STROKE} aria-hidden="true" />
        {client.cta.builderSubmit}
        <ArrowRight className="size-4 shrink-0" strokeWidth={ICON_STROKE} aria-hidden="true" />
      </a>
      {!complete && (
        <div className="border-t border-line bg-paper px-5 py-2.5 text-center text-[13px] text-meta">
          {builder.incompleteHint}
        </div>
      )}
    </div>
  );
}
