import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import DoctorClient from "./DoctorClient";
import { ENDINGS_STATUS_SENTENCE } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "The Doctor in The Freak Circus — Character Guide & Route Status",
  description: "The Doctor is the circus physician featured in The Freak Circus Day 2 content. See his known appearances, character information, and current route and ending status.",
  keywords: ["The Freak Circus Doctor", "Doctor character", "Freak Circus characters", "Day 2 character", "Doctor guide"],
  openGraph: { title: "The Doctor in The Freak Circus — Character Guide & Route Status", description: "The Doctor is the circus physician featured in The Freak Circus Day 2 content. See his known appearances, character information, and current route and ending status.", type: "article", url: "https://freak-circus.com/characters/doctor" },
  alternates: { canonical: "https://freak-circus.com/characters/doctor" },
};

const faqData = [
  { question: "Who is The Doctor in The Freak Circus?", answer: "The Doctor is the circus physician in The Freak Circus, properly introduced in Day 2 tent-based story content. He is characterized by a clinical, detached manner that players find unsettling. He has no confirmed dedicated route or ending, and any deeper narrative role remains community speculation." },
  { question: "When does The Doctor appear in The Freak Circus?", answer: "The Doctor is properly introduced in Day 2 tent-based content, per the official devlog. He is also reported to appear in the Day 1 'Missing' bad ending scene — the developer's devlog references players remembering him 'from the Missing bad end'. His presence in that scene does not make Missing his ending." },
  { question: "Does The Doctor have a route?", answer: "No dedicated playable route for The Doctor is confirmed. He appears in Day 1–2 story content, including tent scenes, but the developer has not announced a Doctor route, and none of the four planned endings listed on itch.io belongs to him." },
  { question: "Does The Doctor have a dedicated ending?", answer: `No. ${ENDINGS_STATUS_SENTENCE} None of the planned endings is attributed to The Doctor. The 'Missing' ending — the one scene he is reported to appear in — is a Day 1 bad ending, not a Doctor route ending.` },
  { question: "Is The Doctor connected to Ticket Taker?", answer: "The only documented connection is that both characters appear in Day 2 tent-based content, added in the same update. Whether they share scenes, dialogue, or a deeper narrative link is unverified community speculation. See the Ticket Taker character guide for that character's side." },
  { question: "Is The Doctor aware of the player?", answer: "Some players interpret The Doctor's dialogue as meta-awareness or foreshadowing, but there is no official statement confirming this. The evidence matrix labels this as theory-level speculation — a community reading of his clinical dialogue, not confirmed characterization." },
  { question: "How do you meet The Doctor in The Freak Circus?", answer: "Through story progression: he is reported in the Day 1 'Missing' bad ending scene and properly appears in Day 2 tent content. No verified independent trigger steps or hidden-meeting method has been documented, so be skeptical of any guide claiming exact unlock conditions for hidden Doctor content." },
];

export default function DoctorPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <DoctorClient faqData={faqData} />
      <ContinueExploring />
      <Footer />
    </main>
  );
}
