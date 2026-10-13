import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { PT_FOOTER_NOTE } from "@/i18n/pt";
import { CURRENT_VERSION, ITCH_IO_URL, LAST_VERIFIED_LABEL, PLATFORMS } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Android — Download e instalação do APK | Português",
  description:
    "Instale The Freak Circus no Android. Baixe o APK oficial no itch.io, ative fontes desconhecidas e siga o guia de instalação passo a passo. Inclui problemas conhecidos e avisos de segurança.",
  keywords: [
    "The Freak Circus Android",
    "download APK",
    "instalar",
    "Android",
    "itch.io",
    "celular",
    "visual novel",
  ],
  openGraph: {
    title: "The Freak Circus Android — Download e instalação do APK",
    description:
      "Baixe e instale o APK oficial de The Freak Circus no Android pelo itch.io.",
    type: "website",
    url: "https://freak-circus.com/pt/android-installation",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus Android — Download e instalação do APK",
    description: "Baixe e instale o APK oficial no Android.",
  },
  alternates: {
    canonical: "https://freak-circus.com/pt/android-installation",
  },
};

const fileInfo = [
  { label: "Fonte oficial", value: "itch.io", href: ITCH_IO_URL },
  { label: "Build atual", value: CURRENT_VERSION },
  { label: "Plataformas", value: PLATFORMS.join(", ") },
  { label: "Última verificação", value: LAST_VERIFIED_LABEL },
];

const steps = [
  {
    step: "01",
    title: "Baixe o APK",
    description:
      "Acesse a página oficial no itch.io e baixe o arquivo APK para Android no seu celular.",
  },
  {
    step: "02",
    title: "Permitir fontes desconhecidas",
    description:
      "Abra Configurações → Segurança (ou Aplicativos) → ative «Instalar aplicativos de fontes desconhecidas». O caminho exato varia conforme o fabricante.",
  },
  {
    step: "03",
    title: "Instalar o APK",
    description:
      "Abra o arquivo baixado pela barra de notificações ou pela pasta Downloads e siga as instruções para instalar.",
  },
  {
    step: "04",
    title: "Iniciar e configurar",
    description:
      "Abra o jogo e selecione seu idioma preferido nas configurações. Seu progresso é salvo localmente no dispositivo.",
  },
];

const knownIssues = [
  { issue: "Erro ao inserir o nome no Android", status: "Conhecido" },
  { issue: "Texto transborda da tela no Android", status: "Conhecido" },
];

const faqs = [
  {
    question: "Qual é o tamanho da versão de Android?",
    answer:
      "Verifique o tamanho atual do arquivo na página oficial do itch.io antes de baixar. Este arquivo não verifica de forma independente o tamanho do APK após cada atualização.",
  },
  {
    question: "Posso jogar no iOS?",
    answer:
      "Não. The Freak Circus não está disponível no momento para iOS. São compatíveis Android, Windows, macOS e Linux.",
  },
  {
    question: "A versão de Android tem bugs?",
    answer:
      "Sim. A versão para Android tem problemas conhecidos, incluindo um erro ao inserir o nome e transbordamento de texto em alguns tamanhos de tela. Esses problemas foram reconhecidos pela desenvolvedora.",
  },
];

export default function PtAndroidInstallationPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[50vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | Última verificação: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            The Freak Circus — Versão de Android
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            Guia de instalação no celular. Baixe o APK oficial no itch.io e instale-o no seu Android.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Ir para a página oficial do itch.io →
          </a>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {fileInfo.map((item) => (
              <div key={item.label} className="bg-surface-container border border-outline/20 p-4">
                <div className="font-[JetBrains_Mono] text-xs text-on-surface-variant mb-1">{item.label}</div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-[Epilogue] text-sm font-bold text-primary hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <div className="font-[Epilogue] text-sm font-bold text-foreground">{item.value}</div>
                )}
              </div>
            ))}
          </div>

          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Passos de instalação
          </h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="bg-surface-container border border-outline/20 p-6">
                <div className="flex items-start gap-4">
                  <div className="font-[JetBrains_Mono] text-2xl text-primary">{s.step}</div>
                  <div>
                    <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-1">{s.title}</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{s.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Problemas conhecidos no Android
          </h2>
          <div className="space-y-3 mb-8">
            {knownIssues.map((item) => (
              <div key={item.issue} className="flex justify-between items-center bg-surface-container border border-outline/20 p-4">
                <span className="text-on-surface-variant text-sm">{item.issue}</span>
                <span className="font-[JetBrains_Mono] text-xs text-primary uppercase">{item.status}</span>
              </div>
            ))}
          </div>

          <div className="bg-surface-container border border-outline/20 p-6">
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2 uppercase tracking-widest">Aviso de segurança</div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Baixe o APK apenas na página oficial do itch.io. Versões baixadas de outros sites podem ter sido adulteradas ou conter malware.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            FAQ
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-surface-container border border-outline/20">
                <summary className="flex justify-between items-center p-6 cursor-pointer font-[Epilogue] text-lg font-semibold text-foreground list-none">
                  <span>{faq.question}</span>
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="p-6 pt-0 text-on-surface-variant text-sm border-t border-outline/10">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-6">
            Páginas relacionadas
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Download para todas as plataformas</h3>
              <p className="text-on-surface-variant text-sm mb-4">Baixe a demo para Windows, macOS e Linux.</p>
              <Link href="/pt/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Guia de download →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">Jogar no navegador</h3>
              <p className="text-on-surface-variant text-sm mb-4">Execute a demo instantaneamente sem instalar nada.</p>
              <Link href="/pt/play-online" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Jogar online →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">FAQ</h3>
              <p className="text-on-surface-variant text-sm mb-4">Perguntas gerais sobre o jogo e o arquivo.</p>
              <Link href="/pt/faq" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">Ver FAQ →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Instalar no Android
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            Baixe o APK oficial no itch.io e siga os passos acima. Grátis, sem necessidade de conta.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            Ir para a página oficial do itch.io →
          </a>
        </div>
      </section>

      {/* PT footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {PT_FOOTER_NOTE} Revisto em 13 de outubro de 2026.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/pt/" className="text-primary hover:underline">
              ← VOLTAR AO INÍCIO EM PORTUGUÊS /PT/
            </Link>
            <Link href="/android-installation" className="text-on-surface-variant hover:text-foreground">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="pt" />
      <Footer />
    </main>
  );
}
