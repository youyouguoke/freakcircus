import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { KO_FOOTER_NOTE } from "@/i18n/ko";
import { CURRENT_VERSION, ITCH_IO_URL, LAST_VERIFIED_LABEL, PLATFORMS } from "@/lib/site-facts";
import ContinueExploring from "@/components/ContinueExploring";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "The Freak Circus Android — APK 다운로드 및 설치 | 한국어",
  description:
    "Android에 The Freak Circus 설치. itch.io에서 공식 APK를 다운로드하고, 출처를 알 수 없는 앱을 허용한 후 단계별 설치 가이드. 알려진 문제와 보안 경고 포함.",
  keywords: [
    "The Freak Circus Android",
    "APK 다운로드",
    "설치",
    "Android",
    "itch.io",
    "스마트폰",
    "비주얼 노벨",
  ],
  openGraph: {
    title: "The Freak Circus Android — APK 다운로드 및 설치",
    description:
      "itch.io를 통해 The Freak Circus 공식 APK를 Android에 다운로드 및 설치.",
    type: "website",
    url: "https://freak-circus.com/ko/android-installation",
    siteName: "Freak Circus Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Freak Circus Android — APK 다운로드 및 설치",
    description: "Android에 공식 APK 다운로드 및 설치.",
  },
  alternates: {
    canonical: "https://freak-circus.com/ko/android-installation",
  },
};

const fileInfo = [
  { label: "공식 소스", value: "itch.io", href: ITCH_IO_URL },
  { label: "현재 빌드", value: CURRENT_VERSION },
  { label: "플랫폼", value: PLATFORMS.join(", ") },
  { label: "최종 확인", value: LAST_VERIFIED_LABEL },
];

const steps = [
  {
    step: "01",
    title: "APK 다운로드",
    description:
      "itch.io 공식 페이지에 접속하여 Android용 APK 파일을 스마트폰에 다운로드합니다.",
  },
  {
    step: "02",
    title: "출처를 알 수 없는 앱 허용",
    description:
      "설정 → 보안(또는 애플리케이션) → '출처를 알 수 없는 앱 설치' 활성화. 정확한 경로는 제조사마다 다릅니다.",
  },
  {
    step: "03",
    title: "APK 설치",
    description:
      "알림 표시줄 또는 '다운로드' 폴더에서 다운로드한 파일을 열고 지시에 따라 설치합니다.",
  },
  {
    step: "04",
    title: "실행 및 설정",
    description:
      "게임을 열고 설정에서 원하는 언어를 선택합니다. 진행 상황은 기기에 로컬로 저장됩니다.",
  },
];

const knownIssues = [
  { issue: "Android에서 이름 입력 오류", status: "알려짐" },
  { issue: "Android에서 텍스트가 화면을 벗어남", status: "알려짐" },
];

const faqs = [
  {
    question: "Android 버전의 크기는?",
    answer:
      "다운로드 전에 itch.io 공식 페이지에서 현재 파일 크기를 확인하세요. 이 아카이브는 업데이트마다 APK 크기를 독립적으로 검증하지 않습니다.",
  },
  {
    question: "iOS에서 플레이할 수 있나요?",
    answer:
      "아니요. The Freak Circus 는 현재 iOS에서 제공되지 않습니다. Android, Windows, macOS, Linux를 지원합니다.",
  },
  {
    question: "Android 버전에 버그가 있나요?",
    answer:
      "네. Android 버전에는 알려진 문제가 있으며, 이름 입력 오류와 일부 화면 크기에서의 텍스트 넘침이 포함됩니다. 이러한 문제는 개발자가 인지하고 있습니다.",
  },
];

export default function KoAndroidInstallationPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="bg-surface min-h-[50vh] flex flex-col justify-center py-16 px-4 md:px-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto w-full relative z-10">
          <div className="font-[JetBrains_Mono] text-xs text-primary mb-4 uppercase tracking-widest">
            {CURRENT_VERSION} | 최종 확인: {LAST_VERIFIED_LABEL}
          </div>
          <h1 className="font-[Creepster] text-5xl md:text-7xl text-primary mb-6 leading-none">
            The Freak Circus — Android 버전
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mb-8">
            스마트폰 설치 가이드. itch.io에서 공식 APK를 다운로드하여 Android에 설치합니다.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            itch.io 공식 페이지로 →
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
            설치 단계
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
            Android의 알려진 문제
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
            <div className="font-[JetBrains_Mono] text-xs text-primary mb-2 uppercase tracking-widest">보안 경고</div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              APK는 반드시 itch.io 공식 페이지에서만 다운로드하세요. 다른 사이트에서 다운로드한 버전은 변조되었거나 악성코드를 포함했을 수 있습니다.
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
            관련 페이지
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">모든 플랫폼 다운로드</h3>
              <p className="text-on-surface-variant text-sm mb-4">Windows, macOS, Linux용 데모를 다운로드.</p>
              <Link href="/ko/download" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">다운로드 가이드 →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">브라우저에서 플레이</h3>
              <p className="text-on-surface-variant text-sm mb-4">아무것도 설치하지 않고 즉시 데모 실행.</p>
              <Link href="/ko/play-online" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">온라인 플레이 →</Link>
            </div>
            <div className="bg-surface-container border border-outline/20 p-6 hover:border-primary transition-colors">
              <h3 className="font-[Epilogue] text-lg font-bold text-foreground mb-2">FAQ</h3>
              <p className="text-on-surface-variant text-sm mb-4">게임과 아카이브에 대한 일반적인 질문.</p>
              <Link href="/ko/faq" className="text-primary font-[JetBrains_Mono] text-xs uppercase hover:underline">FAQ 보기 →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-4 md:px-16 border-t border-outline/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[Epilogue] text-2xl md:text-3xl font-bold text-primary mb-4">
            Android에 설치
          </h2>
          <p className="text-on-surface-variant text-sm mb-8 max-w-2xl mx-auto">
            itch.io에서 공식 APK를 다운로드하고 위 단계를 따르세요. 무료, 계정 불필요.
          </p>
          <a
            href={ITCH_IO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-surface font-[JetBrains_Mono] text-sm uppercase hover:bg-primary/90 transition-colors"
          >
            itch.io 공식 페이지로 →
          </a>
        </div>
      </section>

      {/* KO footer bar */}
      <section className="max-w-4xl mx-auto px-4 md:px-16 pb-12">
        <div className="border border-outline/20 p-5 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <p className="text-on-surface-variant text-xs leading-relaxed">
            {KO_FOOTER_NOTE} 2026년 10월 18일에 검토됨.
          </p>
          <div className="flex gap-5 font-[JetBrains_Mono] text-xs uppercase tracking-widest">
            <Link href="/ko/" className="text-primary hover:underline">
              ← /KO/ 한국어 홈으로 돌아가기
            </Link>
            <Link href="/android-installation" className="text-on-surface-variant hover:text-foreground">
              ENGLISH VERSION →
            </Link>
          </div>
        </div>
      </section>

      <ContinueExploring lang="ko" />
      <Footer />
    </main>
  );
}
