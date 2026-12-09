"use client";

import { useSearchParams } from "next/navigation";
import { client, type LocalId, type QuantidadeId, type ServiceId } from "@/data/client";
import { OrcamentoBuilder } from "./OrcamentoBuilder";

function pick<T extends string>(value: string | null, options: readonly { id: T }[]): T | undefined {
  return options.find((o) => o.id === value)?.id;
}

/**
 * Lê `?servico=`, `?local=` e `?quantidade=` da URL e pré-seleciona o montador.
 * Deve ser renderizado dentro de <Suspense> (exigência do useSearchParams em rotas estáticas).
 */
export function ContatoBuilder({ className }: { className?: string }) {
  const params = useSearchParams();
  const servico = pick<ServiceId>(params.get("servico"), client.builder.servicos);
  const local = pick<LocalId>(params.get("local"), client.builder.locais);
  const quantidade = pick<QuantidadeId>(params.get("quantidade"), client.builder.quantidades);

  return (
    <OrcamentoBuilder
      // A key força remontar o estado quando os parâmetros mudam.
      key={`${servico}-${local}-${quantidade}`}
      initialServico={servico}
      initialLocal={local}
      initialQuantidade={quantidade}
      className={className}
    />
  );
}
