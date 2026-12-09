"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import type { FaqItem } from "@/data/client";
import { ICON_STROKE } from "./ui";

export function Faq({ items }: { items: readonly FaqItem[] }) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-ink">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${uid}-q${i}`;
        const panelId = `${uid}-a${i}`;
        return (
          <div key={item.q} className="border-b border-line">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start gap-4 py-6 text-left"
              >
                <span className="mt-1 shrink-0 font-mono text-[11px] tracking-[0.16em] text-copper-dark">
                  {String(i + 1).padStart(2, "0")}{" //"}
                </span>
                <span
                  className={`flex-1 font-display text-[17px] font-medium leading-snug transition-colors sm:text-lg ${
                    isOpen ? "text-ink" : "text-body hover:text-ink"
                  }`}
                >
                  {item.q}
                </span>
                <ChevronDown
                  className={`mt-0.5 size-5 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-copper" : "text-meta"
                  }`}
                  strokeWidth={ICON_STROKE}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pl-0 text-base leading-relaxed text-body sm:pl-12 sm:pr-10">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
