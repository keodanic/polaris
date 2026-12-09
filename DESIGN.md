# DESIGN SYSTEM & ARQUITETURA MULTI-PÁGINA: Polaris Climatização — Engenharia & Conforto Térmico

> **REGRA OBRIGATÓRIA DE OVERRIDE DINÂMICO DE CORES:**
> Se o usuário informar uma paleta customizada no prompt, substitua os tokens de cor mantendo o contraste mínimo WCAG AA/AAA e a alternância de superfícies claro/gelo/escuro. Caso contrário, aplique exatamente a paleta padrão *Thermal Steel, Architectural Alabaster & Copper* definida neste documento.

---

## 1. Dados Oficiais do Modelo (Fonte da Verdade — Centralizar 100% em `src/data/client.ts`)
Toda a identidade, textos, serviços, projetos, marcas atendidas, FAQ e contatos devem viver em `src/data/client.ts` (com tipagem estrita em TypeScript) para permitir clonagem rápida para qualquer empresa real de climatização em poucos minutos:

- **Marca:** `Polaris Climatização`
- **Subtítulo / Posicionamento:** `Engenharia & Conforto Térmico`
- **Localização Principal:** `Ribeirão Preto – SP e Região` (atendendo também Jardinópolis, Sertãozinho, Cravinhos, Bonfim Paulista e Condomínios Fechados da Zona Sul)
- **Endereço Fictício Estruturado:** `Av. Prof. João Fiúsa, 1840 — Sala 402, Jardim Botânico, Ribeirão Preto – SP, CEP 14021-615`
- **Horário de Atendimento:** `Segunda a Sexta, das 08h00 às 18h00 | Sábado, das 08h00 às 12h00`
- **WhatsApp Oficial (`wa.me`):** `https://wa.me/5516999999999` (Telefone formatado: `(16) 99999-9999`)
- **Instagram Oficial:** `@polarisclimatizacao` (`https://www.instagram.com/polarisclimatizacao/`)
- **E-mail Comercial:** `engenharia@polarisclimatizacao.com.br`
- **Métricas de Credibilidade (Faixa Escura):**
  1. `+12 anos` — `DE MERCADO EM ENGENHARIA TÉRMICA`
  2. `+1.800` — `EQUIPAMENTOS INSTALADOS E COMISSIONADOS`
  3. `PMOC + ART` — `LAUDOS E CONTRATOS CONFORME LEI 13.589/18`
  4. `GARANTIA & NF` — `INSTALAÇÃO LIMPA COM NOTA FISCAL E REGISTRO`
- **4 Frentes de Serviços Principais:**
  1. **Instalação Residencial & Comercial (Split, Inverter, Cassete e Piso-Teto):** Execução técnica dentro das normas do fabricante (linha de cobre virgem, vácuo com vacuômetro digital, teste de estanqueidade com nitrogênio e preservação total da garantia).
  2. **Sistemas VRF & Infraestrutura para Obras:** Dimensionamento térmico, compatibilização com projetos de arquitetura e passagem de infraestrutura embutida em obras residenciais de alto padrão e empreendimentos corporativos.
  3. **Contratos PMOC com ART (Lei 13.589/18):** Plano de Manutenção, Operação e Controle para clínicas, escritórios, comércios e galpões com emissão de ART, laudos periódicos e total conformidade junto à Vigilância Sanitária.
  4. **Manutenção Preventiva, Corretiva & Higienização Técnica:** Limpeza profunda de evaporadoras e condensadoras, eliminação de fungos/bactérias, checagem de carga térmica e redução do consumo de energia elétrica.
- **Multimarcas Atendidas:** `Daikin`, `Fujitsu`, `LG`, `Midea`, `Gree`, `Carrier`.
- **Assinatura de Rodapé:** `Desenvolvido por Shift Tab` (discreta, alinhada à direita na barra de copyright).

---

