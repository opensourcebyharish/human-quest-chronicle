import { type CSSProperties, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Building2,
  Calculator,
  Sprout,
  Users,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import civilizationHero from "@/assets/chapter-civilization.jpg";

// Chapter 02 images
import agricultureImage from "@/assets/civilization-agriculture.jpg";
import civilizationKnowledge from "@/assets/beginning-culture.jpg";

// New Chapter 02 images
import settlementsImage from "@/assets/civilization-settlement.jpg";
import citiesImage from "@/assets/civilization-cities.jpg";
import mathematicsImage from "@/assets/civilization-mathematics.jpg";
import knowledgeImage from "@/assets/civilization-knowledge.webp";
import tradeImage from "@/assets/civilization-trade.webp";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { civilizationContent } from "@/content/civilization";
import { useCinematicMotion } from "@/hooks/use-cinematic-motion";

export function ChapterCivilizationPage() {
  useCinematicMotion();

  const sections = civilizationContent.sections;

  return (
    <main className="bg-background text-foreground">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative flex min-h-screen items-end overflow-hidden">
        <img
          src={civilizationHero}
          alt="Ancient settlement representing the development of civilization"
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
            Chapter {civilizationContent.chapterNumber}
          </p>

          <h1 className="mt-5 max-w-6xl font-display text-6xl leading-[0.9] sm:text-8xl lg:text-[9rem]">
            {civilizationContent.title}
          </h1>

          <p className="mt-8 max-w-2xl font-display text-2xl text-foreground/80 sm:text-3xl">
            {civilizationContent.subtitle}
          </p>

          <div className="mt-12 flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-foreground/60">
            <ArrowDown className="h-4 w-4 animate-bounce" />
            Scroll to explore
          </div>
        </div>
      </section>

      {/* =========================================================
          AGRICULTURE
      ========================================================= */}
      <EditorialSection
        eyebrow={sections[0].eyebrow}
        title={sections[0].title}
        body={sections[0].body}
        points={sections[0].points}
        image={agricultureImage}
        imageAlt="Ancient farming community cultivating crops beside an irrigation channel"
        icon={<Sprout className="h-6 w-6" />}
      />

      {/* =========================================================
          SETTLEMENTS
      ========================================================= */}
      <EditorialSection
        eyebrow={sections[1].eyebrow}
        title={sections[1].title}
        body={sections[1].body}
        image={settlementsImage}
        imageAlt="Early human settlement with homes and shared spaces"
        icon={<Building2 className="h-6 w-6" />}
        reverse
      />

      {/* =========================================================
          CITIES
      ========================================================= */}
      <EditorialSection
        eyebrow={sections[2].eyebrow}
        title={sections[2].title}
        body={sections[2].body}
        image={citiesImage}
        imageAlt="Ancient city representing increasingly complex human societies"
        icon={<Building2 className="h-6 w-6" />}
      />

      {/* =========================================================
          WRITING
      ========================================================= */}
      <EditorialSection
        eyebrow={sections[3].eyebrow}
        title={sections[3].title}
        body={sections[3].body}
        image={civilizationKnowledge}
        imageAlt="Ancient cultural landscape representing the development of writing and recorded knowledge"
        icon={<BookOpen className="h-6 w-6" />}
        reverse
      />

      {/* =========================================================
          MATHEMATICS
      ========================================================= */}
      <EditorialSection
        eyebrow={sections[4].eyebrow}
        title={sections[4].title}
        body={sections[4].body}
        image={mathematicsImage}
        imageAlt="Ancient mathematical symbols and measurement representing the development of mathematics"
        icon={<Calculator className="h-6 w-6" />}
      />

      {/* =========================================================
          KNOWLEDGE
      ========================================================= */}
      <EditorialSection
        eyebrow={sections[5].eyebrow}
        title={sections[5].title}
        body={sections[5].body}
        image={knowledgeImage}
        imageAlt="Ancient scholars and records representing organized human knowledge"
        icon={<Users className="h-6 w-6" />}
        reverse
      />

      {/* =========================================================
          TRADE & CONNECTION
      ========================================================= */}
      <EditorialSection
        eyebrow={sections[6].eyebrow}
        title={sections[6].title}
        body={sections[6].body}
        image={tradeImage}
        imageAlt="Ancient trade network connecting distant communities"
        icon={<ArrowRight className="h-6 w-6" />}
      />

      {/* =========================================================
          TIMELINE
      ========================================================= */}
      <section className="border-y border-border/50 bg-card/20">
        <div className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div data-reveal="up">
            <p className="section-label text-highlight">
              Civilization Timeline
            </p>

            <h2 className="mt-6 max-w-4xl font-display text-5xl sm:text-7xl">
              From survival to systems.
            </h2>
          </div>

          <div className="mt-20 border-l border-border/70">
            {[
              [
                "Agriculture",
                "Food production changed relationships between people, animals, plants, and landscapes.",
              ],
              [
                "Settlements",
                "More permanent communities created new forms of cooperation and organization.",
              ],
              [
                "Cities",
                "Some settlements grew into increasingly complex urban societies.",
              ],
              [
                "Writing",
                "Information could be recorded and preserved beyond individual memory.",
              ],
              [
                "Mathematics",
                "Counting and measurement became important tools for increasingly complex societies.",
              ],
              [
                "Knowledge",
                "Skills and information could be transmitted across generations.",
              ],
              [
                "Trade",
                "Networks connected communities through goods, people, technologies, and ideas.",
              ],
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

      {/* =========================================================
          REFLECTION
      ========================================================= */}
      <section className="mx-auto max-w-screen-2xl px-5 py-32 text-center sm:px-8 lg:px-12 lg:py-48">
        <div data-reveal="cinematic">
          <p className="section-label text-highlight">
            {civilizationContent.reflection.eyebrow}
          </p>

          <h2 className="mx-auto mt-8 max-w-5xl font-display text-5xl leading-tight sm:text-7xl lg:text-8xl">
            {civilizationContent.reflection.question}
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-foreground/55">
            Civilization allowed one generation to inherit more than
            information. It inherited accumulated experience, tools, stories,
            measurements, and questions.
          </p>
        </div>
      </section>

      {/* =========================================================
          NEXT CHAPTER
      ========================================================= */}
      <section className="border-t border-border/50">
        <div className="mx-auto max-w-screen-2xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div
            className="flex flex-col justify-between gap-10 sm:flex-row sm:items-end"
            data-reveal="up"
          >
            <div>
              <p className="section-label text-highlight">
                Chapter {civilizationContent.nextChapter.number}
              </p>

              <h2 className="mt-5 max-w-3xl font-display text-5xl sm:text-7xl">
                {civilizationContent.nextChapter.title}
              </h2>
            </div>

            <Button
              variant="museumOutline"
              size="xl"
              className="cinematic-button w-fit"
              asChild
            >
              <Link to="/journey/discovery">
                {civilizationContent.nextChapter.label}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="border-t border-border/40 px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-screen-2xl flex-col justify-between gap-4 text-xs uppercase tracking-[0.18em] text-muted-foreground sm:flex-row">
          <span>The Human Quest</span>
          <span>Chapter 02 · Civilization</span>
        </div>
      </footer>
    </main>
  );
}

/* =============================================================
   REUSABLE EDITORIAL SECTION
============================================================= */

type EditorialSectionProps = {
  eyebrow: string;
  title: string;
  body: string;
  points?: readonly string[];
  image: string;
  imageAlt: string;
  icon?: ReactNode;
  reverse?: boolean;
};

function EditorialSection({
  eyebrow,
  title,
  body,
  points,
  image,
  imageAlt,
  icon,
  reverse = false,
}: EditorialSectionProps) {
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
        {/* IMAGE */}
        <div
          className="relative overflow-hidden"
          data-reveal={reverse ? "right" : "left"}
        >
          <img
            src={image}
            alt={imageAlt}
            width={1400}
            height={1000}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
            style={{
              objectPosition: "var(--image-position)",
              ...imageStyle,
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
        </div>

        {/* TEXT */}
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