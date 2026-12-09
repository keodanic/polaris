import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ClosingCta } from "@/components/ClosingCta";
import { ProjectsPortfolio } from "@/components/ProjectsPortfolio";

export const metadata: Metadata = pageMetadata("projetos", "/projetos");

export default function ProjetosPage() {
  return (
    <>
      <ProjectsPortfolio />
      <ClosingCta />
    </>
  );
}
