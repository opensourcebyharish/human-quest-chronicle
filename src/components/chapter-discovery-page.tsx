import { type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Compass, Globe2, Lightbulb, Telescope } from "lucide-react";
import { Link } from "@tanstack/react-router";

import discoveryHero from "@/assets/chapter-future.jpg";
import discoveryKnowledge from "@/assets/chapter-civilization.jpg";
import discoveryScience from "@/assets/chapter-beginning.jpg";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { discoveryContent } from "@/content/discovery";
import { useCinematicMotion } from "@/hooks/use-cinematic-motion";

export function ChapterDiscoveryPage() {
  useCinematicMotion();

  const sections = discoveryContent.sections;

  return (
    <main className="bg-background text-foreground">
      {/* HERO */}
      <section className="relative flex min-h-screen items-end overflow-hidden">
        <img
          src={discoveryHero}
          alt="A dramatic landscape representing humanity looking beyond the known world"
          width={1600}
          height={1000}
          className="absolute inset-0 h-full w-full object-cover"
          data-parallax="hero"
        />

        <div className="cinematic-overlay absolute inset-0" />

        <SiteHeader chapter />

        <div
          className="relative z-10 mx-auto w-full max-w-screen-2xl px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24"
          data-reveal="up"
        >
          <p className="section-label text-highlight">
            Chapter {discoveryContent.chapterNumber}
          </p>

          <h1 className="mt-5 max-w-6xl font-display text-6xl leading-[0.9] sm:text-8xl lg:text-[9rem]">
            {discoveryContent.title}
          </h1>

          <p className="mt-8 max-w-2xl font-display text-2xl text-foreground/80 sm:text-3xl">
            {discoveryContent.subtitle}
          </p>

          <div className="mt-12 flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-foreground/60">
            <ArrowDown className="h-4 w-4 animate-bounce" />
            Scroll to explore
          </div>
        </div>
      </section>

      {/* OPENING */}
      <section className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
          <div data-reveal="left">
            <p className="section-label text-highlight">Beyond the Known</p>
            <div className="mt-6 h-px w-24 bg-highlight/60" />
          </div>

          <div data-reveal="right">
            <h2 className="max-w-5xl font-display text-4xl leading-tight sm:text-6xl">
              {sections[0].title}
            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
              {sections[0].body}
            </p>
          </div>
        </div>
      </section>

      {/* NAVIGATION */}
      <EditorialImageSection
        eyebrow={sections[1].eyebrow}
        title={sections[1].title}
        body={sections[1].body}
        points={sections[1].points}
        image={discoveryKnowledge}
        imageAlt="An atmospheric historical landscape representing navigation and exploration"
        icon={<Compass className="h-6 w-6" />}
        reverse
      />

      {/* PRINTING */}
      <section className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div
          className="grid gap-12 border-y border-border/60 py-16 lg:grid-cols-[1fr_1.5fr]"
          data-reveal="up"
        >
          <div>
            <p className="section-label text-highlight">{sections[2].eyebrow}</p>
            <Lightbulb className="mt-8 h-8 w-8 text-highlight" />
          </div>

          <div>
            <h2 className="font-display text-4xl leading-tight sm:text-6xl">
              {sections[2].title}
            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
              {sections[2].body}
            </p>
          </div>
        </div>
      </section>

      {/* SCIENCE */}
      <EditorialImageSection
        eyebrow={sections[3].eyebrow}
        title={sections[3].title}
        body={sections[3].body}
        image={discoveryScience}
        imageAlt="A dark atmospheric image representing scientific observation"
        icon={<Telescope className="h-6 w-6" />}
      />

      {/* GLOBAL CONNECTION */}
      <section className="relative overflow-hidden border-y border-border/50">
        <div className="mx-auto max-w-screen-2xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
          <div className="max-w-5xl" data-reveal="left">
            <p className="section-label text-highlight">
              {sections[4].eyebrow}
            </p>

            <Globe2 className="mt-8 h-10 w-10 text-highlight" />

            <h2 className="mt-8 font-display text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
              {sections[4].title}
            </h2>

            <p className="mt-10 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
              {sections[4].body}
            </p>
          </div>
        </div>
      </section>

      {/* ENLIGHTENMENT */}
      <section className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal="left">
            <p className="section-label text-highlight">
              {sections[5].eyebrow}
            </p>

            <div className="mt-8 text-[10rem] font-display leading-none text-foreground/5">
              ?
            </div>
          </div>

          <div data-reveal="right">
            <h2 className="font-display text-4xl leading-tight sm:text-6xl">
              {sections[5].title}
            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
              {sections[5].body}
            </p>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="border-y border-border/50 bg-card/20">
        <div className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div data-reveal="up">
            <p className="section-label text-highlight">Chapter Timeline</p>

            <h2 className="mt-6 max-w-4xl font-display text-5xl sm:text-7xl">
              Curiosity became a system.
            </h2>
          </div>

          <div className="mt-20 border-l border-border/70">
            {[
              ["Navigation", "Maps, instruments, ships, and accumulated knowledge expanded travel."],
              ["Printing", "Information could be reproduced and circulated more widely."],
              ["Scientific Revolution", "Observation, measurement, mathematics, and experimentation gained influence."],
              ["Global Connections", "Long-distance voyages connected distant regions through exchange and conflict."],
              ["New Questions", "People increasingly questioned nature, society, government, and knowledge itself."],
            ].map(([title, text], index) => (
              <div
                key={title}
                className="relative border-b border-border/40 py-10 pl-8 last:border-b-0 sm:pl-12"
                data-reveal="right"
              >
                <span className="absolute -left-[5px] top-12 h-2 w-2 rounded-full bg-highlight" />

                <p className="section-label text-muted-foreground">
                  0{index + 1}
                </p>

                <h3 className="mt-3 font-display text-3xl sm:text-4xl">
                  {title}
                </h3>

                <p className="mt-4 max-w-2xl text-foreground/60">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="mx-auto max-w-screen-2xl px-5 py-32 text-center sm:px-8 lg:px-12 lg:py-48">
        <div data-reveal="cinematic">
          <p className="section-label text-highlight">
            {discoveryContent.reflection.eyebrow}
          </p>

          <h2 className="mx-auto mt-8 max-w-5xl font-display text-5xl leading-tight sm:text-7xl lg:text-8xl">
            {discoveryContent.reflection.question}
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-foreground/55">
            Exploration did more than expand the map. It changed how humanity
            gathered knowledge, connected societies, and understood its place
            in the world.
          </p>
        </div>
      </section>

      {/* NEXT CHAPTER */}
      <section className="border-t border-border/50">
        <div className="mx-auto max-w-screen-2xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div
            className="flex flex-col justify-between gap-10 sm:flex-row sm:items-end"
            data-reveal="up"
          >
            <div>
              <p className="section-label text-highlight">
                Chapter {discoveryContent.nextChapter.number}
              </p>

              <h2 className="mt-5 max-w-3xl font-display text-5xl sm:text-7xl">
                {discoveryContent.nextChapter.title}
              </h2>
            </div>

            <Button
              variant="museumOutline"
              size="xl"
              className="cinematic-button w-fit"
              asChild
            >
              <Link to="/journey/industrial">
                {discoveryContent.nextChapter.label}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/40 px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-screen-2xl flex-col justify-between gap-4 text-xs uppercase tracking-[0.18em] text-muted-foreground sm:flex-row">
          <span>The Human Quest</span>
          <span>Chapter 03 · The Age of Discovery</span>
        </div>
      </footer>
    </main>
  );
}

type EditorialImageSectionProps = {
  eyebrow: string;
  title: string;
  body: string;
  points?: readonly string[];
  image: string;
  imageAlt: string;
  icon?: ReactNode;
  reverse?: boolean;
};

function EditorialImageSection({
  eyebrow,
  title,
  body,
  points,
  image,
  imageAlt,
  icon,
  reverse = false,
}: EditorialImageSectionProps) {
  const imageStyle = {
    "--image-position": reverse ? "right center" : "center center",
  } as CSSProperties;

  return (
    <section className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div
        className={`grid items-center gap-14 lg:grid-cols-2 lg:gap-24 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="relative overflow-hidden" data-reveal={reverse ? "right" : "left"}>
          <img
            src={image}
            alt={imageAlt}
            width={1400}
            height={1000}
            className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
            style={{
              objectPosition: "var(--image-position)",
              ...imageStyle,
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
        </div>

        <div data-reveal={reverse ? "left" : "right"}>
          <div className="flex items-center gap-3 text-highlight">
            {icon}
            <p className="section-label">{eyebrow}</p>
          </div>

          <h2 className="mt-6 font-display text-4xl leading-tight sm:text-6xl">
            {title}
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-foreground/65 sm:text-xl">
            {body}
          </p>

          {points && points.length > 0 && (
            <ul className="mt-10 space-y-4 border-l border-border/70 pl-6">
              {points.map((point) => (
                <li
                  key={point}
                  className="text-sm uppercase tracking-[0.12em] text-foreground/60"
                >
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}