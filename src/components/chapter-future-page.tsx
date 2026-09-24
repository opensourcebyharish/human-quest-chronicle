import { type CSSProperties, type ReactNode } from "react";
import {
  ArrowDown,
  BrainCircuit,
  Globe2,
  Leaf,
  Orbit,
  Sparkles,
} from "lucide-react";

import futureHero from "@/assets/chapter-future.jpg";

import intelligenceImage from "@/assets/future-intelligence.jpg";
import biologyImage from "@/assets/future-biology.jpg";
import energyImage from "@/assets/future-energy.jpg";
import spaceImage from "@/assets/future-space.jpg";
import planetImage from "@/assets/future-planet.jpg";
import choicesImage from "@/assets/future-choices.jpg";

import { SiteHeader } from "@/components/site-header";
import { futureContent } from "@/content/future";
import { useCinematicMotion } from "@/hooks/use-cinematic-motion";

export function ChapterFuturePage() {
  useCinematicMotion();

  const sections = futureContent.sections;

  return (
    <main className="bg-background text-foreground">
      {/* HERO */}
      <section className="relative flex min-h-screen items-end overflow-hidden">
        <img
          src={futureHero}
          alt="Atmospheric landscape representing humanity looking toward the future"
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
            Chapter {futureContent.chapterNumber}
          </p>

          <h1 className="mt-5 max-w-6xl font-display text-6xl leading-[0.9] sm:text-8xl lg:text-[10rem]">
            {futureContent.title}
          </h1>

          <p className="mt-8 max-w-2xl font-display text-2xl text-foreground/80 sm:text-3xl">
            {futureContent.subtitle}
          </p>

          <div className="mt-12 flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-foreground/60">
            <ArrowDown className="h-4 w-4 animate-bounce" />
            Scroll to explore
          </div>
        </div>
      </section>

      {/* OPENING */}
      <section className="mx-auto max-w-screen-2xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
        <div className="max-w-5xl" data-reveal="cinematic">
          <p className="section-label text-highlight">
            The Next Chapter
          </p>

          <h2 className="mt-8 font-display text-5xl leading-tight sm:text-7xl lg:text-8xl">
            The future is not waiting somewhere ahead of us.
          </h2>

          <p className="mt-10 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
            It is being shaped continuously by the choices, discoveries,
            technologies, and questions of the present.
          </p>
        </div>
      </section>

      {/* INTELLIGENCE */}
      <EditorialSection
        eyebrow={sections[0].eyebrow}
        title={sections[0].title}
        body={sections[0].body}
        points={sections[0].points}
        image={intelligenceImage}
        imageAlt="Artificial intelligence and human-machine collaboration"
        icon={<BrainCircuit className="h-6 w-6" />}
      />

      {/* BIOLOGY */}
      <section className="border-y border-border/50 bg-card/20">
        <div className="mx-auto max-w-screen-2xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div data-reveal="left">
              <p className="section-label text-highlight">
                {sections[1].eyebrow}
              </p>

              <Sparkles className="mt-8 h-10 w-10 text-highlight" />

              <h2 className="mt-8 font-display text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
                {sections[1].title}
              </h2>

              <p className="mt-10 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
                {sections[1].body}
              </p>
            </div>

            <div
              className="relative overflow-hidden"
              data-reveal="right"
            >
              <img
                src={biologyImage}
                alt="Biotechnology laboratory and genetic engineering"
                width={1600}
                height={1000}
                className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ENERGY */}
      <EditorialSection
        eyebrow={sections[2].eyebrow}
        title={sections[2].title}
        body={sections[2].body}
        image={energyImage}
        imageAlt="Future renewable energy technology"
        icon={<Sparkles className="h-6 w-6" />}
        reverse
      />

      {/* SPACE */}
      <section className="relative overflow-hidden border-y border-border/50">
        <div className="mx-auto max-w-screen-2xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div data-reveal="left">
              <p className="section-label text-highlight">
                {sections[3].eyebrow}
              </p>

              <Orbit className="mt-8 h-10 w-10 text-highlight" />

              <h2 className="mt-8 font-display text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
                {sections[3].title}
              </h2>

              <p className="mt-10 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
                {sections[3].body}
              </p>
            </div>

            <div
              className="relative overflow-hidden"
              data-reveal="right"
            >
              <img
                src={spaceImage}
                alt="Future human space exploration"
                width={1600}
                height={1000}
                className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* PLANET */}
      <section className="mx-auto max-w-screen-2xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div data-reveal="left">
            <div className="flex items-center gap-3 text-highlight">
              <Leaf className="h-6 w-6" />
              <p className="section-label">{sections[4].eyebrow}</p>
            </div>

            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-6xl">
              {sections[4].title}
            </h2>
          </div>

          <div data-reveal="right">
            <p className="text-lg leading-8 text-foreground/65 sm:text-xl">
              {sections[4].body}
            </p>

            <div className="mt-12 overflow-hidden border border-border/60">
              <img
                src={planetImage}
                alt="Earth and climate technology representing the future of the planet"
                width={1600}
                height={1000}
                className="aspect-[16/9] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CHOICES */}
      <section className="border-y border-border/50 bg-card/20">
        <div className="mx-auto max-w-screen-2xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div data-reveal="left">
              <p className="section-label text-highlight">
                {sections[5].eyebrow}
              </p>

              <Globe2 className="mt-8 h-10 w-10 text-highlight" />

              <h2 className="mt-8 font-display text-5xl leading-tight sm:text-7xl">
                {sections[5].title}
              </h2>

              <p className="mt-8 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
                {sections[5].body}
              </p>
            </div>

            <div
              className="relative overflow-hidden"
              data-reveal="right"
            >
              <img
                src={choicesImage}
                alt="Humanity considering different paths for the future"
                width={1600}
                height={1000}
                className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* FUTURE MAP */}
      <section className="border-b border-border/50">
        <div className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div data-reveal="up">
            <p className="section-label text-highlight">
              Possibilities
            </p>

            <h2 className="mt-6 max-w-4xl font-display text-5xl sm:text-7xl">
              Many paths. No final destination.
            </h2>
          </div>

          <div className="mt-16 grid gap-px border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Intelligence",
              "Biology",
              "Energy",
              "Space",
            ].map((item, index) => (
              <div
                key={item}
                className="min-h-48 bg-background p-7 transition-colors duration-500 hover:bg-card"
                data-reveal="up"
              >
                <span className="text-xs text-muted-foreground">
                  0{index + 1}
                </span>

                <h3 className="mt-12 font-display text-2xl">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="mx-auto max-w-screen-2xl px-5 py-36 text-center sm:px-8 lg:px-12 lg:py-56">
        <div data-reveal="cinematic">
          <p className="section-label text-highlight">
            {futureContent.reflection.eyebrow}
          </p>

          <h2 className="mx-auto mt-8 max-w-6xl font-display text-6xl leading-[0.95] sm:text-8xl lg:text-[9rem]">
            {futureContent.reflection.question}
          </h2>
        </div>
      </section>

      {/* FINAL MESSAGE */}
      <section className="relative overflow-hidden border-y border-border/50">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-highlight/5 to-transparent" />

        <div className="relative mx-auto max-w-screen-2xl px-5 py-32 sm:px-8 lg:px-12 lg:py-48">
          <div
            className="mx-auto max-w-5xl text-center"
            data-reveal="cinematic"
          >
            <p className="section-label text-highlight">
              {futureContent.ending.eyebrow}
            </p>

            <h2 className="mt-8 font-display text-6xl sm:text-8xl lg:text-[9rem]">
              {futureContent.ending.title}
            </h2>

            <p className="mx-auto mt-10 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
              {futureContent.ending.body}
            </p>

            <div className="mx-auto mt-16 h-px w-32 bg-highlight/60" />
          </div>
        </div>
      </section>

      {/* FINAL FOOTER */}
      <footer className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-screen-2xl flex-col justify-between gap-4 text-xs uppercase tracking-[0.18em] text-muted-foreground sm:flex-row">
          <span>The Human Quest</span>
          <span>Chapter 07 · The Future</span>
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