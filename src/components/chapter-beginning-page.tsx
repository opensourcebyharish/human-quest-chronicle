import { useState, type CSSProperties } from "react";
import { ArrowDown, ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "@tanstack/react-router";

import landscapeImage from "@/assets/beginning-landscape.jpg";
import toolsImage from "@/assets/chapter-beginning.jpg";
import fireImage from "@/assets/beginning-fire.jpg";
import cooperationImage from "@/assets/beginning-cooperation.jpg";
import cultureImage from "@/assets/beginning-culture.jpg";
import survivalImage from "@/assets/beginning-survival.jpg";
import communicationImage from "@/assets/beginning-communication.jpg";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { MigrationMap } from "@/components/migration-map";
import {
  chapterMilestones,
  chapterSources,
  reflectionThemes,
  survivalNeeds,
} from "@/content/beginning";
import { useCinematicMotion } from "@/hooks/use-cinematic-motion";

export function ChapterBeginningPage() {
  const [activeTheme, setActiveTheme] = useState<string | null>(null);

  useCinematicMotion();

  return (
    <main id="top" className="overflow-clip bg-background text-foreground">
      {/* HERO */}
      <section
        className="relative min-h-[760px] overflow-hidden lg:min-h-screen"
        aria-labelledby="chapter-title"
      >
        <img
          data-parallax="hero"
          src={landscapeImage}
          alt="A small group crossing an immense prehistoric landscape at dawn"
          width={1920}
          height={1088}
          className="hero-background absolute inset-0 h-full w-full object-cover"
        />

        <div className="cinematic-overlay absolute inset-0" />

        <SiteHeader chapter />

        <div className="relative z-10 mx-auto flex min-h-[760px] max-w-screen-2xl flex-col justify-end px-5 pb-10 pt-32 sm:px-8 lg:min-h-screen lg:px-12 lg:pb-12">
          <p className="hero-enter hero-kicker section-label text-highlight">
            Chapter 01
          </p>

          <h1
            id="chapter-title"
            className="hero-enter hero-title mt-5 font-display text-6xl leading-[0.88] sm:text-8xl lg:text-[9rem]"
          >
            THE BEGINNING
          </h1>

          <div className="hero-enter hero-details mt-8 grid gap-7 border-t border-foreground/20 pt-7 lg:grid-cols-2">
            <p className="max-w-2xl font-display text-2xl leading-snug text-foreground/90 sm:text-4xl">
              Before cities, machines, and written history, there was survival.
            </p>

            <p className="max-w-xl text-sm leading-7 text-foreground/75 lg:justify-self-end">
              The human story begins beyond the reach of written records. Its
              earliest chapters are reconstructed from bodies, objects,
              landscapes, and traces left behind.
            </p>
          </div>

          <a
            href="#survival"
            className="scroll-cue mt-9 inline-flex w-fit items-center gap-3 font-sans text-[0.65rem] uppercase tracking-[0.18em] text-foreground/70"
          >
            Scroll to begin <ArrowDown className="size-4" />
          </a>
        </div>
      </section>

      {/* SURVIVAL — NEW IMAGE ADDED */}
      <section
        id="survival"
        className="section-space scroll-mt-0"
        aria-labelledby="survival-title"
      >
        <div className="mx-auto grid max-w-screen-2xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-12">
          <div
            className="chapter-feature-image overflow-hidden"
            data-reveal="left"
          >
            <img
              src={survivalImage}
              alt="Early humans observing a prehistoric landscape while facing the challenges of survival"
              width={1600}
              height={1072}
              loading="lazy"
              className="aspect-[4/3] h-full w-full object-cover transition duration-700 hover:scale-[1.025]"
            />
          </div>

          <div data-reveal="right">
            <p className="section-label">01 / The first condition</p>

            <h2
              id="survival-title"
              className="mt-5 font-display text-6xl sm:text-8xl"
            >
              SURVIVAL
            </h2>

            <p className="mt-7 max-w-2xl font-display text-3xl leading-snug sm:text-5xl">
              Before civilization, there was curiosity.
            </p>

            <p className="mt-7 max-w-2xl leading-8 text-muted-foreground">
              Early humans faced environments that could change quickly and
              offer little certainty. Survival depended on observation,
              memory, adaptability, and other people.
            </p>

            <ul className="mt-12 divide-y divide-border border-y border-border">
              {survivalNeeds.map(([title, text], index) => (
                <li
                  key={title}
                  data-reveal="up"
                  style={
                    {
                      "--reveal-delay": `${index * 55}ms`,
                    } as CSSProperties
                  }
                  className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr]"
                >
                  <strong className="font-display text-xl font-normal text-highlight">
                    {title}
                  </strong>

                  <span className="text-sm leading-6 text-muted-foreground">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TOOLS — EXISTING IMAGE UNCHANGED */}
      <EditorialImageSection
        id="tools"
        number="02"
        title="THE FIRST TOOLS"
        image={toolsImage}
        alt="An early human carefully shaping a stone tool"
        imageSide="left"
      >
        <p>
          Worked stone is among the most durable evidence of early technology.
          Toolmaking required choosing material, striking it with control, and
          understanding how a shape could perform a task.
        </p>

        <p className="chapter-era">
          Deep prehistory · A long, changing tradition
        </p>

        <WhyItMattered
          points={[
            "Extended what hands and teeth could do",
            "Supported cutting, processing, and other practical tasks",
            "Preserved learned techniques across generations",
          ]}
        />
      </EditorialImageSection>

      {/* FIRE — EXISTING IMAGE UNCHANGED */}
      <section
        id="fire"
        className="relative min-h-[760px] overflow-hidden"
        aria-labelledby="fire-title"
      >
        <img
          data-parallax="closing"
          src={fireImage}
          alt="A prehistoric group gathered around a controlled fire in a rock shelter"
          width={1600}
          height={1072}
          loading="lazy"
          className="closing-background absolute inset-0 h-full w-full object-cover"
        />

        <div className="fire-overlay absolute inset-0" />

        <div className="relative z-10 mx-auto flex min-h-[760px] max-w-screen-2xl items-end px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-3xl" data-reveal="cinematic">
            <p className="section-label text-highlight">
              03 / A new source of power
            </p>

            <h2
              id="fire-title"
              className="mt-5 font-display text-7xl sm:text-9xl"
            >
              FIRE
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-foreground/80">
              Evidence for the use and control of fire spans a long and debated
              record. Over time, fire became a powerful part of human life.
            </p>

            <WhyItMattered
              points={[
                "Provided warmth and light",
                "Helped deter some predators",
                "Made it possible to cook and alter materials",
                "Created a social focus after darkness",
              ]}
            />
          </div>
        </div>
      </section>

      {/* COOPERATION — EXISTING IMAGE UNCHANGED */}
      <EditorialImageSection
        id="cooperation"
        number="04"
        title="WE SURVIVED TOGETHER"
        image={cooperationImage}
        alt="A group cooperating on food preparation and shelter building"
        imageSide="right"
      >
        <p>
          Humans are intensely social. Sharing work, food, attention, care, and
          knowledge allowed groups to face risks that individuals could not
          manage alone.
        </p>

        <p>
          Archaeological evidence can show patterns of shared activity and
          care, but the details of ancient relationships must be interpreted
          cautiously.
        </p>
      </EditorialImageSection>

      {/* COMMUNICATION — NEW IMAGE ADDED */}
      <section
        id="communication"
        className="section-space border-y border-border bg-surface"
        aria-labelledby="communication-title"
      >
        <div className="mx-auto grid max-w-screen-2xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-12">
          <div
            className="chapter-feature-image overflow-hidden"
            data-reveal="left"
          >
            <img
              src={communicationImage}
              alt="Early humans sharing gestures and ideas beside a fire"
              width={1600}
              height={1072}
              loading="lazy"
              className="aspect-[4/3] h-full w-full object-cover transition duration-700 hover:scale-[1.025]"
            />
          </div>

          <div data-reveal="right">
            <p className="section-label text-highlight">
              05 / Knowledge between minds
            </p>

            <h2
              id="communication-title"
              className="mt-5 font-display text-5xl leading-[0.98] sm:text-7xl lg:text-8xl"
            >
              THE POWER TO COMMUNICATE
            </h2>

            <div className="mt-8 border-l border-highlight/50 pl-6 sm:pl-10">
              <p className="leading-8 text-muted-foreground">
                Gesture, sound, expression, and shared attention all support
                human communication. Spoken language leaves no direct fossil,
                so its beginnings cannot be dated with certainty.
              </p>

              <p className="mt-6 leading-8 text-muted-foreground">
                What the surviving record does reveal is the growth of symbolic
                objects, images, and practices—evidence that meaning was
                increasingly shared and preserved.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MIGRATION — EXISTING MAP UNCHANGED */}
      <section
        id="migration"
        className="section-space"
        aria-labelledby="migration-title"
      >
        <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div data-reveal="left">
              <p className="section-label">06 / Across environments</p>

              <h2
                id="migration-title"
                className="mt-5 font-display text-6xl sm:text-8xl"
              >
                WE MOVED
              </h2>
            </div>

            <p
              data-reveal="right"
              className="max-w-xl leading-8 text-muted-foreground lg:justify-self-end"
            >
              Across many generations, human populations expanded into
              grasslands, coasts, forests, deserts, and cold regions. This was
              not one simple journey, but a complex history of movement,
              encounter, adaptation, and change.
            </p>
          </div>

          <div className="mt-14" data-reveal="up">
            <MigrationMap />
          </div>
        </div>
      </section>

      {/* CULTURE — EXISTING IMAGE UNCHANGED */}
      <EditorialImageSection
        id="culture"
        number="07"
        title="WE BEGAN TO CREATE"
        image={cultureImage}
        alt="Ochre hand stencils, animal imagery, pigments, and carved objects in a cave"
        imageSide="left"
      >
        <p>
          Pigments, engravings, ornaments, carved objects, and cave imagery are
          archaeological evidence of symbolic expression. They show that people
          made objects whose significance reached beyond immediate survival.
        </p>

        <p>
          What particular marks or objects meant to their makers is often
          uncertain. Interpretation begins with evidence—but should not be
          mistaken for direct knowledge of ancient thought.
        </p>
      </EditorialImageSection>

      {/* CHAPTER TIMELINE */}
      <section
        className="section-space border-y border-border bg-surface"
        aria-labelledby="chapter-timeline-title"
      >
        <div className="mx-auto grid max-w-screen-2xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24 lg:px-12">
          <div
            className="lg:sticky lg:top-28 lg:self-start"
            data-reveal="left"
          >
            <p className="section-label">Chapter timeline</p>

            <h2
              id="chapter-timeline-title"
              className="mt-5 font-display text-5xl sm:text-7xl"
            >
              From endurance to expression.
            </h2>
          </div>

          <ol className="timeline-list relative" data-reveal="line">
            {chapterMilestones.map(([title, text], index) => (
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

                <p className="section-label text-highlight">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-2 font-display text-3xl">{title}</h3>

                <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="section-space" aria-labelledby="reflection-title">
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-8 lg:px-12">
          <p className="section-label" data-reveal="up">
            A question, not a checklist
          </p>

          <h2
            id="reflection-title"
            data-reveal="up"
            className="mt-5 font-display text-5xl sm:text-7xl"
          >
            WHAT MADE US HUMAN?
          </h2>

          <p
            data-reveal="up"
            className="mx-auto mt-6 max-w-xl leading-7 text-muted-foreground"
          >
            These are themes explored across the human story—not a definitive
            scientific formula.
          </p>

          <div
            className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4"
            data-reveal="up"
          >
            {reflectionThemes.map(([title, text]) => (
              <Button
                key={title}
                variant="ghost"
                className="reflection-word h-auto rounded-none px-1 py-2 font-display text-2xl sm:text-4xl"
                aria-pressed={activeTheme === title}
                onClick={() =>
                  setActiveTheme(activeTheme === title ? null : title)
                }
              >
                {title}
              </Button>
            ))}
          </div>

          <div
            className="mx-auto mt-9 min-h-20 max-w-2xl border-t border-border pt-7"
            aria-live="polite"
          >
            {activeTheme ? (
              <p className="animate-fade-in text-base leading-7 text-muted-foreground">
                {reflectionThemes.find(
                  ([title]) => title === activeTheme,
                )?.[1]}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                Choose a theme to reflect on it.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* CHAPTER TRANSITION — EXISTING IMAGE UNCHANGED */}
      <section
        className="relative min-h-[680px] overflow-hidden"
        aria-labelledby="transition-title"
      >
        <img
          data-parallax="closing"
          src={landscapeImage}
          alt="Dawn spreading across a prehistoric landscape"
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
          <p className="section-label text-highlight">End of Chapter 01</p>

          <h2
            id="transition-title"
            className="mt-5 max-w-6xl font-display text-5xl leading-tight sm:text-7xl lg:text-8xl"
          >
            WE LEARNED TO SURVIVE.
            <br />
            <span className="text-foreground/60">
              THEN WE LEARNED TO BUILD.
            </span>
          </h2>

          <Button
            variant="museum"
            size="xl"
            className="cinematic-button mt-10 w-fit"
            asChild
          >
            <Link to="/journey/civilization">
              Enter civilization <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="chapter-sources"
        className="border-t border-border bg-surface px-5 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto grid max-w-screen-2xl gap-10 lg:grid-cols-2">
          <div>
            <p className="font-display text-3xl">
              Chapter 01 · The Beginning
            </p>

            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              A broad educational introduction. Future editorial review will
              add citations beside individual claims.
            </p>
          </div>

          <div>
            <p className="section-label">Starting references</p>

            <ul className="mt-5 space-y-3">
              {chapterSources.map(([name, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="nav-link inline-flex items-center gap-2"
                  >
                    {name}
                    <ExternalLink className="size-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}

function EditorialImageSection({
  id,
  number,
  title,
  image,
  alt,
  imageSide,
  children,
}: {
  id: string;
  number: string;
  title: string;
  image: string;
  alt: string;
  imageSide: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="section-space border-t border-border bg-surface"
      aria-labelledby={`${id}-title`}
    >
      <div className="mx-auto grid max-w-screen-2xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-12">
        <div
          className={`chapter-feature-image overflow-hidden ${
            imageSide === "right" ? "lg:order-2" : ""
          }`}
          data-reveal={imageSide}
        >
          <img
            src={image}
            alt={alt}
            width={1600}
            height={1072}
            loading="lazy"
            className="aspect-[4/3] h-full w-full object-cover transition duration-700 hover:scale-[1.025]"
          />
        </div>

        <div data-reveal={imageSide === "left" ? "right" : "left"}>
          <p className="section-label">{number} / Human ingenuity</p>

          <h2
            id={`${id}-title`}
            className="mt-5 font-display text-5xl leading-none sm:text-7xl"
          >
            {title}
          </h2>

          <div className="mt-8 space-y-6 text-base leading-8 text-muted-foreground">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyItMattered({ points }: { points: readonly string[] }) {
  return (
    <div className="mt-10 border-t border-border pt-7">
      <p className="section-label text-highlight">Why it mattered</p>

      <ul className="mt-5 space-y-3">
        {points.map((point) => (
          <li key={point} className="flex gap-3 text-sm leading-6">
            <span className="mt-[0.65rem] size-1 shrink-0 rounded-full bg-highlight" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}