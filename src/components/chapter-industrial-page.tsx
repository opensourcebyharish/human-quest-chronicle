import { type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { industrialContent } from "@/content/industrial";
import { useCinematicMotion } from "@/hooks/use-cinematic-motion";

import heroImage from "@/assets/chapter-future.jpg";

// New Chapter 04 images
import machinesImage from "@/assets/industrial-machines.jpg";
import steamImage from "@/assets/industrial-steam.jpg";
import factoriesImage from "@/assets/industrial-factories.jpg";
import electricityImage from "@/assets/industrial-electricity.jpg";
import massProductionImage from "@/assets/industrial-mass-production.jpg";
import urbanizationImage from "@/assets/industrial-urbanization.jpg";
import environmentImage from "@/assets/industrial-environment.jpg";

export function ChapterIndustrialPage() {
  useCinematicMotion();

  const sections = industrialContent.sections;

  return (
    <main id="top" className="overflow-clip bg-background text-foreground">
      {/* =========================================================
          HERO — EXISTING IMAGE PRESERVED
      ========================================================= */}
      <section
        className="relative min-h-[760px] overflow-hidden lg:min-h-screen"
        aria-labelledby="industrial-title"
      >
        <img
          data-parallax="hero"
          src={heroImage}
          alt="A vast landscape representing humanity's transformation"
          width={1920}
          height={1088}
          className="hero-background absolute inset-0 h-full w-full object-cover"
        />

        <div className="cinematic-overlay absolute inset-0" />

        <SiteHeader chapter />

        <div className="relative z-10 mx-auto flex min-h-[760px] max-w-screen-2xl flex-col justify-end px-5 pb-10 pt-32 sm:px-8 lg:min-h-screen lg:px-12 lg:pb-12">
          <p className="hero-enter hero-kicker section-label text-highlight">
            Chapter {industrialContent.chapterNumber}
          </p>

          <h1
            id="industrial-title"
            className="hero-enter hero-title mt-5 font-display text-6xl leading-[0.88] sm:text-8xl lg:text-[8.5rem]"
          >
            {industrialContent.title}
          </h1>

          <div className="hero-enter hero-details mt-8 grid gap-7 border-t border-foreground/20 pt-7 lg:grid-cols-2">
            <p className="max-w-2xl font-display text-2xl leading-snug text-foreground/90 sm:text-4xl">
              {industrialContent.subtitle}
            </p>

            <p className="max-w-xl text-sm leading-7 text-foreground/75 lg:justify-self-end">
              Machines changed how humans produced, travelled, worked, and
              transformed the world around them.
            </p>
          </div>

          <a
            href="#machines"
            className="scroll-cue mt-9 inline-flex w-fit items-center gap-3 font-sans text-[0.65rem] uppercase tracking-[0.18em] text-foreground/70"
          >
            Scroll to begin
            <ArrowDown className="size-4" />
          </a>
        </div>
      </section>

      {/* =========================================================
          MACHINES
      ========================================================= */}
      <EditorialImageSection
        id="machines"
        number="01"
        eyebrow={sections[0].eyebrow}
        title={sections[0].title}
        body={sections[0].body}
        points={sections[0].points}
        image={machinesImage}
        alt="Industrial machinery representing the transformation of human work"
        imageSide="left"
      />

      {/* =========================================================
          STEAM POWER
      ========================================================= */}
      <EditorialImageSection
        id="steam"
        number="02"
        eyebrow={sections[1].eyebrow}
        title={sections[1].title}
        body={sections[1].body}
        image={steamImage}
        alt="Steam engine representing the rise of mechanical power"
        imageSide="right"
      />

      {/* =========================================================
          FACTORIES
      ========================================================= */}
      <EditorialImageSection
        id="factories"
        number="03"
        eyebrow={sections[2].eyebrow}
        title={sections[2].title}
        body={sections[2].body}
        image={factoriesImage}
        alt="Industrial factory representing organized mechanized production"
        imageSide="left"
      />

      {/* =========================================================
          ELECTRICITY
      ========================================================= */}
      <EditorialImageSection
        id="electricity"
        number="04"
        eyebrow={sections[3].eyebrow}
        title={sections[3].title}
        body={sections[3].body}
        image={electricityImage}
        alt="Electrical infrastructure representing the spread of electric power"
        imageSide="right"
      />

      {/* =========================================================
          MASS PRODUCTION
      ========================================================= */}
      <EditorialImageSection
        id="mass-production"
        number="05"
        eyebrow={sections[4].eyebrow}
        title={sections[4].title}
        body={sections[4].body}
        image={massProductionImage}
        alt="Mass production line representing standardized industrial manufacturing"
        imageSide="left"
      />

      {/* =========================================================
          URBANIZATION
      ========================================================= */}
      <EditorialImageSection
        id="cities"
        number="06"
        eyebrow={sections[5].eyebrow}
        title={sections[5].title}
        body={sections[5].body}
        image={urbanizationImage}
        alt="Growing industrial city representing urbanization"
        imageSide="right"
      />

      {/* =========================================================
          A NEW COST
      ========================================================= */}
      <EditorialImageSection
        id="environment"
        number="07"
        eyebrow={sections[6].eyebrow}
        title={sections[6].title}
        body={sections[6].body}
        image={environmentImage}
        alt="Industrial landscape showing the environmental consequences of industrialization"
        imageSide="left"
      />

      {/* =========================================================
          TIMELINE
      ========================================================= */}
      <section
        className="section-space border-y border-border bg-surface"
        aria-labelledby="industrial-timeline-title"
      >
        <div className="mx-auto grid max-w-screen-2xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24 lg:px-12">
          <div
            className="lg:sticky lg:top-28 lg:self-start"
            data-reveal="left"
          >
            <p className="section-label">Chapter timeline</p>

            <h2
              id="industrial-timeline-title"
              className="mt-5 font-display text-5xl sm:text-7xl"
            >
              Human power became mechanical power.
            </h2>
          </div>

          <ol className="timeline-list relative" data-reveal="line">
            {[
              [
                "01",
                "Machines",
                "Mechanization changed the speed and scale of production.",
              ],
              [
                "02",
                "Steam power",
                "Steam engines provided a powerful new source of mechanical energy.",
              ],
              [
                "03",
                "Factories",
                "Workers, machines, and production processes were brought together.",
              ],
              [
                "04",
                "Electricity",
                "Electrical systems transformed industry, communication, and everyday life.",
              ],
              [
                "05",
                "Mass production",
                "Standardization made large-scale manufacturing increasingly possible.",
              ],
              [
                "06",
                "Urbanization",
                "Industrial growth contributed to rapid changes in cities and work.",
              ],
              [
                "07",
                "Environmental cost",
                "Industrial expansion increased resource use and environmental impact.",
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
        aria-labelledby="industrial-reflection-title"
      >
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-8 lg:px-12">
          <p className="section-label" data-reveal="up">
            {industrialContent.reflection.eyebrow}
          </p>

          <h2
            id="industrial-reflection-title"
            data-reveal="up"
            className="mt-5 font-display text-5xl sm:text-7xl"
          >
            {industrialContent.reflection.question}
          </h2>

          <p
            data-reveal="up"
            className="mx-auto mt-6 max-w-xl leading-7 text-muted-foreground"
          >
            Machines multiplied what humans could do — but they also changed
            societies, economies, cities, and the planet.
          </p>
        </div>
      </section>

      {/* =========================================================
          NEXT CHAPTER
      ========================================================= */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-screen-2xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div
            className="flex flex-col justify-between gap-10 sm:flex-row sm:items-end"
            data-reveal="up"
          >
            <div>
              <p className="section-label text-highlight">
                Chapter {industrialContent.nextChapter.number}
              </p>

              <h2 className="mt-5 max-w-3xl font-display text-5xl sm:text-7xl">
                {industrialContent.nextChapter.title}
              </h2>
            </div>

            <Button
              variant="museumOutline"
              size="xl"
              className="cinematic-button w-fit"
              asChild
            >
              <Link to="/journey/digital">
                {industrialContent.nextChapter.label}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="border-t border-border bg-surface px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-screen-2xl">
          <p className="font-display text-3xl">
            Chapter 04 · The Industrial Revolution
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
            The Industrial Revolution transformed production, energy use,
            transportation, cities, and the relationship between technology
            and the environment.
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