import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import JesterClient from "./JesterClient";
import { ENDINGS_STATUS_SENTENCE } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Jester in The Freak Circus — Character Guide & Route Status",
  description:
    "Jester is a Day 2 character in The Freak Circus with no confirmed playable route or ending. See known appearances, verified status, and community reports.",
  keywords: [
    "The Freak Circus Jester",
    "Jester character",
    "Jester guide",
    "Freak Circus characters",
  ],
  openGraph: {
    title: "Jester in The Freak Circus — Character Guide & Route Status",
    description:
      "Jester is a Day 2 character in The Freak Circus with no confirmed playable route or ending. See known appearances, verified status, and community reports.",
    type: "article",
    url: "https://freak-circus.com/characters/jester",
  },
  alternates: { canonical: "https://freak-circus.com/characters/jester" },
};

const faqData = [
  {
    question: "Who is Jester in The Freak Circus?",
    answer:
      "Jester is the trickster of The Freak Circus — a masked figure who works from the edges of the story, commenting on events rather than driving them. Jester was properly introduced with the Day 2 update (December 2025), appears in the Day 1 'Missing' bad ending per the developer's devlog, and has no confirmed route or ending.",
  },
  {
    question: "What does Jester look like?",
    answer:
      "The in-game sprite shows a masked figure, but no official visual description has been published by the developer. Third-party sources give conflicting accounts — some describe purple eyes and long dark hair, others a different appearance entirely. Until official character art or a developer statement exists, treat any detailed physical description as unreliable.",
  },
  {
    question: "Does Jester have a route?",
    answer:
      "No dedicated playable route for Jester is confirmed, and no official announcement of one exists. The developer's devlog only states that the Day 2 update would 'properly introduce' Jester. None of the four planned endings listed on itch.io is attributed to Jester, and no target date for a Jester route has been given.",
  },
  {
    question: "Does Jester have an ending?",
    answer: `No confirmed ending belongs to Jester. ${ENDINGS_STATUS_SENTENCE} None of the planned endings is a Jester ending. Claims about placeholder route data circulating in the community have no publicly verifiable source and should not be treated as evidence of development progress.`,
  },
  {
    question: "Where can you find Jester in The Freak Circus?",
    answer:
      "In the Day 1 'Missing' bad ending — the devlog says players 'probably remember them from the Missing bad end' — and in Day 2 content, where Jester is properly introduced. Specific Day 2 scene names and trigger conditions are community-reported and not fully documented. See the Day 1 and Day 2 walkthroughs for verified progression.",
  },
  {
    question: "Is Jester the same as Ticket Taker?",
    answer:
      "Community debate continues. Some players argue Jester and Ticket Taker are the same entity in different forms, citing overlapping dialogue patterns and mirrored narrative positions; others consider them distinct. The only confirmed fact is that both were properly introduced in the same Day 2 update. No official confirmation exists either way.",
  },
  {
    question: "Is Jester the main villain?",
    answer:
      "The evidence is insufficient. Claims that Jester is the circus's 'leader' or 'main villain' come from unverified third-party wikis that contradict each other on basic details like gender and appearance. Jester's reported dialogue has manipulative undertones, but the villain label is a community interpretation, not a confirmed narrative fact.",
  },
  {
    question: "Does Jester know about the time loop?",
    answer:
      "This is an unverified theory. Players read reported lines like 'again?' as awareness of repeated cycles, but unlike the replay-awareness debates around Pierrot, nothing has been confirmed. It could equally be the trickster persona speaking in riddles. The theory is discussed on the Theories Hub, labeled as speculation.",
  },
];

const jesterJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://freak-circus.com" },
        { "@type": "ListItem", position: 2, name: "Characters", item: "https://freak-circus.com/characters" },
        { "@type": "ListItem", position: 3, name: "Jester", item: "https://freak-circus.com/characters/jester" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqData.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function JesterPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <JesterClient faqData={faqData} />
      <ContinueExploring />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jesterJsonLd) }} />
    </main>
  );
}
