import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import TicketTakerClient from "./TicketTakerClient";
import { ENDINGS_STATUS_SENTENCE } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Ticket Taker in The Freak Circus — Character Guide & Route Status",
  description: "Ticket Taker is the mysterious gatekeeper first encountered at The Freak Circus entrance. See confirmed appearances, Day 1–2 information, and the current route status.",
  keywords: ["The Freak Circus Ticket Taker", "Ticket Taker guide", "Freak Circus characters", "gatekeeper", "character analysis"],
  openGraph: { title: "Ticket Taker in The Freak Circus — Character Guide & Route Status", description: "Ticket Taker is the mysterious gatekeeper first encountered at The Freak Circus entrance. See confirmed appearances, Day 1–2 information, and the current route status.", type: "article", url: "https://freak-circus.com/characters/ticket-taker" },
  alternates: { canonical: "https://freak-circus.com/characters/ticket-taker" },
};

const faqData = [
  {
    question: "Who is Ticket Taker in The Freak Circus?",
    answer:
      "Ticket Taker is a mysterious figure associated with the entrance to The Freak Circus, often described as a gatekeeper. The character was properly introduced with the Day 2 update (December 2025) and is referenced in the Day 1 'Missing' bad ending per the developer's devlog. Players also report entrance and mirror-scene appearances, but those remain unverified. No dedicated route or ending is confirmed.",
  },
  {
    question: "What does Ticket Taker look like?",
    answer:
      "No officially confirmed visual description has been published by the developer. The in-game sprite shows a masked, gatekeeper-like figure, and the character's mask is central to player reports (see the mask section above). Specific physical details beyond that are unverified — third-party descriptions conflict and should not be treated as authoritative.",
  },
  {
    question: "Does Ticket Taker have a route?",
    answer:
      "No dedicated playable route for Ticket Taker is confirmed, and the developer has not announced one. None of the four planned endings listed on itch.io is attributed to Ticket Taker. Claims circulating in the community about route data files have no publicly verifiable source and should not be treated as evidence of development progress.",
  },
  {
    question: "Does Ticket Taker have an ending?",
    answer: `No confirmed ending belongs to Ticket Taker. ${ENDINGS_STATUS_SENTENCE} None of the planned endings is a Ticket Taker ending. See the Endings Archive for the complete, current list.`,
  },
  {
    question: "What is the Ticket Taker mirror scene?",
    answer:
      "Some players have reported a mirror-related scene involving an image of the player wearing Ticket Taker's mask. However, this report has not been independently verified against the current game build. Its exact trigger, reproducibility, and narrative meaning remain unknown, and no screenshot or video evidence is publicly documented.",
  },
  {
    question: "Is Ticket Taker the same as Jester?",
    answer:
      "Some fans theorize that Ticket Taker and Jester may be two forms of the same entity, citing overlapping dialogue patterns and mirrored narrative positions. However, there is currently no official confirmation or conclusive in-game evidence establishing that they are the same character. The only confirmed fact is that both were properly introduced in the same Day 2 update. See the Jester character guide for that side of the debate.",
  },
  {
    question: "Is Ticket Taker connected to The Doctor?",
    answer:
      "Both characters appear in Day 2 content and were properly introduced in the same update, per the official devlog. Whether they share scenes, dialogue, or any deeper narrative connection is unverified community speculation — shared Day 2 presence alone does not establish a relationship. See The Doctor character guide for the other side.",
  },
  {
    question: "What is Ticket Taker's role in The Freak Circus?",
    answer:
      "Ticket Taker is best described as a boundary figure: associated with the circus entrance, present at thresholds rather than inside the main storylines. Whether that gatekeeper positioning is intentional characterization with a confirmed payoff, or a pattern players have assembled from brief reports, is not settled. The narrative-role analysis on this page lays out the reading without presenting it as official setting.",
  },
];

export default function TicketTakerPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <TicketTakerClient faqData={faqData} />
      <ContinueExploring />
      <Footer />
    </main>
  );
}
