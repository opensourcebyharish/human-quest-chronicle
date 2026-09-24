import { type CSSProperties, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  Globe2,
  Moon,
  Rocket,
  Satellite,
  Telescope,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import beyondHero from "@/assets/chapter-future.jpg";

import skyImage from "@/assets/beyond-sky.jpg";
import astronomyImage from "@/assets/beyond-astronomy.jpg";
import rocketsImage from "@/assets/beyond-rockets.jpg";
import orbitImage from "@/assets/beyond-orbit.webp";
import moonImage from "@/assets/beyond-moon.webp";
import robotsImage from "@/assets/beyond-robots.jpg";
import cosmicImage from "@/assets/beyond-cosmic.jpg";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { beyondContent } from "@/content/beyond";
import { useCinematicMotion } from "@/hooks/use-cinematic-motion";

export function ChapterBeyondPage() {
  useCinematicMotion();

  const sections = beyondContent.sections;

  return (
    <main className="bg-background text-foreground">
      {/* HERO */}
      <section className="relative flex min-h-screen items-end overflow-hidden">
        <img
          src={beyondHero}
          alt="Dark atmospheric landscape representing humanity looking toward space"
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
            Chapter {beyondContent.chapterNumber}
          </p>

          <h1 className="mt-5 max-w-6xl font-display text-6xl leading-[0.9] sm:text-8xl lg:text-[9rem]">
            {beyondContent.title}
          </h1>

          <p className="mt-8 max-w-2xl font-display text-2xl text-foreground/80 sm:text-3xl">
            {beyondContent.subtitle}
          </p>

          <div className="mt-12 flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-foreground/60">
            <ArrowDown className="h-4 w-4 animate-bounce" />
            Scroll to explore
          </div>
        </div>
      </section>

      {/* THE SKY */}
      <EditorialSection
        eyebrow={sections[0].eyebrow}
        title={sections[0].title}
        body={sections[0].body}
        points={sections[0].points}
        image={skyImage}
        imageAlt="Night sky representing humanity's ancient observation of the heavens"
        icon={<Telescope className="h-6 w-6" />}
      />

      {/* ASTRONOMY */}
      <section className="border-y border-border/50 bg-card/20">
        <div className="mx-auto max-w-screen-2xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
            <div data-reveal="left">
              <p className="section-label text-highlight">
                {sections[1].eyebrow}
              </p>

              <div className="mt-8 overflow-hidden border border-border/60">
                <img
                  src={astronomyImage}
                  alt="Astronomical observation through a telescope"
                  width={1600}
                  height={1000}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>
            </div>

            <div data-reveal="right">
              <h2 className="font-display text-4xl leading-tight sm:text-6xl">
                {sections[1].title}
              </h2>

              <p className="mt-8 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
                {sections[1].body}
              </p>

              <div className="mt-12 grid grid-cols-3 gap-3">
                {["STARS", "PLANETS", "GALAXIES"].map((item, index) => (
                  <div
                    key={item}
                    className="border border-border/60 p-5 sm:p-8"
                  >
                    <span className="text-xs text-muted-foreground">
                      0{index + 1}
                    </span>

                    <p className="mt-5 font-display text-xl sm:text-2xl">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROCKETS */}
      <EditorialSection
        eyebrow={sections[2].eyebrow}
        title={sections[2].title}
        body={sections[2].body}
        image={rocketsImage}
        imageAlt="Rocket technology representing humanity's first journeys beyond Earth"
        icon={<Rocket className="h-6 w-6" />}
        reverse
      />

      {/* ORBIT */}
      <section className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div
          className="grid gap-14 lg:grid-cols-[1fr_1.2fr]"
          data-reveal="up"
        >
          <div>
            <div className="flex items-center gap-3 text-highlight">
              <Satellite className="h-6 w-6" />
              <p className="section-label">{sections[3].eyebrow}</p>
            </div>

            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-6xl">
              {sections[3].title}
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-foreground/65 sm:text-xl">
              {sections[3].body}
            </p>

            <div className="relative mt-12 overflow-hidden border border-border/60">
              <img
                src={orbitImage}
                alt="Earth viewed from orbit"
                width={1600}
                height={1000}
                className="aspect-[16/9] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* MOON */}
      <section className="border-y border-border/50 bg-card/20">
        <div className="mx-auto max-w-screen-2xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div data-reveal="left">
              <p className="section-label text-highlight">
                {sections[4].eyebrow}
              </p>

              <Moon className="mt-8 h-10 w-10 text-highlight" />

              <h2 className="mt-8 font-display text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
                {sections[4].title}
              </h2>

              <p className="mt-10 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
                {sections[4].body}
              </p>
            </div>

            <div
              className="relative overflow-hidden"
              data-reveal="right"
            >
              <img
                src={moonImage}
                alt="Human exploration of the Moon"
                width={1600}
                height={1000}
                className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ROBOTIC EXPLORATION */}
      <EditorialSection
        eyebrow={sections[5].eyebrow}
        title={sections[5].title}
        body={sections[5].body}
        image={robotsImage}
        imageAlt="Robotic spacecraft exploring another world"
        icon={<Rocket className="h-6 w-6" />}
      />

      {/* COSMIC PERSPECTIVE */}
      <section className="relative overflow-hidden border-y border-border/50">
        <div className="mx-auto max-w-screen-2xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div data-reveal="left">
              <p className="section-label text-highlight">
                {sections[6].eyebrow}
              </p>

              <Globe2 className="mt-8 h-10 w-10 text-highlight" />

              <div className="mt-10 overflow-hidden border border-border/60">
                <img
                  src={cosmicImage}
                  alt="Earth seen within the vastness of space"
                  width={1600}
                  height={1000}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>
            </div>

            <div data-reveal="right">
              <h2 className="font-display text-5xl leading-tight sm:text-7xl">
                {sections[6].title}
              </h2>

              <p className="mt-8 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
                {sections[6].body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="border-b border-border/50">
        <div className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div data-reveal="up">
            <p className="section-label text-highlight">Space Timeline</p>

            <h2 className="mt-6 max-w-4xl font-display text-5xl sm:text-7xl">
              The horizon moved outward.
            </h2>
          </div>

          <div className="mt-20 border-l border-border/70">
            {[
              [
                "The Sky",
                "Humans observed celestial patterns and incorporated them into calendars, navigation, and cultural traditions.",
              ],
              [
                "Astronomy",
                "Telescopes revealed distant objects in increasing detail.",
              ],
              [
                "Rockets",
                "Rocket technology made controlled travel beyond the atmosphere possible.",
              ],
              [
                "Orbit",
                "Satellites and spacecraft provided a new view of Earth.",
              ],
              [
                "The Moon",
                "Human missions demonstrated that people could travel to another celestial body.",
              ],
              [
                "Robotic Exploration",
                "Spacecraft extended scientific exploration throughout the Solar System.",
              ],
              [
                "Cosmic Perspective",
                "Space observation changed how humanity could think about its home planet.",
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
            {beyondContent.reflection.eyebrow}
          </p>

          <h2 className="mx-auto mt-8 max-w-5xl font-display text-5xl leading-tight sm:text-7xl lg:text-8xl">
            {beyondContent.reflection.question}
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-foreground/55">
            For the first time, humanity could directly explore environments
            beyond its home planet and observe Earth from the outside.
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
                Chapter {beyondContent.nextChapter.number}
              </p>

              <h2 className="mt-5 max-w-3xl font-display text-5xl sm:text-7xl">
                {beyondContent.nextChapter.title}
              </h2>
            </div>

            <Button
              variant="museumOutline"
              size="xl"
              className="cinematic-button w-fit"
              asChild
            >
              <Link to="/journey/future">
                {beyondContent.nextChapter.label}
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
          <span>Chapter 06 · The Great Beyond</span>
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