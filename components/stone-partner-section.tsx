"use client";

import Image from "next/image";
import { m, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Receipt,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/brand-icons";
import { trackEvent } from "@/lib/analytics";

const STONE_PARTNER_URL = "https://partner.stone.com.br/";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const stoneFeatures = [
  {
    icon: Smartphone,
    title: "Tudo direto na Smart POS",
    desc: "O aplicativo Zpay opera integrado na própria maquininha Stone, reduzindo equipamentos no caixa e nos pontos de venda.",
  },
  {
    icon: CreditCard,
    title: "Recarga no Pix, débito e crédito",
    desc: "Assim que o pagamento é aprovado na maquininha, o saldo é creditado automaticamente no cartão cashless do participante.",
  },
  {
    icon: Receipt,
    title: "Comprovante na hora",
    desc: "Agilidade no atendimento com possibilidade de emissão de comprovantes diretamente pela impressora do terminal.",
  },
  {
    icon: ShieldCheck,
    title: "Estabilidade e conciliação",
    desc: "Transações processadas na infraestrutura segura da Stone com acompanhamento em tempo real no painel do Zpay.",
  },
];

export function StonePartnerLogo({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const widthClass = {
    sm: "w-[116px]",
    md: "w-[168px]",
    lg: "w-[210px]",
  }[size];

  return (
    <div className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src="/stone-official-partner.png"
        alt="Stone Official Partner"
        width={1698}
        height={812}
        sizes={size === "sm" ? "116px" : size === "md" ? "168px" : "210px"}
        className={`${widthClass} h-auto object-contain drop-shadow-md`}
      />
    </div>
  );
}

export function StonePartnerSection({
  whatsappUrl,
}: {
  whatsappUrl: string;
}) {
  return (
    <section
      id="stone-partner"
      className="scroll-mt-20 mx-auto max-w-6xl px-4 pt-24 sm:px-6"
    >
      <m.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="relative overflow-hidden rounded-[32px] border border-[#00A868]/25 bg-gradient-to-br from-[#002924] via-[#00242A] to-[#001A21] p-8 text-white shadow-2xl sm:p-12"
      >
        {/* Subtle Stone green + Zpay orange ambient glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#00A868]/20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#CC5500]/15 blur-[100px]"
        />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Left copy + badge */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00A868]/40 bg-[#00A868]/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#7FF0BF]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#00D684]" />
              Integração Smart POS • Stone Partner Program
            </div>

            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Zpay integrado diretamente na{" "}
              <span className="text-[#4EE5A5]">maquininha da Stone</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#C6DCD7]">
              Além de operar pelo celular, o Zpay integra o sistema cashless aos
              terminais <strong className="font-semibold text-white">Smart POS da Stone</strong>
              . Sua equipe realiza recargas no Pix, débito e crédito e processa
              vendas por QR Code no mesmo equipamento, com total segurança e
              controle financeiro em tempo real.
            </p>

            {/* Required Stone Partner Program Logo Display */}
            <div className="mt-7 flex flex-col items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between">
              <StonePartnerLogo size="md" />
              <div className="text-left sm:text-right">
                <p className="font-heading text-xs font-semibold uppercase tracking-wider text-[#7FF0BF]">
                  Ecossistema Parceiro
                </p>
                <a
                  href={STONE_PARTNER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("stone_partner_click", {
                      location: "stone_section_partner_link",
                    })
                  }
                  className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#D5E6E2] underline-offset-4 transition hover:text-white hover:underline"
                >
                  Conheça o Stone Partner Program
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Button
                asChild
                className="h-12 rounded-2xl bg-[#00A868] px-6 font-heading text-sm font-semibold text-white shadow-lg shadow-[#00A868]/25 transition hover:-translate-y-0.5 hover:bg-[#00925A]"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { location: "stone_section" })
                  }
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Quero usar na maquininha Stone
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Right capability cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {stoneFeatures.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xs transition hover:border-[#00A868]/45 hover:bg-white/[0.09]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00A868]/20 text-[#4EE5A5]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#BDD4CF]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </m.div>
    </section>
  );
}
