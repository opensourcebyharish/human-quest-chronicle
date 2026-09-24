import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import civilizationImage from "@/assets/chapter-civilization.jpg";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/journey/civilization")({
  head: () => ({ meta: [
    { title: "Civilization — The Human Quest" },
    { name: "description", content: "Chapter 02 of The Human Quest is coming next." },
    { property: "og:title", content: "Chapter 02: Civilization — The Human Quest" },
    { property: "og:description", content: "Then we learned to build." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CivilizationPreview,
});

function CivilizationPreview() {
  return <main className="relative min-h-screen overflow-hidden bg-background text-foreground"><img src={civilizationImage} alt="An ancient river civilization with carved writing and astronomical instruments" width={1200} height={912} className="absolute inset-0 h-full w-full object-cover" /><div className="cinematic-overlay absolute inset-0" /><SiteHeader chapter /><section className="relative z-10 mx-auto flex min-h-screen max-w-screen-2xl flex-col justify-end px-5 py-16 sm:px-8 lg:px-12 lg:py-24"><p className="section-label text-highlight">Chapter 02 · Coming next</p><h1 className="mt-5 font-display text-6xl sm:text-8xl lg:text-[9rem]">CIVILIZATION</h1><p className="mt-7 max-w-xl font-display text-2xl text-foreground/85 sm:text-3xl">Then we learned to build.</p><Button variant="museumOutline" size="xl" className="cinematic-button mt-10 w-fit" asChild><Link to="/journey/beginning"><ArrowLeft /> Return to Chapter 01</Link></Button></section></main>;
}