import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UnverifiedBanner from "@/components/UnverifiedBanner";
import CharactersHero from "@/components/characters/CharactersHero";
import CharacterCards from "@/components/characters/CharacterCards";
import CharacterFactsTable from "@/components/characters/CharacterFactsTable";
import CharacterRelationships from "@/components/characters/CharacterRelationships";
import CharacterPopularity from "@/components/characters/CharacterPopularity";
import CharacterRouteHub from "@/components/characters/CharacterRouteHub";
import CharacterEndingsHub from "@/components/characters/CharacterEndingsHub";
import CharacterTheories from "@/components/characters/CharacterTheories";
import CharacterFAQ from "@/components/characters/CharacterFAQ";
import CharactersAbout from "@/components/characters/CharactersAbout";
import MostSearchedQuestions from "@/components/characters/MostSearchedQuestions";
import CharacterRecommendations from "@/components/characters/CharacterRecommendations";
import ArchiveIndex from "@/components/home/ArchiveIndex";
import ContinueExploring from "@/components/ContinueExploring";

export const metadata: Metadata = {
  title: "Freak Circus Characters — Pierrot, Harlequin, Jester, Doctor & Columbina Guide",
  description: "Meet every Freak Circus character: Pierrot the melancholic clown, Harlequin the chaotic performer, Jester the trickster, The Doctor the circus physician, and Ticket Taker. Full route guides, all endings, relationships, walkthroughs, and community theories for each performer.",
  keywords: [
    "freak circus characters",
    "Freak Circus character guide",
    "Pierrot Freak Circus",
    "Harlequin Freak Circus",
    "Jester Freak Circus",
    "Doctor Freak Circus",
    "Columbina Freak Circus",
    "freak circus character endings",
    "freak circus character routes",
    "freak circus character walkthrough",
    "freak circus character relationships",
    "Pierrot ending",
    "Harlequin route",
    "Jester theory",
    "Doctor good ending",
    "Columbina relationship",
    "Freak Circus all endings",
    "Pierrot route guide",
    "Harlequin ending",
    "Doctor route",
    "Columbina ending",
    "Freak Circus routes",
    "character endings",
    "character walkthroughs",
    "freak circus character heights",
    "freak circus characters birthdays",
    "freak circus characters names",
  ],
  openGraph: {
    title: "Freak Circus Characters — Pierrot, Harlequin, Jester, Doctor & Columbina Guide",
    description: "Meet every Freak Circus character. Full route guides, all endings, relationships, walkthroughs, and community theories for each performer.",
    type: "website",
    url: "https://freak-circus.com/characters",
    siteName: "Freak Circus Hub",
    images: [{
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt: "Freak Circus Characters — Pierrot, Harlequin, Jester, Doctor and Columbina character guide",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Freak Circus Characters — Pierrot, Harlequin, Jester, Doctor & Columbina Guide",
    description: "Meet every Freak Circus character. Full route guides, all endings, relationships, walkthroughs, and community theories.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://freak-circus.com/characters",
  },
};

export default function CharactersPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Navigation />
      <CharactersHero />
      <div className="max-w-6xl mx-auto px-4 md:px-16 pt-4">
        <UnverifiedBanner level="medium" />
      </div>
      <CharacterCards />
      <CharacterFactsTable />
      <CharacterRelationships />
      <CharacterPopularity />
      <CharacterRouteHub />
      <CharacterEndingsHub />
      <CharacterTheories />
      <CharacterRecommendations />
      <MostSearchedQuestions />
      <CharacterFAQ />
      <CharactersAbout />
      <ArchiveIndex />
      <ContinueExploring />
      <Footer />
      
    </main>
  );
}
