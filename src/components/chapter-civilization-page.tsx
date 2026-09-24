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
import civilizationKnowledge from "@/assets/beginning-culture.jpg";
import civilizationSettlement from "@/assets/beginning-cooperation.jpg";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { civilizationContent } from "@/content/civilization";
import { useCinematicMotion } from "@/hooks/use-cinematic-motion";

export function ChapterCivilizationPage() {
  useCinematicMotion();

  const sections = civilizationContent.sections;

  return (
    <main className="bg-background text-foreground">
      {/* HERO */}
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

      {/* AGRICULTURE */}
      <EditorialSection
        eyebrow={sections[0].eyebrow}
        title={sections[0].title}
        body={sections[0].body}
        points={sections[0].points}
        image={civilizationSettlement}
        imageAlt="Landscape representing early agriculture and settlement"
        icon={<Sprout className="h-6 w-6" />}
      />

      {/* SETTLEMENTS */}
      <section className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
          <div data-reveal="left">
            <p className="section-label text-highlight">
              {sections[1].eyebrow}
            </p>

            <Building2 className="mt-8 h-10 w-10 text-highlight" />

            <div className="mt-8 h-px w-24 bg-highlight/60" />
          </div>

          <div data-reveal="right">
            <h2 className="font-display text-4xl leading-tight sm:text-6xl">
              {sections[1].title}
            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
              {sections[1].body}
            </p>
          </div>
        </div>
      </section>

      {/* CITIES */}
      <section className="border-y border-border/50 bg-card/20">
        <div className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div data-reveal="left">
              <div className="flex items-center gap-3 text-highlight">
                <Building2 className="h-6 w-6" />
                <p className="section-label">{sections[2].eyebrow}</p>
              </div>

              <h2 className="mt-6 font-display text-4xl leading-tight sm:text-6xl">
                {sections[2].title}
              </h2>

              <p className="mt-8 max-w-xl text-lg leading-8 text-foreground/65 sm:text-xl">
                {sections[2].body}
              </p>
            </div>

            <div
              className="grid grid-cols-2 gap-px overflow-hidden border border-border/60 bg-border/60"
              data-reveal="right"
            >
              {[
                "Homes",
                "Workshops",
                "Storage",
                "Shared spaces",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex min-h-40 items-end bg-background p-6 transition-colors duration-500 hover:bg-card sm:min-h-52"
                >
                  <div>
                    <span className="text-xs text-muted-foreground">
                      0{index + 1}
                    </span>
                    <p className="mt-2 font-display text-2xl">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WRITING */}
      <EditorialSection
        eyebrow={sections[3].eyebrow}
        title={sections[3].title}
        body={sections[3].body}
        image={civilizationKnowledge}
        imageAlt="Ancient cultural landscape representing the development of writing and recorded knowledge"
        icon={<BookOpen className="h-6 w-6" />}
        reverse
      />

      {/* MATHEMATICS */}
      <section className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div
          className="grid gap-14 lg:grid-cols-[1fr_1.2fr]"
          data-reveal="up"
        >
          <div>
            <div className="flex items-center gap-3 text-highlight">
              <Calculator className="h-6 w-6" />
              <p className="section-label">{sections[4].eyebrow}</p>
            </div>

            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-6xl">
              {sections[4].title}
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-foreground/65 sm:text-xl">
              {sections[4].body}
            </p>

            <div className="mt-12 grid grid-cols-3 gap-4">
              {["COUNT", "MEASURE", "COMPARE"].map((word, index) => (
                <div
                  key={word}
                  className="border border-border/60 p-5 sm:p-7"
                >
                  <span className="text-xs text-muted-foreground">
                    0{index + 1}
                  </span>
                  <p className="mt-5 font-display text-xl sm:text-2xl">
                    {word}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KNOWLEDGE */}
      <section className="relative overflow-hidden border-y border-border/50">
        <div className="mx-auto max-w-screen-2xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
          <div className="max-w-5xl" data-reveal="left">
            <p className="section-label text-highlight">
              {sections[5].eyebrow}
            </p>

            <Users className="mt-8 h-10 w-10 text-highlight" />

            <h2 className="mt-8 font-display text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
              {sections[5].title}
            </h2>

            <p className="mt-10 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
              {sections[5].body}
            </p>
          </div>
        </div>
      </section>

      {/* TRADE */}
      <section className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal="left">
            <p className="section-label text-highlight">
              {sections[6].eyebrow}
            </p>

            <div className="mt-8 text-[8rem] font-display leading-none text-foreground/5 sm:text-[12rem]">
              ↔
            </div>
          </div>

          <div data-reveal="right">
            <h2 className="font-display text-4xl leading-tight sm:text-6xl">
              {sections[6].title}
            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
              {sections[6].body}
            </p>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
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

      {/* REFLECTION */}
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

      {/* NEXT CHAPTER */}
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

      {/* FOOTER */}
      <footer className="border-t border-border/40 px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-screen-2xl flex-col justify-between gap-4 text-xs uppercase tracking-[0.18em] text-muted-foreground sm:flex-row">
          <span>The Human Quest</span>
          <span>Chapter 02 · Civilization</span>
        </div>
      </footer>
    </main>
  );
}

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
        <div
          className="relative overflow-hidden"
          data-reveal={reverse ? "right" : "left"}
        >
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