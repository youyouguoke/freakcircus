import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContinueExploring from "@/components/ContinueExploring";
import HarlequinClient from "./HarlequinClient";

export const metadata: Metadata = {
  title: "Harlequin in The Freak Circus — Missing Ending & Character Guide",
  description: "Harlequin is one of The Freak Circus's main characters and the route associated with the confirmed “Missing” ending. See verified facts, Day 1–2 appearances, and route information.",
  keywords: ["The Freak Circus Harlequin", "Harlequin", "Harlequin route guide", "Harlequin character", "Freak Circus characters", "Missing ending"],
  openGraph: { title: "Harlequin in The Freak Circus — Missing Ending & Character Guide", description: "Harlequin is one of The Freak Circus's main characters and the route associated with the confirmed “Missing” ending. See verified facts, Day 1–2 appearances, and route information.", type: "article", url: "https://freak-circus.com/characters/harlequin" },
  alternates: { canonical: "https://freak-circus.com/characters/harlequin" },
};

const faqData = [
  { question: "Who is Harlequin in The Freak Circus?", answer: "Harlequin is one of the two main characters in The Freak Circus, introduced in Day 1 as Pierrot's seductive rival. He is described as a charismatic rival who turns every interaction into a dangerous test. He competes with Pierrot for the player's attention, and Day 2's Columbina legend reveals the history behind their conflict." },
  { question: "How tall is Harlequin?", answer: "Harlequin is listed as 187cm tall. Note that the physical details on this page (height, eye color, gender) are cited from community-maintained databases such as VNDB rather than official developer material, so they are marked as supported rather than fully verified." },
  { question: "What color are Harlequin's eyes?", answer: "Harlequin's eyes are described as poisonous green. Like his height and gender, this detail comes from community-maintained sources (VNDB and player reports) rather than official developer statements, so it is labeled as supported rather than confirmed." },
  { question: "Is Harlequin a yandere?", answer: "There is no official 'yandere' label for Harlequin. Official material describes him as a charismatic rival who turns every interaction into a dangerous test. Some players read his manipulative charm and dangerous streak as yandere-adjacent, but that is a community interpretation, not confirmed characterization." },
  { question: "Is Harlequin a villain?", answer: "The game does not officially label Harlequin a villain. He is framed as a rival. That said, the Columbina legend in Day 2 reveals he poisoned and ate Columbina, Pierrot's former partner — an act that gives the rivalry its dark weight. Whether that makes him a villain is left to player interpretation." },
  { question: "What happened between Harlequin and Columbina?", answer: "According to the Columbina legend presented in Day 2, Harlequin poisoned and ate Columbina, who was Pierrot's former partner. This event is the origin of the Pierrot–Harlequin rivalry. Details beyond what the legend states — motives and exact circumstances — are not confirmed in official material." },
  { question: "Why does Harlequin hate Pierrot?", answer: "The game frames Harlequin and Pierrot as rivals rather than stating outright hatred. The documented origin is the Columbina legend: Harlequin killed Columbina, Pierrot's former partner. On top of that history, both compete for the player's attention. Whether personal hatred or pure competition drives Harlequin is interpretation, not confirmed fact." },
  { question: "Does Harlequin have a good ending?", answer: "No good or romantic ending for Harlequin is confirmed in the current build. The only confirmed ending is 'Missing', a Day 1 bad ending that community playthroughs associate with his route. The developer has listed 'Harlequin's ending' as one of four planned endings on itch.io, but it is not yet implemented." },
  { question: "What is Harlequin's Missing ending?", answer: "'Missing' is the only ending confirmed by name in the current build. The ending registry classifies it as a Day 1 bad ending, triggered by choosing 'do nothing' at the Day 1 opening confrontation. Community playthroughs associate it with Harlequin's route, but no official source states that link." },
  { question: "Is Harlequin's route fully available?", answer: "Not completely. Day 1–2 content featuring Harlequin is playable, including tent-based scenes in Day 2. However, his dedicated ending is only planned (listed on itch.io under 'What is planned?') and not yet implemented. Route content being present is not the same as a complete route with an ending." },
];

export default function HarlequinPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HarlequinClient faqData={faqData} />
      <ContinueExploring />
      <Footer />
    </main>
  );
}
