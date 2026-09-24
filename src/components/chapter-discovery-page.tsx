import { type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { discoveryContent } from "@/content/discovery";
import { useCinematicMotion } from "@/hooks/use-cinematic-motion";

import heroImage from "@/assets/chapter-civilization.jpg";

// New Chapter 03 images
import horizonImage from "@/assets/discovery-horizon.jpg";
import navigationImage from "@/assets/discovery-navigation.jpg";
import printingImage from "@/assets/discovery-printing.webp";
import scienceImage from "@/assets/discovery-science.jpg";
import globalImage from "@/assets/discovery-global.jpg";
import questionsImage from "@/assets/discovery-questions.jpg";

export function ChapterDiscoveryPage() {
  useCinematicMotion();

  const sections = discoveryContent.sections;

  return (
    <main id="top" className="overflow-clip bg-background text-foreground">
      {/* =========================================================
          HERO — EXISTING IMAGE PRESERVED
      ========================================================= */}
      <section
        className="relative min-h-[760px] overflow-hidden lg:min-h-screen"
        aria-labelledby="discovery-title"
      >
        <img
          data-parallax="hero"
          src={heroImage}
          alt="A vast landscape suggesting humanity looking beyond the familiar"
          width={1920}
          height={1088}
          className="hero-background absolute inset-0 h-full w-full object-cover"
        />

        <div className="cinematic-overlay absolute inset-0" />

        <SiteHeader chapter />

        <div className="relative z-10 mx-auto flex min-h-[760px] max-w-screen-2xl flex-col justify-end px-5 pb-10 pt-32 sm:px-8 lg:min-h-screen lg:px-12 lg:pb-12">
          <p className="hero-enter hero-kicker section-label text-highlight">
            Chapter {discoveryContent.chapterNumber}
          </p>

          <h1
            id="discovery-title"
            className="hero-enter hero-title mt-5 font-display text-6xl leading-[0.88] sm:text-8xl lg:text-[8.5rem]"
          >
            {discoveryContent.title}
          </h1>

          <div className="hero-enter hero-details mt-8 grid gap-7 border-t border-foreground/20 pt-7 lg:grid-cols-2">
            <p className="max-w-2xl font-display text-2xl leading-snug text-foreground/90 sm:text-4xl">
              {discoveryContent.subtitle}
            </p>

            <p className="max-w-xl text-sm leading-7 text-foreground/75 lg:justify-self-end">
              Humanity began developing new ways to navigate, observe, record,
              question, and connect across a changing world.
            </p>
          </div>

          <a
            href="#horizon"
            className="scroll-cue mt-9 inline-flex w-fit items-center gap-3 font-sans text-[0.65rem] uppercase tracking-[0.18em] text-foreground/70"
          >
            Scroll to begin
            <ArrowDown className="size-4" />
          </a>
        </div>
      </section>

      {/* =========================================================
          BEYOND THE KNOWN — NEW IMAGE
      ========================================================= */}
      <EditorialImageSection
        id="horizon"
        number="01"
        eyebrow={sections[0].eyebrow}
        title={sections[0].title}
        body={sections[0].body}
        image={horizonImage}
        alt="Distant horizon representing humanity looking beyond the known world"
        imageSide="left"
      />

      {/* =========================================================
          NAVIGATION — NEW IMAGE
      ========================================================= */}
      <EditorialImageSection
        id="navigation"
        number="02"
        eyebrow={sections[1].eyebrow}
        title={sections[1].title}
        body={sections[1].body}
        points={sections[1].points}
        image={navigationImage}
        alt="Historical navigation scene with ships, maps, and celestial navigation"
        imageSide="right"
      />

      {/* =========================================================
          PRINTING — NEW IMAGE
      ========================================================= */}
      <EditorialImageSection
        id="printing"
        number="03"
        eyebrow={sections[2].eyebrow}
        title={sections[2].title}
        body={sections[2].body}
        image={printingImage}
        alt="Historical printing press representing the spread of knowledge"
        imageSide="left"
      />

      {/* =========================================================
          SCIENTIFIC REVOLUTION — NEW IMAGE
      ========================================================= */}
      <EditorialImageSection
        id="science"
        number="04"
        eyebrow={sections[3].eyebrow}
        title={sections[3].title}
        body={sections[3].body}
        image={scienceImage}
        alt="Scientific observation and experimentation representing the Scientific Revolution"
        imageSide="right"
      />

      {/* =========================================================
          GLOBAL CONNECTION — NEW IMAGE
      ========================================================= */}
      <EditorialImageSection
        id="exchange"
        number="05"
        eyebrow={sections[4].eyebrow}
        title={sections[4].title}
        body={sections[4].body}
        image={globalImage}
        alt="Long-distance maritime routes representing global connection and exchange"
        imageSide="left"
      />

      {/* =========================================================
          NEW QUESTIONS — NEW IMAGE
      ========================================================= */}
      <EditorialImageSection
        id="enlightenment"
        number="06"
        eyebrow={sections[5].eyebrow}
        title={sections[5].title}
        body={sections[5].body}
        image={questionsImage}
        alt="Historical thinkers representing new questions about knowledge and society"
        imageSide="right"
      />

      {/* =========================================================
          TIMELINE
      ========================================================= */}
      <section
        className="section-space border-y border-border bg-surface"
        aria-labelledby="discovery-timeline-title"
      >
        <div className="mx-auto grid max-w-screen-2xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24 lg:px-12">
          <div
            className="lg:sticky lg:top-28 lg:self-start"
            data-reveal="left"
          >
            <p className="section-label">Chapter timeline</p>

            <h2
              id="discovery-timeline-title"
              className="mt-5 font-display text-5xl sm:text-7xl"
            >
              Curiosity became a method.
            </h2>
          </div>

          <ol className="timeline-list relative" data-reveal="line">
            {[
              [
                "01",
                "Navigation",
                "New tools helped people travel and map the world.",
              ],
              [
                "02",
                "Printing",
                "Information could be reproduced and distributed more widely.",
              ],
              [
                "03",
                "Scientific inquiry",
                "Observation and experimentation became increasingly important.",
              ],
              [
                "04",
                "Global connection",
                "Long-distance contact transformed societies and environments.",
              ],
              [
                "05",
                "New ideas",
                "Questions about knowledge and society expanded.",
              ],
            ].map(([number, title, text], index) => (
              <li
                key={title}
                data-reveal="right"
                style={
                  {
                    "--reveal-delay": `${index * 60}ms`,
                  } as CSSProperties
                }
                className="timeline-item group relative border-b border-border py-8 pl-8 sm:py-10 sm:pl-10"
              >
                <span className="timeline-point absolute -left-[4px] top-10 size-[9px] rounded-full border border-highlight bg-surface" />

                <p className="section-label text-highlight">{number}</p>

                <h3 className="mt-2 font-display text-3xl">{title}</h3>

                <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =========================================================
          REFLECTION
      ========================================================= */}
      <section
        className="section-space"
        aria-labelledby="discovery-reflection-title"
      >
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-8 lg:px-12">
          <p className="section-label" data-reveal="up">
            {discoveryContent.reflection.eyebrow}
          </p>

          <h2
            id="discovery-reflection-title"
            data-reveal="up"
            className="mt-5 font-display text-5xl sm:text-7xl"
          >
            {discoveryContent.reflection.question}
          </h2>

          <p
            data-reveal="up"
            className="mx-auto mt-6 max-w-xl leading-7 text-muted-foreground"
          >
            Humanity did not simply discover a larger world. It developed new
            ways to investigate the world it already inhabited.
          </p>
        </div>
      </section>

      {/* =========================================================
          CHAPTER TRANSITION — EXISTING IMAGE PRESERVED
      ========================================================= */}
      <section
        className="relative min-h-[680px] overflow-hidden"
        aria-labelledby="transition-title"
      >
        <img
          data-parallax="closing"
          src={heroImage}
          alt="A distant horizon representing the next stage of human transformation"
          width={1920}
          height={1088}
          loading="lazy"
          className="closing-background absolute inset-0 h-full w-full object-cover"
        />

        <div className="closing-overlay absolute inset-0" />

        <div
          className="relative z-10 mx-auto flex min-h-[680px] max-w-screen-2xl flex-col justify-end px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
          data-reveal="cinematic"
        >
          <p className="section-label text-highlight">
            End of Chapter 03
          </p>

          <h2
            id="transition-title"
            className="mt-5 max-w-6xl font-display text-5xl leading-tight sm:text-7xl lg:text-8xl"
          >
            WE LEARNED TO
            <br />
            <span className="text-foreground/60">
              LOOK BEYOND THE HORIZON.
            </span>
          </h2>

          <Button
            variant="museum"
            size="xl"
            className="cinematic-button mt-10 w-fit"
            asChild
          >
            <Link to="/journey/industrial">
              Enter the industrial age
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="border-t border-border bg-surface px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-screen-2xl">
          <p className="font-display text-3xl">
            Chapter 03 · The Age of Discovery
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
            This chapter presents a broad educational narrative. Individual
            historical claims should be reviewed and sourced before publication
            as a reference resource.
          </p>
        </div>
      </footer>
    </main>
  );
}

/* =============================================================
   REUSABLE EDITORIAL IMAGE SECTION
============================================================= */

type EditorialImageSectionProps = {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  body: string;
  points?: readonly string[];
  image: string;
  alt: string;
  imageSide: "left" | "right";
};

function EditorialImageSection({
  id,
  number,
  eyebrow,
  title,
  body,
  points,
  image,
  alt,
  imageSide,
}: EditorialImageSectionProps) {
  const reverse = imageSide === "right";

  return (
    <section
      id={id}
      className="section-space border-t border-border bg-background"
      aria-labelledby={`${id}-title`}
    >
      <div
        className={`mx-auto grid max-w-screen-2xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-24 lg:px-12 ${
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
            alt={alt}
            width={1600}
            height={1072}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-background/45 to-transparent" />
        </div>

        {/* TEXT */}
        <div data-reveal={reverse ? "left" : "right"}>
          <p className="section-label text-highlight">
            {number} / {eyebrow}
          </p>

          <h2
            id={`${id}-title`}
            className="mt-5 font-display text-5xl leading-[0.95] sm:text-7xl"
          >
            {title}
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            {body}
          </p>

          {points && points.length > 0 && (
            <div className="mt-10 border-l border-border pl-6">
              <p className="section-label text-highlight">
                Key developments
              </p>

              <ul className="mt-5 space-y-3">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm leading-6 text-foreground/75"
                  >
                    <span className="mt-[0.65rem] size-1 shrink-0 rounded-full bg-highlight" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}