## 2. Direção Fotográfica Obrigatória (6 Fotos Reais / Editoriais + `og:image`)
**REGRA CRÍTICA ANTI-ESTÉRIL:** Nenhuma dobra principal ou seção de portfólio pode ficar "seca" apenas com texto ou ícones. Salvar as 6 fotografias abaixo em `public/images/polaris/` (fotografia arquitetônica/técnica realista, alta nitidez, iluminação natural ou industrial controlada, zero marcas d'água, zero vetores 3D ou pessoas sorrindo artificialmente):

1. `public/images/polaris/hero-climatizacao.jpg` (`1600x1200` ou `4:3` / `4:5`, alta resolução):
   - **Cena:** Ambiente arquitetônico residencial ou corporativo de alto padrão com ar-condicionado cassete de 1 via ou linear embutido no forro de gesso, iluminação indireta, acabamento impecável em madeira/pedra.
   - **Uso:** **Hero da Página 1 (`/`)** com moldura arquitetônica e placa de especificações técnicas sobreposta.
2. `public/images/polaris/projeto-residencial.jpg` (`1200x900`, `aspect-[4/3]`):
   - **Cena:** Sala de estar ou suíte master de alto padrão com climatização integrada ao projeto luminotécnico/marcenaria (difusor linear ou split inverter branco minimalista perfeitamente alinhado).
   - **Uso:** Card de Projeto 01 (`Residência Condomínio Ipê Branco — 320 m²`) na Home e em `/projetos`.
3. `public/images/polaris/projeto-clinica.jpg` (`1200x900`, `aspect-[4/3]`):
   - **Cena:** Recepção ou consultório médico/odontológico moderno com unidade Cassete 4 vias ou dutado embutido no teto, transmitindo assepsia, conforto silencioso e conformidade PMOC.
   - **Uso:** Card de Projeto 02 (`Clínica Integrada Jardim Botânico — PMOC + 14 TR`) na Home e em `/projetos`.
4. `public/images/polaris/projeto-vrf-corporativo.jpg` (`1200x900`, `aspect-[4/3]`):
   - **Cena:** Escritório corporativo contemporâneo ou área técnica externa organizada com condensadoras VRF alinhadas sobre base antivibração, tubulação isolada e acabamento industrial limpo.
   - **Uso:** Card de Projeto 03 (`Sede Corporativa Av. Fiúsa — Sistema VRF 28 HP`) na Home e em `/projetos`.
5. `public/images/polaris/projeto-infraestrutura-obra.jpg` (`1200x900`, `aspect-[4/3]`):
   - **Cena:** Infraestrutura de obra em andamento limpa e organizada: tubulação de cobre isolada com espuma elastomérica preta, caixa de passagem embutida em alvenaria e dreno nivelado com rigor técnico.
   - **Uso:** Card de Projeto 04 (`Pré-Instalação & Infraestrutura em Obra — Bonfim Paulista`) na Home e em `/projetos`.
6. `public/images/polaris/equipe-tecnica.jpg` (`1200x900`, `aspect-[4/3]`):
   - **Cena:** Técnico/engenheiro uniformizado (uniforme azul-marinho/grafite limpo, sem logo de terceiros) utilizando manifold digital, vacuômetro ou medidor térmico com precisão em instalação limpa.
   - **Uso:** Bloco de **Diferenciais Técnicos** na Home e foto principal da página **`/sobre`**.

### Metadata e Open Graph (`og:image` para Preview no WhatsApp)
- Configurar `export const metadata: Metadata` no `app/layout.tsx` (e títulos específicos por rota) com:
  - `title`: `Polaris Climatização | Engenharia Térmica, VRF e PMOC em Ribeirão Preto`
  - `description`: `Instalação limpa de alto padrão, sistemas VRF, infraestrutura para obras e contratos PMOC com ART em Ribeirão Preto e região. Solicite orçamento em 30 segundos.`
  - `openGraph.images`: gerar `app/opengraph-image.tsx` (Next.js `ImageResponse`, `1200x630` px) com fundo `#0B1622`, grade arquitetônica sutil, marca `POLARIS CLIMATIZAÇÃO`, subtítulo `Engenharia & Conforto Térmico • Ribeirão Preto – SP`, acento cobre `#B87333` e selo `VRF • SPLIT INVERTER • PMOC COM ART`. Isso garante preview impecável no WhatsApp na hora da prospecção.

---

## 3. Filosofia Visual e Proibições Estritas (Engenharia Editorial — Anti-Slop)
- **Conceito:** *Architectural Thermal Engineering* — peso visual de engenharia de precisão (referência: catálogos técnicos da Daikin/Bosch/Gaggenau combinados a revistas de arquitetura). Sofisticação industrial, fotografia forte, linhas técnicas de `1px` e contraste nítido entre seções.
- **PROIBIÇÕES ABSOLUTAS:**
  - NUNCA empilhar seções brancas seguidas (proibido visual "fino" e estéril).
  - NUNCA usar gradientes roxos/azuis de SaaS, sombras neon, ícones dentro de bolhas/círculos coloridos, fonte Inter ou ilustrações vetoriais genéricas de flocos de neve.
  - NUNCA usar `rounded-xl`, `rounded-2xl` ou `rounded-3xl` em cards, fotos ou botões. Utilizar **cantos precisos de engenharia (`rounded-[2px]` ou `rounded-none`)**.
  - NUNCA aplicar `tracking` negativo em parágrafos (`<p>` e `<li>` devem ter SEMPRE `tracking-normal`, mínimo `16px` e `leading-relaxed`).
- **ARQUITETURA MULTI-PÁGINA REAL (5 Rotas Next.js Independentes):**
  Implementar com rotas reais no App Router (`/`, `/servicos`, `/projetos`, `/sobre`, `/contato`) compartilhando Header fixo e Footer global (com indicador de rota ativa via `usePathname()` e menu mobile funcional):
  1. `/` (`INÍCIO`)
  2. `/servicos` (`SERVIÇOS`)
  3. `/projetos` (`PROJETOS`)
  4. `/sobre` (`SOBRE`)
  5. `/contato` (`CONTATO`)

---

## 4. Paleta de Cores (Thermal Steel, Architectural Alabaster & Copper — Alternância Obrigatória)
Ritmo visual rigoroso alternando **3 níveis de superfície** (Off-White `#F6F7F9`, Cinza-Gelo `#E9EEF3` e Aço-Petróleo Profundo `#0B1622`) para criar profundidade e autoridade:

- **Superfície Clara Principal (Architectural Off-White):** `#F6F7F9`
- **Superfície de Card Elevado (Pure Architectural Surface):** `#FFFFFF` (usado exclusivamente em cards com borda `1px solid #D7DFE7`, nunca como fundo chapado contínuo de página)
- **Superfície de Quebra (Technical Ice Gray):** `#E9EEF3`
- **Superfície Escura Principal (Deep Thermal Navy):** `#0B1622`
- **Superfície Escura Secundária (Engineered Slate):** `#122233` com borda `1px solid rgba(184, 115, 51, 0.28)`
- **Acento Técnico Principal (Tubulação de Cobre / Architectural Copper):** `#B87333` (hover no escuro `#D08B4B` | sobre claro para textos/tags `#965A22`)
- **Acento Técnico Secundário (Cold Steel Blue):** `#2B5B84` (micro-badges de especificações `VRF`, `PMOC`, `BTU/h`, `ART`)
- **Acento de Conversão (Sober Emerald — EXCLUSIVO para CTAs de WhatsApp):** `#0F7656` (hover `#0B5E44`)
- **Textos sobre Fundo Claro / Gelo:**
  - Título: `#0B1622`
  - Corpo: `#334150`
  - Metadados / Legendas: `#5D6D7E`
- **Textos sobre Fundo Escuro:**
  - Título: `#F6F7F9`
  - Corpo: `#C8D3DF`
  - Metadados / Legendas: `#8A9BB0`

---

## 5. Tipografia e Regras de Estilo Editorial
Importar via `next/font/google`:
- **Títulos de Impacto (`h1`, `h2` — Contraste Arquitetônico):** `Instrument Serif` (pesos `400` e `italic`) combinada com `Space Grotesk` (pesos `500`, `600`, `700` para títulos técnicos de cards, números e subtítulos estruturais).
- **Corpo, Botões e Interface:** `IBM Plex Sans`, pesos `400`, `500`, `600`.
- **Especificações Técnicas (BTU, TR, m², ART, Lei 13.589/18, Códigos `01 //`):** `JetBrains Mono`, pesos `400`, `500`.

### Regras Tipográficas e Geométricas Obrigatórias:
1. **Destaque Editorial em Cobre:** Em todo `h1` e `h2` principal de seção, destacar 1 ou 2 palavras-chave com `<span className="italic font-normal text-[#B87333]">palavra</span>` (no escuro `#D08B4B`, no claro `#965A22`).
2. **Assinatura de Planta Técnica:** Prefixos cadastrais `01 //`, `02 //` em `JetBrains Mono text-[11px] uppercase tracking-[0.16em]` acompanhados de régua horizontal fina (`w-8 h-[1px] bg-[#B87333]`).
3. **Ícones:** `lucide-react` exclusivamente com `strokeWidth={1.5}` (`Wind`, `Thermometer`, `ShieldCheck`, `FileCheck2`, `Building2`, `Wrench`, `Ruler`, `Check`, `ArrowRight`, `MapPin`, `Phone`, `Clock`, `ChevronDown`, `MessageCircle`). Sem fundos circulares coloridos atrás dos ícones — usar apenas o ícone limpo ou dentro de um quadrado técnico `w-10 h-10 border border-[#D7DFE7]`.

---

## 6. Especificação Detalhada das 5 Páginas (Mapa de Alternância de Superfícies)

### PÁGINA 1: `INÍCIO` (`/`) — 7 Seções com Alternância Real de Superfícies
1. **Top Bar (`#0B1622`) + Header Fixo (`#F6F7F9/95 backdrop-blur-md border-b border-[#D7DFE7]`):**
   - **Top Bar (`JetBrains Mono text-[11px] text-[#8A9BB0]`):** `ENGENHARIA TÉRMICA • SPLIT INVERTER, VRF & PMOC (LEI 13.589/18)` à esquerda | `RIBEIRÃO PRETO – SP E REGIÃO • (16) 99999-9999` à direita.
   - **Header:**
     - Esquerda: Logotipo tipográfico técnico `POLARIS` (`Space Grotesk font-bold tracking-[0.12em] text-[#0B1622]`) + divisor vertical cobre + `CLIMATIZAÇÃO` (`JetBrains Mono text-[10px] text-[#5D6D7E]`).
     - Centro: 5 links reais (`INÍCIO`, `SERVIÇOS`, `PROJETOS`, `SOBRE`, `CONTATO`). Rota ativa com fio inferior de `2px` em `#B87333`.
     - Direita: Botão reto `#0F7656` (`hover:bg-[#0B5E44] text-white`): `ORÇAMENTO WHATSAPP`.
2. **Hero Section (`#F6F7F9` — Editorial com Peso Fotográfico):**
   - Grid 12 colunas (`lg:grid-cols-12 gap-12 items-center py-14 lg:py-20`).
   - **Esquerda (6 cols):**
     - Eyebrow (`JetBrains Mono text-[11px] tracking-[0.16em] text-[#965A22] uppercase`): `ENGENHARIA & CONFORTO TÉRMICO • RIBEIRÃO PRETO – SP`
     - H1 (`Instrument Serif text-4xl sm:text-5xl lg:text-[60px] leading-[1.04] text-[#0B1622]`): `"Climatização de precisão para obras, residências e <span class='italic text-[#965A22]'>ambientes corporativos</span>"`
     - Subtítulo (`IBM Plex Sans text-base md:text-[17px] text-[#334150] leading-relaxed tracking-normal max-w-xl`): Instalação limpa dentro das normas do fabricante, projetos VRF e contratos PMOC com ART. Execução rigorosa sem sujeira, sem improvisos e com garantia integral.
     - 2 Botões Retos (`rounded-[2px]`):
       - Primário (`bg-[#0F7656] hover:bg-[#0B5E44] text-white`): `SOLICITAR ORÇAMENTO NO WHATSAPP →`
       - Secundário (`border border-[#0B1622]/30 text-[#0B1622] hover:border-[#B87333]`): `SIMULAR EM 30 SEGUNDOS ↓` (faz scroll suave até o Montador Interativo na mesma página).
   - **Direita (6 cols):**
     - Fotografia `hero-climatizacao.jpg` (`aspect-[4/3] lg:aspect-[5/4] object-cover`) em moldura arquitetônica (`border border-[#0B1622]/15 p-2 bg-[#FFFFFF]`).
     - Cartão técnico escuro sobreposto no canto inferior esquerdo (`bg-[#0B1622] text-[#F6F7F9] px-5 py-3.5 border-l-2 border-[#B87333]`): `INSTALAÇÃO LIMPA • VÁCUO DIGITAL • ART PMOC` (`JetBrains Mono text-[10px] text-[#D08B4B]`) + `Padrão de Engenharia em Cada Obra` (`IBM Plex Sans text-sm`).
3. **Faixa Escura de Credibilidade (`#0B1622` — Quebra Imediata de Peso Visual):**
   - Grid 4 colunas separadas por linhas verticais (`divide-y md:divide-y-0 md:divide-x divide-[#F6F7F9]/12`):
     - `+12 ANOS` (`DE MERCADO EM ENGENHARIA TÉRMICA`)
     - `+1.800` (`EQUIPAMENTOS INSTALADOS E COMISSIONADOS`)
     - `PMOC + ART` (`LAUDOS E CONTRATOS CONFORME LEI 13.589/18`)
     - `GARANTIA & NF` (`EXECUÇÃO DOCUMENTADA E NOTA FISCAL`)
4. **Serviços Principais (`#E9EEF3` — Superfície Cinza-Gelo Técnica):**
   - Cabeçalho alinhado à esquerda com link lateral `VER TODOS OS SERVIÇOS →` (`/servicos`).
   - Grid 2x2 (`md:grid-cols-2 gap-6`):
     - 4 cards em `#FFFFFF` (`border border-[#D7DFE7] border-t-2 border-t-[#B87333]` no card de destaque ou em todos) com numeração `01 //` a `04 //`, título em `Space Grotesk`, descrição clara (`tracking-normal`), 3 bullets técnicos objetivos (ex.: *Linha de cobre virgem*, *Vacuômetro digital*, *Teste de nitrogênio*) e link `DETALHES TÉCNICOS →` (`/servicos`).
5. **Galeria de Obras / Projetos Recentes COM FOTOS (`#F6F7F9` — Prova Visual Real):**
   - Cabeçalho com Eyebrow `PORTFÓLIO EXECUTADO` + H2 `"Obras entregues com <span class='italic text-[#965A22]'>acabamento impecável</span>"` + botão `VER PORTFÓLIO COMPLETO →` (`/projetos`).
   - Grid `md:grid-cols-2 lg:grid-cols-4 gap-5`: os 4 cards fotográficos reais (`projeto-residencial.jpg`, `projeto-clinica.jpg`, `projeto-vrf-corporativo.jpg`, `projeto-infraestrutura-obra.jpg`) em `aspect-[4/3] object-cover` dentro de cards `#FFFFFF border border-[#D7DFE7]`:
     - Tag superior em `JetBrains Mono text-[10px] text-[#2B5B84]` (ex.: `RESIDENCIAL ALTO PADRÃO`, `CLÍNICA • PMOC`, `CORPORATIVO • VRF`, `INFRAESTRUTURA EM OBRA`).
     - Título da obra + ficha técnica compacta em linha (`320 m² • 5x Inverter`, `14 TR • Cassete + ART`, `28 HP • Sistema VRF`, `Obra Limpa • Cobre Isolado`).
6. **Montador Interativo de Orçamento para WhatsApp (`#0B1622` — Bloco Escuro de Alta Conversão, `id="simulador"`):**
   - Grid 12 colunas (`lg:grid-cols-12 gap-10 items-center py-20`):
   - **Esquerda (5 cols):** Eyebrow `ORÇAMENTO EM 30 SEGUNDOS` + H2 `"Configure seu pedido e receba <span class='italic text-[#D08B4B]'>atendimento técnico</span> direto"` + 3 garantias rápidas (*Sem robôs genéricos*, *Análise de carga térmica e infraestrutura*, *Retorno rápido em horário comercial*).
   - **Direita (7 cols — Card Limpo `#FFFFFF` sobre `#0B1622` com borda superior `3px solid #B87333`):**
     - **Passo 1 — Tipo de Local (Botões selecionáveis):** `Residência`, `Clínica / Consultório`, `Escritório / Comércio`, `Obra / Galpão`.
     - **Passo 2 — Serviço Desejado:** `Instalação de Ar-Condicionado`, `Manutenção / Higienização`, `Contrato PMOC (ART)`, `Projeto VRF / Infraestrutura`.
     - **Passo 3 — Quantidade de Equipamentos:** `1 aparelho`, `2 a 3 aparelhos`, `4 a 8 aparelhos`, `9+ / Projeto completo`.
     - **Campos opcionais compactos:** `Seu Nome` e `Bairro / Cidade (ex: Ribeirão Preto)`.
     - **Preview ao vivo da mensagem** (linha discreta em `JetBrains Mono text-xs bg-[#F6F7F9] p-3 border border-[#D7DFE7]`) + Botão full-width `#0F7656` (`hover:bg-[#0B5E44] text-white py-4`): `ENVIAR ORÇAMENTO NO WHATSAPP →` (abre `https://wa.me/5516999999999?text=...` com a mensagem estruturada).
7. **Diferenciais Técnicos + Multimarcas + FAQ (`#E9EEF3` e `#F6F7F9`):**
   - **Bloco Diferenciais (`#E9EEF3`):** Grid 2 colunas com `equipe-tecnica.jpg` à esquerda e 4 diferenciais de engenharia à direita (*Proteção de pisos e móveis durante a obra*, *Ferramental calibrado com vacuômetro digital*, *Conformidade total para manter garantia do fabricante*, *Emissão de ART e Nota Fiscal*).
   - **Faixa Multimarcas (`#FFFFFF border-y border-[#D7DFE7]`):** Exibição tipográfica limpa e sóbria das 6 marcas atendidas (`DAIKIN`, `FUJITSU`, `LG`, `MIDEA`, `GREE`, `CARRIER`) em `Space Grotesk font-semibold tracking-[0.2em] text-[#5D6D7E]`.
   - **FAQ em Accordion (`#F6F7F9`):** 5 perguntas frequentes interativas (*A instalação mantém a garantia do fabricante?*, *Minha clínica ou empresa é obrigada a ter PMOC?*, *Vocês fazem a infraestrutura antes do gesso e da pintura?*, *Quais cidades da região vocês atendem?*, *Como funciona o orçamento para obras com vários aparelhos?*).

---

### PÁGINA 2: `SERVIÇOS` (`/servicos`)
1. **Inner Hero (`#0B1622`):** Breadcrumb `INÍCIO / SERVIÇOS` + H1 `"Soluções completas em <span class='italic text-[#D08B4B]'>climatização e engenharia</span>"` + CTA direto para o simulador/WhatsApp.
2. **4 Painéis Técnicos Detalhados em Alternância (`#F6F7F9` / `#E9EEF3` / `#0B1622`):**
   - **01 // Instalação Split, Inverter, Cassete e Piso-Teto:** Explicação do protocolo técnico (tubulação de cobre virgem, isolamento individual, pressurização com nitrogênio, vácuo digital e teste de rendimento).
   - **02 // Manutenção Preventiva e Higienização Técnica:** Checklist de limpeza de serpentina, bandeja de dreno, turbina, filtros e verificação elétrica/pressão de gás.
   - **03 // Contratos PMOC com ART (Lei 13.589/18):** Destaque em bloco `#0B1622` explicando a obrigatoriedade legal para ambientes climatizados de uso público e coletivo, cronograma mensal/trimestral, pasta técnica física e digital e respaldo perante a Vigilância Sanitária.
   - **04 // Sistemas VRF e Infraestrutura para Obras:** Atendimento conjunto com arquitetos e engenheiros civis desde a fase de alvenaria e forro até o start-up final.
   - Cada painel possui lista de entregáveis (`Check` em `#B87333`) e botão `#0F7656`: `SOLICITAR ORÇAMENTO DESTE SERVIÇO →` (leva para `/contato` ou WhatsApp já com o serviço preenchido).

---

### PÁGINA 3: `PROJETOS` (`/projetos`)
1. **Inner Hero (`#0B1622`):** Breadcrumb `INÍCIO / PROJETOS` + H1 `"Obras entregues com <span class='italic text-[#D08B4B]'>precisão técnica</span>"` + filtros interativos (`[TODOS (4)]`, `[RESIDENCIAL ALTO PADRÃO]`, `[CLÍNICAS & PMOC]`, `[VRF & CORPORATIVO]`, `[INFRAESTRUTURA EM OBRA]`).
2. **Grid de Portfólio Fotográfico (`#F6F7F9`):**
   - Cards amplos (`md:grid-cols-2 gap-8`) em `#FFFFFF border border-[#D7DFE7]` usando as 4 fotografias reais (`projeto-residencial.jpg`, `projeto-clinica.jpg`, `projeto-vrf-corporativo.jpg`, `projeto-infraestrutura-obra.jpg`) em `aspect-[16/10] object-cover`.
   - Abaixo de cada foto, **Ficha Técnica em Grade (`grid-cols-3 border-t border-[#D7DFE7]`)** em `JetBrains Mono`:
     - `ÁREA / PORTE` (ex.: `320 m²`)
     - `SISTEMA` (ex.: `VRF 28 HP` ou `5x Split Inverter`)
     - `LOCAL` (ex.: `Ribeirão Preto – SP`)
   - Resumo do desafio e solução executada + botão `QUERO UM PROJETO SEMELHANTE →` (abre WhatsApp com o tipo de obra preenchido).

---

### PÁGINA 4: `SOBRE` (`/sobre`)
1. **Inner Hero (`#0B1622`):** Breadcrumb `INÍCIO / SOBRE` + H1 `"Engenharia térmica sem improvisos, do <span class='italic text-[#D08B4B]'>projeto ao pós-venda</span>"`.
2. **História e Padrão de Execução (`#F6F7F9`):**
   - Grid 12 colunas (`gap-12 items-center`):
   - **Esquerda (5 cols):** Foto real `equipe-tecnica.jpg` em moldura arquitetônica com selo `EQUIPE PRÓPRIA CREDENCIADA • NR-10 & NR-35`.
   - **Direita (7 cols):** Posicionamento da **Polaris Climatização** em Ribeirão Preto – SP: nascida para elevar o padrão do setor, substituindo instalações improvisadas por engenharia documentada, limpeza rigorosa no ambiente do cliente (proteção de móveis, pisos e pintura), cumprimento de prazos de obra e responsabilidade técnica (ART).
3. **Os 4 Compromissos da Engenharia Polaris (`#0B1622`):**
   - Grid 4 cards em `#122233` com fio superior `#B87333`: **Instalação Limpa e Protegida**, **Garantia Preservada do Fabricante**, **Conformidade Legal (PMOC + ART)** e **Cobertura Regional (Ribeirão Preto e Região)**.

---

### PÁGINA 5: `CONTATO` (`/contato`)
1. **Inner Hero (`#0B1622`):** Breadcrumb `INÍCIO / CONTATO` + H1 `"Fale com nossa <span class='italic text-[#D08B4B]'>equipe técnica</span>"`.
2. **Montador de Orçamento + Canais Diretos (`#E9EEF3`):**
   - Grid 12 colunas (`lg:grid-cols-12 gap-10`):
   - **Esquerda (7 cols):** Reutilização do componente `<OrcamentoBuilder />` (em card `#FFFFFF border border-[#D7DFE7]`) já aceitando parâmetros pré-selecionados via URL (`?servico=pmoc`, `?local=clinica`, etc.).
   - **Direita (5 cols — Cards Estruturados `#FFFFFF`):**
     - **WhatsApp Comercial & Obras:** `(16) 99999-9999` + botão `#0F7656` direto.
     - **Endereço Base:** `Av. Prof. João Fiúsa, 1840 — Sala 402, Jardim Botânico, Ribeirão Preto – SP`.
     - **Área de Cobertura:** Ribeirão Preto, Bonfim Paulista, Jardinópolis, Sertãozinho, Cravinhos e condomínios da região.
     - **Horário de Atendimento:** Segunda a Sexta, `08h00 às 18h00` | Sábado, `08h00 às 12h00`.
     - **Redes & E-mail:** `@polarisclimatizacao` e `engenharia@polarisclimatizacao.com.br`.

---

## 7. Rodapé Global (`#08101A` — Presente nas 5 Páginas)
- Grid 4 colunas (`border-t border-[#F6F7F9]/10`):
  1. **Identidade:** `POLARIS CLIMATIZAÇÃO — Engenharia & Conforto Térmico`, resumo institucional e atuação em Ribeirão Preto – SP e região.
  2. **Navegação:** Links para `/`, `/servicos`, `/projetos`, `/sobre` e `/contato`.
  3. **Especialidades:** Split & Inverter, Sistemas VRF, Contratos PMOC (ART) e Manutenção Preventiva.
  4. **Contato & Cobertura:** `(16) 99999-9999`, `Av. Prof. João Fiúsa, 1840 — Ribeirão Preto – SP`, `Seg–Sex 08h–18h | Sáb 08h–12h` e `@polarisclimatizacao`.
- **Barra Inferior de Copyright:**
  - Esquerda: `© 2026 Polaris Climatização — Todos os direitos reservados.`
  - Direita (discreta em `text-[#8A9BB0]/80`): `Desenvolvido por Shift Tab`