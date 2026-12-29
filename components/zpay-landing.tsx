"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  FileText,
  Headphones,
  HeartHandshake,
  Menu,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  AppleIcon,
  GooglePlayIcon,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/brand-icons";
import {
  StonePartnerLogo,
  StonePartnerSection,
} from "@/components/stone-partner-section";
import { trackEvent } from "@/lib/analytics";
import { getFaqItems } from "@/lib/faq-data";

const WHATSAPP_PHONE = "5561998159083";
const WHATSAPP_MESSAGE =
  "Olá! Vi o site e gostaria de saber como o Zpay funciona para o meu evento.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;
const WHATSAPP_STONE_MESSAGE =
  "Olá! Vi o site e gostaria de saber como funciona o Zpay na maquininha da Stone para o meu evento.";
const WHATSAPP_STONE_URL = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
  WHATSAPP_STONE_MESSAGE
)}`;

const INSTAGRAM_URL = "https://www.instagram.com/zpay.fraternize/";
const INSTAGRAM_HANDLE = "@zpay.fraternize";
const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.fraternize.zpay";
const APP_STORE_URL = "https://apps.apple.com/br/app/zpay/id6759451630";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const baseNavLinks = [
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Quem somos", href: "#quem-somos" },
  { label: "Dúvidas", href: "#duvidas" },
];

const highlights = [
  {
    icon: CreditCard,
    title: "Zero fichas de papel",
    desc: "Fim de perdas, troco errado e filas desnecessárias nos caixas.",
  },
  {
    icon: QrCode,
    title: "Leitura via QR Code",
    desc: "Atendimento em segundos direto pelo app no celular da equipe.",
  },
  {
    icon: BarChart3,
    title: "Painel ao vivo",
    desc: "Acompanhe faturamento, saldos e itens vendidos em tempo real.",
  },
  {
    icon: Headphones,
    title: "Suporte próximo",
    desc: "Acompanhamento dedicado antes e durante todo o seu evento.",
  },
];

const steps = [
  {
    number: "01",
    title: "Recarga rápida no caixa",
    desc: "O participante carrega saldo no cartão cashless usando Pix, dinheiro ou cartão, sem acumular fichas.",
  },
  {
    number: "02",
    title: "Venda em segundos",
    desc: "Nos pontos de venda, o operador seleciona os produtos no app Zpay e lê o QR Code do cartão na hora.",
  },
  {
    number: "03",
    title: "Controle em tempo real",
    desc: "A organização visualiza as vendas por item, barraca e saldo movimentado ao vivo, com total clareza.",
  },
  {
    number: "04",
    title: "Prestação de contas pronta",
    desc: "Ao final do evento, todos os relatórios financeiros estão consolidados para conferência imediata.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Mais segurança financeira",
    desc: "Sem fichas circulando nem dinheiro solto nas barracas — cada movimentação fica registrada com precisão.",
  },
  {
    icon: BarChart3,
    title: "Gestão em tempo real",
    desc: "Acompanhe vendas, saldos e o ritmo de cada ponto do evento ao vivo para tomar decisões rápidas.",
  },
  {
    icon: FileText,
    title: "Relatórios completos",
    desc: "Dados claros por produto, horário e ponto de venda para facilitar o fechamento e a prestação de contas.",
  },
  {
    icon: Zap,
    title: "Operação simples e ágil",
    desc: "Interface pensada para qualquer pessoa da equipe ou voluntário aprender em minutos e atender sem filas.",
  },
  {
    icon: QrCode,
    title: "QR Code e múltiplos cartões",
    desc: "Leitura rápida pela câmera do celular, digitação de código e suporte para combinar saldos na mesma venda.",
  },
  {
    icon: Users,
    title: "Feito para o seu porte",
    desc: "Seja um evento comunitário, quermesse, encontro ou festival, o Zpay se adapta à estrutura da sua equipe.",
  },
];

const eventTypes = [
  "Festas paroquiais e quermesses",
  "Eventos comunitários",
  "Confraternizações",
  "Feiras e festivais",
  "Eventos corporativos",
  "Eventos escolares e esportivos",
];

const aboutPillars = [
  {
    icon: HeartHandshake,
    title: "Propósito humano",
    desc: "Tecnologia criada para aproximar pessoas e tornar cada encontro mais leve, acolhedor e memorável.",
  },
  {
    icon: ShieldCheck,
    title: "Cuidado em cada detalhe",
    desc: "Acompanhamos de perto quem organiza, da preparação ao fechamento, com transparência e segurança.",
  },
  {
    icon: Users,
    title: "Mais tempo para conviver",
    desc: "Reduzimos filas e burocracia operacional para que equipe e público aproveitem o que realmente importa.",
  },
];

export interface ZpayLandingProps {
  showStonePartner?: boolean;
}

export default function ZpayLanding({
  showStonePartner = false,
}: ZpayLandingProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const navLinks = showStonePartner
    ? [
      baseNavLinks[0],
      baseNavLinks[1],
      { label: "Maquininha", href: "#stone-partner" },
      baseNavLinks[2],
      baseNavLinks[3],
    ]
    : baseNavLinks;

  const displayedSteps = showStonePartner
    ? steps.map((step) => {
      if (step.number === "01") {
        return {
          ...step,
          desc: "O participante carrega saldo no cartão cashless usando Pix, dinheiro ou cartão — inclusive integrado direto na maquininha Smart POS da Stone.",
        };
      }
      if (step.number === "02") {
        return {
          ...step,
          desc: "Nos pontos de venda, o operador seleciona os produtos no app Zpay (no celular ou na maquininha Stone) e lê o QR Code do cartão na hora.",
        };
      }
      return step;
    })
    : steps;

  const displayedFaqItems = getFaqItems(showStonePartner);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const yGlow = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <LazyMotion features={domAnimation} strict>
    <div className="min-h-screen bg-[#F7F5F2] text-[#002B36] selection:bg-[#CC5500]/20 selection:text-[#002B36]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#00232C]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link
            href="#"
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CC5500] rounded-xl"
          >
            <div className="relative h-9 w-9 overflow-hidden rounded-xl shadow-md ring-1 ring-white/15">
              <Image
                src="/logo.png"
                alt="Logo Zpay"
                fill
                sizes="36px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                Zpay
              </span>
              <span className="text-[11px] font-medium tracking-wide text-[#9BB4BC]">
                Cashless para eventos
              </span>
            </div>
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 md:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#CFE0E5] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Seguir Zpay no Instagram"
              onClick={() =>
                trackEvent("instagram_click", { location: "header" })
              }
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/10"
            >
              <InstagramIcon className="h-4 w-4 text-[#F48A42]" />
              <span className="hidden lg:inline">{INSTAGRAM_HANDLE}</span>
            </a>

            <Button
              asChild
              className="h-10 rounded-xl bg-[#B84B00] px-4 font-heading text-sm font-semibold text-white shadow-md shadow-[#B84B00]/25 transition hover:bg-[#9E4000]"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { location: "header" })
                }
              >
                <WhatsAppIcon className="h-4 w-4" />
                Solicitar demo
              </a>
            </Button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Zpay"
              onClick={() =>
                trackEvent("instagram_click", { location: "mobile_header" })
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10"
            >
              <InstagramIcon className="h-4 w-4 text-[#F48A42]" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <m.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-white/10 bg-[#001D25] md:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#CFE0E5] transition hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-3 flex flex-col gap-2.5 border-t border-white/10 pt-3">
                  <Button
                    asChild
                    className="h-11 w-full rounded-xl bg-[#B84B00] font-heading font-semibold text-white hover:bg-[#9E4000]"
                  >
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("whatsapp_click", {
                          location: "mobile_menu",
                        })
                      }
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Falar no WhatsApp
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-11 w-full rounded-xl border-white/15 bg-white/5 font-medium text-white hover:bg-white/10 hover:text-white"
                  >
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("instagram_click", {
                          location: "mobile_menu",
                        })
                      }
                    >
                      <InstagramIcon className="h-4 w-4 text-[#F48A42]" />
                      Seguir {INSTAGRAM_HANDLE}
                    </a>
                  </Button>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </header>

      <main className="overflow-x-clip">
        {/* HERO */}
        <section
          ref={heroRef}
          className="relative bg-gradient-to-b from-[#002B36] via-[#00232D] to-[#001820] pt-14 pb-24 text-white sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
        >
          {/* Subtle decorative grid + warm glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_55%,transparent_100%)]"
          />
          <m.div
            style={{ y: yGlow }}
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/2 h-[520px] w-[520px] translate-x-1/2 rounded-full bg-[#CC5500]/20 blur-[120px] lg:right-12 lg:translate-x-0"
          />

          <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#CC5500]/40 bg-[#CC5500]/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FFB480] sm:text-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#F48A42]" />
                Sistema Cashless com QR Code para Eventos
              </div>

              <h1 className="font-heading text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                Chega de fichas, filas e falta de{" "}
                <span className="text-[#F48A42]">controle</span> no seu evento.
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#C6D8DD] sm:text-lg lg:mx-0">
                O <strong className="font-semibold text-white">Zpay</strong> é o
                sistema cashless que traz mais segurança, agilidade no
                atendimento e gestão financeira em tempo real — do primeiro ao
                último pedido.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
                <Button
                  asChild
                  className="h-14 w-full rounded-2xl bg-[#B84B00] px-7 font-heading text-base font-semibold text-white shadow-xl shadow-[#B84B00]/30 transition hover:-translate-y-0.5 hover:bg-[#9E4000] sm:w-auto"
                >
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("whatsapp_click", { location: "hero" })
                    }
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Quero conhecer o Zpay
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>

                {/* <Button
                  asChild
                  variant="outline"
                  className="h-14 w-full rounded-2xl border-white/20 bg-white/8 px-6 text-base font-medium text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/15 hover:text-white sm:w-auto"
                >
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <InstagramIcon className="h-5 w-5 text-[#F48A42]" />
                    {INSTAGRAM_HANDLE}
                  </a>
                </Button> */}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-[#B3C8CE] lg:justify-start">
                {[
                  "Atendimento rápido",
                  "Suporte durante o evento",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#F48A42]" />
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-col items-center gap-2.5 lg:items-start">
                <p className="text-xs font-medium uppercase tracking-wider text-[#9BB4BC]">
                  Disponível para Android e iOS
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <a
                    href={GOOGLE_PLAY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Baixar o Zpay no Google Play"
                    onClick={() =>
                      trackEvent("app_store_click", {
                        store: "google_play",
                        location: "hero",
                      })
                    }
                    className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-[#00131A]/90 px-4 py-2.5 text-left transition hover:-translate-y-0.5 hover:border-white/40 hover:bg-[#001F2B]"
                  >
                    <GooglePlayIcon className="h-5 w-5 shrink-0 text-white" />
                    <span className="flex flex-col leading-none">
                      <span className="text-[11px] text-[#C6D8DD]">
                        Disponível no
                      </span>
                      <span className="mt-1 font-heading text-sm font-semibold text-white">
                        Google Play
                      </span>
                    </span>
                  </a>

                  <a
                    href={APP_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Baixar o Zpay na App Store"
                    onClick={() =>
                      trackEvent("app_store_click", {
                        store: "app_store",
                        location: "hero",
                      })
                    }
                    className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-[#00131A]/90 px-4 py-2.5 text-left transition hover:-translate-y-0.5 hover:border-white/40 hover:bg-[#001F2B]"
                  >
                    <AppleIcon className="h-5 w-5 shrink-0 text-white" />
                    <span className="flex flex-col leading-none">
                      <span className="text-[11px] text-[#C6D8DD]">
                        Baixar na
                      </span>
                      <span className="mt-1 font-heading text-sm font-semibold text-white">
                        App Store
                      </span>
                    </span>
                  </a>
                </div>
              </div>

              {showStonePartner && (
                <div className="mt-7 flex justify-center lg:justify-start">
                  <a
                    href="#stone-partner"
                    className="group inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[#00A868]/35 bg-[#00A868]/10 px-4 py-2.5 backdrop-blur transition hover:border-[#00A868]/60 hover:bg-[#00A868]/15"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D5EEE4] sm:text-sm">
                      Integrado à maquininha Smart POS
                      <ArrowRight className="h-3.5 w-3.5 text-[#4EE5A5] transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </div>
              )}
            </div>

            {/* Hero App Mockup */}
            <m.div
              style={{ y: phoneY }}
              className="relative mx-auto flex justify-center lg:col-span-5 lg:justify-end"
            >
              <div className="relative">
                {/* Floating Badge Top Left */}
                <div className="absolute -top-4 -left-8 z-20 hidden items-center gap-2.5 rounded-2xl border border-white/15 bg-[#00232D]/90 px-4 py-3 shadow-2xl backdrop-blur-md sm:flex">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#CC5500]/20 text-[#F48A42]">
                    <QrCode className="h-5 w-5" />
                  </div>
                  <div className="text-left leading-tight">
                    <p className="font-heading text-xs font-semibold text-white">
                      Leitura instantânea
                    </p>
                    <p className="text-[11px] text-[#A9C1C8]">
                      QR Code do cartão no app
                    </p>
                  </div>
                </div>

                {/* Phone Frame (exact 9:20 ratio matching 1080x2400 screenshot) */}
                <div className="relative w-[250px] sm:w-[276px] aspect-[9/20] rounded-[38px] bg-[#0B1114] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.65)] ring-1 ring-white/15">
                  <div className="relative h-full w-full overflow-hidden rounded-[30px] bg-[#F7F5F2]">
                    <Image
                      src="/app-preview.png"
                      alt="Tela de venda do aplicativo Zpay com leitura de QR Code do cartão cashless"
                      fill
                      sizes="(max-width: 640px) 250px, 276px"
                      className="object-cover object-top"
                      priority
                    />
                  </div>
                </div>

                {/* Floating Badge Bottom Right */}
                <div className="absolute -right-6 bottom-10 z-20 hidden items-center gap-2.5 rounded-2xl border border-white/15 bg-[#00232D]/90 px-4 py-3 shadow-2xl backdrop-blur-md sm:flex">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <div className="text-left leading-tight">
                    <p className="font-heading text-xs font-semibold text-white">
                      100% em tempo real
                    </p>
                    <p className="text-[11px] text-[#A9C1C8]">
                      Vendas e saldos ao vivo
                    </p>
                  </div>
                </div>
              </div>
            </m.div>
          </div>
        </section>

        {/* HIGHLIGHTS BRIDGE BAR */}
        <section className="relative z-20 mx-auto -mt-12 max-w-6xl px-4 sm:px-6">
          <div className="grid gap-4 rounded-3xl border border-[#E6E0D6] bg-white p-5 shadow-xl shadow-[#002B36]/8 sm:grid-cols-2 sm:p-7 lg:grid-cols-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl p-2"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#CC5500]/10 text-[#CC5500]">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-[#002B36]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4F656D]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section
          id="como-funciona"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-24 sm:px-6"
        >
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="inline-block rounded-full bg-[#CC5500]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#A84300]">
              Simples do início ao fim
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#002B36] sm:text-4xl">
              Como o Zpay funciona no seu evento
            </h2>
            <p className="mt-3 text-base text-[#4F656D]">
              Um fluxo pensado para reduzir filas, evitar erros de caixa e dar
              tranquilidade para toda a organização.
            </p>
          </m.div>

          <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {displayedSteps.map((step, i) => (
              <m.div
                key={step.number}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: i * 0.08 }}
                className="relative flex flex-col rounded-3xl border border-[#E6E0D6] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-3xl font-extrabold text-[#B84B00]">
                    {step.number}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#B84B00]" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-[#002B36]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4F656D]">
                  {step.desc}
                </p>
              </m.div>
            ))}
          </div>
        </section>

        {/* BENEFÍCIOS */}
        <section
          id="beneficios"
          className="scroll-mt-20 border-y border-[#E8E2D9] bg-white/70 py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <m.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mx-auto max-w-2xl text-center"
            >
              <span className="inline-block rounded-full bg-[#002B36]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#002B36]">
                Por que escolher o Zpay
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#002B36] sm:text-4xl">
                Tudo que você precisa para um evento eficiente
              </h2>
              <p className="mt-3 text-base text-[#4F656D]">
                Mais agilidade para quem consome, mais facilidade para quem
                atende e controle total para quem organiza.
              </p>
            </m.div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((b, i) => (
                <m.div
                  key={b.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Card className="h-full rounded-3xl border border-[#E6E0D6] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#CC5500]/35 hover:shadow-xl hover:shadow-[#002B36]/8">
                    <CardContent className="flex h-full flex-col p-7">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#CC5500]/10 text-[#CC5500]">
                        <b.icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 font-heading text-lg font-semibold text-[#002B36]">
                        {b.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4F656D]">
                        {b.desc}
                      </p>
                    </CardContent>
                  </Card>
                </m.div>
              ))}
            </div>

            {/* Event Types Strip */}
            <m.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-14 rounded-3xl border border-[#E6E0D6] bg-[#F7F5F2] p-6 text-center sm:p-8"
            >
              <p className="font-heading text-sm font-semibold uppercase tracking-wider text-[#4F656D]">
                Ideal para diferentes tipos de eventos
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                {eventTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full border border-[#DFD8CC] bg-white px-4 py-2 text-sm font-medium text-[#002B36] shadow-xs"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </m.div>
          </div>
        </section>

        {/* STONE PARTNER PROGRAM SECTION (FEATURE-FLAGGED) */}
        {showStonePartner && (
          <StonePartnerSection whatsappUrl={WHATSAPP_STONE_URL} />
        )}

        {/* QUEM SOMOS — FRATERNIZE */}
        <section
          id="quem-somos"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 pt-24 sm:px-6"
        >
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="overflow-hidden rounded-[32px] border border-[#E6E0D6] bg-white p-8 shadow-xl shadow-[#002B36]/6 sm:p-12"
          >
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#CC5500]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#A84300]">
                  <HeartHandshake className="h-4 w-4" />
                  Quem somos
                </div>

                <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-[#002B36] sm:text-4xl">
                  A <span className="text-[#B84B00]">Fraternize</span> nasceu
                  com a missão de proporcionar momentos fraternos
                </h2>

                <div className="mt-5 space-y-4 text-base leading-relaxed text-[#4F656D]">
                  <p>
                    Acreditamos que os melhores eventos vão muito além da
                    operação — eles existem para reunir comunidades, fortalecer
                    vínculos e celebrar a convivência. A{" "}
                    <strong className="font-semibold text-[#002B36]">
                      Fraternize
                    </strong>{" "}
                    surgiu exatamente desse propósito: colocar a tecnologia a
                    serviço das pessoas para que cada encontro aconteça com
                    tranquilidade e organização.
                  </p>
                  <p>
                    Foi assim que criamos o{" "}
                    <strong className="font-semibold text-[#002B36]">
                      Zpay
                    </strong>
                    , nossa solução cashless pensada para eliminar filas,
                    fichas e insegurança no controle financeiro — liberando
                    organizadores, voluntários e participantes para viverem o
                    que realmente importa: estar juntos.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#E6E0D6] bg-[#FAF8F5] px-4 py-2.5 text-sm font-medium text-[#002B36]">
                    <div className="relative h-6 w-6 overflow-hidden rounded-md">
                      <Image
                        src="/logo.png"
                        alt="Zpay by Fraternize"
                        fill
                        sizes="24px"
                        className="object-cover"
                      />
                    </div>
                    <span>
                      Zpay • Uma solução{" "}
                      <strong className="font-semibold">Fraternize</strong>
                    </span>
                  </div>

                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("instagram_click", { location: "about" })
                    }
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#E6E0D6] bg-white px-4 py-2.5 text-sm font-medium text-[#002B36] transition hover:border-[#CC5500]/40 hover:bg-[#FAF8F5]"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#CC5500]" />
                    {INSTAGRAM_HANDLE}
                  </a>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-5">
                {aboutPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-2xl border border-[#ECE6DC] bg-[#FAF8F5] p-5 transition-colors hover:border-[#CC5500]/30"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#CC5500]/10 text-[#CC5500]">
                      <pillar.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-semibold text-[#002B36]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4F656D]">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </m.div>
        </section>

        {/* FAQ ACCORDION */}
        <section
          id="duvidas"
          className="scroll-mt-20 mx-auto max-w-4xl px-4 py-24 sm:px-6"
        >
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center"
          >
            <span className="inline-block rounded-full bg-[#CC5500]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#A84300]">
              Tire suas dúvidas
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#002B36] sm:text-4xl">
              Perguntas frequentes
            </h2>
          </m.div>

          <div className="mt-12 space-y-3.5">
            {displayedFaqItems.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#E6E0D6] bg-white shadow-xs transition-colors hover:border-[#D4CBC0]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (!isOpen) {
                        trackEvent("faq_open", { question: item.q });
                      }
                      setOpenFaq(isOpen ? null : i);
                    }}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-heading text-base font-semibold text-[#002B36] sm:text-lg">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#CC5500] transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#F0ECE4] px-6 py-4 text-sm leading-relaxed text-[#4F656D] sm:text-base">
                          {item.a}
                        </p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#002B36] via-[#00212A] to-[#00151C] px-6 py-16 text-center text-white shadow-2xl sm:px-12 sm:py-20"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#CC5500]/25 blur-[100px]"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                Leve mais segurança e controle para o seu próximo evento
              </h2>
              <p className="mt-4 text-base text-[#C6D8DD] sm:text-lg">
                Evite perdas, acelere o atendimento e tenha total visibilidade
                financeira. Fale com nossa equipe e veja o Zpay na prática.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <Button
                  asChild
                  className="h-14 w-full rounded-2xl bg-[#B84B00] px-8 font-heading text-base font-semibold text-white shadow-xl shadow-[#B84B00]/30 transition hover:-translate-y-0.5 hover:bg-[#9E4000] sm:w-auto"
                >
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("whatsapp_click", { location: "final_cta" })
                    }
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Solicitar demonstração
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-14 w-full rounded-2xl border-white/20 bg-white/8 px-7 text-base font-medium text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/15 hover:text-white sm:w-auto"
                >
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("instagram_click", { location: "final_cta" })
                    }
                  >
                    <InstagramIcon className="h-5 w-5 text-[#F48A42]" />
                    Acompanhar no Instagram
                  </a>
                </Button>
              </div>
            </div>
          </m.div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#001820] text-[#B8CDD3]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="relative h-9 w-9 overflow-hidden rounded-xl ring-1 ring-white/15">
                  <Image
                    src="/logo.png"
                    alt="Logo Zpay"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <span className="font-heading text-xl font-bold text-white">
                  Zpay
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9CB5BC]">
                Sistema cashless para eventos com leitura de QR Code, gestão em
                tempo real e relatórios completos para sua organização.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Baixar o Zpay no Google Play"
                  onClick={() =>
                    trackEvent("app_store_click", {
                      store: "google_play",
                      location: "footer",
                    })
                  }
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#001218] px-3.5 py-2 text-left transition hover:border-white/35 hover:bg-[#00212C]"
                >
                  <GooglePlayIcon className="h-4 w-4 shrink-0 text-white" />
                  <span className="flex flex-col leading-none">
                    <span className="text-[10px] text-[#B8CDD3]">
                      Disponível no
                    </span>
                    <span className="mt-0.5 font-heading text-xs font-semibold text-white">
                      Google Play
                    </span>
                  </span>
                </a>

                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Baixar o Zpay na App Store"
                  onClick={() =>
                    trackEvent("app_store_click", {
                      store: "app_store",
                      location: "footer",
                    })
                  }
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#001218] px-3.5 py-2 text-left transition hover:border-white/35 hover:bg-[#00212C]"
                >
                  <AppleIcon className="h-4 w-4 shrink-0 text-white" />
                  <span className="flex flex-col leading-none">
                    <span className="text-[10px] text-[#B8CDD3]">
                      Baixar na
                    </span>
                    <span className="mt-0.5 font-heading text-xs font-semibold text-white">
                      App Store
                    </span>
                  </span>
                </a>
              </div>

              {showStonePartner && (
                <div className="mt-6">
                  <p className="mb-2.5 text-xs font-medium uppercase tracking-wider text-[#7FF0BF]">
                    Parceiro integrado
                  </p>
                  <StonePartnerLogo size="sm" />
                </div>
              )}
            </div>

            <div className="md:col-span-3">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
                Navegação
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
                Contato e redes
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("instagram_click", { location: "footer" })
                    }
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#F48A42]" />
                    Instagram ({INSTAGRAM_HANDLE})
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("whatsapp_click", { location: "footer" })
                    }
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#F48A42]" />
                    WhatsApp — (61) 99815-9083
                  </a>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-[#8CA6AE]">
                <Link
                  href="/privacidade"
                  className="transition-colors hover:text-white"
                >
                  Política de Privacidade
                </Link>
                <Link
                  href="/excluir-conta"
                  className="transition-colors hover:text-white"
                >
                  Exclusão de Conta
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-[#7F9BA3] sm:flex sm:items-center sm:justify-between sm:text-left">
            <p>
              © {new Date().getFullYear()} Zpay • Fraternize. Todos os direitos
              reservados.
            </p>
            <p className="mt-2 sm:mt-0">
              Sistema cashless para eventos mais seguros e organizados.
            </p>
          </div>
        </div>
      </footer>
    </div>
    </LazyMotion>
  );
}
